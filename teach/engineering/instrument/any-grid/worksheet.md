---
title: "One program, any grid"
subtitle: "Build an instrument · Play it · Lesson 7"
---

# One program, any grid

**Name:** {{field-24}} **Date:** {{field-15}} **Class:** {{field-15}}

> **Key question:** A light-up rubber grid feels like a real instrument, but it talks to the Pico in a completely different way from your keypad. Do you have to rewrite your instrument? Not if one small file does the talking.


:::teacher-note

**In one sentence:** An optional lesson after Add expression. Students move "which key was pressed" into a module, grid.py, which promises events() and light() and keeps that promise for a cheap keypad (keypad.KeyMatrix) and a light-up Pimoroni Pico RGB Keypad Base (Pimoroni's PMK library). They predict what a new grid changes, match the module's parts, convert the Pimoroni library's key numbers to ours, find a loop that forgets events() gives pairs, run one program on either grid by changing one word, and make a tutorial mode that lights the next key of a tune.

**Students should be able to say:** I can explain what a module promises and why the rest of a program doesn't need to change. I can use one program with different grids by changing one word. I can use a module's light() to guide a player through a tune.

**Width:** the unmarked parts are the floor every student does (predict, run, investigate and make). Typical adds the modify practice; wider adds the real-world contexts. They add contexts, not difficulty. Students work in the online tutorial alongside this sheet.

:::


## Predict


:::keep-together

**You swap your keypad for a Pimoroni light-up grid, which is read in a completely different way. Using grid.py, which part of your instrument has to change?**

☐ The MIDI messages

☐ One word: Grid("matrix") becomes Grid("pimoroni")

☐ The whole program

☐ KEY and SCALE

My prediction, and why:

{{lines-3}}

:::


:::teacher-note

**What happens:** One word. grid.py does the key-finding for both grids and keeps the same promise, so KEY, SCALE, the lever, the stick and the MIDI never know which grid it is.

:::


## Worked example: inside the module

1. $\text{module}$ — A file with a promise: events() and light().
2. $\text{one section per grid}$ — The matrix section uses keypad; the Pimoroni section uses its library.
3. $\text{same numbering}$ — Every section gives key 0 at the top left.
4. $\text{swap grid} = \text{one word}$ — Grid("matrix") or Grid("pimoroni").

:::keep-together

### The parts

**Match each part of grid.py to its job.**

A. Gives every key that went down or up since last time

B. Turns the Pimoroni library's key numbers into ours

C. Chooses which section of grid.py does the work

D. Lights a pad, or does nothing on plain buttons

{{columns 60% 40%}}

{{rows 1}}

| Part | Letter |
|---|---|
| `Grid("pimoroni")` | |
| `events()` | |
| `light(k, colour)` | |
| `_ours(n)` | |

:::


:::teacher-note

**Answer:** Grid("pimoroni") → C. Chooses which section of grid.py does the work; events() → A. Gives every key that went down or up since last time; light(k, colour) → D. Lights a pad, or does nothing on plain buttons; _ours(n) → B. Turns the Pimoroni library's key numbers into ours

Two promises (events and light), a way to choose the section, and a helper that keeps the numbering the same on every grid.

:::


:::keep-together

### Key numbers

**Pimoroni's library calls the bottom-left pad 0 and counts up each column. grid.py turns its number n into ours with (3 − n % 4) × 4 + n // 4. What is Pimoroni's pad 3 (the top of the first column) in our numbering?**

Answer: {{field-15}}

:::


:::teacher-note

**Answer:** 0

n % 4 = 3, so the row is 3 − 3 = 0; n // 4 = 0, so the column is 0. Key 0: the top left, as in every grid.

:::


:::keep-together

### Find the mistake

**Sam's instrument stops with an error as soon as a pad is pressed. Click the line where Sam's mistake is.**

```
 1  while True:
 2      for k in keys.events():
 3          note = KEY + SCALE[k]
 4          midi.send(NoteOn(note, 100))
```

Line: {{field-15}}

Why is it wrong?

{{lines-2}}

:::


:::teacher-note

**Answer:** line 2

Line 2: events() gives pairs, (key, pressed), not just the key. Sam's k is a pair, so SCALE[k] fails, and even fixed, Sam would send a note on for every release too. Write for k, pressed in keys.events(): and check pressed.

:::


:::typical

## Vary: the loop, with the module


Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

:::


:::typical

## On your Pico: swap the grid


**Copy the module.** `grid.py` (save it on CIRCUITPY, beside `code.py`). For the Pimoroni base, also copy into `lib` the `pmk` folder from Pimoroni's pmk-circuitpython library and `adafruit_dotstar.mpy` from Adafruit's library bundle.

**Play it.** The instrument, using the module (`code.py`):

To add the lever and the stick, copy those parts across from your lesson 6 program: they don't touch the grid.

**No Pico?.** The board opens a pretend Pico with the keypad on these pins, running the instrument, with `grid.py` beside it on its drive. `KIND = "matrix"` is the only grid it has: the light-up grids need a real Pico.

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

:::


## Keeping the promise


:::keep-together

### A new grid

**A NeoTrellis grid arrives: a third way of finding keys. What do you change?**

☐ Add a NeoTrellis section to grid.py

☐ Change KEY and SCALE

☐ Nothing: grid.py already knows it

☐ Rewrite code.py for the NeoTrellis

:::


:::teacher-note

**Answer:** Add a NeoTrellis section to grid.py

A new section keeps the same promise in a new way: events() and light(). Every instrument that uses grid.py works with it at once.

:::


:::keep-together

### Lights on buttons

**Why does light() do nothing on a plain keypad, instead of stopping with an error?**

☐ So the same program runs on every grid

☐ Errors can't happen in a module

☐ Plain keypads have hidden lights

☐ It's a mistake in grid.py

:::


:::teacher-note

**Answer:** So the same program runs on every grid

If light() failed on buttons, every program would need an if for each grid, and the promise would be broken.

:::


## Make: tutorial mode

A starting point (it plays Twinkle, Twinkle: C C G G A A G in the scale above):

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

## Exit ticket

:::keep-together

**What does grid.py promise, and why does code.py stay the same when the grid changes?**

{{lines-3}}

:::


:::teacher-note

**Answer:** events() (keys that went down or up) and light() (light a pad). code.py only uses those, so it doesn't depend on how a grid finds its keys.

:::

