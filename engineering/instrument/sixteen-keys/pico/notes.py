import board
import keypad
import usb_midi
import adafruit_midi
from adafruit_midi.note_on import NoteOn
from adafruit_midi.note_off import NoteOff

midi = adafruit_midi.MIDI(midi_out=usb_midi.ports[1], out_channel=0)
keys = keypad.KeyMatrix(
    row_pins=(board.GP2, board.GP3, board.GP4, board.GP5),
    column_pins=(board.GP6, board.GP7, board.GP8, board.GP9))

while True:
    event = keys.events.get()
    if event:
        note = 60 + event.key_number
        if event.pressed:
            midi.send(NoteOn(note, 100))
        else:
            midi.send(NoteOff(note, 0))
