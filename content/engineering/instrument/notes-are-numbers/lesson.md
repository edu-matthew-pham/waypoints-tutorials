---
order: 3
unit: start
title: Notes are numbers
summary: "MIDI does not send sound. It sends short instructions as numbers: note on, which note (60 is middle C), how hard; later, note off. Whatever receives them (the board, GarageBand, a browser synth) makes the sound. Up 1 is the next key, up 12 is the same note an octave higher."
language: maths
voice: { name: af_heart, speed: 1.1 }
app:
  command: node "$REPO_ROOT/tools/serve.mjs" "$REPO_ROOT/dist/_playground-board" 8601
  url: http://127.0.0.1:8601/index.html
  readySelector: ".mdwrap"
  layout: full
explainClip:
  query: { code: "@board.yml#explain", fresh: 1, id: explain }
  caption: "Every note is a number"
  say: "MIDI sends numbers, not sound."
  clip:
    - caption: { text: "Press a button: the board shows the message the Pico would send. Note on, 60, velocity 100.", say: "Each press sends a note on with a number. Middle C is sixty." }
    - click: { selector: ".mdbtns [data-k='0']" }
    - wait: 1200
    - caption: { text: "Up one button is up the scale: 64 is E.", say: "A higher note is a bigger number." }
    - click: { selector: ".mdbtns [data-k='2']" }
    - wait: 1200
    - caption: { text: "72 is C again, one octave up: 60 + 12.", say: "An octave is twelve. Every press also sends a note off." }
    - click: { selector: ".mdbtns [data-k='7']" }
    - wait: 1200
    - expect: { selector: ".mdlog", contains: "Note on: 72" }
hook: "Your Pico can't make much sound by itself, but every music app on your laptop can. Teach the Pico to speak MIDI, the language music gear has used since 1983, and any of them will play your instrument."
---
A recording of music stores the **sound**: thousands of numbers a second describing the wave (as in *Sound as numbers*). **MIDI** stores **instructions** instead, like sheet music for a computer:

| Message | Numbers | Means |
|---|---|---|
| Note on | 144 60 100 | start note 60 (middle C), velocity 100 (how hard) |
| Note off | 128 60 0 | stop note 60 |

Whatever receives the message decides what it sounds like: a piano, a synth, drums. The same instrument can play a piano app today and a drum kit tomorrow.

Note numbers go up one per key, black keys included. **60** is middle C, **61** is the black key above it, **72** is the next C up.

## Predict: what was sent?

```step
stage: predict
insight: "Committing to what travels down the cable tests the new move: MIDI is an instruction, and the receiver makes the sound."
check:
  type: predict
  q: "You press a key on a MIDI keyboard plugged into a laptop, and the laptop plays a piano sound. What went down the USB cable?"
  options: ["A few numbers: note on, which note, how hard", "A recording of a piano note", "An electrical signal shaped like the sound wave", "Nothing: the keyboard plays the sound itself"]
  actual: "A few numbers: 144 60 100 for middle C. The laptop's app turned that into a piano sound. A different app could turn the same numbers into a trumpet."
```

## Try: press and read

```step
stage: run
insight: "Pressing the pretend Pico's buttons and reading each message, in words and as numbers, settles the prediction and shows the pattern: one number per key."
try: { playground: board, starter: "board.yml#try", height: 640 }
tasks:
  - check: { type: board, text: "Press the C4 button (or the A key). What numbers does the note on message have?", when: "note_60 >= 1", explain: "144 60 100: note on, note 60, velocity 100. Letting go sends 128 60 0, note off." }
  - check: { type: board, text: "Press E4. Which note number is it?", when: "note_64 >= 1", explain: "64: E is four keys up from C (C, C#, D, D#, E), so 60 + 4." }
  - check: { type: board, text: "Play the note one octave above middle C.", when: "note_72 >= 1", explain: "C5, note 72: an octave is 12 keys, so 60 + 12." }
```

### Middle C

### Up four

### An octave

## Worked example: counting keys

```step
stage: investigate
insight: "Working note numbers out by counting keys from 60 models the move; Sam's stuck note shows why every note on needs a note off."
tasks:
  - smaller:
      check: { type: number, q: "Middle C is 60. What is the very next key up (the black key, C#)?", answer: 61, explain: "One key up, one number up: 61." }
    check: { type: number, q: "G4 is 7 keys above middle C (60). What is its note number?", answer: 67, explain: "60 + 7 = 67." }
  - check: { type: number, q: "A4 is note 69 (the A an orchestra tunes to). What is A5, an octave higher?", answer: 81, feedback: [[70, "One number up is one key, not one octave."]], explain: "An octave is 12 keys: 69 + 12 = 81." }
  - check:
      type: bug
      code: "code.py#sam"
      text: "Sam's button plays middle C, but the note never stops, even after letting go. Click the line that goes wrong."
      answer: 6
      fault: logic
      misconception: midi-note-off-other-note
      explain: "Line 6: note off must name the note it stops. NoteOff(62, 0) stops note 62, which was never playing, so 60 keeps sounding. MIDI never stops a note by itself: it waits for 128 60 0."
```

