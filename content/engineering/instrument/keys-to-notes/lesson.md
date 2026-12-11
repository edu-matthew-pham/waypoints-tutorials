---
order: 5
unit: play
title: Keys to notes
summary: "A list turns key numbers into notes. A scale is a list of steps up from the starting note (C major: 0, 2, 4, 5, 7, 9, 11, 12…), and the key you play in is a number added to every step, so changing one number moves the whole instrument up or down. A sharp lever adds 1 to a note while it is held, as a harpist's lever does."
language: maths
voice: { name: af_heart, speed: 1.1 }
app:
  command: node "$REPO_ROOT/tools/serve.mjs" "$REPO_ROOT/dist/_playground-board" 8603
  url: http://127.0.0.1:8603/index.html
  readySelector: ".mdwrap"
  layout: full
explainClip:
  query: { code: "@board.yml#explain", fresh: 1, id: explain }
  caption: "A list makes the scale"
  say: "One list turns keys into a scale."
  clip:
    - caption: { text: "Keys 0, 1, 2 play 60, 62, 64: KEY + SCALE[k]. No black keys.", say: "Each key looks up its step in the list." }
    - click: { selector: ".mdbtns [data-k='0']" }
    - wait: 1200
    - click: { selector: ".mdbtns [data-k='1']" }
    - wait: 1200
    - click: { selector: ".mdbtns [data-k='2']" }
    - wait: 1200
    - caption: { text: "Hold the lever: the next key plays one higher.", say: "The lever adds one." }
    - click: "Hold the lever"
    - wait: 1200
    - caption: { text: "Key 3 is 65 in the list, so with the lever it plays 66, F sharp.", say: "Sixty-five plus one is sixty-six." }
    - click: { selector: ".mdbtns [data-k='3']" }
    - wait: 1200
    - expect: { selector: ".mdlog", contains: "Note on: 66" }
hook: "Notes 60 to 75 in a row include every black key, so most tunes need awkward jumps. Real instruments are laid out for music: a harp has only the notes of one scale, and a lever when it needs another. Do the same with one list and one number."
---
Lesson 4 played note `60 + key_number`: every key on a piano, black ones included. Most tunes use only the seven notes of a **scale**. A list in the code can say which ones:

```python
KEY = 60
SCALE = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19, 21, 23, 24, 26]
note = KEY + SCALE[k]
```

`SCALE` lists the steps up from the starting note: C major is up 2, 2, 1, 2, 2, 2, 1, then again an octave higher. **`KEY`** is the starting note. Change `KEY` and every note moves together: the same tune, higher or lower. Musicians call that **changing key** (or **transposing**).

For the odd note outside the scale, a **sharp lever**: hold the joystick's press, and the next key you press plays one note higher.

## Predict: change the key

```step
stage: predict
insight: "Committing to what changing KEY does tests the new move: one number shifts every note by the same amount."
check:
  type: predict
  q: "KEY is 60 and you play a tune. You change KEY to 67 and play the same keys. What do you hear?"
  options: ["The same tune, higher", "A different tune", "Only the first note changes", "The same tune, lower"]
  actual: "The same tune, 7 notes higher. Every note is KEY + its step, so every note moved up by 7: the tune now starts on G."
```

## Try: a scale and a lever

```step
stage: run
insight: "Playing the scale and the lever on a pretend keypad settles the prediction's idea: the list decides the notes, and the lever adds one."
try: { playground: board, starter: "board.yml#try", height: 720 }
tasks:
  - check: { type: board, text: "This keypad plays two octaves of C major. Play keys 0 to 7 in order (1 2 3 4, then Q W E R on your keyboard).", when: "note_60 >= 1 and note_72 >= 1 and n_notes >= 8", explain: "C D E F G A B C: a major scale, all white keys." }
  - check: { type: board, text: "Hold Stick press, then press key 1 (D). Which note plays?", when: "note_63 >= 1", explain: "63, D sharp: the lever added 1 to D (62)." }
```

### The scale

### The sharp lever

## Worked example: list, key, lever

```step
stage: investigate
insight: "Working notes out from KEY, the list and the lever models the move; Sam's lever bug, a note off that names a different note, is planted after the method."
tasks:
  - smaller:
      check: { type: number, q: "KEY = 60. SCALE[2] is 4. Which note does key 2 play?", answer: 64, explain: "60 + 4 = 64, E." }
    check: { type: number, q: "KEY = 60. SCALE[4] is 7. Which note does key 4 play?", answer: 67, explain: "60 + 7 = 67, G." }
  - check: { type: number, q: "KEY = 62 (D). Key 4 with the lever held. Which note?", answer: 70, feedback: [[69, "Don't forget the lever: + 1."], [67, "KEY changed to 62."]], explain: "62 + 7 + 1 = 70." }
  - check:
      type: bug
      code: "code.py#sam"
      text: "Sam's notes sometimes never stop: it happens when Sam lets go of the lever before the key. Click the line that goes wrong."
      answer: 9
      fault: logic
      misconception: midi-note-off-other-note
      explain: "Line 9 works the note out again, with the lever as it is now. If the lever was let go first, it names a note one lower than the one playing, so the real note never stops. Remember the note each key started (playing[k]) and stop that one."
```

