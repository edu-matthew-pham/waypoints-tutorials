# A keypad that plays a scale in a chosen key, with a sharp lever on the joystick's press (GP16).
# Display only: these regions are read and ordered on the page, not run.

# region: scale
import board
import digitalio
import keypad
import usb_midi
import adafruit_midi
from adafruit_midi.note_on import NoteOn
from adafruit_midi.note_off import NoteOff

KEY = 60
SCALE = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19, 21, 23, 24, 26]

midi = adafruit_midi.MIDI(midi_out=usb_midi.ports[1], out_channel=0)
keys = keypad.KeyMatrix(
    row_pins=(board.GP2, board.GP3, board.GP4, board.GP5),
    column_pins=(board.GP6, board.GP7, board.GP8, board.GP9))
lever = digitalio.DigitalInOut(board.GP16)
lever.switch_to_input(pull=digitalio.Pull.UP)
playing = {}

while True:
    event = keys.events.get()
    if event:
        k = event.key_number
        if event.pressed:
            note = KEY + SCALE[k]
            if not lever.value:
                note = note + 1
            playing[k] = note
            midi.send(NoteOn(note, 100))
        elif k in playing:
            midi.send(NoteOff(playing.pop(k), 0))
# endregion

# region: loop
while True:
    event = keys.events.get()
    if event:
        k = event.key_number
        if event.pressed:
            note = KEY + SCALE[k]
            if not lever.value:
                note = note + 1
            playing[k] = note
            midi.send(NoteOn(note, 100))
        elif k in playing:
            midi.send(NoteOff(playing.pop(k), 0))
# endregion

# region: sam
while True:
    event = keys.events.get()
    if event:
        k = event.key_number
        sharp = 0 if lever.value else 1
        if event.pressed:
            midi.send(NoteOn(KEY + SCALE[k] + sharp, 100))
        else:
            midi.send(NoteOff(KEY + SCALE[k] + sharp, 0))
# endregion
