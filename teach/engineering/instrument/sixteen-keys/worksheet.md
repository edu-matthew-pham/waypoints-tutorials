---
title: "Sixteen keys on eight wires"
subtitle: "Build an instrument · Play it · Lesson 4"
---

# Sixteen keys on eight wires

**Name:** {{field-24}} **Date:** {{field-15}} **Class:** {{field-15}}

> **Key question:** Sixteen buttons, one pin each, would use most of the Pico's pins and a tangle of wires. A keypad does it with eight. How can eight wires tell sixteen keys apart?


:::teacher-note

**In one sentence:** Students learn how a 4×4 keypad uses 8 wires for 16 keys (rows and columns, scanned one row at a time), number the keys row by row (key = row × 4 + column), play a pretend keypad on the midi board, find a program that sends note on for every event, order the event loop, wire a real keypad, and meet ghost keys.

**Students should be able to say:** I can explain how 8 wires can read 16 keys. I can work out a key's number from its row and column. I can use key events to send note on and note off.

**Width:** the unmarked parts are the floor every student does (predict, run, investigate and make). Typical adds the modify practice; wider adds the real-world contexts. They add contexts, not difficulty. Students work in the online tutorial alongside this sheet.

:::


## Predict


:::keep-together

**A 4×4 keypad has 16 keys. How many wires does it need to the Pico?**

☐ 4

☐ 8

☐ 16

☐ 17

My prediction, and why:

{{lines-3}}

:::


:::teacher-note

**What happens:** 8: four rows and four columns. Each key is found by which row and which column it joins.

:::


## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Worked example: row and column to key

1. $\text{key} = \text{row} \times 4 + \text{column}$ — Counting from 0, row by row.
2. $\text{row 2, column 1} = 2 \times 4 + 1 = 9$ — The table agrees.
3. $\text{wires} = \text{rows} + \text{columns} = 8$ — Keys share the wires.

:::keep-together

### Key number

**Row 3, column 2 (counting from 0). Which key number?**

Answer: {{field-15}}

:::


:::teacher-note

**Answer:** 14

3 × 4 + 2 = 14.

:::


:::keep-together

### A bigger grid

**An 8×8 grid of keys (a big launchpad). How many wires does it need?**

Answer: {{field-15}}

:::


:::teacher-note

**Answer:** 16

8 rows + 8 columns = 16 wires for 64 keys.

:::


:::keep-together

### Find the mistake

**Sam's keypad plays each note twice, and the notes never stop. Click the line that goes wrong.**

```
 1  while True:
 2      event = keys.events.get()
 3      if event:
 4          note = 60 + event.key_number
 5          midi.send(NoteOn(note, 100))
```

Line: {{field-15}}

Why is it wrong?

{{lines-2}}

:::


:::teacher-note

**Answer:** line 5

Line 5: every event sends a note on, including the one when a key comes up. Check event.pressed: note on when it is pressed, note off when it isn't.

:::


:::typical

## Vary: events to notes


**Order the loop.** 

**No was_up.** 

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

:::


:::typical

## On your Pico: wire the keypad


**Find the keys.** ![Wiring: the keypad's 8 pins joined to the Pico's pins 4 to 7 (GP2 to GP5, the rows) and 9 to 12 (GP6 to GP9, the columns). Pin 8 is GND and is skipped.](wiring-keypad.svg)

The key-finder program (prints each key's number):

If the numbers come out in the wrong order, the rows and columns are swapped (swap the two lists) or the connector is the other way round. Button-matrix modules print the pin names on the board; many membrane keypads have rows on their first four pins, but not all.

**Play it.** The notes program:

**No Pico?.** The board opens a pretend Pico with the keypad on these pins, running the notes program. To try the key-finder there, paste it in and press Run: the key numbers appear in its serial console.

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

:::


## Chords and ghosts


:::keep-together

### Ghost keys

**You hold keys 0, 1 and 4 together (three corners of a square). The Pico also reports key 5, which you aren't touching. Why?**

☐ Key 5 is broken and stuck down

☐ Four keys is the most it reads

☐ The held keys join row 1 to column 1

☐ The keypad module counts wrong

:::


:::teacher-note

**Answer:** The held keys join row 1 to column 1

Current flows round through the three held keys: keys 0, 1 and 4 join row 1 to column 1 round a loop, exactly as key 5 would. This is called a ghost key. Keypads made for chords put a diode on each key to stop it; cheap ones don't, so avoid that pattern in your instrument.

:::


:::keep-together

### A bigger pad

**A 5×5 grid of pads. How many keys does it have?**

Answer: {{field-15}}

:::


:::teacher-note

**Answer:** 25

5 × 5 = 25 keys, from 10 wires.

:::


## Make: plan the keys


Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

## Exit ticket

:::keep-together

**How many wires does a 4×4 keypad need, and which key number is row 1, column 3 (counting from 0)?**

{{lines-3}}

:::


:::teacher-note

**Answer:** 8 wires (4 rows + 4 columns); key 1 × 4 + 3 = 7.

:::

