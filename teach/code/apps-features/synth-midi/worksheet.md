---
title: "Synth, drums and MIDI"
subtitle: "App features · Extensions · Lesson 8"
---

# Synth, drums and MIDI

**Name:** {{field-24}} **Date:** {{field-15}} **Class:** {{field-15}}

> **Key question:** Play notes and drum sounds from buttons, then use the same synth with MIDI input.


:::teacher-note

**In one sentence:** Play notes and drum sounds from buttons, then use the same synth with MIDI input.

**Students should be able to say:** I can play sounds from events. I can use data from a MIDI event.

**Width:** the unmarked parts are the floor every student does (predict, run, investigate and make). Typical adds the modify practice; wider adds the real-world contexts. They add contexts, not difficulty. Students work in the online tutorial alongside this sheet.

:::


## Try the finished feature

Click **Play C**, then **Kick**. Pick **square** and click **Play C** again. The note is still C, but its sound changes.

## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Check pitch and waveform


:::keep-together

**What happens to the middle C button after the user switches from sine to square?**

☐ It plays a lower note with the same sound.

☐ It plays a higher note with the same sound.

☐ It plays the same pitch with a different sound.

:::


:::teacher-note

**Answer:** It plays the same pitch with a different sound.

Changing the waveform changes the sound quality. The note number still sets the pitch.

:::


## Make it yours with an octave pair

Add a button that plays 72 for 0.4 seconds. Try it after playing 60. Twelve MIDI note numbers make an octave, so both notes are C at different pitches.

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

## Exit ticket

:::keep-together

**Why does the MIDI event use MIDI.note instead of 60?**

{{lines-3}}

:::


:::teacher-note

**Answer:** MIDI.note holds the number of whichever key was pressed.

:::

