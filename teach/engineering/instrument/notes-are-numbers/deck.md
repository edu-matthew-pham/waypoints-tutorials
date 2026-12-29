---
marp: true
theme: default
html: true
---

# Notes are numbers

Build an instrument · Getting started

<!-- Speaker note: Students learn that MIDI sends instructions as numbers (note on 144, note 60, velocity 100; note off 128), not sound. They press the pretend Pico on the midi board and read each message, count note numbers (one per key, 12 an octave), find a note off that names the wrong note, order the loop that turns a press into note on and note off, and send middle C from a real Pico. About 50 minutes (Predict 3 min · Try 7 min · Worked example 10 min · Vary 8 min · On your Pico 12 min · Practise and Make 10 min). Sources: Adafruit CircuitPython MIDI library (adafruit_midi), https://docs.circuitpython.org/projects/midi/en/latest/ (checked 10 December 2026); CircuitPython usb_midi documentation, https://docs.circuitpython.org/en/latest/shared-bindings/usb_midi/ (checked 10 December 2026). -->

---

## Today

- I can explain that MIDI sends instructions as numbers, and the receiver makes the sound.
- I can work out a note's number from middle C (60).
- I can explain why every note on needs a matching note off.

<!-- Speaker note: Before class: The midi board needs Chrome or Edge (Web MIDI; Safari has none). Every page check works with the pretend Pico on the board; the "On your Pico" step is optional. Kit: the Pico and button from lesson 2, plus the adafruit_midi library: download the CircuitPython library bundle matching the Pico's CircuitPython version from circuitpython.org/libraries and copy the adafruit_midi folder into lib on CIRCUITPY. CircuitPython makes the Pico a USB MIDI device by itself (usb_midi), so the laptop needs no driver: tested with a Pico W on CircuitPython 10.3.2 playing a browser piano page. Links: Digital systems › Sound as numbers (recordings store the wave as samples). MIDI against a recording is like a vector shape against a bitmap: instructions versus every pixel. Simplification: a note on with velocity 0 also means note off; the board shows it as one. Channel 1 is sent as 0 in the code (out_channel=0) and shown as 1, as music apps do. Without a Pico, the No Pico? task opens the Pico simulator above the board, running the one-note program: real CircuitPython, and its MIDI plays through the board, counted separately (n_sim) so the real-Pico check stays real. Busy code runs slower than a real Pico; on a slow laptop key presses can lag by about a tenth of a second. Teacher: Try: have students read the numbers aloud: 144 60 100, then 128 60 0. Teacher: On your Pico: if nothing arrives, check adafruit_midi is in lib and the serial monitor shows no error. -->

---

## Why it matters

> Your Pico can't make much sound by itself, but every music app on your laptop can. Teach the Pico to speak MIDI, the language music gear has used since 1983, and any of them will play your instrument.

<!-- Speaker note: A recording of music stores the **sound**: thousands of numbers a second describing the wave (as in *Sound as numbers*). **MIDI** stores **instructions** instead, like sheet music for a computer: | Message | Numbers | Means | |---|---|---| | Note on | 144 60 100 | start note 60 (middle C), velocity 100 (how hard) | | Note off | 128 60 0 | stop note 60 | Whatever receives the message decides what it sounds like: a piano, a synth, drums. The same instrument can play a piano app today and a drum kit tomorrow. Note numbers go up one per key, black keys included. **60** is middle C, **61** is the black key above it, **72** is the next C up. -->

---

<span style="background:#dbeafe; color:#1a1a1a; border:1.5px solid #3b82f6; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">💬 Discussion</span>

## Predict

**You press a key on a MIDI keyboard plugged into a laptop, and the laptop plays a piano sound. What went down the USB cable?**

- An electrical signal shaped like the sound wave
- A recording of a piano note
- Nothing: the keyboard plays the sound itself
- A few numbers: note on, which note, how hard

<!-- Speaker note: What happens: A few numbers: 144 60 100 for middle C. The laptop's app turned that into a piano sound. A different app could turn the same numbers into a trumpet. Take two or three predictions before anyone runs it. -->

<!-- Speaker note: Teacher: most pick the recording. Ask what would happen if the laptop chose a trumpet sound instead. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

