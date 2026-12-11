---
title: "Jam together"
subtitle: "Build an instrument · Challenge · Lesson 10"
---

# Jam together

**Name:** {{field-24}} **Date:** {{field-15}} **Class:** {{field-15}}

> **Key question:** Every instrument in the class plays MIDI. Plug them into one laptop and you have a band. But if everyone sends on the same channel, the music app can't tell who played what.


:::teacher-note

**In one sentence:** An optional ensemble lesson. Students learn that MIDI's 16 channels keep instruments apart (out_channel counts from 0; channel 10 is drums), predict what goes wrong when two instruments share a channel, play the pretend instrument on two channels, find a jam plan where everyone stays on channel 1, plan a band, and record a jam of real instruments on one laptop.

**Students should be able to say:** I can explain why each instrument in a jam needs its own MIDI channel. I can set an instrument's channel in code (out_channel counts from 0). I can record and mix a jam of several instruments.

**Width:** the unmarked parts are the floor every student does (predict, run, investigate and make). Typical adds the modify practice; wider adds the real-world contexts. They add contexts, not difficulty. Students work in the online tutorial alongside this sheet.

:::


## Predict


:::keep-together

**Two instruments both send on channel 1 into one music app. One player holds middle C; the other plays middle C and lets go. What happens to the first player's note?**

☐ Nothing: two notes can't share a channel

☐ It gets louder

☐ It stops too: the note off for 60 on channel 1 stops both

☐ It keeps going: the app knows which instrument sent it

My prediction, and why:

{{lines-3}}

:::


:::teacher-note

**What happens:** It stops. The app only sees 'note off, 60, channel 1': it can't tell it came from the other instrument. On different channels, each note off stops only its own note.

:::


## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Worked example: channel numbers

1. $\text{channel} = \text{out\_channel} + 1$ — The code counts from 0.
2. $\text{drums} = \text{channel 10} = \text{out\_channel } 9$ — A long-standing MIDI convention.
3. $\text{note on, channel } c = 143 + c$ — 144 for channel 1, 145 for channel 2.

:::keep-together

### Code to channel

**Your instrument should be the drums: channel 10. What do you write for out_channel?**

Answer: {{field-15}}

:::


:::teacher-note

**Answer:** 9

Channel 10 is out_channel=9.

:::


:::keep-together

### Message numbers

**Note on, channel 1 is 144. What is note on, channel 3?**

Answer: {{field-15}}

:::


:::teacher-note

**Answer:** 146

144 + 2 = 146: the channel is added to the first number, counting from 0.

:::


:::keep-together

### Find the mistake

**Sam's jam plan can't work. Click the line where it first goes wrong.**

```
 1  Four of us plug our Picos into one laptop through a USB hub.
 2  The board hears all four instruments at once.
 3  We all keep out_channel=0, because the code already works.
 4  In the music app, we give each channel its own sound.
 5  Then we record the jam and mute anyone who is too loud.
```

Line: {{field-15}}

Why is it wrong?

{{lines-2}}

:::


:::teacher-note

**Answer:** line 3

Line 3: on one channel the app hears one instrument. It can't give each player a sound or mute one, and a note off from one player stops the others' notes. Each instrument needs its own out_channel.

:::


:::typical

## Vary: plan the band


Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

:::


:::typical

## On your Pico: jam


**Set the channels.** 

**Record the jam.** No hub, or only one Pico? Play with the pretend instrument on another channel, beside a real one.

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

:::


## In a music app


:::keep-together

### Separate tracks

**You open the jam's MIDI file in GarageBand or BandLab. Why can you make the bass quieter without changing the melody?**

☐ You can't: it's one recording

☐ The app guesses which notes are bass

☐ Each channel becomes its own track

☐ MIDI files have no volume at all

:::


:::teacher-note

**Answer:** Each channel becomes its own track

Each channel becomes a track with its own sound, volume and mute: the payoff of giving every instrument its own channel.

:::


:::keep-together

### How many?

**How many instruments can share one MIDI connection and still be told apart?**

Answer: {{field-15}}

:::


:::teacher-note

**Answer:** 16

16 channels.

:::


## Make: a piece for the band


Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

## Exit ticket

:::keep-together

**Two instruments share channel 1. What goes wrong, and how do you fix it?**

{{lines-3}}

:::


:::teacher-note

**Answer:** The receiver can't tell them apart: one player's note off stops the other's note, and they can't have separate sounds or mutes. Give each its own out_channel.

:::

