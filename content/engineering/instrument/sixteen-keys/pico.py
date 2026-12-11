# Starting programs for the Pico simulator ("Run your code here" on the midi board, and the No Pico? link).
# Each region is copied by the build to <lesson>/pico/<region>.py; each must match a program shown in lesson.md
# (npm run check-picosim).

# region: key-finder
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
