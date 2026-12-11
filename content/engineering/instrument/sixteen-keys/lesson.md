---
order: 4
unit: play
title: Sixteen keys on eight wires
summary: "A 4×4 keypad has 16 keys but only 8 wires: 4 rows and 4 columns. Pressing a key joins its row to its column, and the Pico finds it by checking one row at a time. CircuitPython's keypad module does the checking and numbers the keys 0 to 15, row by row: key = row × 4 + column, counting from 0."
language: maths
voice: { name: af_heart, speed: 1.1 }
app:
  command: node "$REPO_ROOT/tools/serve.mjs" "$REPO_ROOT/dist/_playground-board" 8602
  url: http://127.0.0.1:8602/index.html
  readySelector: ".mdwrap"
  layout: full
explainClip:
  query: { code: "@board.yml#explain", fresh: 1, id: explain }
  caption: "Key = row × 4 + column"
  say: "Sixteen keys, eight wires."
  clip:
    - caption: { text: "Top row, first key: key 0. Here it plays 60.", say: "The keypad numbers its keys from zero, row by row." }
    - click: { selector: ".mdbtns [data-k='0']" }
    - wait: 1200
    - caption: { text: "Row 1, column 1 (counting from 0): 1 × 4 + 1 = key 5, so 65.", say: "Row times four, plus column. Key five." }
    - click: { selector: ".mdbtns [data-k='5']" }
    - wait: 1200
    - caption: { text: "Bottom right: 3 × 4 + 3 = key 15, so 75.", say: "The last key is fifteen." }
    - click: { selector: ".mdbtns [data-k='15']" }
    - wait: 1200
    - expect: { selector: ".mdlog", contains: "Note on: 75" }
hook: "Sixteen buttons, one pin each, would use most of the Pico's pins and a tangle of wires. A keypad does it with eight. How can eight wires tell sixteen keys apart?"
---
Inside a **4×4 keypad**, four wires run across (the **rows**) and four run down (the **columns**). Each key sits where a row crosses a column. Pressing it joins that row to that column.

To find a pressed key, the Pico switches on one row at a time and reads all four columns. A column that answers is joined to that row, which gives the key. It checks every row hundreds of times a second, so it never misses a press. This is called **scanning** a **key matrix**.

CircuitPython's `keypad` module does the scanning for you. It numbers the keys **0 to 15**, row by row, and gives you **events**: one when a key goes down (`pressed`) and one when it comes up.

| | col 0 | col 1 | col 2 | col 3 |
|---|---|---|---|---|
| **row 0** | 0 | 1 | 2 | 3 |
| **row 1** | 4 | 5 | 6 | 7 |
| **row 2** | 8 | 9 | 10 | 11 |
| **row 3** | 12 | 13 | 14 | 15 |

## Predict: how many wires?

```step
stage: predict
insight: "Committing to a wire count tests the new move: keys share rows and columns, so the count is rows plus columns, not rows times columns."
check:
  type: predict
  q: "A 4×4 keypad has 16 keys. How many wires does it need to the Pico?"
  options: ["8", "16", "17", "4"]
  actual: "8: four rows and four columns. Each key is found by which row and which column it joins."
```

## Try: find the keys

```step
stage: run
insight: "Pressing keys on a pretend keypad and reading their key numbers and notes settles the prediction and shows the row-by-row numbering."
try: { playground: board, starter: "board.yml#try", height: 720 }
tasks:
  - check: { type: board, text: "Here each key plays note 60 + its key number. Press key 0, top left (or the 1 key on your keyboard). Which note?", when: "note_60 >= 1", explain: "Key 0 plays note 60, middle C." }
  - check: { type: board, text: "Press the key in row 2, column 1 (counting from 0). Which key number is it, and which note?", when: "note_69 >= 1", explain: "Key 9 (2 × 4 + 1), so note 69." }
  - check: { type: board, text: "Play all sixteen keys.", when: "n_notes >= 16", explain: "Notes 60 to 75: sixteen keys from eight wires." }
```

### Key 0

### Row 2, column 1

### All sixteen

## Worked example: row and column to key

```step
stage: investigate
insight: "Working key numbers out from the row and column models the move; Sam's program, which plays a note on every event, is planted after the method."
tasks:
  - smaller:
      check: { type: number, q: "Row 1, column 0 (counting from 0): which key number? Look at the table.", answer: 4, explain: "Row 1 starts after the four keys of row 0: key 4." }
    check: { type: number, q: "Row 3, column 2 (counting from 0). Which key number?", answer: 14, feedback: [[11, "That's row 2, column 3: the row comes first."]], explain: "3 × 4 + 2 = 14." }
  - check: { type: number, q: "An 8×8 grid of keys (a big launchpad). How many wires does it need?", answer: 16, feedback: [[64, "That's the number of keys. Wires are rows plus columns."]], explain: "8 rows + 8 columns = 16 wires for 64 keys." }
  - check:
      type: bug
      code: "code.py#sam"
      text: "Sam's keypad plays each note twice, and the notes never stop. Click the line that goes wrong."
      answer: 5
      fault: logic
      misconception: key-event-is-press
      explain: "Line 5: every event sends a note on, including the one when a key comes up. Check event.pressed: note on when it is pressed, note off when it isn't."
```

