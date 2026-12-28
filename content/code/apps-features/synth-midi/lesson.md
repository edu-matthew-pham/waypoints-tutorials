---
order: 9
unit: extensions
title: "Synth, drums and MIDI"
summary: "Play notes and drum sounds from buttons, then use the same synth with MIDI input."
language: maths
shape: build
---
You'll make a small beat box. You can build and test the on-screen buttons with no instrument. For the MIDI part, a USB MIDI keyboard or a Pico configured as a MIDI instrument lets you test the same app with a physical key. You'll use button events and a Dropdown.

## Try the finished feature

```step
stage: info
try: { playground: appbuilder, starter: "app.json#done", tab: run, level: 4, height: 560 }
check: { type: reflect, text: "I played a note and a drum, then changed how the note sounded." }
```

Click **Play C**, then **Kick**. Pick **square** and click **Play C** again. The note is still C, but its sound changes.

## Make the buttons play sounds

```step
stage: run
try: { playground: appbuilder, starter: "app.json#start", keep: build, level: 4, height: 640 }
guide: open
check:
  type: code
  text: "Both note buttons, both drum buttons and the waveform picker control the synth."
  rules: {"contains": ["extension music"], "event": [["when NoteCButton is clicked", "Play note 60 for 0.4 s"], ["when NoteGButton is clicked", "Play note 67 for 0.4 s"], ["when KickButton is clicked", "Play drum \"kick\""], ["when SnareButton is clicked", "Play drum \"snare\""], ["when WavePicker choice changes", "Set synth wave to WavePicker.value"]]}
hint:
  - "Turn on Music under Options › Extensions and start with a single button click."
  - "Use Play note for pitched sounds and Play drum for kick and snare."
  - "Look for Set synth wave. Read WavePicker.value when the choice changes."
```

Turn on **Music** under **Options › Extensions**. On clicks, make `NoteCButton` play 60 and `NoteGButton` play 67, both for 0.4 seconds. These are MIDI note numbers. Make `KickButton` play the drum `"kick"` and `SnareButton` play `"snare"`. When `WavePicker` changes choice, set the synth wave to `WavePicker.value`. Try the same note with two waveforms and listen for what changes.

## Use the note that arrives from MIDI

```step
stage: run
try: { playground: appbuilder, starter: "app.json#sol-step-2", keep: build, level: 4, height: 640 }
guide: open
check:
  type: code
  text: "A MIDI note triggers playback and shows its note number."
  rules: {"event": [["when MIDI note is pressed", "Play note MIDI.note for 0.4 s", "Set MidiText text to", "{MIDI.note}"]]}
hint:
  - "The Music extension you turned on already has what you need. Look for the MIDI condition that runs when a key is pressed."
  - "Use the note number that came in with the event instead of the fixed number 60."
  - "Use MIDI.note for playback and put {MIDI.note} inside quotes when you show it in MidiText."
```

The **Music** extension can hear a MIDI keyboard too. When a **MIDI note is pressed**, play `MIDI.note` for 0.4 seconds and set `MidiText` to `"MIDI note: {MIDI.note}"`. The note number comes from the instrument each time you press a key. If you have a keyboard or Pico, connect it over USB, run the app in Chrome or Edge and allow MIDI if asked. Otherwise, trace the event with two different note numbers. The check reads your events in either case.

## Check pitch and waveform

```step
stage: investigate
check:
  type: question
  q: "What happens to the middle C button after the user switches from sine to square?"
  options:
    - "It plays a higher note with the same sound."
    - "It plays a lower note with the same sound."
    - "It plays the same pitch with a different sound."
  answer: 2
  feedback: ["The button still plays note 60. Changing the wave changes how it sounds.", "The event still supplies 60. The wave setting changes the quality of the sound.", null]
  explain: "Changing the waveform changes the sound quality. The note number still sets the pitch."
```

## Make it yours with an octave pair

```step
stage: make
try: { playground: appbuilder, starter: "app.json#sol-step-3", keep: build, level: 4, height: 640 }
check: { type: reflect, text: "I tested two buttons whose notes are an octave apart." }
```

Add a button that plays 72 for 0.4 seconds. Try it after playing 60. Twelve MIDI note numbers make an octave, so both notes are C at different pitches.