```worked
\text{middle C} = 60 :: The starting point.
\text{each key} = +1 :: White and black keys both count.
\text{octave} = +12 :: The same note name, higher.
\text{G4} = 60 + 7 = 67 :: Count the keys up from C.
```

### Key numbers

### An octave up

### Find the mistake

## Vary: the code that sends it

```step
stage: modify
insight: "Ordering the loop shows how a press becomes two messages: note on when the button goes down, note off when it comes up. Remembering the last reading (was_up) is what turns a held button into one note, not a new note ten times a second."
tasks:
  - check:
      type: parsons
      code: "code.py#loop"
      text: "Put the loop in order: send note on when the button goes down, note off when it comes up."
      explain: "Read the button, send note on if it just went down, note off if it just came up, then remember this reading for next time."
  - check:
      type: question
      q: "Why does the program remember was_up, instead of sending note on whenever the button reads False?"
      options: ["So a held button sends just one note on", "So the button is read faster each loop", "Because MIDI needs a variable called was_up", "So the Pico uses less power while it waits"]
      answer: 0
      feedback: [null, "It reads just as fast either way.", "The name is ours; MIDI doesn't care.", "The Pico runs from USB here."]
      explain: "The loop runs thousands of times a second. Sending only when the reading changes turns one press into exactly one note on and one note off."
```

### Order the loop

### Why remember?

## On your Pico: play middle C

```step
stage: modify
tier: typical
insight: "A real Pico's note arriving on the board confirms the whole chain: button, code, USB MIDI, then sound from the laptop."
try: { playground: board, starter: "board.yml#pico", height: 820 }
tasks:
  - check: { type: reflect, text: "I copied adafruit_midi into lib on CIRCUITPY and saved the one-note program (below) as code.py, with my button on GP2 and GND." }
  - check: { type: board, text: "Click Connect an instrument, then press your button. Did middle C arrive from your Pico?", when: "n_device >= 1 and note_60 >= 1", explain: "Your Pico is a MIDI instrument. Any music app on this laptop would see it too." }
  - starter: "board.yml#sim"
    check: { type: board, text: "No Pico? Run the one-note program on the pretend Pico above the board: press Run, then hold its GP2 button (or click it and hold the A key). Did middle C arrive?", when: "n_sim >= 1 and note_60 >= 1", explain: "The same program, on a pretend Pico: its USB MIDI reached the board just as a real one's would." }
```

### Copy the library

![Wiring: the button from lesson 2, joined to pin 4 (GP2) and pin 3 (GND).](wiring-button.svg)

The one-note program, to save as code.py:

```python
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
```

### Press it

### No Pico?

The board opens a pretend Pico running this program, and its notes arrive on the board.

## Practise: instructions or sound?

```step
stage: practise
insight: "Using the instructions-versus-sound idea to explain what MIDI is good at, and what it can't do."
tasks:
  - check:
      type: question
      q: "A 30-second piece is saved two ways: as a sound recording and as a MIDI file. Which is smaller, and why?"
      options: ["The MIDI file: a few numbers per note", "The recording: sound is simpler than notes", "They're the same: both hold the music", "The MIDI file, because it is compressed"]
      answer: 0
      feedback: [null, "A recording stores tens of thousands of numbers a second.", "One stores instructions, the other the wave.", "It's small without any compression: it just has less to store."]
      explain: "A recording stores the wave (tens of thousands of samples a second). MIDI stores a few numbers per note: like a list of shapes versus a grid of pixels."
  - check:
      type: question
      q: "You open your MIDI file in a music app and change the instrument from piano to violin. Why can't you do that to a sound recording?"
      options: ["The recording holds the sound, not the notes", "Recordings can't be opened in music apps", "A violin sound can't be made from MIDI", "You can: it works the same for both"]
      answer: 0
      feedback: [null, "They open fine; they just hold sound, not notes.", "Any sound can be made from MIDI.", "Try it: the recording keeps sounding like a piano."]
      explain: "A recording has already chosen the piano sound, so there are no notes to give to another instrument. MIDI says which notes, when, how hard; the app chooses the sound."
```

### Which is smaller?

### Change the instrument

## Make: your own note

```step
stage: make
insight: "Choosing the note number for a named note applies the counting rule to the code."
tasks:
  - check: { type: number, q: "Change the program so the button plays the F above middle C (5 keys up). What number goes in NoteOn( , 100) and NoteOff( , 0)?", answer: 65, explain: "60 + 5 = 65, in both lines: the note off must name the same note it stops." }
  - check: { type: reflect, text: "I changed both numbers in the program (on my Pico if I have one: the board showed my new note arriving)." }
```

### Which number?

### Change it
