---
marp: true
theme: default
html: true
---

# Challenge: an instrument for a player

Build an instrument · Challenge

<!-- Speaker note: The course challenge, written to be assessable. Students design, build and test a digital instrument for one real player, with an input for notes, one for expression, at least one input the course didn't teach, and a software feature built from modes. They sort the brief, compare two ideas and set measurable targets, build on the Pico, test with the player in two rounds with a change between (and a recorded 30-second performance), and evaluate target by target. About 400 minutes (Over 6–8 lessons: Inquire and Develop 1–2 lessons · Create 2–3 lessons · Test (two rounds) 1–2 lessons · Evaluate 1 lesson). Sources: Adafruit CircuitPython MIDI library, https://docs.circuitpython.org/projects/midi/en/latest/ (checked 10 December 2026). -->

---

## Today

- I can design an instrument for a particular player, starting from what they can do.
- I can build it with inputs for notes and for expression.
- I can test it against a brief and change one thing because of the results.

<!-- Speaker note: Before class: Players: a younger sibling, a grandparent, a friend who can't read music, a classmate with one free hand, a drummer, a child at a local primary school (with permission). A classmate in another group works if no one else is available. Name the player in the plan. Parts students may want beyond the course: big arcade buttons (COM and NO, lesson 2), a keyboard sustain pedal (a 6.35 mm mono socket wired to a free pin such as GP10 and GND — a plain switch sending control 64 for sustain or channel-10 kick, reading its resting value at boot to handle both normally-open and normally-closed pedals; great for hands-free or one-handed briefs), more knobs (only GP28 is a spare analog pin; use a linear B-taper pot such as B10K; more needs an ADC chip such as an MCP3008), a light or distance sensor, a pressure or flex sensor through a resistor, conductive tape or foil pads. Plan the kit before Create. The board's recording keeps MIDI in the browser until it is downloaded; the .mid file is the evidence of the performance. If a player can't come to class, students record at home with the browser on their laptop, or the player tests in a lunchtime session. Assessment (11 Dec 2026, strengthened so it is more than following the tutorials): the brief requires an input the course didn't teach, a software feature built from modes (lesson 9) with a state diagram, measurable targets the student sets, and two rounds of testing with the player. A rubric can mark four parts, each from "followed the lessons" to "engineered": design (a player-first choice between two ideas; a new input justified by the player; a clear state diagram), build (it works and is reliable; the new input is calibrated; the feature follows the diagram; readable code with the new logic the student wrote), testing (targets with numbers, measured the same way in both rounds), and evaluation (judged target by target, the change shown to help or not by the numbers). Mark the engineering and design, not musicianship: the player plays. The site's ticks and reasoning boxes aren't marked; the teacher marks the hand-in (design notes, code, wiring list, the test table, the .mid recording) and a short demo or conversation, which also covers work done at home or with AI help. The feature projects page (settings, looper, music game, chords and arpeggios) has milestones, escalating hints and "Show one way"; help a student used is listed on their Show your teacher card, and the teacher guide has each full example (logic checked in Python with a pretend keypad, not yet run on a Pico). Not MYP-specific; map to your school's design criteria if you use them. Without a Pico, a student can build and test on the Pico simulator above the Create board (keypad, joystick, press; starting from the lesson 6 program), and its notes count for the Create check (13 Dec 2026, Matthew). It cannot have the brief's new input, so judge that part from the student's plan, or count it as a gap. Teacher: Inquire: read the brief aloud, then have pairs sort it before discussing. Teacher: Develop: no one starts building until they've named a player and compared two ideas. Teacher: Create: a wiring list on paper saves a lesson of debugging. Teacher: Test: the builder watches and times; the player plays. Resist helping. -->

---

## Why it matters

> Most instruments were designed for an imaginary 'average' player. Yours is for one real person: a younger sibling, a friend who can't read music, a drummer who wants a melody, someone who can only use one hand.

<!-- Speaker note: **Brief:** design and build a digital instrument for **one particular player** (a real person you can test it with). - **Inputs:** at least one for **notes** and one for **expression**, and **at least one input this course didn't teach** (tilt, breath or sound level, distance, pressure, a foot pedal…) that you research, wire and calibrate yourself, because your player needs it. - **A software feature with modes**, chosen for your player: a settings mode, a looper or step sequencer, a music game, a chord or arpeggio mode, or your own. Draw its state diagram before you code it. The [feature projects](../projects/) have milestones, hints and one way to do each: any help you use is shown on your Show your teacher card. - **Measured targets** you set and test with numbers: the player plays a short tune they know within a time you choose (5 minutes at most), and at least two more of your own (no missed presses in 50, no jitter at rest, how far the expression input reaches…). - **Two rounds with the player:** test, change the design, test again, and show the difference in your numbers. Record a **30-second performance** on the board. **Limits:** one Pico, CircuitPython, USB MIDI (synthio sound is optional); the parts you have; three analog pins at most without an extra chip. And it **can't just be a row of keys**: start from the player or a gesture, not from a keyboard. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Inquire: the brief

**Sort each line of the brief: a criterion (what it must do, which you can test) or a constraint (a limit you work within)?**

Groups: Criterion · Constraint

The player plays a tune they know within 5 minutes · No missed presses in 50 · A 30-second performance is recorded · One Pico, programmed in CircuitPython · At most three analog inputs · Notes go out over USB MIDI

* Answer: The player plays a tune they know within 5 minutes → Criterion; No missed presses in 50 → Criterion; A 30-second performance is recorded → Criterion; One Pico, programmed in CircuitPython → Constraint; At most three analog inputs → Constraint; Notes go out over USB MIDI → Constraint

