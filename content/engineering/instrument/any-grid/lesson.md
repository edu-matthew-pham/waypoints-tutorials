---
order: 7
unit: play
optional: true
title: One program, any grid
summary: "A module can hide how a job is done behind a promise of what it does. grid.py promises two things, events() (which keys went down or up) and light() (light a pad); inside, it has one section for each kind of grid. The rest of the instrument never changes: swap a cheap keypad for a light-up rubber grid by changing one word."
language: maths
hook: "A light-up rubber grid feels like a real instrument, but it talks to the Pico in a completely different way from your keypad. Do you have to rewrite your instrument? Not if one small file does the talking."
---
Your lesson 6 program does two jobs. One is **finding which key was pressed**: rows and columns, `keypad.KeyMatrix`. The other is **everything else**: which note, the lever, the stick, MIDI.

A light-up rubber grid, such as the **Pimoroni Pico RGB Keypad Base** or a **NeoTrellis**, finds its keys in a completely different way, over two wires with its own library. But the second job doesn't care *how* a key was found, only *which* key.

So put the first job in a **module**, a file of its own called `grid.py`, and make it a promise:

```python
from grid import Grid
keys = Grid("matrix")      # or Grid("pimoroni")

for k, pressed in keys.events():     # every key that went down (True) or up (False)
    ...
keys.light(k, (0, 80, 255))          # light a pad; does nothing on plain buttons
```

Inside `grid.py` there is one section for each kind of grid. Each one keeps the same promise, the same `events()` and `light()`, in its own way. Changing grid is one word.

## Predict: what has to change?

```step
stage: predict
insight: "Committing to which part of the program a new grid touches tests the new move: only the key-finding job depends on the grid."
check:
  type: predict
  q: "You swap your keypad for a Pimoroni light-up grid, which is read in a completely different way. Using grid.py, which part of your instrument has to change?"
  options: ["One word: Grid(\"matrix\") becomes Grid(\"pimoroni\")", "The whole program", "KEY and SCALE", "The MIDI messages"]
  actual: "One word. grid.py does the key-finding for both grids and keeps the same promise, so KEY, SCALE, the lever, the stick and the MIDI never know which grid it is."
```

## Worked example: inside the module

```step
stage: investigate
insight: "Matching grid.py's parts to their jobs, and converting one grid's key numbers to ours, models how a module keeps one promise in two ways; Sam's loop, which forgets what events() gives, is planted after the method."
tasks:
  - check:
      type: match
      q: "Match each part of grid.py to its job."
      pairs:
        - ["Grid(\"pimoroni\")", "Chooses which section of grid.py does the work"]
        - ["events()", "Gives every key that went down or up since last time"]
        - ["light(k, colour)", "Lights a pad, or does nothing on plain buttons"]
        - ["_ours(n)", "Turns the Pimoroni library's key numbers into ours"]
      explain: "Two promises (events and light), a way to choose the section, and a helper that keeps the numbering the same on every grid."
  - smaller:
      check: { type: number, q: "Our keys are numbered row by row from the top left. Which number is the bottom-left key?", answer: 12, explain: "The bottom row starts at 3 × 4 = 12." }
    check:
      type: number
      q: "Pimoroni's library calls the bottom-left pad 0 and counts up each column. grid.py turns its number n into ours with (3 − n % 4) × 4 + n // 4. What is Pimoroni's pad 3 (the top of the first column) in our numbering?"
      answer: 0
      feedback: [[3, "Pimoroni's 3 is the top of the first column: our top left."], [12, "That's Pimoroni's pad 0, the bottom left."]]
      explain: "n % 4 = 3, so the row is 3 − 3 = 0; n // 4 = 0, so the column is 0. Key 0: the top left, as in every grid."
  - check:
      type: bug
      code: "code.py#sam"
      text: "Sam's instrument stops with an error as soon as a pad is pressed. Click the line where Sam's mistake is."
      answer: 2
      fault: logic
      misconception: events-gives-key-only
      explain: "Line 2: events() gives pairs, (key, pressed), not just the key. Sam's k is a pair, so SCALE[k] fails, and even fixed, Sam would send a note on for every release too. Write for k, pressed in keys.events(): and check pressed."
```

