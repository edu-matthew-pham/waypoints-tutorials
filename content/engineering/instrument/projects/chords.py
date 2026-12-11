# Chords and arpeggios: one pad plays three notes of the scale, together (a chord) or one after another (an arpeggio).
# Keypad: rows GP2-GP5, columns GP6-GP9. Pad 15 (bottom right) switches between the two.
#
# Modes (state diagram):
#   chord --press pad 15--> arpeggio
#   arpeggio --press pad 15--> chord
# A pad's chord is its scale note with the notes two and four steps up the scale (1st, 3rd and 5th).
import time
import board
import keypad
import usb_midi
import adafruit_midi
from adafruit_midi.note_on import NoteOn
from adafruit_midi.note_off import NoteOff

MODE_PAD = 15
KEY = 48
SCALE = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19, 21, 23, 24, 26, 28, 29, 31]
STEP = 0.15                # seconds between arpeggio notes

midi = adafruit_midi.MIDI(midi_out=usb_midi.ports[1], out_channel=0)
keys = keypad.KeyMatrix(
    row_pins=(board.GP2, board.GP3, board.GP4, board.GP5),
    column_pins=(board.GP6, board.GP7, board.GP8, board.GP9))


def chord_of(k):
    return [KEY + SCALE[k], KEY + SCALE[k + 2], KEY + SCALE[k + 4]]


def stop_all():
    if arp_note is not None:
        midi.send(NoteOff(arp_note, 0))
    for notes in held.values():
        for note in notes:
            midi.send(NoteOff(note, 0))
    held.clear()


mode = "chord"
held = {}                  # pad: the notes of its chord
arp_i = 0
arp_note = None
next_t = 0

while True:
    now = time.monotonic()
    event = keys.events.get()
    if event:
        k = event.key_number
        if k == MODE_PAD:
            if event.pressed:
                stop_all()
                arp_note = None
                mode = "arpeggio" if mode == "chord" else "chord"
                print("mode:", mode)
        elif event.pressed:
            held[k] = chord_of(k)
            if mode == "chord":
                for note in held[k]:
                    midi.send(NoteOn(note, 90))
        elif k in held:
            notes = held.pop(k)
            if mode == "chord":
                for note in notes:
                    midi.send(NoteOff(note, 0))
    if mode == "arpeggio" and now >= next_t:
        if arp_note is not None:
            midi.send(NoteOff(arp_note, 0))
            arp_note = None
        notes = []
        for chord in held.values():
            notes = notes + chord
        if notes:
            arp_note = notes[arp_i % len(notes)]
            midi.send(NoteOn(arp_note, 90))
            arp_i += 1
        next_t = now + STEP
