---
title: Sound in the browser in 5 minutes
---
## The idea in plain words

The browser has a synth built in, **Web Audio**. `new AudioContext()` makes it; an **oscillator** makes a wave at a **frequency** (hertz); `connect(audio.destination)` sends it to the speakers; `start()` and `stop(time)` switch it on and off. People count notes (60 is middle C, +12 an octave); the oscillator wants hertz, so `noteToFreq(note)` converts (69 is 440 Hz, 12 up doubles it). A sound has a **waveform** (`osc.type`: sine, triangle, square, sawtooth) and an **envelope**: a **gain** ramped up over the attack and down over the release.

## Why programmers use it

- **Games, music apps and alerts** all make sound this way, without sound files.
- **MIDI** carries note numbers, not sound, so a synth page plus `midi.js` lets any MIDI instrument play it.

## An everyday picture, and where it breaks

A torch with a dimmer: the oscillator is the bulb (its colour is the waveform), the gain is the dimmer, the envelope is how fast you turn it up and down. It breaks because the whole fade is set ahead at the start, on the audio clock.

## Try it yourself (5 minutes)

1. Run A note from a number and play notes 60 and 72.
2. In Shape the sound, set Attack to 1 and Release to 2, then try every wave.
3. Open the synth project's example and press "Play from a MIDI instrument": a pretend keyboard opens in the preview.

## Questions students ask

- **Why no sound?** Volume, a missing `connect`, a missing `start`, or `audio.resume()` taken out of the click handler (browsers keep sound off until someone clicks).
- **Why does it say non-finite?** A slider's value is text; use `Number(box.value)`.
- **Why can't the preview hear my Pico?** It is sandboxed. Download the page and open it in Chrome or Edge.

## How it connects

The words (waveform, envelope, attack, release) are the same as in Build an instrument, where the Pico makes the sound itself with synthio.
