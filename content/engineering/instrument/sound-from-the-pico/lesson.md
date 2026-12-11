---
order: 8
unit: own
optional: true
title: Sound from the Pico
summary: "synthio is a synthesizer built into CircuitPython: the Pico makes the sound itself, out of an audio jack, with no laptop. A sound is a waveform (the shape of one wave, repeated; how many times a second is the pitch) and an envelope (how loud it is from the moment you press to after you let go: attack, decay, sustain, release)."
language: maths
hook: "So far the laptop has made every sound; the Pico only sent instructions. Unplug the laptop, plug in headphones, and make the instrument play by itself, with a sound you design."
---
**synthio** is a synthesizer built into CircuitPython. Instead of sending MIDI, the Pico works out the sound itself, thousands of numbers a second, and plays it out of an **audio jack**. The Maker Pi Pico base has one, on **GP18** and **GP19**.

Two things decide what a note sounds like:

- The **waveform**: the shape of one wave, repeated. How many times a second it repeats is the **pitch** (note 69 repeats 440 times a second, 440 **hertz**). The shape is the **tone**: a smooth **sine** sounds soft and pure, a **square** sounds hollow and buzzy, like an old video game.
- The **envelope**: how loud the note is over time. **Attack** is how quickly it gets loud, **decay** how far it drops after that, **sustain** the level it holds while the key is down, **release** how long it fades after you let go.

```python
import board
import audiopwmio
import synthio

audio = audiopwmio.PWMAudioOut(board.GP18, right_channel=board.GP19)
synth = synthio.Synthesizer(sample_rate=22050)
audio.play(synth)
```

This links to *Sound as numbers*: 22050 samples a second, each one a number the Pico calculates.

## Predict: same note, new shape

```step
stage: predict
insight: "Committing to what changing the waveform changes tests the new move: the shape sets the tone, and how often it repeats sets the pitch."
check:
  type: predict
  q: "Note 60 is played twice: once as a sine wave, once as a square wave. Both repeat 262 times a second. What is different?"
  options: ["The tone: same note, a different sound", "The pitch: the square one is higher", "Nothing you could hear", "The square one is an octave lower"]
  actual: "The tone. Both are middle C, because both repeat 262 times a second, but the square wave sounds buzzier. Pitch comes from how often; tone comes from the shape."
```

## Try: two tones

```step
stage: run
insight: "Hearing the same keys in two waveforms on the board settles the prediction by ear."
try: { playground: board, starter: "board.yml#square", height: 720 }
check: { type: board, text: "This board plays square waves. Play a scale, then a held note with the stick pushed up.", when: "n_notes >= 8", explain: "Buzzy and hollow: a square wave has lots of higher sounds mixed in. Now compare it with the sine board in the next step." }
```

## Worked example: envelopes and pitch

```step
stage: investigate
insight: "Matching envelopes to familiar instruments and working out pitches models the move; Sam's stuck synth notes are the note-off bug again, in a new form."
tasks:
  - check:
      type: match
      q: "Match each sound to its envelope."
      pairs:
        - ["Piano", "Fast attack, then fades away even while the key is held"]
        - ["Violin swell", "Slow attack: grows louder after the bow starts"]
        - ["Organ", "Fast attack, full sustain, stops the moment you let go"]
        - ["Wind chimes", "Fast attack, long release: rings on after"]
      explain: "The envelope is a big part of why instruments sound different, even on the same note."
  - smaller:
      check: { type: number, q: "Note 69 repeats 440 times a second (440 Hz). Note 81 is an octave higher. How many times a second does it repeat?", answer: 880, explain: "Up an octave doubles the frequency: 880 Hz." }
    check: { type: number, q: "Note 57 is an octave below note 69 (440 Hz). What is its frequency, in hertz?", answer: 220, feedback: [[880, "Below halves it."]], explain: "Down an octave halves it: 220 Hz." }
  - check:
      type: bug
      code: "code.py#sam"
      text: "Sam's synth notes start but never stop. Click the line that goes wrong."
      answer: 9
      fault: logic
      misconception: midi-note-off-other-note
      explain: "Line 9 releases a brand-new Note, not the one that is playing. Like a MIDI note off, release must name the same note: save it in playing[k] when you press, and release that one."
```

