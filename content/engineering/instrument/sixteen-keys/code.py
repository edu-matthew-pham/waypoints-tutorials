# A 4×4 keypad on a Raspberry Pi Pico in CircuitPython: rows on GP2–GP5, columns on GP6–GP9.
# Display only: these regions are read and ordered on the page, not run.

# region: find
import board
import keypad
keys = keypad.KeyMatrix(
    row_pins=(board.GP2, board.GP3, board.GP4, board.GP5),
    column_pins=(board.GP6, board.GP7, board.GP8, board.GP9))
while True:
    event = keys.events.get()
    if event and event.pressed:
        print("key", event.key_number)
# endregion

# region: notes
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
# endregion

# region: loop
while True:
    event = keys.events.get()
    if event:
        note = 60 + event.key_number
        if event.pressed:
            midi.send(NoteOn(note, 100))
        else:
            midi.send(NoteOff(note, 0))
# endregion

# region: sam
while True:
    event = keys.events.get()
    if event:
        note = 60 + event.key_number
        midi.send(NoteOn(note, 100))
# endregion