{{embed: https://tutorials.learningwaypoints.com/_playground-board/index.html?id=deck%2Fengineering%2Finstrument%2Fnotes-are-numbers%2Fstep-2&code=widget%3A+midi%0Atools%3A+sound%2C+pretend%0A&fresh=1}}

[Open this step in the tutorial](https://tutorials.learningwaypoints.com/engineering/instrument/notes-are-numbers/?full=step-2#step-2)

<!-- Speaker note:  -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 25px; }</style>

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## What happened?

* A few numbers: 144 60 100 for middle C. The laptop's app turned that into a piano sound. A different app could turn the same numbers into a trumpet.

<!-- Speaker note: Reveal after running. Ask who predicted it, and what made them think so. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Key numbers

**G4 is 7 keys above middle C (60). What is its note number?**

* Answer: 67

<!-- Speaker note: 60 + 7 = 67. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## An octave up

**A4 is note 69 (the A an orchestra tunes to). What is A5, an octave higher?**

* Answer: 81

<!-- Speaker note: An octave is 12 keys: 69 + 12 = 81. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Find the mistake

**Sam's button plays middle C, but the note never stops, even after letting go. Click the line that goes wrong.**

```
 1  while True:
 2      up = button.value
 3      if was_up and not up:
 4          midi.send(NoteOn(60, 100))
 5      if up and not was_up:
 6          midi.send(NoteOff(62, 0))
 7      was_up = up
```

* Answer: line 6

<!-- Speaker note: Line 6: note off must name the note it stops. NoteOff(62, 0) stops note 62, which was never playing, so 60 keeps sounding. MIDI never stops a note by itself: it waits for 128 60 0. -->

<style scoped>pre, marp-pre { font-size: 0.83em; line-height: 1.25; }</style>

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Vary: the code that sends it



- **Order the loop:** 
- **Why remember?:** 

<!-- Speaker note: What this step is for: Ordering the loop shows how a press becomes two messages: note on when the button goes down, note off when it comes up. Remembering the last reading (was_up) is what turns a held button into one note, not a new note ten times a second. For students who need more support: A strip of piano keys numbered from 60 to 72, to count along. For early finishers: Make the button send velocity 30 for a soft note and 127 for a loud one, depending on a second button. Does the board's sound change? The hard part, on purpose: The jump is from 'a cable carries sound' to 'a cable carries instructions'. The board's message list shows the numbers arriving: point at them while a note sounds. When students get stuck: The note never stops on the board. Ask: Which note does the note off name? Fix: The same number as the note on. / The board shows no instrument after Connect. Ask: Is the browser Chrome or Edge, and did it ask to use MIDI devices? Fix: Allow MIDI in the address bar's site settings, unplug and replug the Pico, then Connect. / ImportError: no module named adafruit_midi. Ask: What is in the lib folder? Fix: Copy the adafruit_midi folder (from the bundle matching the CircuitPython version) into lib. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## On your Pico: play middle C



- **Copy the library:** ![Wiring: the button from lesson 2, joined to pin 4 (GP2) and pin 3 (GND).](wiring-button.svg) The one-note program, to save as code.py:
- **Press it:** 
- **No Pico?:** The board opens a pretend Pico running this program, and its notes arrive on the board.

[Open this step](https://tutorials.learningwaypoints.com/engineering/instrument/notes-are-numbers/?full=step-5#step-5)

<!-- Speaker note: What this step is for: A real Pico's note arriving on the board confirms the whole chain: button, code, USB MIDI, then sound from the laptop. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Which is smaller?

**A 30-second piece is saved two ways: as a sound recording and as a MIDI file. Which is smaller, and why?**

- The MIDI file, because it is compressed
- They're the same: both hold the music
- The MIDI file: a few numbers per note
- The recording: sound is simpler than notes

* Answer: The MIDI file: a few numbers per note

<!-- Speaker note: A recording stores the wave (tens of thousands of samples a second). MIDI stores a few numbers per note: like a list of shapes versus a grid of pixels. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Change the instrument

**You open your MIDI file in a music app and change the instrument from piano to violin. Why can't you do that to a sound recording?**

- You can: it works the same for both
- The recording holds the sound, not the notes
- Recordings can't be opened in music apps
- A violin sound can't be made from MIDI

* Answer: The recording holds the sound, not the notes

<!-- Speaker note: A recording has already chosen the piano sound, so there are no notes to give to another instrument. MIDI says which notes, when, how hard; the app chooses the sound. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Make: your own note



- **Which number?:** 
- **Change it:** 

<!-- Speaker note: What this step is for: Choosing the note number for a named note applies the counting rule to the code. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Exit ticket

**What does the MIDI message 144 67 100 mean, and what stops it?**

* Note on, note 67 (G above middle C), velocity 100. A note off for the same note: 128 67 0.

<!-- Speaker note: Students answer on paper or a mini whiteboard before the reveal. Anyone who cannot answer needs the main idea again next lesson. Where this leads: Next: Sixteen keys on eight wires (the keypad), then Keys to notes (scales and the sharp lever). Digital systems › Sound as numbers, for recordings as samples. -->
