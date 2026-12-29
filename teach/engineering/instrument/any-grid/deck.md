---
marp: true
theme: default
html: true
---

# One program, any grid

Build an instrument · Play it

<!-- Speaker note: An optional lesson after Add expression. Students move "which key was pressed" into a module, grid.py, which promises events() and light() and keeps that promise for a cheap keypad (keypad.KeyMatrix) and a light-up Pimoroni Pico RGB Keypad Base (Pimoroni's PMK library). They predict what a new grid changes, match the module's parts, convert the Pimoroni library's key numbers to ours, find a loop that forgets events() gives pairs, run one program on either grid by changing one word, and make a tutorial mode that lights the next key of a tune. About 45 minutes (Predict 3 min · Worked example 10 min · Vary 5 min · On your Pico 12 min · Practise 5 min · Make 10 min). Sources: Pimoroni: pmk-circuitpython (Pico RGB Keypad Base), https://github.com/pimoroni/pmk-circuitpython (checked 10 December 2026); CircuitPython keypad module, https://docs.circuitpython.org/en/latest/shared-bindings/keypad/ (checked 10 December 2026). -->

---

## Today

- I can explain what a module promises and why the rest of a program doesn't need to change.
- I can use one program with different grids by changing one word.
- I can use a module's light() to guide a player through a tune.

<!-- Speaker note: Before class: Optional. Needs lesson 4's keypad, and ideally one light-up grid to swap in. Tested on 11 Dec 2026 with a Pico W on a Pimoroni Pico RGB Keypad Base (about $45 at Little Bird): grid.py's numbering and lights were right, the tutorial mode worked, and the grid played the course playground's board over USB MIDI. The keypad (matrix) section repeats lesson 4's code but was not yet run through grid.py on hardware. For the Pimoroni base, copy into lib: the pmk folder (github.com/pimoroni/pmk-circuitpython, inside its lib folder) and adafruit_dotstar.mpy from the CircuitPython library bundle matching the Pico's CircuitPython version. The base holds the Pico, so it can't sit on the Maker Pi Pico base at the same time; the joystick pins (GP16, GP26, GP27) are free. A NeoTrellis 4×4 would need its own section (not written yet); it can work alongside the Maker base. Kit plan: cheap button modules for everyone, a few light-up grids for showcase builds. Links: Python functions and events › Modules. Without a Pico, the No Pico? task opens the Pico simulator with grid.py already on its drive and the keypad on GP2–GP9. Only KIND = "matrix" works there: the NeoTrellis and Pimoroni grids need the real hardware. Teacher: Worked example: walk the number conversion with a pad pressed on the Pimoroni base. -->

---

## Why it matters

> A light-up rubber grid feels like a real instrument, but it talks to the Pico in a completely different way from your keypad. Do you have to rewrite your instrument? Not if one small file does the talking.

<!-- Speaker note: Your lesson 6 program does two jobs. One is **finding which key was pressed**: rows and columns, `keypad.KeyMatrix`. The other is **everything else**: which note, the lever, the stick, MIDI. A light-up rubber grid, such as the **Pimoroni Pico RGB Keypad Base** or a **NeoTrellis**, finds its keys in a completely different way, over two wires with its own library. But the second job doesn't care *how* a key was found, only *which* key. So put the first job in a **module**, a file of its own called `grid.py`, and make it a promise: ```python from grid import Grid keys = Grid("matrix") # or Grid("pimoroni") for k, pressed in keys.events(): # every key that went down (True) or up (False) ... keys.light(k, (0, 80, 255)) # light a pad; does nothing on plain buttons ``` Inside `grid.py` there is one section for each kind of grid. Each one keeps the same promise, the same `events()` and `light()`, in its own way. Changing grid is one word. -->

---

<span style="background:#dbeafe; color:#1a1a1a; border:1.5px solid #3b82f6; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">💬 Discussion</span>

## Predict

**You swap your keypad for a Pimoroni light-up grid, which is read in a completely different way. Using grid.py, which part of your instrument has to change?**

- The MIDI messages
- One word: Grid("matrix") becomes Grid("pimoroni")
- The whole program
- KEY and SCALE

<!-- Speaker note: What happens: One word. grid.py does the key-finding for both grids and keeps the same promise, so KEY, SCALE, the lever, the stick and the MIDI never know which grid it is. Take two or three predictions before anyone runs it. -->

<!-- Speaker note: Teacher: show the two grids; ask what students expect to rewrite. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## What happened?

* One word. grid.py does the key-finding for both grids and keeps the same promise, so KEY, SCALE, the lever, the stick and the MIDI never know which grid it is.

<!-- Speaker note: Reveal after running. Ask who predicted it, and what made them think so. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## The parts

**Match each part of grid.py to its job.**

| | |
|---|---|
| `Grid("pimoroni")` | A. Gives every key that went down or up since last time |
| `events()` | B. Turns the Pimoroni library's key numbers into ours |
| `light(k, colour)` | C. Chooses which section of grid.py does the work |
| `_ours(n)` | D. Lights a pad, or does nothing on plain buttons |

* Answer: Grid("pimoroni") → C. Chooses which section of grid.py does the work; events() → A. Gives every key that went down or up since last time; light(k, colour) → D. Lights a pad, or does nothing on plain buttons; _ours(n) → B. Turns the Pimoroni library's key numbers into ours

<!-- Speaker note: Two promises (events and light), a way to choose the section, and a helper that keeps the numbering the same on every grid. -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 17px; }</style>

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Key numbers

