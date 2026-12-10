# The grid as a MIDI instrument: each pad plays a note of two octaves of C major and lights while held.
# Needs grid.py next to it, and adafruit_midi in lib (plus pmk and adafruit_dotstar for the Pimoroni base).
# Save as code.py, then open the board (Connect an instrument) or any music app.
import usb_midi
import adafruit_midi
from adafruit_midi.note_on import NoteOn
from adafruit_midi.note_off import NoteOff
from grid import Grid

KIND = "pimoroni"                  # or "matrix" for the cheap 4x4 keypad
KEY = 60                           # middle C
SCALE = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19, 21, 23, 24, 26]

midi = adafruit_midi.MIDI(midi_out=usb_midi.ports[1], out_channel=0)
keys = Grid(KIND)
playing = {}

while True:
    for k, pressed in keys.events():
        if pressed:
            note = KEY + SCALE[k]
            playing[k] = note
            midi.send(NoteOn(note, 100))
            keys.light(k, (0, 80, 255))
        elif k in playing:
            midi.send(NoteOff(playing.pop(k), 0))
            keys.light(k, (0, 0, 0))
