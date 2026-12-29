import usb_midi
import adafruit_midi
from adafruit_midi.note_on import NoteOn
from adafruit_midi.note_off import NoteOff
from grid import Grid

KIND = "matrix"                    # or "pimoroni"
KEY = 60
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
