# One button that plays one note over USB MIDI, on a Raspberry Pi Pico in CircuitPython (button on GP2 and GND;
# adafruit_midi in the lib folder). Display only: these regions are read and ordered on the page, not run.

# region: note
import board
import digitalio
import usb_midi
import adafruit_midi
from adafruit_midi.note_on import NoteOn
from adafruit_midi.note_off import NoteOff

midi = adafruit_midi.MIDI(midi_out=usb_midi.ports[1], out_channel=0)
button = digitalio.DigitalInOut(board.GP2)
button.switch_to_input(pull=digitalio.Pull.UP)
was_up = True

while True:
    up = button.value
    if was_up and not up:
        midi.send(NoteOn(60, 100))
    if up and not was_up:
        midi.send(NoteOff(60, 0))
    was_up = up
# endregion

# region: loop
while True:
    up = button.value
    if was_up and not up:
        midi.send(NoteOn(60, 100))
    if up and not was_up:
        midi.send(NoteOff(60, 0))
    was_up = up
# endregion

# region: sam
while True:
    up = button.value
    if was_up and not up:
        midi.send(NoteOn(60, 100))
    if up and not was_up:
        midi.send(NoteOff(62, 0))
    was_up = up
# endregion