```worked
\text{module} :: A file with a promise: events() and light().
\text{one section per grid} :: The matrix section uses keypad; the Pimoroni section uses its library.
\text{same numbering} :: Every section gives key 0 at the top left.
\text{swap grid} = \text{one word} :: Grid("matrix") or Grid("pimoroni").
```

### The parts

### Key numbers

### Find the mistake

## Vary: the loop, with the module

```step
stage: modify
insight: "Ordering the instrument loop written against grid.py shows how little is left once the module does the key-finding, and where the lights fit in."
check:
  type: parsons
  code: "code.py#loop"
  text: "Put the loop in order: for each event, a press starts the note and lights the pad, a release stops the note and turns the pad off."
  explain: "For each (key, pressed): if pressed, work out the note, remember it, note on, light on; otherwise stop the remembered note and turn the light off."
```

## On your Pico: swap the grid

```step
stage: modify
tier: typical
insight: "Running the same program on two grids, changing one word, is the proof that the module keeps its promise."
try: { playground: board, starter: "board.yml#pico", height: 820 }
tasks:
  - check: { type: reflect, text: "I copied grid.py onto CIRCUITPY beside code.py, saved the program below, and played my keypad. Then I changed one word to try a light-up grid (if we have one), and nothing else changed." }
  - check: { type: board, text: "Connect and play all sixteen keys.", when: "n_device >= 1 and n_notes >= 16", explain: "The same instrument, whichever grid finds the keys." }
  - starter: "board.yml#sim"
    check: { type: board, text: "No Pico? Run the instrument on the pretend Pico above the board (grid.py is already on its drive), then play all sixteen keys.", when: "n_sim >= 1 and n_notes >= 16", explain: "The same instrument through the module, on a pretend Pico. Only the keypad works there: a light-up grid needs the real one." }
```

### Copy the module

`grid.py` (save it on CIRCUITPY, beside `code.py`). For the Pimoroni base, also copy into `lib` the `pmk` folder from Pimoroni's pmk-circuitpython library and `adafruit_dotstar.mpy` from Adafruit's library bundle.

```python
import board


class Grid:
    def __init__(self, kind="matrix", rows=None, cols=None):
        self.kind = kind
        if kind == "matrix":
            import keypad
            self._km = keypad.KeyMatrix(
                row_pins=rows or (board.GP2, board.GP3, board.GP4, board.GP5),
                column_pins=cols or (board.GP6, board.GP7, board.GP8, board.GP9))
        elif kind == "pimoroni":
            from pmk import PMK
            from pmk.platform.rgbkeypadbase import RGBKeypadBase
            self._pmk = PMK(RGBKeypadBase())
            self._queue = []
            for key in self._pmk.keys:
                self._watch(key)
        else:
            raise ValueError('Grid: use "matrix" or "pimoroni"')

    # Pimoroni's library numbers keys from the bottom left, up each column (USB at the top).
    # These turn that into our numbering (row by row from the top left) and back.
    @staticmethod
    def _ours(n):
        return (3 - n % 4) * 4 + n // 4

    @staticmethod
    def _theirs(k):
        return (k % 4) * 4 + (3 - k // 4)

    def _watch(self, key):
        @self._pmk.on_press(key)
        def pressed(key):
            self._queue.append((self._ours(key.number), True))

        @self._pmk.on_release(key)
        def released(key):
            self._queue.append((self._ours(key.number), False))

    def events(self):
        """Every key that went down (True) or came up (False) since last time, as (key, pressed)."""
        if self.kind == "matrix":
            out = []
            while True:
                e = self._km.events.get()
                if not e:
                    return out
                out.append((e.key_number, e.pressed))
        self._pmk.update()
        out, self._queue = self._queue, []
        return out

    def light(self, k, colour):
        """Light key k (r, g, b from 0 to 255). Plain buttons have no lights, so this does nothing there."""
        if self.kind == "pimoroni":
            self._pmk.set_led(self._theirs(k), *colour)
```