```worked
\text{pitch} = \text{repeats a second (Hz)} :: Note 69 is 440 Hz.
\text{octave up} = \times 2 :: Note 81 is 880 Hz.
\text{shape} \to \text{tone} :: Sine soft, square buzzy.
\text{envelope} :: Attack, decay, sustain, release: loudness over time.
```

### Envelopes

### Frequencies

### Find the mistake

## Vary: a softer shape

```step
stage: modify
insight: "The same keys in a sine wave make the tone difference audible side by side with the square board."
try: { playground: board, starter: "board.yml#sine", height: 720 }
tasks:
  - check: { type: board, text: "This board plays sine waves. Play the same scale.", when: "n_notes >= 8", explain: "Smooth and pure: a sine has no extra higher sounds mixed in." }
  - check:
      type: question
      q: "Which would suit a lullaby for a baby better?"
      options: ["Sine, with a slow attack", "Square, with a fast attack", "Square, with no release", "There's no difference"]
      answer: 0
      feedback: [null, "Buzzy and sudden: more alarm clock than lullaby.", "Notes would cut off sharply.", "Listen to the two boards again."]
      explain: "A soft shape and a gentle start. Sound design is a design choice for the listener."
```

### Sine

### Which suits?

## On your Pico: no laptop

```step
stage: modify
tier: typical
insight: "Hearing the keypad through headphones from the Pico alone shows the whole instrument working without a computer."
check: { type: reflect, text: "I seated my Pico in the Maker Pi Pico base, slid the audio switch away from the buzzer, plugged in headphones (held away from my ears at first: it can be loud), saved the synth program and played the keypad. Then I unplugged the laptop and powered the Pico from a USB power bank: it still played." }
```

**Wire it.** The keypad and joystick plug into the base's header sockets on the same pins as before. The jack uses GP18 and GP19, which nothing else uses.

The synth program: the keypad from lesson 5, playing through synthio. It sends MIDI as well, so the board and music apps still hear it.

```python
import board
import digitalio
import keypad
import audiopwmio
import synthio
import usb_midi
import adafruit_midi
from adafruit_midi.note_on import NoteOn
from adafruit_midi.note_off import NoteOff

KEY = 60
SCALE = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19, 21, 23, 24, 26]

audio = audiopwmio.PWMAudioOut(board.GP18, right_channel=board.GP19)
envelope = synthio.Envelope(attack_time=0.02, decay_time=0.1, sustain_level=0.7, release_time=0.4)
synth = synthio.Synthesizer(sample_rate=22050, envelope=envelope)
audio.play(synth)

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
            n = KEY + SCALE[k]
            if not lever.value:
                n = n + 1
            note = synthio.Note(synthio.midi_to_hz(n))
            playing[k] = (n, note)
            synth.press(note)
            midi.send(NoteOn(n, 100))
        elif k in playing:
            n, note = playing.pop(k)
            synth.release(note)
            midi.send(NoteOff(n, 0))
```

Try other envelopes: `attack_time=0.5` swells, `release_time=2` rings on.

No Maker base? Skip this optional lesson: the rest of the course doesn't need it. (Other boards with an audio jack work too; your teacher's notes have options.)

## Practise: samples and sound

```step
stage: practise
insight: "Linking the synth's numbers to Sound as numbers: samples a second, and what it costs."
tasks:
  - check: { type: number, q: "The synth makes 22050 samples a second. How many numbers does it work out for a 2-second note?", answer: 44100, explain: "22050 × 2 = 44 100 numbers, each one calculated as the note plays." }
  - check:
      type: question
      q: "MIDI sent 3 numbers to start a note. synthio calculates about 22 000 a second. What does that tell you?"
      options: ["Making sound is more work than describing it", "MIDI is a lower-quality kind of sound", "synthio must be broken or too slow", "They're the same amount of work"]
      answer: 0
      feedback: [null, "MIDI isn't a sound at all; it describes one.", "It's working as designed.", "Thousands against three."]
      explain: "Instructions are small; sound is big. That's why the laptop or the synth does the heavy work, and MIDI just says what to play."
```

### Samples

### Instructions or sound

## Make: design a sound

```step
stage: make
insight: "Choosing a waveform and envelope for a particular listener applies the move as a design decision."
check: { type: reflect, text: "I chose a waveform and an envelope (attack, decay, sustain, release) for the person I'm designing for, said why in one sentence, and tried it on the board or my Pico." }
```