**Pimoroni's library calls the bottom-left pad 0 and counts up each column. grid.py turns its number n into ours with (3 − n % 4) × 4 + n // 4. What is Pimoroni's pad 3 (the top of the first column) in our numbering?**

* Answer: 0

<!-- Speaker note: n % 4 = 3, so the row is 3 − 3 = 0; n // 4 = 0, so the column is 0. Key 0: the top left, as in every grid. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Find the mistake

**Sam's instrument stops with an error as soon as a pad is pressed. Click the line where Sam's mistake is.**

```
 1  while True:
 2      for k in keys.events():
 3          note = KEY + SCALE[k]
 4          midi.send(NoteOn(note, 100))
```

* Answer: line 2

<!-- Speaker note: Line 2: events() gives pairs, (key, pressed), not just the key. Sam's k is a pair, so SCALE[k] fails, and even fixed, Sam would send a note on for every release too. Write for k, pressed in keys.events(): and check pressed. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Vary: the loop, with the module



<!-- Speaker note: What this step is for: Ordering the instrument loop written against grid.py shows how little is left once the module does the key-finding, and where the lights fit in. For students who need more support: A diagram: code.py on top, the promise (events, light) in the middle, two boxes underneath, one per grid. For early finishers: Write a NeoTrellis section for grid.py from Adafruit's library documentation, keeping the same promise. Or extend the matrix section to 4 × 8 by sharing the rows of two keypads (12 wires, 32 keys). The hard part, on purpose: The idea that code can be the same while the hardware changes is new. Show the two grids side by side with the same code.py, and change only KIND. When students get stuck: ImportError: no module named pmk. Ask: What's in lib on CIRCUITPY? Fix: Copy the pmk folder itself (not the folder around it) into lib, plus adafruit_dotstar. / TypeError when a pad is pressed. Ask: What does events() give each time round? Fix: A pair: write for k, pressed in keys.events():. / The keys come out in a different order. Ask: Is the USB at the top? Fix: Turn the board so it is; the numbering in grid.py assumes that. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## On your Pico: swap the grid



- **Copy the module:** `grid.py` (save it on CIRCUITPY, beside `code.py`). For the Pimoroni base, also copy into `lib` the `pmk` folder from Pimoroni's pmk-circuitpython library and `
- **Play it:** The instrument, using the module (`code.py`): To add the lever and the stick, copy those parts across from your lesson 6 program: they don't touch the grid.
- **No Pico?:** The board opens a pretend Pico with the keypad on these pins, running the instrument, with `grid.py` beside it on its drive. `KIND = "matrix"` is the only grid 

[Open this step](https://tutorials.learningwaypoints.com/engineering/instrument/any-grid/?full=step-4#step-4)

<!-- Speaker note: What this step is for: Running the same program on two grids, changing one word, is the proof that the module keeps its promise. -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 25px; }</style>

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## A new grid

**A NeoTrellis grid arrives: a third way of finding keys. What do you change?**

- Add a NeoTrellis section to grid.py
- Change KEY and SCALE
- Nothing: grid.py already knows it
- Rewrite code.py for the NeoTrellis

* Answer: Add a NeoTrellis section to grid.py

<!-- Speaker note: A new section keeps the same promise in a new way: events() and light(). Every instrument that uses grid.py works with it at once. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Lights on buttons

**Why does light() do nothing on a plain keypad, instead of stopping with an error?**

- So the same program runs on every grid
- Errors can't happen in a module
- Plain keypads have hidden lights
- It's a mistake in grid.py

* Answer: So the same program runs on every grid

<!-- Speaker note: If light() failed on buttons, every program would need an if for each grid, and the promise would be broken. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Make: tutorial mode

A starting point (it plays Twinkle, Twinkle: C C G G A A G in the scale above):

<!-- Speaker note: What this step is for: Lighting the next key of a song, a tutorial mode for a beginner, uses the module's light() for a design purpose: helping the player play a tune they know. -->

<!-- Speaker note: Teacher: pairs pick a tune their player knows and turn it into key numbers first. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Exit ticket

**What does grid.py promise, and why does code.py stay the same when the grid changes?**

* events() (keys that went down or up) and light() (light a pad). code.py only uses those, so it doesn't depend on how a grid finds its keys.

<!-- Speaker note: Students answer on paper or a mini whiteboard before the reveal. Anyone who cannot answer needs the main idea again next lesson. Where this leads: Next: Sound from the Pico (optional), Modes, then the challenge. Tutorial mode is a design option in the challenge. Code: Python functions and events › Modules. -->
