---
title: "Sound from the Pico"
subtitle: "Build an instrument · On its own · Lesson 8"
---

# Sound from the Pico

**Name:** {{field-24}} **Date:** {{field-15}} **Class:** {{field-15}}

> **Key question:** So far the laptop has made every sound; the Pico only sent instructions. Unplug the laptop, plug in headphones, and make the instrument play by itself, with a sound you design.


:::teacher-note

**In one sentence:** An optional lesson. Students make the Pico produce sound itself with synthio, CircuitPython's built-in synthesizer, out of the Maker Pi Pico base's audio jack. They separate pitch (how often a wave repeats) from tone (its shape), match envelopes (attack, decay, sustain, release) to instruments, find a release that names a new note, and design a sound for a listener.

**Students should be able to say:** I can explain how a waveform's shape and how often it repeats make a sound. I can describe an envelope as attack, decay, sustain and release. I can make my instrument play from the Pico without a laptop.

**Width:** the unmarked parts are the floor every student does (predict, run, investigate and make). Typical adds the modify practice; wider adds the real-world contexts. They add contexts, not difficulty. Students work in the online tutorial alongside this sheet.

:::


## Predict


:::keep-together

**Note 60 is played twice: once as a sine wave, once as a square wave. Both repeat 262 times a second. What is different?**

☐ Nothing you could hear

☐ The square one is an octave lower

☐ The tone: same note, a different sound

☐ The pitch: the square one is higher

My prediction, and why:

{{lines-3}}

:::


:::teacher-note

**What happens:** The tone. Both are middle C, because both repeat 262 times a second, but the square wave sounds buzzier. Pitch comes from how often; tone comes from the shape.

:::


## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Worked example: envelopes and pitch

1. $\text{pitch} = \text{repeats a second (Hz)}$ — Note 69 is 440 Hz.
2. $\text{octave up} = \times 2$ — Note 81 is 880 Hz.
3. $\text{shape} \to \text{tone}$ — Sine soft, square buzzy.
4. $\text{envelope}$ — Attack, decay, sustain, release: loudness over time.

:::keep-together

### Envelopes

**Match each sound to its envelope.**

A. Slow attack: grows louder after the bow starts

B. Fast attack, long release: rings on after

C. Fast attack, full sustain, stops the moment you let go

D. Fast attack, then fades away even while the key is held

{{columns 60% 40%}}

{{rows 1}}

| Part | Letter |
|---|---|
| `Piano` | |
| `Violin swell` | |
| `Organ` | |
| `Wind chimes` | |

:::


:::teacher-note

**Answer:** Piano → D. Fast attack, then fades away even while the key is held; Violin swell → A. Slow attack: grows louder after the bow starts; Organ → C. Fast attack, full sustain, stops the moment you let go; Wind chimes → B. Fast attack, long release: rings on after

The envelope is a big part of why instruments sound different, even on the same note.

:::


:::keep-together

### Frequencies

**Note 57 is an octave below note 69 (440 Hz). What is its frequency, in hertz?**

Answer: {{field-15}}

:::


:::teacher-note

**Answer:** 220

Down an octave halves it: 220 Hz.

:::


:::keep-together

### Find the mistake

**Sam's synth notes start but never stop. Click the line that goes wrong.**

```
 1  while True:
 2      event = keys.events.get()
 3      if event:
 4          k = event.key_number
 5          hz = synthio.midi_to_hz(KEY + SCALE[k])
 6          if event.pressed:
 7              synth.press(synthio.Note(hz))
 8          else:
 9              synth.release(synthio.Note(hz))
```

Line: {{field-15}}

Why is it wrong?

{{lines-2}}

:::


:::teacher-note

**Answer:** line 9

Line 9 releases a brand-new Note, not the one that is playing. Like a MIDI note off, release must name the same note: save it in playing[k] when you press, and release that one.

:::


:::typical

## Vary: a softer shape


**Sine.** 

**Which suits?.** 

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

:::


:::typical

## On your Pico: no laptop

**Wire it.** The keypad and joystick plug into the base's header sockets on the same pins as before. The jack uses GP18 and GP19, which nothing else uses.

The synth program: the keypad from lesson 5, playing through synthio. It sends MIDI as well, so the board and music apps still hear it.

Try other envelopes: `attack_time=0.5` swells, `release_time=2` rings on.

No Maker base? Skip this optional lesson: the rest of the course doesn't need it. (Other boards with an audio jack work too; your teacher's notes have options.)

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

:::


## Samples and sound


:::keep-together

### Samples

**The synth makes 22050 samples a second. How many numbers does it work out for a 2-second note?**

Answer: {{field-15}}

:::


:::teacher-note

**Answer:** 44100

22050 × 2 = 44 100 numbers, each one calculated as the note plays.

:::


:::keep-together

### Instructions or sound

**MIDI sent 3 numbers to start a note. synthio calculates about 22 000 a second. What does that tell you?**

☐ They're the same amount of work

☐ synthio must be broken or too slow

☐ MIDI is a lower-quality kind of sound

☐ Making sound is more work than describing it

:::


:::teacher-note

**Answer:** Making sound is more work than describing it

Instructions are small; sound is big. That's why the laptop or the synth does the heavy work, and MIDI just says what to play.

:::


## Make: design a sound


Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

## Exit ticket

:::keep-together

**Two notes have the same pitch but sound different. What is the same about their waves, and what is different?**

{{lines-3}}

:::


:::teacher-note

**Answer:** They repeat the same number of times a second (same frequency); their shape (waveform) or envelope is different.

:::

