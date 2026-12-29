---
title: "Keys to notes"
subtitle: "Build an instrument · Play it · Lesson 5"
---

# Keys to notes

**Name:** {{field-24}} **Date:** {{field-15}} **Class:** {{field-15}}

> **Key question:** Notes 60 to 75 in a row include every black key, so most tunes need awkward jumps. Real instruments are laid out for music: a harp has only the notes of one scale, and a lever when it needs another. Do the same with one list and one number.


:::teacher-note

**In one sentence:** Students turn key numbers into notes with a list (a scale as steps up from a starting note), change key by changing one number (KEY), add a sharp lever on the joystick's press, find a note off that recalculates the note and so misses it, fix it by remembering each key's note, and choose a scale for a player.

**Students should be able to say:** I can use a list to turn key numbers into notes. I can change the key of an instrument with one number. I can explain why the program remembers each key's note.

**Width:** the unmarked parts are the floor every student does (predict, run, investigate and make). Typical adds the modify practice; wider adds the real-world contexts. They add contexts, not difficulty. Students work in the online tutorial alongside this sheet.

:::


## Predict


:::keep-together

**KEY is 60 and you play a tune. You change KEY to 67 and play the same keys. What do you hear?**

☐ The same tune, lower

☐ A different tune

☐ The same tune, higher

☐ Only the first note changes

My prediction, and why:

{{lines-3}}

:::


:::teacher-note

**What happens:** The same tune, 7 notes higher. Every note is KEY + its step, so every note moved up by 7: the tune now starts on G.

:::


## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Worked example: list, key, lever

1. $\text{note} = \text{KEY} + \text{SCALE}[k]$ — The list gives the step; KEY moves them all.
2. $\text{KEY} = 62, \ k = 4: \ 62 + 7 = 69$ — SCALE[4] is 7.
3. $\text{lever held: } 69 + 1 = 70$ — One note higher.
4. $\text{note off: playing}[k]$ — Stop the note the key started, not a new calculation.

:::keep-together

### One key

**KEY = 60. SCALE[4] is 7. Which note does key 4 play?**

Answer: {{field-15}}

:::


:::teacher-note

**Answer:** 67

60 + 7 = 67, G.

:::


:::keep-together

### Key and lever

**KEY = 62 (D). Key 4 with the lever held. Which note?**

Answer: {{field-15}}

:::


:::teacher-note

**Answer:** 70

62 + 7 + 1 = 70.

:::


:::keep-together

### Find the mistake

**Sam's notes sometimes never stop: it happens when Sam lets go of the lever before the key. Click the line that goes wrong.**

```
 1  while True:
 2      event = keys.events.get()
 3      if event:
 4          k = event.key_number
 5          sharp = 0 if lever.value else 1
 6          if event.pressed:
 7              midi.send(NoteOn(KEY + SCALE[k] + sharp, 100))
 8          else:
 9              midi.send(NoteOff(KEY + SCALE[k] + sharp, 0))
```

Line: {{field-15}}

Why is it wrong?

{{lines-2}}

:::


:::teacher-note

**Answer:** line 9

Line 9 works the note out again, with the lever as it is now. If the lever was let go first, it names a note one lower than the one playing, so the real note never stops. Remember the note each key started (playing[k]) and stop that one.

:::


:::typical

## Vary: remember what each key started


**Order the loop.** 

**Change key.** 

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

:::


:::typical

## On your Pico: your scale


**Wire the lever.** ![Wiring: the keypad as before, plus two wires from the joystick module: SW to pin 21 (GP16) and GND to pin 23.](wiring-lever.svg)

The scale program:

**Play it.** 

**No Pico?.** The board opens a pretend Pico with the keypad and the lever (Press, GP16) on these pins, running the scale program.

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

:::


## Other scales


:::keep-together

### A minor scale

**A minor scale is SCALE = [0, 2, 3, 5, 7, 8, 10, 12]. With KEY = 57 (A), which note does SCALE[2] give?**

Answer: {{field-15}}

:::


:::teacher-note

**Answer:** 60

57 + 3 = 60. A minor's third note is C.

:::


:::keep-together

### Who is it for?

**A pentatonic scale has five notes an octave: 0, 2, 4, 7, 9. Any of its notes sound fine together. Who might it suit best?**

☐ A pianist who wants every note

☐ A young child who presses keys at random

☐ Someone who plays only sharps

☐ Nobody: five notes is too few

:::


:::teacher-note

**Answer:** A young child who presses keys at random

With no 'wrong' notes, random presses still sound musical. The scale is a design choice for a player.

:::


## Make: a scale for a player


Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

## Exit ticket

:::keep-together

**KEY = 65 and SCALE[3] = 5. Which note does key 3 play, and with the lever held?**

{{lines-3}}

:::


:::teacher-note

**Answer:** 70, and 71 with the lever.

:::

