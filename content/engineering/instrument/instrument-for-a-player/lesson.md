---
order: 8
unit: challenge
title: "Challenge: an instrument for a player"
summary: "Design, build and test a digital instrument for one particular person: start from the player and what they can do, give it at least one input for notes and one for expression, and prove it works with a 30-second performance, recorded."
language: maths
shape: design
hook: "Most instruments were designed for an imaginary 'average' player. Yours is for one real person: a younger sibling, a friend who can't read music, a drummer who wants a melody, someone who can only use one hand."
---
**Brief:** design and build a digital instrument for **one particular player** (a real person you can test it with).

- The player can **play a short tune they know within 5 minutes** of first trying it.
- It has at least **one input for notes** (keys, pads, buttons) and **one for expression** (a stick, knob or sensor that moves the sound).
- A **30-second performance** by the player (or you) is **recorded** on the board.
- The player rates how well it suits them, and you change one thing because of what they said.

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
    - ["A 30-second performance is recorded", "Criterion"]
    - ["The player rates how well it suits them", "Criterion"]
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
      q: "Name your player and what they can and can't easily do. Then sketch two different ideas: how each is played (notes and expression), and which part of the brief each is strongest and weakest on. Say which you'll build, and why."
      placeholder: "My player: … can … finds hard … Idea 1: … strongest on … weakest on … Idea 2: … I'll build … because …"
      models: [{ title: "One way to write it", text: "My player: my grandad, who played harmonica and has stiff fingers. Idea 1: four large arcade buttons in a row, major scale, and blowing into a tube over a sound sensor for loudness. Strongest on playing a known tune quickly (it's like his harmonica); weakest on parts: I'd need a sound sensor I haven't used. Idea 2: the keypad with a pentatonic scale and the joystick for vibrato. Strongest on parts I have; weakest on his fingers: the keys are small. I'll build idea 1, because the 5-minute tune test is the one that matters most, and I can test the sensor early." }]
      criteria: ["I named a real player and what they can and can't easily do.", "The two ideas are played in different ways, not the same idea with one change.", "For each I named a part of the brief it's strong on and one it's weak on.", "My choice says which part of the brief decided it."]
```

### One player, many designs

### Your player, two ideas

## Create: build it

```step
stage: make
insight: "Building the chosen design on the Pico, with its notes and expression arriving on the board, is the working prototype the test needs."
try: { playground: board, starter: "board.yml#create", height: 520 }
tasks:
  - check: { type: reflect, text: "I built my design: the inputs are wired (I kept a wiring list), KEY, SCALE and what each input does are set for my player, and I've played it myself." }
  - check: { type: board, text: "Connect your instrument and play it: some notes, and some expression.", when: "n_device >= 1 and n_notes >= 4 and n_expr >= 1", explain: "Notes and expression from your own instrument. Now give it to your player." }
```

### Build

Start from the lesson 6 program and change what your design needs: the pins, `KEY` and `SCALE`, what the stick or knob sends. Keep the parts you didn't change working; change one thing at a time and test it.

### Notes and expression

## Test: the player plays

```step
stage: modify
insight: "Recording a 30-second performance and watching the player try it tests the instrument against the brief's criteria, not against how it feels to its builder."
try: { playground: board, starter: "board.yml#test", height: 720 }
tasks:
  - check: { type: reflect, text: "My player tried it. I timed how long until they played a tune they know (or until I stopped at 5 minutes), wrote down what they said, and asked them to rate how well it suits them from 1 to 5." }
  - check: { type: board, text: "Record a 30-second performance on this board (Record, play, Stop recording), then Play back and Download MIDI to keep it.", when: "rec_secs >= 30 and rec_notes >= 10", explain: "A recorded performance: evidence for the brief, and something to share. The .mid opens in GarageBand, MuseScore or BandLab." }
```

### The player tries it

| Criterion | What happened |
|---|---|
| Plays a known tune within 5 minutes | (time, or what stopped them) |
| One input for notes, one for expression | (what they are) |
| 30-second performance recorded | (yes, and who played) |
| The player's rating, 1 to 5 | (and what they said) |

### Record it

## Evaluate: what would you change?

```step
stage: practise
insight: "Judging the instrument against each criterion, with the player's own words as evidence, and choosing one change because of them closes the design cycle."
check:
  type: reasoning
  q: "Go through the brief one criterion at a time: met or not, and the evidence (the time, the recording, the rating, what the player said). Then name the one change you would make for this player, and which result it comes from."
  placeholder: "Known tune in 5 minutes: … because … Expression: … Recording: … Rating: … One change: … because …"
  models: [{ title: "One way to write it", text: "Known tune in 5 minutes: met. Grandad played the start of Waltzing Matilda after 3 minutes. Notes and expression: met, four buttons and the breath sensor. Recording: met, 34 seconds, by him. Rating: 3 out of 5. He said the loudness jumped instead of growing as he blew. One change: smooth the sensor reading over the last few readings before sending it, because the jumpy loudness is what cost the rating." }]
  criteria: ["Every criterion is marked met or not, with evidence (a time, the recording, the rating or the player's words).", "The change comes from a result, not from what I'd like to add.", "It's one change, specific enough to try next lesson."]
```
