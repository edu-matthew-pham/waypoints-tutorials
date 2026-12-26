---
title: "Challenge: an instrument for a player"
subtitle: "Build an instrument · Challenge · Lesson 10"
---

# Challenge: an instrument for a player

**Name:** {{field-24}} **Date:** {{field-15}} **Class:** {{field-15}}

> **Key question:** Most instruments were designed for an imaginary 'average' player. Yours is for one real person: a younger sibling, a friend who can't read music, a drummer who wants a melody, someone who can only use one hand.


:::teacher-note

**In one sentence:** The course challenge, written to be assessable. Students design, build and test a digital instrument for one real player, with an input for notes, one for expression, at least one input the course didn't teach, and a software feature built from modes. They sort the brief, compare two ideas and set measurable targets, build on the Pico, test with the player in two rounds with a change between (and a recorded 30-second performance), and evaluate target by target.

**Students should be able to say:** I can design an instrument for a particular player, starting from what they can do. I can build it with inputs for notes and for expression. I can test it against a brief and change one thing because of the results.

**Width:** the unmarked parts are the floor every student does (predict, run, investigate and make). Typical adds the modify practice; wider adds the real-world contexts. They add contexts, not difficulty. Students work in the online tutorial alongside this sheet.

:::


## Inquire: the brief


:::keep-together

**Sort each line of the brief: a criterion (what it must do, which you can test) or a constraint (a limit you work within)?**

Groups: Criterion, Constraint

- The player plays a tune they know within 5 minutes: {{field-15}}
- No missed presses in 50: {{field-15}}
- A 30-second performance is recorded: {{field-15}}
- One Pico, programmed in CircuitPython: {{field-15}}
- At most three analog inputs: {{field-15}}
- Notes go out over USB MIDI: {{field-15}}

:::


:::teacher-note

**Answer:** The player plays a tune they know within 5 minutes → Criterion; No missed presses in 50 → Criterion; A 30-second performance is recorded → Criterion; One Pico, programmed in CircuitPython → Constraint; At most three analog inputs → Constraint; Notes go out over USB MIDI → Constraint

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

**Name your player and what they can and can't easily do. Sketch two different ideas: how each is played (notes and expression), the new input it needs, and which part of the brief each is strongest and weakest on. Say which you'll build and why. Then, for it: the software feature and its state diagram (described or drawn), and your measured targets with the number you'll aim for.**

Answer: {{field-15}}

:::


:::teacher-note

**Answer:** One way to write it: My player: my grandad, who played harmonica and has stiff fingers. Idea 1: four large arcade buttons in a row, major scale, and blowing into a tube over a sound sensor for loudness (the new input). Strongest on playing a known tune quickly (it's like his harmonica); weakest on parts: I've never used a sound sensor. Idea 2: the keypad with a pentatonic scale and the joystick for vibrato. Strongest on parts I have; weakest on his fingers: the keys are small. I'll build idea 1, because the tune test matters most, and I can test the sensor early. Feature: a tutorial mode. Modes: play, and teach (the next button flashes); holding buttons 1 and 4 together switches, and a click sound tells him which mode he's in. Targets: he plays the start of a tune he knows within 3 minutes; no missed presses in 50; loudness grows smoothly from silent to full as he blows harder, with no jumps over 10 between readings.

:::


## Create: build it


**Build.** Start from the lesson 6 program and change what your design needs: the pins, `KEY` and `SCALE`, what each input sends, then the feature's modes (lesson 9). For the new input, find its datasheet or guide, wire it on its own first, and print its readings before it sends anything. Keep the parts you didn't change working; change one thing at a time and test it.

No Pico yet, or waiting for a part? The board has a pretend Pico above it, with the keypad, the joystick and its press, starting from the lesson 6 program: build and test your feature there (paste your own program in if you have one). A new input needs the real Pico, so say which one you would add.

**Notes and expression.** 

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}


:::wider

## Test: the player plays


**Round 1.** | Target | Aim | Round 1 | Round 2 |
|---|---|---|---|
| Plays a known tune | (your time) | (time, or what stopped them) | |
| (your target) | (number) | | |
| (your target) | (number) | | |
| What the player said | | | |

Between the rounds: the change you made, and which result it came from.

**Round 2.** The same targets, measured the same way, after your change.

**Record it.** 

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

:::


## Evaluate: what would you change?


:::keep-together

**Go through your targets one at a time: the aim, round 1, round 2, met or not. Did your change between the rounds help, and how do the numbers show it? Then name the next change you would make for this player, and which result it comes from.**

Answer: {{field-15}}

:::


:::teacher-note

**Answer:** One way to write it: Known tune: aim 3 minutes; round 1, 4 minutes 10; round 2, 2 minutes 30: met in round 2. Missed presses: aim 0 in 50; 0 both rounds: met. Smooth loudness: aim no jumps over 10; round 1, jumps of up to 40 (he said it 'lurched'); round 2, at most 8: met. My change between rounds was averaging the last 5 sensor readings, and the jumps and his time both came down, so it helped. Next change: the tutorial mode's flashing button was hard for him to see in daylight; I'd add a click on the right note, because his comment came up twice.

:::


## Exit ticket

:::keep-together

**Name one thing your player's test changed about your instrument, and the evidence for it.**

{{lines-3}}

:::


:::teacher-note

**Answer:** Answers vary: a change tied to a timed result, the rating or the player's own words.

:::

