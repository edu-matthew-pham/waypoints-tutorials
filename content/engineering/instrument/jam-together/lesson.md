---
order: 11
unit: challenge
optional: true
title: Jam together
summary: "MIDI has 16 channels, so one cable (or one laptop) can carry 16 instruments and keep them apart. Give each instrument its own channel (out_channel in the code, counting from 0), plug them into one laptop through a USB hub, and the board or a music app can play, record and mute each one. Channel 10 is drums."
language: maths
voice: { name: af_heart, speed: 1.1 }
app:
  command: node "$REPO_ROOT/tools/serve.mjs" "$REPO_ROOT/dist/_playground-board" 8605
  url: http://127.0.0.1:8605/index.html
  readySelector: ".mdwrap"
  layout: full
explainClip:
  query: { code: "@board.yml#explain", fresh: 1, id: explain }
  caption: "One channel per instrument"
  say: "Sixteen channels share one cable."
  clip:
    - caption: { text: "This instrument sends on channel 1.", say: "Every message says its channel." }
    - click: { selector: ".mdbtns [data-k='0']" }
    - wait: 1200
    - caption: { text: "Switch it to channel 10, the drums channel, and play again.", say: "Channel ten is drums." }
    - click: "Channel 10"
    - wait: 1200
    - caption: { text: "Same note, but now the message says channel 10. A music app keeps them apart.", say: "Now the app can tell the two players apart." }
    - click: { selector: ".mdbtns [data-k='0']" }
    - wait: 1200
    - expect: { selector: ".mdlog", contains: "on channel 10" }
hook: "Every instrument in the class plays MIDI. Plug them into one laptop and you have a band. But if everyone sends on the same channel, the music app can't tell who played what."
---
A MIDI message says which **channel** it is on, from **1 to 16**: the low part of its first number (144 is note on, channel 1; 145 is note on, channel 2). A music app can give each channel its own sound, volume and mute button. By a long tradition, **channel 10 is drums**.

In CircuitPython the channel is set once, counting from 0:

```python
midi = adafruit_midi.MIDI(midi_out=usb_midi.ports[1], out_channel=1)   # channel 2
```

To jam, plug several Picos into **one laptop through a USB hub** (longer cables help), each on its own channel. The board hears them all and can record the whole jam.

## Predict: two on one channel

```step
stage: predict
insight: "Committing to what happens when two instruments share a channel tests the new move: the channel is how a receiver tells senders apart."
check:
  type: predict
  q: "Two instruments both send on channel 1 into one music app. One player holds middle C; the other plays middle C and lets go. What happens to the first player's note?"
  options: ["It stops too: the note off for 60 on channel 1 stops both", "It keeps going: the app knows which instrument sent it", "It gets louder", "Nothing: two notes can't share a channel"]
  actual: "It stops. The app only sees 'note off, 60, channel 1': it can't tell it came from the other instrument. On different channels, each note off stops only its own note."
```

## Try: two channels

```step
stage: run
insight: "Playing the pretend instrument on two channels, and reading the channel in each message, settles the prediction: the same note on another channel is a separate note."
try: { playground: board, starter: "board.yml#try", height: 760 }
check: { type: board, text: "Play a few notes on channel 1. Then choose channel 2 in the menu under the instrument and play again. Read the channel in each message.", when: "n_channels >= 2", explain: "The same keys, now 145 and 129 instead of 144 and 128: note on and note off, channel 2." }
```

## Worked example: channel numbers

```step
stage: investigate
insight: "Converting between channel numbers, the code's out_channel and the message's first number models the move; Sam's jam plan, which skips the step, is planted after the method."
tasks:
  - smaller:
      check: { type: number, q: "out_channel counts from 0. Which out_channel sends on channel 1?", answer: 0, explain: "Channel 1 is out_channel=0." }
    check: { type: number, q: "Your instrument should be the drums: channel 10. What do you write for out_channel?", answer: 9, feedback: [[10, "out_channel counts from 0."]], explain: "Channel 10 is out_channel=9." }
  - check: { type: number, q: "Note on, channel 1 is 144. What is note on, channel 3?", answer: 146, explain: "144 + 2 = 146: the channel is added to the first number, counting from 0." }
  - check:
      type: bug
      code: "plan.txt#sam"
      text: "Sam's jam plan can't work. Click the line where it first goes wrong."
      answer: 3
      fault: logic
      misconception: midi-one-channel-for-all
      explain: "Line 3: on one channel the app hears one instrument. It can't give each player a sound or mute one, and a note off from one player stops the others' notes. Each instrument needs its own out_channel."
```

```worked
\text{channel} = \text{out\_channel} + 1 :: The code counts from 0.
\text{drums} = \text{channel 10} = \text{out\_channel } 9 :: A long-standing MIDI convention.
\text{note on, channel } c = 143 + c :: 144 for channel 1, 145 for channel 2.
```

### Code to channel

### Message numbers

### Find the mistake

## Vary: plan the band

```step
stage: modify
insight: "Assigning channels and roles across a group applies the move to a real arrangement: who plays what, on which channel."
check:
  type: match
  q: "Four instruments in the class jam. Match each to a sensible out_channel."
  pairs:
    - ["Melody keypad (channel 1)", "out_channel=0"]
    - ["Bass buttons (channel 2)", "out_channel=1"]
    - ["Chord pads (channel 3)", "out_channel=2"]
    - ["Drum pads (channel 10)", "out_channel=9"]
  explain: "Each instrument a channel of its own; the drums on 10, so a music app plays drum sounds there."
```

## On your Pico: jam

```step
stage: modify
tier: typical
insight: "Several real instruments on one board, on separate channels, and a recorded jam is the course's ensemble ending."
try: { playground: board, starter: "board.yml#jam", height: 600 }
tasks:
  - check: { type: reflect, text: "Our group agreed a channel each, set out_channel in each program, plugged our Picos into one laptop through a USB hub, and connected the board." }
  - check: { type: board, text: "Play together, then record 30 seconds of the jam.", when: "n_device >= 1 and n_channels >= 2 and rec_secs >= 30", explain: "A recorded jam. Download the MIDI and open it in a music app: each channel becomes its own track, ready to mix." }
```

### Set the channels

### Record the jam

No hub, or only one Pico? Play with the pretend instrument on another channel, beside a real one.

## Practise: in a music app

```step
stage: practise
insight: "Using channels to explain what a music app can do with a recorded jam."
tasks:
  - check:
      type: question
      q: "You open the jam's MIDI file in GarageBand or BandLab. Why can you make the bass quieter without changing the melody?"
      options: ["Each channel becomes its own track", "The app guesses which notes are bass", "MIDI files have no volume at all", "You can't: it's one recording"]
      answer: 0
      feedback: [null, "It doesn't need to guess: the channel says.", "Each channel can have its own volume.", "It's MIDI: instructions per channel, not one sound."]
      explain: "Each channel becomes a track with its own sound, volume and mute: the payoff of giving every instrument its own channel."
  - check: { type: number, q: "How many instruments can share one MIDI connection and still be told apart?", answer: 16, explain: "16 channels." }
```

### Separate tracks

### How many?

## Make: a piece for the band

```step
stage: make
insight: "Planning who plays what, on which channel, and recording the result is a small arrangement, the musical version of a design brief."
check: { type: reflect, text: "Our group chose a short piece (or made one up), decided who plays the melody, bass, chords and drums, set the channels, and recorded it. We listened back and changed one thing." }
```
