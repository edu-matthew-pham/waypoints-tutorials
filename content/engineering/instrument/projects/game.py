# A memory game: the instrument plays a tune, the player plays it back, and each round adds one note.
# Keypad: rows GP2-GP5, columns GP6-GP9. The game uses the top row (pads 0-3); pad 15 starts a new game.
#
# Modes (state diagram):
#   showing --tune played--> waiting
#   waiting --right pad, tune finished--> showing (one note longer)
#   waiting --wrong pad--> over
#   over --press pad 15--> showing (a new game)
import random
import time
import board
import keypad
import usb_midi
import adafruit_midi
from adafruit_midi.note_on import NoteOn
from adafruit_midi.note_off import NoteOff

NEW_GAME_PAD = 15
GAME_PADS = [0, 1, 2, 3]
KEY = 60
SCALE = [0, 4, 7, 12]      # four notes that sound good in any order

midi = adafruit_midi.MIDI(midi_out=usb_midi.ports[1], out_channel=0)
keys = keypad.KeyMatrix(
    row_pins=(board.GP2, board.GP3, board.GP4, board.GP5),
    column_pins=(board.GP6, board.GP7, board.GP8, board.GP9))


def play(note, secs):
    midi.send(NoteOn(note, 100))
    time.sleep(secs)
    midi.send(NoteOff(note, 0))


tune = [random.choice(GAME_PADS)]
step = 0
mode = "showing"

while True:
    if mode == "showing":
        time.sleep(0.6)
        for pad in tune:
            play(KEY + SCALE[pad], 0.4)
            time.sleep(0.15)
        while keys.events.get():
            pass               # forget any presses made while the tune was playing
        step = 0
        mode = "waiting"
    event = keys.events.get()
    if not event or not event.pressed:
        continue
    k = event.key_number
    if mode == "waiting" and k in GAME_PADS:
        play(KEY + SCALE[k], 0.2)
        if k == tune[step]:
            step += 1
            if step == len(tune):
                print("Score:", len(tune))
                tune.append(random.choice(GAME_PADS))
                mode = "showing"
        else:
            play(KEY - 12, 0.8)
            print("Game over. Score:", len(tune) - 1)
            mode = "over"
    elif mode == "over" and k == NEW_GAME_PAD:
        tune = [random.choice(GAME_PADS)]
        mode = "showing"
