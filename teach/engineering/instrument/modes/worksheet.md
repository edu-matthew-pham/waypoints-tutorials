---
title: "Modes: an instrument that remembers"
subtitle: "Build an instrument · Make it smart · Lesson 9"
---

# Modes: an instrument that remembers

**Name:** {{field-24}} **Date:** {{field-15}} **Class:** {{field-15}}

> **Key question:** Real instruments do more than one thing with the same buttons: hold Shift, and every key means something else. Your challenge instrument needs a feature like that. Every one of them starts the same way: the instrument has to remember what it's doing.


:::teacher-note

**In one sentence:** Students learn modes (a state machine) before the challenge's software feature. A variable remembers the instrument's mode; the mode decides what a press means. They predict a note after a run of presses, read a state diagram, trace the mode and KEY, find a mode switch that fires on release too, order the loop, add a key-choosing mode to their own instrument, and draw the state diagram for their challenge feature.

**Students should be able to say:** I can explain a mode as something the program remembers that changes what an input means. I can draw a state diagram with modes, events and transitions. I can add a mode to my instrument and show the player which mode it is in.

**Width:** the unmarked parts are the floor every student does (predict, run, investigate and make). Typical adds the modify practice; wider adds the real-world contexts. They add contexts, not difficulty. Students work in the online tutorial alongside this sheet.

:::


## Predict


:::keep-together

**KEY starts at 60 (pad 0 plays C, 60). You press the mode pad, then pad 7, then pad 0. What does that last press of pad 0 play?**

☐ 67: pad 7 plays G

☐ Nothing: the instrument is still choosing a key

☐ 60: pad 0 always plays middle C

☐ 55: pad 7 set KEY to 48 + 7, and pad 0 plays KEY

My prediction, and why:

{{lines-3}}

:::


:::teacher-note

**What happens:** 55. The mode pad switched to key mode, so pad 7 didn't play: it set KEY to 48 + 7 = 55 and switched back to play mode. Pad 0 then plays KEY + 0 = 55, a G below middle C.

:::


## Worked example: modes on paper first


:::keep-together

![Two boxes. Play: pads play notes. Choose key: next pad sets KEY. An arrow from Play to Choose key labelled press the mode pad. Two arrows back from Choose key to Play, labelled press a pad and mode pad again.](https://tutorials.learningwaypoints.com/_pictures/diagrams/engineering/instrument/modes/step-2.svg?v=fd3f4601810e98d3)

*The instrument's two modes*

:::


:::keep-together

### Modes, events and arrows

**Match each word to its part of the state diagram.**

A. Something that happens: a pad goes down or up

B. Where the program remembers its mode

C. A box: what the instrument is doing now

D. An arrow: an event that changes the mode

{{columns 60% 40%}}

{{rows 1}}

| Part | Letter |
|---|---|
| `Mode (state)` | |
| `Event` | |
| `Transition` | |
| `mode = "play"` | |

:::


:::teacher-note

**Answer:** Mode (state) → C. A box: what the instrument is doing now; Event → A. Something that happens: a pad goes down or up; Transition → D. An arrow: an event that changes the mode; mode = "play" → B. Where the program remembers its mode

Boxes are modes, arrows are transitions, and each arrow is labelled with the event that causes it.

:::


:::keep-together

### Trace it

**KEY starts at 60 and mode at play. Fill in the mode and KEY after each press (pads only: ignore the releases).**

{{rows 1}}

| press | mode after | KEY after |
|---|---|---|
| pad 2 | play | 60 |
| mode pad |   |   |
| pad 4 |   |   |
| pad 0 |   |   |

:::


:::teacher-note

**Answer:** key, 60, play, 52, play, 52

The mode pad only changes the mode. In key mode, pad 4 sets KEY to 48 + 4 = 52 and goes back to play. Pad 0 then plays 52.

:::


:::keep-together

### Find the mistake

**Sam's mode pad never seems to work: pressing it and then a pad just plays a note. Click the first line that goes wrong.**

```
 1  while True:
 2      event = keys.events.get()
 3      if event:
 4          k = event.key_number
 5          if k == MODE_PAD:
 6              mode = "key" if mode == "play" else "play"
 7          elif mode == "play":
 8              if event.pressed:
 9                  playing[k] = KEY + SCALE[k]
10                  midi.send(NoteOn(playing[k], 100))
11              elif k in playing:
12                  midi.send(NoteOff(playing.pop(k), 0))
13          elif mode == "key":
14              KEY = 48 + k
15              mode = "play"
```

Line: {{field-15}}

Why is it wrong?

{{lines-2}}

:::


:::teacher-note

**Answer:** line 6

Line 6 switches mode on every event of the mode pad, its release too. The press switches to key mode, and letting go switches straight back to play, so the next pad just plays a note. Only switch on event.pressed.

:::


:::typical

## Vary: order the loop


Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

:::


:::typical

## On your Pico: two modes

Add these two lines before the loop:

then use this loop (add your lever and stick code back inside `if mode == "play":`):

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

:::


## Design before code


:::keep-together

### A looper's arrows

**A looper has three modes: waiting, recording and looping. Which event should move it from recording to looping?**

☐ Nothing: it moves on by itself

☐ Releasing any pad

☐ Any pad going down

☐ Pressing the record pad again

:::


:::teacher-note

**Answer:** Pressing the record pad again

A transition should come from an event the player chooses on purpose, not from the notes they are playing.

:::


:::keep-together

### Show the mode

**Your player can't see which mode the instrument is in. What would help most?**

☐ Print the mode in the serial monitor

☐ Use more modes

☐ Hide the mode pad

☐ Show the mode: a light, a sound or a different note

:::


:::teacher-note

**Answer:** Show the mode: a light, a sound or a different note

A mode the player can't see is a trap. Light the mode pad, play a short sound, or change a pad's colour on a light-up grid.

:::


## Make: draw your feature's modes


Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

## Exit ticket

:::keep-together

**In a mode program, why must the mode pad switch only on a press?**

{{lines-3}}

:::


:::teacher-note

**Answer:** A release is an event too; switching on both would switch mode twice, or let the release count as the next pad.

:::

