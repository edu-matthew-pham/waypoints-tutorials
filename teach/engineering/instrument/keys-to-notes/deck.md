---
marp: true
theme: default
html: true
---

# Keys to notes

Build an instrument · Play it

<!-- Speaker note: Students turn key numbers into notes with a list (a scale as steps up from a starting note), change key by changing one number (KEY), add a sharp lever on the joystick's press, find a note off that recalculates the note and so misses it, fix it by remembering each key's note, and choose a scale for a player. About 50 minutes (Predict 3 min · Try 6 min · Worked example 10 min · Vary 8 min · On your Pico 12 min · Practise and Make 11 min). Sources: CircuitPython keypad module (KeyMatrix, events), https://docs.circuitpython.org/en/latest/shared-bindings/keypad/ (checked 10 December 2026). -->

---

## Today

- I can use a list to turn key numbers into notes.
- I can change the key of an instrument with one number.
- I can explain why the program remembers each key's note.

<!-- Speaker note: Before class: Kit: the keypad from lesson 4, plus the joystick's SW pin on GP16 and its GND to GND (a lever). The whole joystick is wired in lesson 6. Music: a major scale steps up 2, 2, 1, 2, 2, 2, 1 semitones (tone, tone, semitone…). A minor scale (natural) is 0, 2, 3, 5, 7, 8, 10. Pentatonic is 0, 2, 4, 7, 9. No music reading is needed; a music teacher may want to co-teach this lesson. The sharp lever is our name, after a harpist's pedals and levers. A flat lever (−1) works the same way. Without a Pico, the No Pico? task opens the Pico simulator above the board with the keypad and the lever (Press, GP16), running the scale program; its notes play through the board, counted separately from a real Pico's. Teacher: Worked example: make a table on the board: key number, SCALE[k], note. Teacher: Find the mistake: act it out. Press, let go of the lever, let go of the key: which note does Sam stop? -->

---

## Why it matters

> Notes 60 to 75 in a row include every black key, so most tunes need awkward jumps. Real instruments are laid out for music: a harp has only the notes of one scale, and a lever when it needs another. Do the same with one list and one number.

<!-- Speaker note: Lesson 4 played note `60 + key_number`: every key on a piano, black ones included. Most tunes use only the seven notes of a **scale**. A list in the code can say which ones: ```python KEY = 60 SCALE = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19, 21, 23, 24, 26] note = KEY + SCALE[k] ``` `SCALE` lists the steps up from the starting note: C major is up 2, 2, 1, 2, 2, 2, 1, then again an octave higher. **`KEY`** is the starting note. Change `KEY` and every note moves together: the same tune, higher or lower. Musicians call that **changing key** (or **transposing**). For the odd note outside the scale, a **sharp lever**: hold the joystick's press, and the next key you press plays one note higher. -->

---

<span style="background:#dbeafe; color:#1a1a1a; border:1.5px solid #3b82f6; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">💬 Discussion</span>

## Predict

**KEY is 60 and you play a tune. You change KEY to 67 and play the same keys. What do you hear?**

- The same tune, lower
- A different tune
- The same tune, higher
- Only the first note changes

<!-- Speaker note: What happens: The same tune, 7 notes higher. Every note is KEY + its step, so every note moved up by 7: the tune now starts on G. Take two or three predictions before anyone runs it. -->

<!-- Speaker note: Teacher: play the same tune in two keys on the board; ask what changed and what didn't. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

