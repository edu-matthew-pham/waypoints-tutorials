---
order: 9
unit: smart
title: "Modes: an instrument that remembers"
summary: "So far every pad does one thing, always. A mode is something the instrument remembers about what it is doing now, kept in a variable, and it decides what a press means. Drawing the modes as boxes and the presses that move between them (a state diagram) comes before the code: a settings menu, a looper, a game and a tutorial all start this way."
language: maths
hook: "Real instruments do more than one thing with the same buttons: hold Shift, and every key means something else. Your challenge instrument needs a feature like that. Every one of them starts the same way: the instrument has to remember what it's doing."
---
Every program so far has done the same thing with a press: play a note. A **mode** lets the same press mean different things at different times. The instrument **remembers** which mode it is in, in a variable:

```python
mode = "play"
```

Then each press asks first: *what mode am I in?* In **play** mode, a pad plays a note. Press the **mode pad** (pad 15, bottom right) and the instrument switches to **key** mode: the next pad you press chooses the key (`KEY = 48 + pad`), and then it goes back to play mode. Pressing the mode pad again cancels.

Engineers draw this before writing it, as a **state diagram**: a box for each mode, and an arrow for each press that moves between them. Each arrow is labelled with what causes it.

## Predict: what does it play?

```step
stage: predict
insight: "Committing to a note after a run of presses tests the new move: the same pad means different things depending on the mode the instrument remembers."
check:
  type: predict
  q: "KEY starts at 60 (pad 0 plays C, 60). You press the mode pad, then pad 7, then pad 0. What does that last press of pad 0 play?"
  options: ["55: pad 7 set KEY to 48 + 7, and pad 0 plays KEY", "60: pad 0 always plays middle C", "67: pad 7 plays G", "Nothing: the instrument is still choosing a key"]
  actual: "55. The mode pad switched to key mode, so pad 7 didn't play: it set KEY to 48 + 7 = 55 and switched back to play mode. Pad 0 then plays KEY + 0 = 55, a G below middle C."
```

## Worked example: modes on paper first

```step
stage: investigate
insight: "Reading a state diagram and tracing the mode and KEY through a run of presses models the move; Sam's program, which switches mode on every event, is planted after the method."
diagram:
  ref: diagrams.mmd#modes
  alt: "Two boxes. Play: pads play notes. Choose key: next pad sets KEY. An arrow from Play to Choose key labelled press the mode pad. Two arrows back from Choose key to Play, labelled press a pad and mode pad again."
  caption: "The instrument's two modes"
  role: explain
tasks:
  - check:
      type: match
      q: "Match each word to its part of the state diagram."
      pairs:
        - ["Mode (state)", "A box: what the instrument is doing now"]
        - ["Event", "Something that happens: a pad goes down or up"]
        - ["Transition", "An arrow: an event that changes the mode"]
        - ["mode = \"play\"", "Where the program remembers its mode"]
      explain: "Boxes are modes, arrows are transitions, and each arrow is labelled with the event that causes it."
  - check:
      type: trace
      text: "KEY starts at 60 and mode at play. Fill in the mode and KEY after each press (pads only: ignore the releases)."
      table: |
        | press | mode after | KEY after |
        | pad 2 | play | 60 |
        | mode pad | [key] | [60] |
        | pad 4 | [play] | [52] |
        | pad 0 | [play] | [52] |
      explain: "The mode pad only changes the mode. In key mode, pad 4 sets KEY to 48 + 4 = 52 and goes back to play. Pad 0 then plays 52."
  - check:
      type: bug
      code: "code.py#sam"
      text: "Sam's mode pad never seems to work: pressing it and then a pad just plays a note. Click the first line that goes wrong."
      answer: 6
      fault: logic
      misconception: key-event-is-press
      explain: "Line 6 switches mode on every event of the mode pad, its release too. The press switches to key mode, and letting go switches straight back to play, so the next pad just plays a note. Only switch on event.pressed."
```

### Modes, events and arrows

### Trace it

### Find the mistake

## Vary: order the loop

```step
stage: modify
insight: "Ordering the loop shows the shape every mode program has: first check the mode pad, then ask which mode it is, and do that mode's job."
check:
  type: parsons
  code: "code.py#loop"
  text: "Put the loop in order: the mode pad switches mode on a press; in play mode pads play notes; in key mode the next pad sets KEY and returns to play."
  explain: "Mode pad first (on a press only), then if mode is play, the note code, elif mode is key, set KEY and switch back."
```

## On your Pico: two modes

```step
stage: modify
tier: typical
insight: "Running a two-mode instrument and watching the mode change in the serial monitor makes the invisible variable visible."
check: { type: reflect, text: "I added modes to my lesson 6 program (the loop below, plus mode = \"play\" and MODE_PAD = 15 before it, and print(\"mode:\", mode) whenever it changes). I pressed the mode pad, chose a new key, and played in it." }
```

Add these two lines before the loop:

```python
MODE_PAD = 15
mode = "play"
```

then use this loop (add your lever and stick code back inside `if mode == "play":`):

```python
while True:
    event = keys.events.get()
    if event:
        k = event.key_number
        if k == MODE_PAD:
            if event.pressed:
                mode = "key" if mode == "play" else "play"
                print("mode:", mode)
        elif mode == "play":
            if event.pressed:
                playing[k] = KEY + SCALE[k]
                midi.send(NoteOn(playing[k], 100))
            elif k in playing:
                midi.send(NoteOff(playing.pop(k), 0))
        elif mode == "key":
            if event.pressed:
                KEY = 48 + k
                mode = "play"
                print("mode:", mode, "KEY:", KEY)
```

## Practise: design before code

```step
stage: practise
insight: "Using modes to plan features: which modes, which events, and what a player would need to know."
tasks:
  - check:
      type: question
      q: "A looper has three modes: waiting, recording and looping. Which event should move it from recording to looping?"
      options: ["Pressing the record pad again", "Any pad going down", "Releasing any pad", "Nothing: it moves on by itself"]
      answer: 0
      feedback: [null, "Then every note you play would stop the recording.", "Every note's release would stop it.", "It needs an event, or the player can't choose when the loop ends."]
      explain: "A transition should come from an event the player chooses on purpose, not from the notes they are playing."
  - check:
      type: question
      q: "Your player can't see which mode the instrument is in. What would help most?"
      options: ["Show the mode: a light, a sound or a different note", "Use more modes", "Hide the mode pad", "Print the mode in the serial monitor"]
      answer: 0
      feedback: [null, "More modes make it harder to keep track.", "Then they can't change mode at all.", "The player isn't looking at a laptop while playing."]
      explain: "A mode the player can't see is a trap. Light the mode pad, play a short sound, or change a pad's colour on a light-up grid."
```

### A looper's arrows

### Show the mode

## Make: draw your feature's modes

```step
stage: make
insight: "Drawing the modes and transitions for the software feature of the challenge instrument, before coding, is the design step this lesson teaches."
check: { type: reflect, text: "For my challenge instrument, I chose a feature (a settings mode, a looper or step sequencer, a music game, a chord or arpeggio mode, or my own; the course's Projects page has each, with hints) and drew its state diagram: a box for each mode, an arrow for each event that changes mode, and how the player will know which mode they're in." }
```
