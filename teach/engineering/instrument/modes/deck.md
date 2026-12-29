---
marp: true
theme: default
html: true
---

# Modes: an instrument that remembers

Build an instrument · Make it smart

<!-- Speaker note: Students learn modes (a state machine) before the challenge's software feature. A variable remembers the instrument's mode; the mode decides what a press means. They predict a note after a run of presses, read a state diagram, trace the mode and KEY, find a mode switch that fires on release too, order the loop, add a key-choosing mode to their own instrument, and draw the state diagram for their challenge feature. About 50 minutes (Predict 3 min · Worked example 12 min · Vary 5 min · On your Pico 15 min · Practise 5 min · Make 10 min). Sources: CircuitPython keypad module (events), https://docs.circuitpython.org/en/latest/shared-bindings/keypad/ (checked 10 December 2026). -->

---

## Today

- I can explain a mode as something the program remembers that changes what an input means.
- I can draw a state diagram with modes, events and transitions.
- I can add a mode to my instrument and show the player which mode it is in.

<!-- Speaker note: Before class: This lesson prepares the challenge's software requirement: every feature on the list (a settings mode, a looper or step sequencer, a music game, a chord or arpeggio mode) is built from modes. Feature project pages with hints are planned (roadmap/engineering.md). The example uses pad 15 as the mode pad and KEY = 48 + pad, so the 16 pads choose a key from C3 to D#4. Pick another pad or rule if a student's layout needs it. Vocabulary: mode is the everyday word; state, event and transition are the engineering words for the same diagram. Python's Turtle events and the micro:bit courses use events too. Teacher: Worked example: draw the diagram on the board before showing any code. -->

---

## Why it matters

> Real instruments do more than one thing with the same buttons: hold Shift, and every key means something else. Your challenge instrument needs a feature like that. Every one of them starts the same way: the instrument has to remember what it's doing.

<!-- Speaker note: Every program so far has done the same thing with a press: play a note. A **mode** lets the same press mean different things at different times. The instrument **remembers** which mode it is in, in a variable: ```python mode = "play" ``` Then each press asks first: *what mode am I in?* In **play** mode, a pad plays a note. Press the **mode pad** (pad 15, bottom right) and the instrument switches to **key** mode: the next pad you press chooses the key (`KEY = 48 + pad`), and then it goes back to play mode. Pressing the mode pad again cancels. Engineers draw this before writing it, as a **state diagram**: a box for each mode, and an arrow for each press that moves between them. Each arrow is labelled with what causes it. -->

---

<span style="background:#dbeafe; color:#1a1a1a; border:1.5px solid #3b82f6; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">💬 Discussion</span>

## Predict

**KEY starts at 60 (pad 0 plays C, 60). You press the mode pad, then pad 7, then pad 0. What does that last press of pad 0 play?**

- 67: pad 7 plays G
- Nothing: the instrument is still choosing a key
- 60: pad 0 always plays middle C
- 55: pad 7 set KEY to 48 + 7, and pad 0 plays KEY

<!-- Speaker note: What happens: 55. The mode pad switched to key mode, so pad 7 didn't play: it set KEY to 48 + 7 = 55 and switched back to play mode. Pad 0 then plays KEY + 0 = 55, a G below middle C. Take two or three predictions before anyone runs it. -->

<!-- Speaker note: Teacher: act it out. A student is the instrument and holds up a card saying play or key. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## What happened?

* 55. The mode pad switched to key mode, so pad 7 didn't play: it set KEY to 48 + 7 = 55 and switched back to play mode. Pad 0 then plays KEY + 0 = 55, a G below middle C.

<!-- Speaker note: Reveal after running. Ask who predicted it, and what made them think so. -->

---

## The instrument's two modes

```mermaid
flowchart LR
  accTitle: The instrument's two modes
  accDescr: Two boxes. Play: pads play notes. Choose key: next pad sets KEY. An arrow from Play to Choose key labelled press the mode pad. Two arrows back from Choose key to Play, labelled press a pad and mode pad again.
  P["Play: pads play notes"] -->|"press the mode pad"| K["Choose key: next pad sets KEY"]
  K -->|"press a pad"| P
  K -->|"mode pad again"| P
```