{{embed: https://tutorials.learningwaypoints.com/_playground-board/index.html?id=deck%2Fengineering%2Finstrument%2Fkeys-to-notes%2Fstep-2&code=widget%3A+midi%0Atools%3A+sound%2C+pretend%0Apretend%3A+keypad%0Akeys%3A+C4-E6%0Anotes%3A+60+62+64+65+67+69+71+72+74+76+77+79+81+83+84+86%0A&fresh=1}}

[Open this step in the tutorial](https://tutorials.learningwaypoints.com/engineering/instrument/keys-to-notes/?full=step-2#step-2)

<!-- Speaker note:  -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 25px; }</style>

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## What happened?

* The same tune, 7 notes higher. Every note is KEY + its step, so every note moved up by 7: the tune now starts on G.

<!-- Speaker note: Reveal after running. Ask who predicted it, and what made them think so. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## One key

**KEY = 60. SCALE[4] is 7. Which note does key 4 play?**

* Answer: 67

<!-- Speaker note: 60 + 7 = 67, G. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Key and lever

**KEY = 62 (D). Key 4 with the lever held. Which note?**

* Answer: 70

<!-- Speaker note: 62 + 7 + 1 = 70. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Find the mistake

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

* Answer: line 9

<!-- Speaker note: Line 9 works the note out again, with the lever as it is now. If the lever was let go first, it names a note one lower than the one playing, so the real note never stops. Remember the note each key started (playing[k]) and stop that one. -->

<style scoped>pre, marp-pre { font-size: 0.65em; line-height: 1.25; }</style>

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Vary: remember what each key started



- **Order the loop:** 
- **Change key:** 

<!-- Speaker note: What this step is for: Ordering the loop with playing shows the fix for Sam's bug: save the note when the key goes down, and stop that same note when it comes up. For students who need more support: A printed table: key number, step, note (KEY = 60), filled in for the first four keys. For early finishers: Add a second lever on another pin that plays a flat (−1), or a button that moves KEY up an octave (+12) while held. The hard part, on purpose: SCALE[k] is list indexing in a musical disguise. Students who did the Python lists lesson recognise it; others need the table of key, step and note on the board. When students get stuck: IndexError: list index out of range. Ask: How many numbers are in SCALE, and how many keys are there? Fix: SCALE needs 16 numbers, one per key. / Notes stick after using the lever. Ask: Which note does the note off name? Fix: Save it in playing[k] on press and stop that one. / Every note is one too high. Ask: Is the lever's wire on GP16 and GND? Fix: With nothing on GP16 the pull-up reads True (not held); a wire to GND by mistake holds the lever down. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## On your Pico: your scale



- **Wire the lever:** ![Wiring: the keypad as before, plus two wires from the joystick module: SW to pin 21 (GP16) and GND to pin 23.](wiring-lever.svg) The scale program:
- **Play it:** 
- **No Pico?:** The board opens a pretend Pico with the keypad and the lever (Press, GP16) on these pins, running the scale program.

[Open this step](https://tutorials.learningwaypoints.com/engineering/instrument/keys-to-notes/?full=step-5#step-5)

<!-- Speaker note: What this step is for: A real keypad playing a scale, with the joystick's press as a lever, is the first version of an instrument someone could play a tune on. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## A minor scale

**A minor scale is SCALE = [0, 2, 3, 5, 7, 8, 10, 12]. With KEY = 57 (A), which note does SCALE[2] give?**

* Answer: 60

<!-- Speaker note: 57 + 3 = 60. A minor's third note is C. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Who is it for?

**A pentatonic scale has five notes an octave: 0, 2, 4, 7, 9. Any of its notes sound fine together. Who might it suit best?**

- A pianist who wants every note
- A young child who presses keys at random
- Someone who plays only sharps
- Nobody: five notes is too few

* Answer: A young child who presses keys at random

<!-- Speaker note: With no 'wrong' notes, random presses still sound musical. The scale is a design choice for a player. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Make: a scale for a player



<!-- Speaker note: What this step is for: Choosing KEY and SCALE for a particular person applies the move as a design decision, not just code. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Exit ticket

**KEY = 65 and SCALE[3] = 5. Which note does key 3 play, and with the lever held?**

* 70, and 71 with the lever.

<!-- Speaker note: Students answer on paper or a mini whiteboard before the reveal. Anyone who cannot answer needs the main idea again next lesson. Where this leads: Next: Add expression (the joystick's two directions). Code: Python Foundations › lists, for lists and indexing. -->
