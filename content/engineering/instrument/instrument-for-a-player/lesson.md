---
order: 10
unit: challenge
title: "Challenge: an instrument for a player"
summary: "Design, build and test a digital instrument for one particular person. Start from the player and what they can do; give it an input for notes, one for expression (at least one input the course didn't teach), and a software feature with modes; set measurable targets and test them with the player twice, changing the design in between."
language: maths
shape: design
hook: "Most instruments were designed for an imaginary 'average' player. Yours is for one real person: a younger sibling, a friend who can't read music, a drummer who wants a melody, someone who can only use one hand."
---
**Brief:** design and build a digital instrument for **one particular player** (a real person you can test it with).

- **Inputs:** at least one for **notes** and one for **expression**, and **at least one input this course didn't teach** (tilt, breath or sound level, distance, pressure, a foot pedal…) that you research, wire and calibrate yourself, because your player needs it.
- **A software feature with modes**, chosen for your player: a settings mode, a looper or step sequencer, a music game, a chord or arpeggio mode, or your own. Draw its state diagram before you code it. The [feature projects](../projects/) have milestones, hints and one way to do each: any help you use is shown on your Show your teacher card.
- **Measured targets** you set and test with numbers: the player plays a short tune they know within a time you choose (5 minutes at most), and at least two more of your own (no missed presses in 50, no jitter at rest, how far the expression input reaches…).
- **Two rounds with the player:** test, change the design, test again, and show the difference in your numbers. Record a **30-second performance** on the board.

**Limits:** one Pico, CircuitPython, USB MIDI (synthio sound is optional); the parts you have; three analog pins at most without an extra chip. And it **can't just be a row of keys**: start from the player or a gesture, not from a keyboard.

## Inquire: the brief

```step
stage: predict
insight: "Separating what the instrument must do (criteria you will test) from the limits you build within is the first move of any design brief."
check:
  type: sort
  q: "Sort each line of the brief: a criterion (what it must do, which you can test) or a constraint (a limit you work within)?"
  options: ["Criterion", "Constraint"]
  items:
    - ["The player plays a tune they know within 5 minutes", "Criterion"]
    - ["No missed presses in 50", "Criterion"]
    - ["A 30-second performance is recorded", "Criterion"]
    - ["One Pico, programmed in CircuitPython", "Constraint"]
    - ["At most three analog inputs", "Constraint"]
    - ["Notes go out over USB MIDI", "Constraint"]
  explain: "Criteria are what you test at the end; constraints decide what you can build with."
```

## Develop: start from the player

```step
stage: investigate
insight: "Choosing a layout, scale and expression for a described player before building makes the player, not the keyboard, the starting point; two ideas compared against the brief give the choice a reason."
tasks:
  - check:
      type: question
      q: "Your player is 6, loves banging on things and can't read music. Which design fits them best?"
      options: ["4 big pads on a pentatonic scale, and a knob for a wobble", "All 16 keys chromatic, with the sharp lever", "A joystick only: it bends a single note", "16 small keys in C major, labelled with note names"]
      answer: 0
      feedback: [null, "Black notes everywhere and a lever to remember: hard to make a tune.", "Expression with no way to choose notes.", "Note names mean nothing to them, and small keys are hard to hit."]
      explain: "Few, big targets on a scale with no wrong notes, and one thing to twist. The player decided every part of it."
  - check:
      type: reasoning
      q: "Name your player and what they can and can't easily do. Sketch two different ideas: how each is played (notes and expression), the new input it needs, and which part of the brief each is strongest and weakest on. Say which you'll build and why. Then, for it: the software feature and its state diagram (described or drawn), and your measured targets with the number you'll aim for."
      placeholder: "My player: … can … finds hard … Idea 1: … new input … strongest on … weakest on … Idea 2: … I'll build … because … Feature: … modes … Targets: …"
      models: [{ title: "One way to write it", text: "My player: my grandad, who played harmonica and has stiff fingers. Idea 1: four large arcade buttons in a row, major scale, and blowing into a tube over a sound sensor for loudness (the new input). Strongest on playing a known tune quickly (it's like his harmonica); weakest on parts: I've never used a sound sensor. Idea 2: the keypad with a pentatonic scale and the joystick for vibrato. Strongest on parts I have; weakest on his fingers: the keys are small. I'll build idea 1, because the tune test matters most, and I can test the sensor early. Feature: a tutorial mode. Modes: play, and teach (the next button flashes); holding buttons 1 and 4 together switches, and a click sound tells him which mode he's in. Targets: he plays the start of a tune he knows within 3 minutes; no missed presses in 50; loudness grows smoothly from silent to full as he blows harder, with no jumps over 10 between readings." }]
      criteria: ["I named a real player and what they can and can't easily do.", "The two ideas are played in different ways, not the same idea with one change.", "My chosen idea needs an input the course didn't teach, and I said why my player needs it.", "My feature has a state diagram: modes, the events that change them, and how the player knows the mode.", "Each target has a number I can measure."]
```