```worked
\text{key} = \text{row} \times 4 + \text{column} :: Counting from 0, row by row.
\text{row 2, column 1} = 2 \times 4 + 1 = 9 :: The table agrees.
\text{wires} = \text{rows} + \text{columns} = 8 :: Keys share the wires.
```

### Key number

### A bigger grid

### Find the mistake

## Vary: events to notes

```step
stage: modify
insight: "Ordering the loop shows why events make this easier than the single button: each press and each release arrives once, so no was_up is needed."
tasks:
  - check:
      type: parsons
      code: "code.py#loop"
      text: "Put the loop in order: each key sends note on when it goes down and note off when it comes up."
      explain: "Get the next event; if there is one, work out its note; then note on if it was pressed, note off if not."
  - check:
      type: question
      q: "The button program in lesson 3 needed was_up. Why doesn't this one?"
      options: ["The keypad module only reports changes", "Keypads can't be held down", "The loop runs slower here", "Notes 60 to 75 stop by themselves"]
      answer: 0
      feedback: [null, "You can hold a key as long as you like.", "It runs just as fast.", "No note stops by itself."]
      explain: "keys.events gives one event when a key goes down and one when it comes up, so the work of remembering the last reading is done for you."
```

### Order the loop

### No was_up

## On your Pico: wire the keypad

```step
stage: modify
tier: typical
insight: "Wiring a real keypad and checking its key numbers first catches a reversed connector before any notes are involved."
try: { playground: board, starter: "board.yml#pico", height: 820 }
tasks:
  - check: { type: reflect, text: "I joined the keypad's 8 wires to GP2 to GP9 (rows first, then columns), saved the key-finder program, and pressed each key. The serial monitor showed key 0 for the top left key and key 15 for the bottom right." }
  - check: { type: board, text: "Then I saved the notes program and connected the board. Play all sixteen keys on your Pico.", when: "n_device >= 1 and n_notes >= 16", explain: "Sixteen notes from eight wires." }
  - starter: "board.yml#sim"
    check: { type: board, text: "No Pico? Run the notes program on the pretend Pico above the board, then play all sixteen keys (click them, or click the pretend Pico and use 1 2 3 4, Q W E R, A S D F, Z X C V).", when: "n_sim >= 1 and n_notes >= 16", explain: "Sixteen notes from the keypad's eight pins, on a pretend Pico." }
```

### Find the keys

![Wiring: the keypad's 8 pins joined to the Pico's pins 4 to 7 (GP2 to GP5, the rows) and 9 to 12 (GP6 to GP9, the columns). Pin 8 is GND and is skipped.](wiring-keypad.svg)

The key-finder program (prints each key's number):

```python
import board
import keypad

keys = keypad.KeyMatrix(
    row_pins=(board.GP2, board.GP3, board.GP4, board.GP5),
    column_pins=(board.GP6, board.GP7, board.GP8, board.GP9))

while True:
    event = keys.events.get()
    if event and event.pressed:
        print("key", event.key_number)
```

If the numbers come out in the wrong order, the rows and columns are swapped (swap the two lists) or the connector is the other way round. Button-matrix modules print the pin names on the board; many membrane keypads have rows on their first four pins, but not all.

### Play it

The notes program:

```python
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
```

### No Pico?

The board opens a pretend Pico with the keypad on these pins, running the notes program. To try the key-finder there, paste it in and press Run: the key numbers appear in its serial console.

## Practise: chords and ghosts

```step
stage: practise
insight: "Using the row-and-column model to explain what happens when several keys are held: the cost of sharing wires."
tasks:
  - check:
      type: question
      q: "You hold keys 0, 1 and 4 together (three corners of a square). The Pico also reports key 5, which you aren't touching. Why?"
      options: ["The held keys join row 1 to column 1", "Key 5 is broken and stuck down", "The keypad module counts wrong", "Four keys is the most it reads"]
      answer: 0
      feedback: [null, "It works on its own; only this combination fools it.", "It reports what the wires show.", "It reads many keys, just not this pattern."]
      explain: "Current flows round through the three held keys: keys 0, 1 and 4 join row 1 to column 1 round a loop, exactly as key 5 would. This is called a ghost key. Keypads made for chords put a diode on each key to stop it; cheap ones don't, so avoid that pattern in your instrument."
  - check: { type: number, q: "A 5×5 grid of pads. How many keys does it have?", answer: 25, explain: "5 × 5 = 25 keys, from 10 wires." }
```

### Ghost keys

### A bigger pad

## Make: plan the keys

```step
stage: make
insight: "Choosing what each key does for a particular player applies the numbering to a design decision."
check: { type: reflect, text: "I drew my keypad as a 4×4 table and wrote which note (or job) each key will have for the person I'm designing for, with its key number. I checked no three keys I'd want to hold together make a ghost." }
```
