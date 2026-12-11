---
marp: true
theme: default
html: true
---

# Challenge: an instrument for a player

Build an instrument · Challenge

<!-- Speaker note: The course challenge. Students design, build and test a digital instrument for one real player (a person they can test it with), with at least one input for notes and one for expression. They sort the brief into criteria and constraints, compare two ideas for their player, build on the Pico, test with the player (time to a known tune, a rating, a recorded 30-second performance) and evaluate against each criterion with one change. About 200 minutes (Over 3–5 lessons: Inquire and Develop 1 lesson · Create 1–2 lessons · Test 1 lesson · Evaluate half a lesson). Sources: Adafruit CircuitPython MIDI library, https://docs.circuitpython.org/projects/midi/en/latest/ (checked 10 December 2026). -->

---

## Today

- I can design an instrument for a particular player, starting from what they can do.
- I can build it with inputs for notes and for expression.
- I can test it against a brief and change one thing because of the results.

<!-- Speaker note: Before class: Players: a younger sibling, a grandparent, a friend who can't read music, a classmate with one free hand, a drummer, a child at a local primary school (with permission). A classmate in another group works if no one else is available. Name the player in the plan. Parts students may want beyond the course: big arcade buttons (COM and NO, lesson 2), more knobs (only GP28 is a spare analog pin; more needs an ADC chip such as an MCP3008), a light or distance sensor, a pressure or flex sensor through a resistor, conductive tape or foil pads. Plan the kit before Create. The board's recording keeps MIDI in the browser until it is downloaded; the .mid file is the evidence of the performance. If a player can't come to class, students record at home with the browser on their laptop, or the player tests in a lunchtime session. Assessment: the four criteria in the brief, the reasoning in Develop and Evaluate, and the recording. A rubric can mark the design reasons (Develop), the build (Create), the testing with the player (Test) and the evaluation (Evaluate). Not MYP-specific; map to your school's design criteria if you use them. Teacher: Inquire: read the brief aloud, then have pairs sort it before discussing. Teacher: Develop: no one starts building until they've named a player and compared two ideas. Teacher: Create: a wiring list on paper saves a lesson of debugging. Teacher: Test: the builder watches and times; the player plays. Resist helping. -->

---

## Why it matters

> Most instruments were designed for an imaginary 'average' player. Yours is for one real person: a younger sibling, a friend who can't read music, a drummer who wants a melody, someone who can only use one hand.

<!-- Speaker note: **Brief:** design and build a digital instrument for **one particular player** (a real person you can test it with). - The player can **play a short tune they know within 5 minutes** of first trying it. - It has at least **one input for notes** (keys, pads, buttons) and **one for expression** (a stick, knob or sensor that moves the sound). - A **30-second performance** by the player (or you) is **recorded** on the board. - The player rates how well it suits them, and you change one thing because of what they said. **Limits:** one Pico, CircuitPython, USB MIDI (synthio sound is optional); the parts you have; three analog pins at most without an extra chip. And it **can't just be a row of keys**: start from the player or a gesture, not from a keyboard. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Inquire: the brief

**Sort each line of the brief: a criterion (what it must do, which you can test) or a constraint (a limit you work within)?**

Groups: Criterion · Constraint

The player plays a tune they know within 5 minutes · A 30-second performance is recorded · The player rates how well it suits them · One Pico, programmed in CircuitPython · At most three analog inputs · Notes go out over USB MIDI

* Answer: The player plays a tune they know within 5 minutes → Criterion; A 30-second performance is recorded → Criterion; The player rates how well it suits them → Criterion; One Pico, programmed in CircuitPython → Constraint; At most three analog inputs → Constraint; Notes go out over USB MIDI → Constraint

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

**Name your player and what they can and can't easily do. Then sketch two different ideas: how each is played (notes and expression), and which part of the brief each is strongest and weakest on. Say which you'll build, and why.**

* Answer: One way to write it: My player: my grandad, who played harmonica and has stiff fingers. Idea 1: four large arcade buttons in a row, major scale, and blowing into a tube over a sound sensor for loudness. Strongest on playing a known tune quickly (it's like his harmonica); weakest on parts: I'd need a sound sensor I haven't used. Idea 2: the keypad with a pentatonic scale and the joystick for vibrato. Strongest on parts I have; weakest on his fingers: the keys are small. I'll build idea 1, because the 5-minute tune test is the one that matters most, and I can test the sensor early.

<!-- Speaker note:  -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 20px; }</style>

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Create: build it



- **Build:** Start from the lesson 6 program and change what your design needs: the pins, `KEY` and `SCALE`, what the stick or knob sends. Keep the parts you didn't change w
- **Notes and expression:** 

[Open this step](https://tutorials.learningwaypoints.com/engineering/instrument/instrument-for-a-player/?full=step-3#step-3)

<!-- Speaker note: What this step is for: Building the chosen design on the Pico, with its notes and expression arriving on the board, is the working prototype the test needs. For students who need more support: A planning sheet: player, what they can do, two sketches, which criterion each is strongest on, the choice and why. For early finishers: Use a light-up grid through grid.py (One program, any grid) with a tutorial mode that lights the next key of a tune for the player. Or add a second mode (a button switches scale or sound), a body built in CAD and printed, or the synth sound from lesson 7 so it plays with no laptop. The hard part, on purpose: Students start from 'a keyboard, but cooler'. Push back to the player every time: who is it for, what can they do, what would they enjoy? The rule 'it can't just be a row of keys' is there to force that start. When students get stuck: A student only has 'a keyboard' as an idea. Ask: What does your player do with their hands, or their voice, or their feet, that a keyboard ignores? Fix: Start the second idea from that gesture. / The build stopped working after a change. Ask: What was the last thing you changed? Fix: Undo it; change one thing at a time and test after each. / The player can't play a tune in 5 minutes. Ask: Which part stopped them: finding notes, timing, or the expression? Fix: That's the evaluation's evidence, and the one change to make. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Test: the player plays



- **The player tries it:** | Criterion | What happened | |---|---| | Plays a known tune within 5 minutes | (time, or what stopped them) | | One input for notes, one for expression | (what
- **Record it:** 

[Open this step](https://tutorials.learningwaypoints.com/engineering/instrument/instrument-for-a-player/?full=step-4#step-4)

<!-- Speaker note: What this step is for: Recording a 30-second performance and watching the player try it tests the instrument against the brief's criteria, not against how it feels to its builder. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Evaluate: what would you change?

**Go through the brief one criterion at a time: met or not, and the evidence (the time, the recording, the rating, what the player said). Then name the one change you would make for this player, and which result it comes from.**

* Answer: One way to write it: Known tune in 5 minutes: met. Grandad played the start of Waltzing Matilda after 3 minutes. Notes and expression: met, four buttons and the breath sensor. Recording: met, 34 seconds, by him. Rating: 3 out of 5. He said the loudness jumped instead of growing as he blew. One change: smooth the sensor reading over the last few readings before sending it, because the jumpy loudness is what cost the rating.

<!-- Speaker note: What this step is for: Judging the instrument against each criterion, with the player's own words as evidence, and choosing one change because of them closes the design cycle. -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 22px; }</style>

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Exit ticket

**Name one thing your player's test changed about your instrument, and the evidence for it.**

* Answers vary: a change tied to a timed result, the rating or the player's own words.

<!-- Speaker note: Students answer on paper or a mini whiteboard before the reveal. Anyone who cannot answer needs the main idea again next lesson. Where this leads: Next: Jam together (optional): several instruments on one board. Engineering › CAD and fabrication: a printed or laser-cut body for the instrument. -->
