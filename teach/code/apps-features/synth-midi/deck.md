---
marp: true
theme: default
html: true
---

# Synth, drums and MIDI

App features · Extensions

<!-- Speaker note: Play notes and drum sounds from buttons, then use the same synth with MIDI input. About 20 minutes. -->

---

## Today

- I can play sounds from events.
- I can use data from a MIDI event.

<!-- Speaker note: Before class: Students need click events and reading a Dropdown. Use low volume. Physical MIDI is optional and requires a supported browser and device. Teacher: Compare C across two waves before comparing C and G. Teacher: Use the automatic MIDI code check when hardware is unavailable. -->

---

## Try the finished feature

Click **Play C**, then **Kick**. Pick **square** and click **Play C** again. The note is still C, but its sound changes.

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps-features/synth-midi/?full=step-2#step-2](https://tutorials.learningwaypoints.com/code/apps-features/synth-midi/?full=step-2#step-2)

<!-- Speaker note: Turn on **Music** under **Options › Extensions**. On clicks, make `NoteCButton` play 60 and `NoteGButton` play 67, both for 0.4 seconds. These are MIDI note numbers. Make `KickButton` play the drum `"kick"` and `SnareButton` play `"snare"`. When `WavePicker` changes choice, set the synth wave to `WavePicker.value`. Try the same note with two waveforms and listen for what changes. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps-features/synth-midi/?full=step-3#step-3](https://tutorials.learningwaypoints.com/code/apps-features/synth-midi/?full=step-3#step-3)

<!-- Speaker note: The **Music** extension can hear a MIDI keyboard too. When a **MIDI note is pressed**, play `MIDI.note` for 0.4 seconds and set `MidiText` to `"MIDI note: {MIDI.note}"`. The note number comes from the instrument each time you press a key. If you have a keyboard or Pico, connect it over USB, run the app in Chrome or Edge and allow MIDI if asked. Otherwise, trace the event with two different note numbers. The check reads your events in either case. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Check pitch and waveform

**What happens to the middle C button after the user switches from sine to square?**

- It plays a lower note with the same sound.
- It plays a higher note with the same sound.
- It plays the same pitch with a different sound.

* Answer: It plays the same pitch with a different sound.

<!-- Speaker note: Changing the waveform changes the sound quality. The note number still sets the pitch. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Make it yours with an octave pair

Add a button that plays 72 for 0.4 seconds. Try it after playing 60. Twelve MIDI note numbers make an octave, so both notes are C at different pitches.

[Open this step](https://tutorials.learningwaypoints.com/code/apps-features/synth-midi/?full=step-5#step-5)

<!-- Speaker note: For students who need more support: Get the C button working before wiring the other buttons. Trace a MIDI input of 67 with the class if no instrument is available. For early finishers: Make one control change both the waveform and a caption that describes the sound. The hard part, on purpose: Students may enter MIDI.note inside quotation marks for Play note. The action expects a number, so use the expression directly. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Exit ticket

**Why does the MIDI event use MIDI.note instead of 60?**

* MIDI.note holds the number of whichever key was pressed.

<!-- Speaker note: Students answer on paper or a mini whiteboard before the reveal. Anyone who cannot answer needs the main idea again next lesson. -->