### Play it

The instrument, using the module (`code.py`):

```python
import usb_midi
import adafruit_midi
from adafruit_midi.note_on import NoteOn
from adafruit_midi.note_off import NoteOff
from grid import Grid

KIND = "matrix"                    # or "pimoroni"
KEY = 60
SCALE = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19, 21, 23, 24, 26]

midi = adafruit_midi.MIDI(midi_out=usb_midi.ports[1], out_channel=0)
keys = Grid(KIND)
playing = {}

while True:
    for k, pressed in keys.events():
        if pressed:
            note = KEY + SCALE[k]
            playing[k] = note
            midi.send(NoteOn(note, 100))
            keys.light(k, (0, 80, 255))
        elif k in playing:
            midi.send(NoteOff(playing.pop(k), 0))
            keys.light(k, (0, 0, 0))
```

To add the lever and the stick, copy those parts across from your lesson 6 program: they don't touch the grid.

### No Pico?

The board opens a pretend Pico with the keypad on these pins, running the instrument, with `grid.py` beside it on its drive. `KIND = "matrix"` is the only grid it has: the light-up grids need a real Pico.

## Practise: keeping the promise

```step
stage: practise
insight: "Using the promise to decide where a change goes, and why light() quietly does nothing on plain buttons."
tasks:
  - check:
      type: question
      q: "A NeoTrellis grid arrives: a third way of finding keys. What do you change?"
      options: ["Add a NeoTrellis section to grid.py", "Rewrite code.py for the NeoTrellis", "Change KEY and SCALE", "Nothing: grid.py already knows it"]
      answer: 0
      feedback: [null, "code.py only uses the promise; it doesn't change.", "The notes don't depend on the grid.", "grid.py only knows the grids it has sections for."]
      explain: "A new section keeps the same promise in a new way: events() and light(). Every instrument that uses grid.py works with it at once."
  - check:
      type: question
      q: "Why does light() do nothing on a plain keypad, instead of stopping with an error?"
      options: ["So the same program runs on every grid", "Plain keypads have hidden lights", "Errors can't happen in a module", "It's a mistake in grid.py"]
      answer: 0
      feedback: [null, "They don't: there's nothing to light.", "Modules can raise errors: Grid(\"piano\") does.", "It's on purpose."]
      explain: "If light() failed on buttons, every program would need an if for each grid, and the promise would be broken."
```

### A new grid

### Lights on buttons

## Make: tutorial mode

```step
stage: make
insight: "Lighting the next key of a song, a tutorial mode for a beginner, uses the module's light() for a design purpose: helping the player play a tune they know."
check: { type: reflect, text: "On a light-up grid (or by printing the next key on a plain keypad), I made a tutorial mode: the next key of a tune lights blue, a right press flashes green, plays the note and moves on, and a wrong one flashes red. I chose a tune my player knows." }
```

A starting point (it plays Twinkle, Twinkle: C C G G A A G in the scale above):

```python
import time
import usb_midi
import adafruit_midi
from adafruit_midi.note_on import NoteOn
from adafruit_midi.note_off import NoteOff
from grid import Grid

KEY = 60
SCALE = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19, 21, 23, 24, 26]
SONG = [0, 0, 4, 4, 5, 5, 4]
BLUE, GREEN, RED, OFF = (0, 0, 255), (0, 255, 0), (255, 0, 0), (0, 0, 0)

midi = adafruit_midi.MIDI(midi_out=usb_midi.ports[1], out_channel=0)
keys = Grid("pimoroni")
step = 0
keys.light(SONG[step], BLUE)

while True:
    for k, pressed in keys.events():
        note = KEY + SCALE[k]
        if not pressed:
            midi.send(NoteOff(note, 0))
            continue
        midi.send(NoteOn(note, 100))
        if k == SONG[step]:
            keys.light(k, GREEN)
            step = (step + 1) % len(SONG)
        else:
            keys.light(k, RED)
        time.sleep(0.15)
        keys.light(k, OFF)
        keys.light(SONG[step], BLUE)
```
