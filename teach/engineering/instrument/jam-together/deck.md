---
marp: true
theme: default
html: true
---

# Jam together

Build an instrument · Challenge

<!-- Speaker note: An optional ensemble lesson. Students learn that MIDI's 16 channels keep instruments apart (out_channel counts from 0; channel 10 is drums), predict what goes wrong when two instruments share a channel, play the pretend instrument on two channels, find a jam plan where everyone stays on channel 1, plan a band, and record a jam of real instruments on one laptop. About 50 minutes (Predict 3 min · Try 5 min · Worked example 8 min · Vary 4 min · Jam 20 min · Practise and Make 10 min). Sources: Adafruit CircuitPython MIDI library (out_channel), https://docs.circuitpython.org/projects/midi/en/latest/ (checked 10 December 2026). -->

---

## Today

- I can explain why each instrument in a jam needs its own MIDI channel.
- I can set an instrument's channel in code (out_channel counts from 0).
- I can record and mix a jam of several instruments.

<!-- Speaker note: Before class: Kit: a USB hub (powered is safer with several Picos), longer USB cables (5 m at most for ordinary cables; active extension cables beyond that), and one laptop for the board, connected to a speaker. Each group of 2–4 sets channels first. Wireless was considered and left for later: CircuitPython can't use the Pico W's Bluetooth (only an external AirLift board), and Wi-Fi depends on the school network letting devices talk to each other. The board plays every channel with the same plain sound. A music app (GarageBand, BandLab, MuseScore) gives each channel its own instrument, and plays drums on channel 10. Download the recording's MIDI and open it there for the mix. For a live class jam without changing `out_channel` on every Pico, Jam Pad (tools.learningwaypoints.com/jam-pad/) tells Picos apart by USB port and gives each one its own card, General MIDI instrument or drum kit, and a looper. Teacher: Jam: agree a tempo first (a clap count-in); the board records whatever happens. -->

---

## Why it matters

> Every instrument in the class plays MIDI. Plug them into one laptop and you have a band. But if everyone sends on the same channel, the music app can't tell who played what.

<!-- Speaker note: A MIDI message says which **channel** it is on, from **1 to 16**: the low part of its first number (144 is note on, channel 1; 145 is note on, channel 2). A music app can give each channel its own sound, volume and mute button. By a long tradition, **channel 10 is drums**. In CircuitPython the channel is set once, counting from 0: ```python midi = adafruit_midi.MIDI(midi_out=usb_midi.ports[1], out_channel=1) # channel 2 ``` To jam, plug several Picos into **one laptop through a USB hub** (longer cables help), each on its own channel. The board hears them all and can record the whole jam. -->

---

<span style="background:#dbeafe; color:#1a1a1a; border:1.5px solid #3b82f6; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">💬 Discussion</span>

## Predict

**Two instruments both send on channel 1 into one music app. One player holds middle C; the other plays middle C and lets go. What happens to the first player's note?**

- Nothing: two notes can't share a channel
- It gets louder
- It stops too: the note off for 60 on channel 1 stops both
- It keeps going: the app knows which instrument sent it

<!-- Speaker note: What happens: It stops. The app only sees 'note off, 60, channel 1': it can't tell it came from the other instrument. On different channels, each note off stops only its own note. Take two or three predictions before anyone runs it. -->

<!-- Speaker note: Teacher: act it out with two students holding the same note. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

