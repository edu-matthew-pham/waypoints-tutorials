import time, usb_midi, adafruit_midi
from adafruit_midi.note_on import NoteOn
from adafruit_midi.note_off import NoteOff
midi = adafruit_midi.MIDI(midi_out=usb_midi.ports[1], out_channel=0)
time.sleep(1)
n = 60
while True:
    midi.send(NoteOn(n, 100)); print("on", n, time.monotonic())
    time.sleep(0.5)
    midi.send(NoteOff(n, 0))
    n = 60 + (n - 59) % 12