<!-- Speaker note: Two boxes. Play: pads play notes. Choose key: next pad sets KEY. An arrow from Play to Choose key labelled press the mode pad. Two arrows back from Choose key to Play, labelled press a pad and mode pad again. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Modes, events and arrows

**Match each word to its part of the state diagram.**

| | |
|---|---|
| `Mode (state)` | A. Something that happens: a pad goes down or up |
| `Event` | B. Where the program remembers its mode |
| `Transition` | C. A box: what the instrument is doing now |
| `mode = "play"` | D. An arrow: an event that changes the mode |

* Answer: Mode (state) → C. A box: what the instrument is doing now; Event → A. Something that happens: a pad goes down or up; Transition → D. An arrow: an event that changes the mode; mode = "play" → B. Where the program remembers its mode

<!-- Speaker note: Boxes are modes, arrows are transitions, and each arrow is labelled with the event that causes it. -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 18px; }</style>

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Trace it

**KEY starts at 60 and mode at play. Fill in the mode and KEY after each press (pads only: ignore the releases).**

| press | mode after | KEY after |
|---|---|---|
| pad 2 | play | 60 |
| mode pad | ? | ? |
| pad 4 | ? | ? |
| pad 0 | ? | ? |

* Answer: key, 60, play, 52, play, 52

<!-- Speaker note: The mode pad only changes the mode. In key mode, pad 4 sets KEY to 48 + 4 = 52 and goes back to play. Pad 0 then plays 52. -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 24px; }</style>

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Find the mistake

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

* Answer: line 6

<!-- Speaker note: Line 6 switches mode on every event of the mode pad, its release too. The press switches to key mode, and letting go switches straight back to play, so the next pad just plays a note. Only switch on event.pressed. -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 26px; }</style>

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Vary: order the loop



<!-- Speaker note: What this step is for: Ordering the loop shows the shape every mode program has: first check the mode pad, then ask which mode it is, and do that mode's job. For students who need more support: A blank state diagram card: two boxes and two arrows to label. For early finishers: Add a third mode, scale: the next pad chooses between major, minor and pentatonic SCALE lists. The hard part, on purpose: Students try to code a feature before they know its modes, and end up with tangled ifs. Insist on the diagram first: boxes, arrows, labels. When students get stuck: The mode pad seems to do nothing. Ask: What happens when you let go of the mode pad? Fix: The release is an event too, so it switches back: only switch on event.pressed. / UnboundLocalError or KEY never changes. Ask: Is the loop inside a function? Fix: Keep it at the top level, as in the lesson, or use global KEY inside the function. / Notes stick after switching mode. Ask: What happens to a held note when the mode changes? Fix: Stop held notes (send note off for everything in playing) when you leave play mode. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## On your Pico: two modes

Add these two lines before the loop:

then use this loop (add your lever and stick code back inside `if mode == "play":`):

<!-- Speaker note: What this step is for: Running a two-mode instrument and watching the mode change in the serial monitor makes the invisible variable visible. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## A looper's arrows

**A looper has three modes: waiting, recording and looping. Which event should move it from recording to looping?**

- Nothing: it moves on by itself
- Releasing any pad
- Any pad going down
- Pressing the record pad again

* Answer: Pressing the record pad again

<!-- Speaker note: A transition should come from an event the player chooses on purpose, not from the notes they are playing. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Show the mode

**Your player can't see which mode the instrument is in. What would help most?**

- Print the mode in the serial monitor
- Use more modes
- Hide the mode pad
- Show the mode: a light, a sound or a different note

* Answer: Show the mode: a light, a sound or a different note

<!-- Speaker note: A mode the player can't see is a trap. Light the mode pad, play a short sound, or change a pad's colour on a light-up grid. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Make: draw your feature's modes



<!-- Speaker note: What this step is for: Drawing the modes and transitions for the software feature of the challenge instrument, before coding, is the design step this lesson teaches. -->

<!-- Speaker note: Teacher: diagrams on paper, checked by a partner who tries to 'play' it by following the arrows. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Exit ticket

**In a mode program, why must the mode pad switch only on a press?**

* A release is an event too; switching on both would switch mode twice, or let the release count as the next pad.

<!-- Speaker note: Students answer on paper or a mini whiteboard before the reveal. Anyone who cannot answer needs the main idea again next lesson. Where this leads: Next: Challenge: an instrument for a player (its software feature is built from modes). Python functions and events › Events, for events in Python. -->
