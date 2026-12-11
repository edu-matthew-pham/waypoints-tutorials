# A settings mode: the player chooses their own scale and octave, and the instrument remembers them after unplugging.
# Keypad: rows GP2-GP5, columns GP6-GP9. Pad 15 (bottom right) is the settings pad.
#
# Modes (state diagram):
#   play --press pad 15--> settings
#   settings --press pad 15--> play (and save)
#   in settings: pads 0-3 choose the scale, pads 4-7 choose the octave, and each choice plays its first note
import time
import board
import keypad
import microcontroller
import usb_midi
import adafruit_midi
from adafruit_midi.note_on import NoteOn
from adafruit_midi.note_off import NoteOff

SETTINGS_PAD = 15
NAMES = ["major", "minor", "pentatonic", "chromatic"]
SCALES = [
    [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19, 21, 23, 24],
    [0, 2, 3, 5, 7, 8, 10, 12, 14, 15, 17, 19, 20, 22, 24],
    [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24, 26, 28, 31, 33],
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14],
]
OCTAVES = [48, 60, 72, 84]

midi = adafruit_midi.MIDI(midi_out=usb_midi.ports[1], out_channel=0)
keys = keypad.KeyMatrix(
    row_pins=(board.GP2, board.GP3, board.GP4, board.GP5),
    column_pins=(board.GP6, board.GP7, board.GP8, board.GP9))

# Saved settings live in the Pico's non-volatile memory, which keeps its bytes when the power is off.
scale_i = microcontroller.nvm[0] if microcontroller.nvm[0] < len(SCALES) else 0
octave_i = microcontroller.nvm[1] if microcontroller.nvm[1] < len(OCTAVES) else 1


def beep(note):
    midi.send(NoteOn(note, 100))
    time.sleep(0.15)
    midi.send(NoteOff(note, 0))


def stop_all():
    for k in list(playing):
        midi.send(NoteOff(playing.pop(k), 0))


playing = {}
mode = "play"
print("scale:", NAMES[scale_i], "octave from", OCTAVES[octave_i])

while True:
    event = keys.events.get()
    if not event:
        continue
    k = event.key_number
    if k == SETTINGS_PAD:
        if event.pressed:
            stop_all()
            if mode == "play":
                mode = "settings"
                beep(36)
            else:
                mode = "play"
                microcontroller.nvm[0:2] = bytes([scale_i, octave_i])
                beep(48)
            print("mode:", mode)
    elif mode == "play":
        if event.pressed:
            playing[k] = OCTAVES[octave_i] + SCALES[scale_i][k]
            midi.send(NoteOn(playing[k], 100))
        elif k in playing:
            midi.send(NoteOff(playing.pop(k), 0))
    elif mode == "settings" and event.pressed:
        if k < 4:
            scale_i = k
        elif k < 8:
            octave_i = k - 4
        print("scale:", NAMES[scale_i], "octave from", OCTAVES[octave_i])
        beep(OCTAVES[octave_i] + SCALES[scale_i][0])