<!-- Speaker note: Criteria are what you test at the end; constraints decide what you can build with. What this step is for: Separating what the instrument must do (criteria you will test) from the limits you build within is the first move of any design brief. -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 21px; }</style>

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## One player, many designs

**Your player is 6, loves banging on things and can't read music. Which design fits them best?**

- 16 small keys in C major, labelled with note names
- 4 big pads on a pentatonic scale, and a knob for a wobble
- All 16 keys chromatic, with the sharp lever
- A joystick only: it bends a single note

* Answer: 4 big pads on a pentatonic scale, and a knob for a wobble

<!-- Speaker note: Few, big targets on a scale with no wrong notes, and one thing to twist. The player decided every part of it. -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 27px; }</style>

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Your player, two ideas

**Name your player and what they can and can't easily do. Sketch two different ideas: how each is played (notes and expression), the new input it needs, and which part of the brief each is strongest and weakest on. Say which you'll build and why. Then, for it: the software feature and its state diagram (described or drawn), and your measured targets with the number you'll aim for.**

* Answer: One way to write it: My player: my grandad, who played harmonica and has stiff fingers. Idea 1: four large arcade buttons in a row, major scale, and blowing into a tube over a sound sensor for loudness (the new input). Strongest on playing a known tune quickly (it's like his harmonica); weakest on parts: I've never used a sound sensor. Idea 2: the keypad with a pentatonic scale and the joystick for vibrato. Strongest on parts I have; weakest on his fingers: the keys are small. I'll build idea 1, because the tune test matters most, and I can test the sensor early. Feature: a tutorial mode. Modes: play, and teach (the next button flashes); holding buttons 1 and 4 together switches, and a click sound tells him which mode he's in. Targets: he plays the start of a tune he knows within 3 minutes; no missed presses in 50; loudness grows smoothly from silent to full as he blows harder, with no jumps over 10 between readings.

<!-- Speaker note:  -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 16px; }</style>

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Create: build it



- **Build:** Start from the lesson 6 program and change what your design needs: the pins, `KEY` and `SCALE`, what each input sends, then the feature's modes (lesson 9). For 
- **Notes and expression:** 

[Open this step](https://tutorials.learningwaypoints.com/engineering/instrument/instrument-for-a-player/?full=step-3#step-3)

<!-- Speaker note: What this step is for: Building the chosen design on the Pico, with its notes and expression arriving on the board, is the working prototype the test needs. For students who need more support: A planning sheet: player, what they can do, two sketches, which criterion each is strongest on, the choice and why. For early finishers: Use a light-up grid through grid.py (One program, any grid) with a tutorial mode that lights the next key of a tune for the player. Or add a second mode (a button switches scale or sound), a body built in CAD and printed, or the synth sound from lesson 7 so it plays with no laptop. The hard part, on purpose: Students start from 'a keyboard, but cooler'. Push back to the player every time: who is it for, what can they do, what would they enjoy? The rule 'it can't just be a row of keys' is there to force that start. When students get stuck: A student only has 'a keyboard' as an idea. Ask: What does your player do with their hands, or their voice, or their feet, that a keyboard ignores? Fix: Start the second idea from that gesture. / The build stopped working after a change. Ask: What was the last thing you changed? Fix: Undo it; change one thing at a time and test after each. / The player can't play a tune in 5 minutes. Ask: Which part stopped them: finding notes, timing, or the expression? Fix: That's the evaluation's evidence, and the one change to make. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Test: the player plays



- **Round 1:** | Target | Aim | Round 1 | Round 2 | |---|---|---|---| | Plays a known tune | (your time) | (time, or what stopped them) | | | (your target) | (number) | | | | 
- **Round 2:** The same targets, measured the same way, after your change.
- **Record it:** 

[Open this step](https://tutorials.learningwaypoints.com/engineering/instrument/instrument-for-a-player/?full=step-4#step-4)

<!-- Speaker note: What this step is for: Recording a 30-second performance and watching the player try it tests the instrument against the brief's criteria, not against how it feels to its builder. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Evaluate: what would you change?

**Go through your targets one at a time: the aim, round 1, round 2, met or not. Did your change between the rounds help, and how do the numbers show it? Then name the next change you would make for this player, and which result it comes from.**

* Answer: One way to write it: Known tune: aim 3 minutes; round 1, 4 minutes 10; round 2, 2 minutes 30: met in round 2. Missed presses: aim 0 in 50; 0 both rounds: met. Smooth loudness: aim no jumps over 10; round 1, jumps of up to 40 (he said it 'lurched'); round 2, at most 8: met. My change between rounds was averaging the last 5 sensor readings, and the jumps and his time both came down, so it helped. Next change: the tutorial mode's flashing button was hard for him to see in daylight; I'd add a click on the right note, because his comment came up twice.

<!-- Speaker note: What this step is for: Judging the instrument against each criterion, with the player's own words as evidence, and choosing one change because of them closes the design cycle. -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 20px; }</style>

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Exit ticket

**Name one thing your player's test changed about your instrument, and the evidence for it.**

* Answers vary: a change tied to a timed result, the rating or the player's own words.

<!-- Speaker note: Students answer on paper or a mini whiteboard before the reveal. Anyone who cannot answer needs the main idea again next lesson. Where this leads: Next: Jam together (optional): several instruments on one board. Engineering › CAD and fabrication: a printed or laser-cut body for the instrument. -->
