---
marp: true
theme: default
html: true
---

# Sixteen keys on eight wires

Build an instrument · Play it

<!-- Speaker note: Students learn how a 4×4 keypad uses 8 wires for 16 keys (rows and columns, scanned one row at a time), number the keys row by row (key = row × 4 + column), play a pretend keypad on the midi board, find a program that sends note on for every event, order the event loop, wire a real keypad, and meet ghost keys. About 50 minutes (Predict 3 min · Try 7 min · Worked example 10 min · Vary 7 min · On your Pico 15 min · Practise and Make 8 min). Sources: CircuitPython keypad module (KeyMatrix, events), https://docs.circuitpython.org/en/latest/shared-bindings/keypad/ (checked 10 December 2026). -->

---

## Today

- I can explain how 8 wires can read 16 keys.
- I can work out a key's number from its row and column.
- I can use key events to send note on and note off.

<!-- Speaker note: Before class: Kit: a 4×4 keypad with 8 pins: either a button-matrix module (16 tactile buttons on a small board, pins labelled; about $3, and clickier, which suits an instrument) or a membrane keypad (flat, with a ribbon). Both are the same rows-and-columns matrix and work with the same code. Plus the Pico and 8 jumper wires (female–female for a module's header pins; male–female for most membrane ribbons, so check). Take the lesson 2 button off GP2 first; the joystick (lesson 6) stays on GP26, GP27 and GP16. Pin order varies between keypads. Most have rows on the first four pins, but run the key-finder program first: if key 0 isn't top left, swap the row and column lists in the code, or turn the connector round. CircuitPython's keypad module is built in (no library to copy); it scans in the background and debounces for you. Cheap keypads of both kinds have no diodes, so three keys held at the corners of a rectangle make a ghost fourth key. Without a Pico, the No Pico? task opens the Pico simulator above the board with the keypad on GP2–GP9 and the notes program; the key-finder can be pasted in and its numbers read in the serial console. Wiring the keypad can't be practised there. Teacher: Worked example: say the sums aloud, row first. Teacher: On your Pico: key-finder first, notes second. A swapped connector is the common fault. -->

---

## Why it matters

> Sixteen buttons, one pin each, would use most of the Pico's pins and a tangle of wires. A keypad does it with eight. How can eight wires tell sixteen keys apart?

<!-- Speaker note: Inside a **4×4 keypad**, four wires run across (the **rows**) and four run down (the **columns**). Each key sits where a row crosses a column. Pressing it joins that row to that column. To find a pressed key, the Pico switches on one row at a time and reads all four columns. A column that answers is joined to that row, which gives the key. It checks every row hundreds of times a second, so it never misses a press. This is called **scanning** a **key matrix**. CircuitPython's `keypad` module does the scanning for you. It numbers the keys **0 to 15**, row by row, and gives you **events**: one when a key goes down (`pressed`) and one when it comes up. | | col 0 | col 1 | col 2 | col 3 | |---|---|---|---|---| | **row 0** | 0 | 1 | 2 | 3 | | **row 1** | 4 | 5 | 6 | 7 | | **row 2** | 8 | 9 | 10 | 11 | | **row 3** | 12 | 13 | 14 | 15 | -->

---

<span style="background:#dbeafe; color:#1a1a1a; border:1.5px solid #3b82f6; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">💬 Discussion</span>

## Predict

**A 4×4 keypad has 16 keys. How many wires does it need to the Pico?**

- 4
- 8
- 16
- 17

<!-- Speaker note: What happens: 8: four rows and four columns. Each key is found by which row and which column it joins. Take two or three predictions before anyone runs it. -->

<!-- Speaker note: Teacher: most say 16. Ask how many keys share each wire. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

{{embed: https://tutorials.learningwaypoints.com/_playground-board/index.html?id=deck%2Fengineering%2Finstrument%2Fsixteen-keys%2Fstep-2&code=widget%3A+midi%0Atools%3A+sound%2C+pretend%0Apretend%3A+keypad%0Akeys%3A+C4-C6%0A&fresh=1}}

[Open this step in the tutorial](https://tutorials.learningwaypoints.com/engineering/instrument/sixteen-keys/?full=step-2#step-2)

<!-- Speaker note:  -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 25px; }</style>

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## What happened?

* 8: four rows and four columns. Each key is found by which row and which column it joins.

<!-- Speaker note: Reveal after running. Ask who predicted it, and what made them think so. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Key number

**Row 3, column 2 (counting from 0). Which key number?**

* Answer: 14

<!-- Speaker note: 3 × 4 + 2 = 14. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## A bigger grid

**An 8×8 grid of keys (a big launchpad). How many wires does it need?**

* Answer: 16

<!-- Speaker note: 8 rows + 8 columns = 16 wires for 64 keys. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Find the mistake

**Sam's keypad plays each note twice, and the notes never stop. Click the line that goes wrong.**

```
 1  while True:
 2      event = keys.events.get()
 3      if event:
 4          note = 60 + event.key_number
 5          midi.send(NoteOn(note, 100))
```

* Answer: line 5

<!-- Speaker note: Line 5: every event sends a note on, including the one when a key comes up. Check event.pressed: note on when it is pressed, note off when it isn't. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Vary: events to notes



- **Order the loop:** 
- **No was_up:** 

<!-- Speaker note: What this step is for: Ordering the loop shows why events make this easier than the single button: each press and each release arrives once, so no was_up is needed. For students who need more support: A printed 4×4 table with key numbers, row and column labels, to keep beside the keypad. For early finishers: Light the Pico's onboard LED while any key is held (count the keys held: add 1 on press, take 1 on release). The hard part, on purpose: Counting from 0 trips students up: row 2 is the third row. Keep the table on the board, and have them say the sum aloud (2 × 4 + 1). When students get stuck: The keys come out in the wrong order. Ask: Which key gives key 0? Fix: Swap row_pins and column_pins, or turn the connector round. / Notes never stop. Ask: What does the program send when a key comes up? Fix: Check event.pressed: note off when it is False. / One row or column does nothing. Ask: Which wire goes to that row's pin? Fix: Reseat that jumper; check it is on the right GP pin by its printed label. / Pressing one key fires all four notes in its column. Ask: Did one of the row wires land on a GND pin? Fix: Skip the GND pins sitting between GPIOs (pin 8 sits between GP5 and GP6; pin 18 sits between GP13 and GP14). -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## On your Pico: wire the keypad



- **Find the keys:** ![Wiring: the keypad's 8 pins joined to the Pico's pins 4 to 7 (GP2 to GP5, the rows) and 9 to 12 (GP6 to GP9, the columns). Pin 8 is GND and is skipped.](wirin
- **Play it:** The notes program:
- **No Pico?:** The board opens a pretend Pico with the keypad on these pins, running the notes program. To try the key-finder there, paste it in and press Run: the key numbers

[Open this step](https://tutorials.learningwaypoints.com/engineering/instrument/sixteen-keys/?full=step-5#step-5)

<!-- Speaker note: What this step is for: Wiring a real keypad and checking its key numbers first catches a reversed connector before any notes are involved. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Ghost keys

**You hold keys 0, 1 and 4 together (three corners of a square). The Pico also reports key 5, which you aren't touching. Why?**

- Key 5 is broken and stuck down
- Four keys is the most it reads
- The held keys join row 1 to column 1
- The keypad module counts wrong

* Answer: The held keys join row 1 to column 1

<!-- Speaker note: Current flows round through the three held keys: keys 0, 1 and 4 join row 1 to column 1 round a loop, exactly as key 5 would. This is called a ghost key. Keypads made for chords put a diode on each key to stop it; cheap ones don't, so avoid that pattern in your instrument. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## A bigger pad

**A 5×5 grid of pads. How many keys does it have?**

* Answer: 25

<!-- Speaker note: 5 × 5 = 25 keys, from 10 wires. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Make: plan the keys



<!-- Speaker note: What this step is for: Choosing what each key does for a particular player applies the numbering to a design decision. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Exit ticket

**How many wires does a 4×4 keypad need, and which key number is row 1, column 3 (counting from 0)?**

* 8 wires (4 rows + 4 columns); key 1 × 4 + 3 = 7.

<!-- Speaker note: Students answer on paper or a mini whiteboard before the reveal. Anyone who cannot answer needs the main idea again next lesson. Where this leads: Next: Keys to notes (a scale, a key to play in, and a sharp lever). Digital systems › Inside a computer: a computer keyboard is a key matrix too. -->
