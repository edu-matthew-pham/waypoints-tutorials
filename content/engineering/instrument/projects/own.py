# Your own feature: one small example of a feature built from modes, the key-choosing mode from the Modes lesson.
# Keypad: rows GP2-GP5, columns GP6-GP9. Pad 15 (bottom right) switches mode.
#
# Modes (state diagram):
#   play --press pad 15--> key
#   key --press a pad--> play (that pad chose the key)
#   key --press pad 15--> play (cancelled)
import board
import keypad
import usb_midi
import adafruit_midi
from adafruit_midi.note_on import NoteOn
from adafruit_midi.note_off import NoteOff

MODE_PAD = 15
KEY = 60
SCALE = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19, 21, 23, 24]

midi = adafruit_midi.MIDI(midi_out=usb_midi.ports[1], out_channel=0)
keys = keypad.KeyMatrix(
    row_pins=(board.GP2, board.GP3, board.GP4, board.GP5),
    column_pins=(board.GP6, board.GP7, board.GP8, board.GP9))
playing = {}
mode = "play"

while True:
    event = keys.events.get()
    if event:
        k = event.key_number
        if k == MODE_PAD:
            if event.pressed:
                mode = "key" if mode == "play" else "play"
                print("mode:", mode)
        elif mode == "play":
            if event.pressed:
                playing[k] = KEY + SCALE[k]
                midi.send(NoteOn(playing[k], 100))
            elif k in playing:
                midi.send(NoteOff(playing.pop(k), 0))
        elif mode == "key":
            if event.pressed:
                KEY = 48 + k
                mode = "play"
                print("mode:", mode, "KEY:", KEY)