### One player, many designs

### Your player, two ideas

## Create: build it

```step
stage: make
insight: "Building the chosen design on the Pico, with its notes and expression arriving on the board, is the working prototype the test needs."
try: { playground: board, starter: "board.yml#create", height: 820 }
tasks:
  - check: { type: reflect, text: "I built my design: the feature follows my state diagram and I've played it myself. On a Pico, the inputs are wired (I kept a wiring list) and my new input is calibrated (I printed its readings at rest and at full); without one, I built it on the pretend Pico and said which input I would add." }
  - check: { type: board, text: "Play your instrument into the board, from your Pico (Connect) or the pretend Pico above it (Run): some notes, and some expression.", when: "n_instrument >= 1 and n_notes >= 4 and n_expr >= 1", explain: "Notes and expression from your own instrument. Now give it to your player." }
```

### Build

Start from the lesson 6 program and change what your design needs: the pins, `KEY` and `SCALE`, what each input sends, then the feature's modes (lesson 9). For the new input, find its datasheet or guide, wire it on its own first, and print its readings before it sends anything. Keep the parts you didn't change working; change one thing at a time and test it.

No Pico yet, or waiting for a part? The board has a pretend Pico above it, with the keypad, the joystick and its press, starting from the lesson 6 program: build and test your feature there (paste your own program in if you have one). A new input needs the real Pico, so say which one you would add.

### Notes and expression

## Test: the player plays

```step
stage: modify
insight: "Recording a 30-second performance and watching the player try it tests the instrument against the brief's criteria, not against how it feels to its builder."
try: { playground: board, starter: "board.yml#test", height: 720 }
tasks:
  - check: { type: reflect, text: "Round 1: my player tried it. I measured each target, wrote down what they said, and chose one change because of the results." }
  - check: { type: reflect, text: "Round 2: I made the change, my player tried it again, and I measured the same targets the same way." }
  - check: { type: board, text: "Record a 30-second performance on this board (Record, play, Stop recording), then Play back and Download MIDI to keep it.", when: "rec_secs >= 30 and rec_notes >= 10", explain: "A recorded performance: evidence for the brief, and something to share. The .mid opens in GarageBand, MuseScore or BandLab." }
```

### Round 1

| Target | Aim | Round 1 | Round 2 |
|---|---|---|---|
| Plays a known tune | (your time) | (time, or what stopped them) | |
| (your target) | (number) | | |
| (your target) | (number) | | |
| What the player said | | | |

Between the rounds: the change you made, and which result it came from.

### Round 2

The same targets, measured the same way, after your change.

### Record it

## Evaluate: what would you change?

```step
stage: practise
insight: "Judging the instrument against each criterion, with the player's own words as evidence, and choosing one change because of them closes the design cycle."
check:
  type: reasoning
  q: "Go through your targets one at a time: the aim, round 1, round 2, met or not. Did your change between the rounds help, and how do the numbers show it? Then name the next change you would make for this player, and which result it comes from."
  placeholder: "Known tune: aim … round 1 … round 2 … Target 2: … My change between rounds: … it helped / didn't because … Next change: … because …"
  models: [{ title: "One way to write it", text: "Known tune: aim 3 minutes; round 1, 4 minutes 10; round 2, 2 minutes 30: met in round 2. Missed presses: aim 0 in 50; 0 both rounds: met. Smooth loudness: aim no jumps over 10; round 1, jumps of up to 40 (he said it 'lurched'); round 2, at most 8: met. My change between rounds was averaging the last 5 sensor readings, and the jumps and his time both came down, so it helped. Next change: the tutorial mode's flashing button was hard for him to see in daylight; I'd add a click on the right note, because his comment came up twice." }]
  criteria: ["Every target has its aim, both rounds and met or not.", "I said whether the change between rounds helped, using the numbers.", "The next change comes from a result, and is specific enough to try."]
```
