# Starting programs for the Pico simulator ("Run your code here" on the midi board, and the No Pico? link).
# Each region is copied by the build to <lesson>/pico/<region>.py; each must match a program shown in lesson.md
# (npm run check-picosim).

# region: whole
import board
import digitalio
import analogio
import keypad
import usb_midi
import adafruit_midi
from adafruit_midi.note_on import NoteOn
from adafruit_midi.note_off import NoteOff
from adafruit_midi.pitch_bend import PitchBend
from adafruit_midi.control_change import ControlChange

KEY = 60
SCALE = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19, 21, 23, 24, 26]
DEAD = 2500

midi = adafruit_midi.MIDI(midi_out=usb_midi.ports[1], out_channel=0)
keys = keypad.KeyMatrix(
    row_pins=(board.GP2, board.GP3, board.GP4, board.GP5),
    column_pins=(board.GP6, board.GP7, board.GP8, board.GP9))
lever = digitalio.DigitalInOut(board.GP16)
lever.switch_to_input(pull=digitalio.Pull.UP)
x = analogio.AnalogIn(board.GP26)
y = analogio.AnalogIn(board.GP27)
cx, cy = x.value, y.value      # the middle: don't touch the stick when you save

def amount(v, c):              # -1 to 1, and 0 inside the dead zone
    d = v - c
    if abs(d) < DEAD:
        return 0
    return max(-1, min(1, d / ((65535 - c) if d > 0 else c)))

playing = {}
last_bend, last_mod = 8192, 0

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
    bend = max(0, min(16383, int(8192 + amount(x.value, cx) * 8191)))
    if abs(bend - last_bend) > 64 or (bend == 8192 and last_bend != 8192):
        midi.send(PitchBend(bend))
        last_bend = bend
    mod = int(abs(amount(y.value, cy)) * 127)
    if mod != last_mod:
        midi.send(ControlChange(1, mod))
        last_mod = mod
# endregion