```worked
\text{note} = \text{KEY} + \text{SCALE}[k] :: The list gives the step; KEY moves them all.
\text{KEY} = 62, \ k = 4: \ 62 + 7 = 69 :: SCALE[4] is 7.
\text{lever held: } 69 + 1 = 70 :: One note higher.
\text{note off: playing}[k] :: Stop the note the key started, not a new calculation.
```

### One key

### Key and lever

### Find the mistake

## Vary: remember what each key started

```step
stage: modify
insight: "Ordering the loop with playing shows the fix for Sam's bug: save the note when the key goes down, and stop that same note when it comes up."
tasks:
  - check:
      type: parsons
      code: "code.py#loop"
      text: "Put the loop in order: work out the note (with the lever), remember it for that key, and stop the remembered note when the key comes up."
      explain: "Pressed: note from KEY and SCALE, +1 if the lever is held, save it in playing[k], send note on. Released: send note off for the saved note."
  - check:
      type: question
      q: "Which change plays the same keypad in G major (starting on G, note 67)?"
      options: ["KEY = 67", "Add 7 to every number in SCALE", "Change NoteOn(note, 100) to NoteOn(note + 67, 100)", "Make SCALE start at 67"]
      answer: 0
      feedback: [null, "That works too, but it's sixteen changes for one idea.", "That adds 67 on top of KEY.", "Then KEY + 67 would start on note 127."]
      explain: "KEY is the one number that moves everything. That's why it has its own name."
```

### Order the loop

### Change key

## On your Pico: your scale

```step
stage: modify
tier: typical
insight: "A real keypad playing a scale, with the joystick's press as a lever, is the first version of an instrument someone could play a tune on."
try: { playground: board, starter: "board.yml#pico", height: 820 }
tasks:
  - check: { type: reflect, text: "I joined the joystick's SW pin to GP16 and its GND to GND (the other joystick wires can wait until lesson 6), saved the scale program, and played a C major scale on the keypad." }
  - check: { type: board, text: "Play a scale on your Pico, then one note with the lever held.", when: "n_device >= 1 and n_notes >= 8", explain: "Your keypad now plays in a key. Try KEY = 67 and play the same keys." }
  - starter: "board.yml#sim"
    check: { type: board, text: "No Pico? Run the scale program on the pretend Pico above the board: play a scale on its keypad, then one note while you hold Press (the lever, GP16).", when: "n_sim >= 1 and n_notes >= 8", explain: "A scale from the keypad, and the lever raising a note, on a pretend Pico. Try KEY = 67 there too." }
```

### Wire the lever

![Wiring: the keypad as before, plus two wires from the joystick module: SW to pin 21 (GP16) and GND to pin 23.](wiring-lever.svg)

The scale program:

```python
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
```

### Play it

### No Pico?

The board opens a pretend Pico with the keypad and the lever (Press, GP16) on these pins, running the scale program.

## Practise: other scales

```step
stage: practise
insight: "Reading other scales as lists of steps, and choosing one for a player."
tasks:
  - check:
      type: number
      q: "A minor scale is SCALE = [0, 2, 3, 5, 7, 8, 10, 12]. With KEY = 57 (A), which note does SCALE[2] give?"
      answer: 60
      feedback: [[61, "SCALE[2] is 3 here, not 4: that's what makes it minor."], [59, "SCALE[2] is the third number in the list: 3."]]
      explain: "57 + 3 = 60. A minor's third note is C."
  - check:
      type: question
      q: "A pentatonic scale has five notes an octave: 0, 2, 4, 7, 9. Any of its notes sound fine together. Who might it suit best?"
      options: ["A young child who presses keys at random", "A pianist who wants every note", "Someone who plays only sharps", "Nobody: five notes is too few"]
      answer: 0
      feedback: [null, "They'd want the chromatic list from lesson 4.", "The lever already gives sharps.", "Many folk and pop tunes use only these five."]
      explain: "With no 'wrong' notes, random presses still sound musical. The scale is a design choice for a player."
```

### A minor scale

### Who is it for?

## Make: a scale for a player

```step
stage: make
insight: "Choosing KEY and SCALE for a particular person applies the move as a design decision, not just code."
check: { type: reflect, text: "I chose a scale and a key for the person I'm designing for, wrote them as KEY and SCALE (16 numbers), and explained my choice in one sentence. I played it on my Pico or the pretend keypad." }
```
