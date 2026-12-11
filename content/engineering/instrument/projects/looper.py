# A looper: record a few bars, then they play round and round while you play over the top.
# Keypad: rows GP2-GP5, columns GP6-GP9. Pad 15 (bottom right) is the record pad.
#
# Modes (state diagram):
#   idle --press pad 15--> recording
#   recording --press pad 15--> looping
#   looping --press pad 15--> idle (the loop stops)
# The other pads always play live, in every mode.
import time
import board
import keypad
import usb_midi
import adafruit_midi
from adafruit_midi.note_on import NoteOn
from adafruit_midi.note_off import NoteOff

REC_PAD = 15
KEY = 60
SCALE = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19, 21, 23, 24]

midi = adafruit_midi.MIDI(midi_out=usb_midi.ports[1], out_channel=0)
keys = keypad.KeyMatrix(
    row_pins=(board.GP2, board.GP3, board.GP4, board.GP5),
    column_pins=(board.GP6, board.GP7, board.GP8, board.GP9))


def send(note, on):
    if on:
        midi.send(NoteOn(note, 100))
    else:
        midi.send(NoteOff(note, 0))


mode = "idle"
loop = []          # each entry: (seconds from the start, note, True for on or False for off)
loop_len = 0
start = 0
nxt = 0            # the next entry to play
playing = {}

while True:
    now = time.monotonic()
    event = keys.events.get()
    if event:
        k = event.key_number
        if k == REC_PAD:
            if event.pressed:
                if mode == "idle":
                    loop = []
                    start = now
                    mode = "recording"
                elif mode == "recording":
                    loop_len = now - start
                    for note in playing.values():
                        loop.append((loop_len, note, False))
                    start = now
                    nxt = 0
                    mode = "looping"
                else:
                    for at, note, on in loop:
                        if on:
                            send(note, False)
                    mode = "idle"
                print("mode:", mode)
        else:
            if event.pressed:
                playing[k] = KEY + SCALE[k]
                send(playing[k], True)
                if mode == "recording":
                    loop.append((now - start, playing[k], True))
            elif k in playing:
                note = playing.pop(k)
                send(note, False)
                if mode == "recording":
                    loop.append((now - start, note, False))
    if mode == "looping" and loop_len > 0:
        t = now - start
        while nxt < len(loop) and loop[nxt][0] <= t:
            at, note, on = loop[nxt]
            send(note, on)
            nxt += 1
        if t >= loop_len:
            start = start + loop_len
            nxt = 0
