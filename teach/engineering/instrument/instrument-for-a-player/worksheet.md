---
title: "Challenge: an instrument for a player"
subtitle: "Build an instrument · Challenge · Lesson 9"
---

# Challenge: an instrument for a player

**Name:** {{field-24}} **Date:** {{field-15}} **Class:** {{field-15}}

> **Key question:** Most instruments were designed for an imaginary 'average' player. Yours is for one real person: a younger sibling, a friend who can't read music, a drummer who wants a melody, someone who can only use one hand.


:::teacher-note

**In one sentence:** The course challenge. Students design, build and test a digital instrument for one real player (a person they can test it with), with at least one input for notes and one for expression. They sort the brief into criteria and constraints, compare two ideas for their player, build on the Pico, test with the player (time to a known tune, a rating, a recorded 30-second performance) and evaluate against each criterion with one change.

**Students should be able to say:** I can design an instrument for a particular player, starting from what they can do. I can build it with inputs for notes and for expression. I can test it against a brief and change one thing because of the results.

**Width:** the unmarked parts are the floor every student does (predict, run, investigate and make). Typical adds the modify practice; wider adds the real-world contexts. They add contexts, not difficulty. Students work in the online tutorial alongside this sheet.

:::


## Inquire: the brief


:::keep-together

**Sort each line of the brief: a criterion (what it must do, which you can test) or a constraint (a limit you work within)?**

Groups: Criterion, Constraint

- The player plays a tune they know within 5 minutes: {{field-15}}
- A 30-second performance is recorded: {{field-15}}
- The player rates how well it suits them: {{field-15}}
- One Pico, programmed in CircuitPython: {{field-15}}
- At most three analog inputs: {{field-15}}
- Notes go out over USB MIDI: {{field-15}}

:::


:::teacher-note

**Answer:** The player plays a tune they know within 5 minutes → Criterion; A 30-second performance is recorded → Criterion; The player rates how well it suits them → Criterion; One Pico, programmed in CircuitPython → Constraint; At most three analog inputs → Constraint; Notes go out over USB MIDI → Constraint

Criteria are what you test at the end; constraints decide what you can build with.

:::


## Develop: start from the player


:::keep-together

### One player, many designs

**Your player is 6, loves banging on things and can't read music. Which design fits them best?**

☐ 16 small keys in C major, labelled with note names

☐ 4 big pads on a pentatonic scale, and a knob for a wobble

☐ All 16 keys chromatic, with the sharp lever

☐ A joystick only: it bends a single note

:::


:::teacher-note

**Answer:** 4 big pads on a pentatonic scale, and a knob for a wobble

Few, big targets on a scale with no wrong notes, and one thing to twist. The player decided every part of it.

:::


:::keep-together

### Your player, two ideas

**Name your player and what they can and can't easily do. Then sketch two different ideas: how each is played (notes and expression), and which part of the brief each is strongest and weakest on. Say which you'll build, and why.**

Answer: {{field-15}}

:::


:::teacher-note

**Answer:** One way to write it: My player: my grandad, who played harmonica and has stiff fingers. Idea 1: four large arcade buttons in a row, major scale, and blowing into a tube over a sound sensor for loudness. Strongest on playing a known tune quickly (it's like his harmonica); weakest on parts: I'd need a sound sensor I haven't used. Idea 2: the keypad with a pentatonic scale and the joystick for vibrato. Strongest on parts I have; weakest on his fingers: the keys are small. I'll build idea 1, because the 5-minute tune test is the one that matters most, and I can test the sensor early.

:::


## Create: build it


**Build.** Start from the lesson 6 program and change what your design needs: the pins, `KEY` and `SCALE`, what the stick or knob sends. Keep the parts you didn't change working; change one thing at a time and test it.

**Notes and expression.** 

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}


:::wider

## Test: the player plays


**The player tries it.** | Criterion | What happened |
|---|---|
| Plays a known tune within 5 minutes | (time, or what stopped them) |
| One input for notes, one for expression | (what they are) |
| 30-second performance recorded | (yes, and who played) |
| The player's rating, 1 to 5 | (and what they said) |

**Record it.** 

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

:::


## Evaluate: what would you change?


:::keep-together

**Go through the brief one criterion at a time: met or not, and the evidence (the time, the recording, the rating, what the player said). Then name the one change you would make for this player, and which result it comes from.**

Answer: {{field-15}}

:::


:::teacher-note

**Answer:** One way to write it: Known tune in 5 minutes: met. Grandad played the start of Waltzing Matilda after 3 minutes. Notes and expression: met, four buttons and the breath sensor. Recording: met, 34 seconds, by him. Rating: 3 out of 5. He said the loudness jumped instead of growing as he blew. One change: smooth the sensor reading over the last few readings before sending it, because the jumpy loudness is what cost the rating.

:::


## Exit ticket

:::keep-together

**Name one thing your player's test changed about your instrument, and the evidence for it.**

{{lines-3}}

:::


:::teacher-note

**Answer:** Answers vary: a change tied to a timed result, the rating or the player's own words.

:::