{{embed: https://tutorials.learningwaypoints.com/_playground-board/index.html?id=deck%2Fengineering%2Finstrument%2Fjam-together%2Fstep-2&code=widget%3A+midi%0Atools%3A+sound%2C+pretend%0Apretend%3A+keypad%0Akeys%3A+C3-C6%0Anotes%3A+60+62+64+65+67+69+71+72+74+76+77+79+81+83+84+86%0Achannel%3A+choose%0A&fresh=1}}

[Open this step in the tutorial](https://tutorials.learningwaypoints.com/engineering/instrument/jam-together/?full=step-2#step-2)

<!-- Speaker note:  -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 25px; }</style>

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## What happened?

* It stops. The app only sees 'note off, 60, channel 1': it can't tell it came from the other instrument. On different channels, each note off stops only its own note.

<!-- Speaker note: Reveal after running. Ask who predicted it, and what made them think so. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Code to channel

**Your instrument should be the drums: channel 10. What do you write for out_channel?**

* Answer: 9

<!-- Speaker note: Channel 10 is out_channel=9. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Message numbers

**Note on, channel 1 is 144. What is note on, channel 3?**

* Answer: 146

<!-- Speaker note: 144 + 2 = 146: the channel is added to the first number, counting from 0. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Find the mistake

**Sam's jam plan can't work. Click the line where it first goes wrong.**

```
 1  Four of us plug our Picos into one laptop through a USB hub.
 2  The board hears all four instruments at once.
 3  We all keep out_channel=0, because the code already works.
 4  In the music app, we give each channel its own sound.
 5  Then we record the jam and mute anyone who is too loud.
```

* Answer: line 3

<!-- Speaker note: Line 3: on one channel the app hears one instrument. It can't give each player a sound or mute one, and a note off from one player stops the others' notes. Each instrument needs its own out_channel. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Vary: plan the band



<!-- Speaker note: What this step is for: Assigning channels and roles across a group applies the move to a real arrangement: who plays what, on which channel. For students who need more support: A band card: instrument, player, channel, out_channel. For early finishers: Make a drum-pad instrument on channel 10: notes 36 (kick), 38 (snare) and 42 (hi-hat) play drums in most music apps. The hard part, on purpose: Counting from 0 again: channel 10 is out_channel=9. Write the two rows side by side on the board. When students get stuck: The board shows only one channel. Ask: What is out_channel in each program? Fix: Give each a different number and save again. / One Pico isn't heard through the hub. Ask: Does the board list it after Connect? Fix: Replug it; try another hub port or a powered hub. / A drum instrument plays low piano notes instead of drums. Ask: Where is channel=9 written — inside NoteOn(...) or in midi.send(..., channel=9)? Fix: Pass channel=9 to midi.send(NoteOn(note, 100), channel=9) or set out_channel=9 when creating MIDI; adafruit_midi's send() overwrites a channel set on NoteOn alone. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## On your Pico: jam



- **Set the channels:** 
- **Record the jam:** No hub, or only one Pico? Play with the pretend instrument on another channel, beside a real one.

[Open this step](https://tutorials.learningwaypoints.com/engineering/instrument/jam-together/?full=step-5#step-5)

<!-- Speaker note: What this step is for: Several real instruments on one board, on separate channels, and a recorded jam is the course's ensemble ending. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Separate tracks

**You open the jam's MIDI file in GarageBand or BandLab. Why can you make the bass quieter without changing the melody?**

- You can't: it's one recording
- The app guesses which notes are bass
- Each channel becomes its own track
- MIDI files have no volume at all

* Answer: Each channel becomes its own track

<!-- Speaker note: Each channel becomes a track with its own sound, volume and mute: the payoff of giving every instrument its own channel. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## How many?

**How many instruments can share one MIDI connection and still be told apart?**

* Answer: 16

<!-- Speaker note: 16 channels. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Make: a piece for the band



<!-- Speaker note: What this step is for: Planning who plays what, on which channel, and recording the result is a small arrangement, the musical version of a design brief. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Exit ticket

**Two instruments share channel 1. What goes wrong, and how do you fix it?**

* The receiver can't tell them apart: one player's note off stops the other's note, and they can't have separate sounds or mutes. Give each its own out_channel.

<!-- Speaker note: Students answer on paper or a mini whiteboard before the reveal. Anyone who cannot answer needs the main idea again next lesson. Where this leads: Engineering › CAD and fabrication, for bodies; Code: a web synth, to build your own sound page. -->
