---
title: "Notes are numbers"
subtitle: "Build an instrument · Getting started · Lesson 3"
---

# Notes are numbers

**Name:** {{field-24}} **Date:** {{field-15}} **Class:** {{field-15}}

> **Key question:** Your Pico can't make much sound by itself, but every music app on your laptop can. Teach the Pico to speak MIDI, the language music gear has used since 1983, and any of them will play your instrument.


:::teacher-note

**In one sentence:** Students learn that MIDI sends instructions as numbers (note on 144, note 60, velocity 100; note off 128), not sound. They press the pretend Pico on the midi board and read each message, count note numbers (one per key, 12 an octave), find a note off that names the wrong note, order the loop that turns a press into note on and note off, and send middle C from a real Pico.

**Students should be able to say:** I can explain that MIDI sends instructions as numbers, and the receiver makes the sound. I can work out a note's number from middle C (60). I can explain why every note on needs a matching note off.

**Width:** the unmarked parts are the floor every student does (predict, run, investigate and make). Typical adds the modify practice; wider adds the real-world contexts. They add contexts, not difficulty. Students work in the online tutorial alongside this sheet.

:::


## Predict


:::keep-together

**You press a key on a MIDI keyboard plugged into a laptop, and the laptop plays a piano sound. What went down the USB cable?**

☐ An electrical signal shaped like the sound wave

☐ A recording of a piano note

☐ Nothing: the keyboard plays the sound itself

☐ A few numbers: note on, which note, how hard

My prediction, and why:

{{lines-3}}

:::


:::teacher-note

**What happens:** A few numbers: 144 60 100 for middle C. The laptop's app turned that into a piano sound. A different app could turn the same numbers into a trumpet.

:::


## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Worked example: counting keys

1. $\text{middle C} = 60$ — The starting point.
2. $\text{each key} = +1$ — White and black keys both count.
3. $\text{octave} = +12$ — The same note name, higher.
4. $\text{G4} = 60 + 7 = 67$ — Count the keys up from C.

:::keep-together

### Key numbers

**G4 is 7 keys above middle C (60). What is its note number?**

Answer: {{field-15}}

:::


:::teacher-note

**Answer:** 67

60 + 7 = 67.

:::


:::keep-together

### An octave up

**A4 is note 69 (the A an orchestra tunes to). What is A5, an octave higher?**

Answer: {{field-15}}

:::


:::teacher-note

**Answer:** 81

An octave is 12 keys: 69 + 12 = 81.

:::


:::keep-together

### Find the mistake

**Sam's button plays middle C, but the note never stops, even after letting go. Click the line that goes wrong.**

```
 1  while True:
 2      up = button.value
 3      if was_up and not up:
 4          midi.send(NoteOn(60, 100))
 5      if up and not was_up:
 6          midi.send(NoteOff(62, 0))
 7      was_up = up
```

Line: {{field-15}}

Why is it wrong?

{{lines-2}}

:::


:::teacher-note

**Answer:** line 6

Line 6: note off must name the note it stops. NoteOff(62, 0) stops note 62, which was never playing, so 60 keeps sounding. MIDI never stops a note by itself: it waits for 128 60 0.

:::


:::typical

## Vary: the code that sends it


**Order the loop.** 

**Why remember?.** 

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

:::


:::typical

## On your Pico: play middle C


**Copy the library.** ![Wiring: the button from lesson 2, joined to pin 4 (GP2) and pin 3 (GND).](wiring-button.svg)

The one-note program, to save as code.py:

**Press it.** No Pico? In Wokwi, run the same code on a CircuitPython Pico with a pushbutton on GP2, but add `print("note on 60")` beside each `midi.send`: Wokwi's MIDI does not reach this board, so read the notes in its serial monitor instead.

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

:::


## Instructions or sound?


:::keep-together

### Which is smaller?

**A 30-second piece is saved two ways: as a sound recording and as a MIDI file. Which is smaller, and why?**

☐ The MIDI file, because it is compressed

☐ They're the same: both hold the music

☐ The MIDI file: a few numbers per note

☐ The recording: sound is simpler than notes

:::


:::teacher-note

**Answer:** The MIDI file: a few numbers per note

A recording stores the wave (tens of thousands of samples a second). MIDI stores a few numbers per note: like a list of shapes versus a grid of pixels.

:::


:::keep-together

### Change the instrument

**You open your MIDI file in a music app and change the instrument from piano to violin. Why can't you do that to a sound recording?**

☐ You can: it works the same for both

☐ The recording holds the sound, not the notes

☐ Recordings can't be opened in music apps

☐ A violin sound can't be made from MIDI

:::


:::teacher-note

**Answer:** The recording holds the sound, not the notes

A recording has already chosen the piano sound, so there are no notes to give to another instrument. MIDI says which notes, when, how hard; the app chooses the sound.

:::


## Make: your own note


**Which number?.** 

**Change it.** 

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

## Exit ticket

:::keep-together

**What does the MIDI message 144 67 100 mean, and what stops it?**

{{lines-3}}

:::


:::teacher-note

**Answer:** Note on, note 67 (G above middle C), velocity 100. A note off for the same note: 128 67 0.

:::

