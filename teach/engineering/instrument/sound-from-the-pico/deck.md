---
marp: true
theme: default
html: true
---

# Sound from the Pico

Build an instrument · On its own

<!-- Speaker note: An optional lesson. Students make the Pico produce sound itself with synthio, CircuitPython's built-in synthesizer, out of the Maker Pi Pico base's audio jack. They separate pitch (how often a wave repeats) from tone (its shape), match envelopes (attack, decay, sustain, release) to instruments, find a release that names a new note, and design a sound for a listener. About 50 minutes (Predict 3 min · Try 5 min · Worked example 10 min · Vary 6 min · On your Pico 15 min · Practise and Make 11 min). Sources: Adafruit: Audio Synthesis with CircuitPython synthio, https://learn.adafruit.com/audio-synthesis-with-circuitpython-synthio (checked 10 December 2026); todbot: CircuitPython synthio tutorial (Pico and Pico 2), https://github.com/todbot/CircuitPython_Synthio_Tutorial (checked 10 December 2026); CNX Software: Maker Pi Pico review (audio jack on GP18–19, buzzer on GP18 with a switch), https://www.cnx-software.com/2021/02/22/maker-pi-pico-stem-board-mini-review-with-circuitpython/ (checked 10 December 2026); CircuitPython audiopwmio (PWMAudioOut), https://docs.circuitpython.org/en/stable/shared-bindings/audiopwmio/index.html (checked 10 December 2026). -->

---

## Today

- I can explain how a waveform's shape and how often it repeats make a sound.
- I can describe an envelope as attack, decay, sustain and release.
- I can make my instrument play from the Pico without a laptop.

<!-- Speaker note: Before class: Kit: the Maker Pi Pico base (Cytron), whose 3.5mm stereo jack is on GP18 and GP19 with filtering for PWM audio. Slide its audio switch away from the buzzer (the buzzer is also on GP18). Headphones or a small powered speaker: the jack is unamplified PWM and can be loud in headphones, so start with them away from ears. A USB power bank shows it working with no laptop. The keypad and joystick wiring is unchanged (GP2–GP9, GP16, GP26, GP27); with the Pico seated in the base, the jumpers go into the base's header sockets. Its LEDs light on every pin used, which helps debugging. Optional because it needs the base (or another board with an audio jack). PWM audio is lo-fi; an I2S DAC board (such as a PCM5102) sounds much cleaner and is an extension. synthio is built into CircuitPython (no library needed). Sound as numbers in Digital systems covers samples; this lesson is the same idea running live. Teacher: On your Pico: check the audio switch first if there's no sound. -->

---

## Why it matters

> So far the laptop has made every sound; the Pico only sent instructions. Unplug the laptop, plug in headphones, and make the instrument play by itself, with a sound you design.

<!-- Speaker note: **synthio** is a synthesizer built into CircuitPython. Instead of sending MIDI, the Pico works out the sound itself, thousands of numbers a second, and plays it out of an **audio jack**. The Maker Pi Pico base has one, on **GP18** and **GP19**. Two things decide what a note sounds like: - The **waveform**: the shape of one wave, repeated. How many times a second it repeats is the **pitch** (note 69 repeats 440 times a second, 440 **hertz**). The shape is the **tone**: a smooth **sine** sounds soft and pure, a **square** sounds hollow and buzzy, like an old video game. - The **envelope**: how loud the note is over time. **Attack** is how quickly it gets loud, **decay** how far it drops after that, **sustain** the level it holds while the key is down, **release** how long it fades after you let go. ```python import board import audiopwmio import synthio audio = audiopwmio.PWMAudioOut(board.GP18, right_channel=board.GP19) synth = synthio.Synthesizer(sample_rate=22050) audio.play(synth) ``` This links to *Sound as numbers*: 22050 samples a second, each one a number the Pico calculates. -->

---

<span style="background:#dbeafe; color:#1a1a1a; border:1.5px solid #3b82f6; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">💬 Discussion</span>

## Predict

**Note 60 is played twice: once as a sine wave, once as a square wave. Both repeat 262 times a second. What is different?**

- Nothing you could hear
- The square one is an octave lower
- The tone: same note, a different sound
- The pitch: the square one is higher

<!-- Speaker note: What happens: The tone. Both are middle C, because both repeat 262 times a second, but the square wave sounds buzzier. Pitch comes from how often; tone comes from the shape. Take two or three predictions before anyone runs it. -->

<!-- Speaker note: Teacher: play middle C on both boards before revealing; ask what is the same. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

{{embed: https://tutorials.learningwaypoints.com/_playground-board/index.html?id=deck%2Fengineering%2Finstrument%2Fsound-from-the-pico%2Fstep-2&code=widget%3A+midi%0Atools%3A+sound%2C+pretend%0Apretend%3A+keypad%0Akeys%3A+C4-E6%0Anotes%3A+60+62+64+65+67+69+71+72+74+76+77+79+81+83+84+86%0Awave%3A+square%0A&fresh=1}}

[Open this step in the tutorial](https://tutorials.learningwaypoints.com/engineering/instrument/sound-from-the-pico/?full=step-2#step-2)

<!-- Speaker note:  -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 25px; }</style>

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## What happened?

* The tone. Both are middle C, because both repeat 262 times a second, but the square wave sounds buzzier. Pitch comes from how often; tone comes from the shape.

<!-- Speaker note: Reveal after running. Ask who predicted it, and what made them think so. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Envelopes

**Match each sound to its envelope.**

| | |
|---|---|
| `Piano` | A. Slow attack: grows louder after the bow starts |
| `Violin swell` | B. Fast attack, long release: rings on after |
| `Organ` | C. Fast attack, full sustain, stops the moment you let go |
| `Wind chimes` | D. Fast attack, then fades away even while the key is held |

* Answer: Piano → D. Fast attack, then fades away even while the key is held; Violin swell → A. Slow attack: grows louder after the bow starts; Organ → C. Fast attack, full sustain, stops the moment you let go; Wind chimes → B. Fast attack, long release: rings on after

<!-- Speaker note: The envelope is a big part of why instruments sound different, even on the same note. -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 17px; }</style>

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Frequencies

**Note 57 is an octave below note 69 (440 Hz). What is its frequency, in hertz?**

* Answer: 220

<!-- Speaker note: Down an octave halves it: 220 Hz. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Find the mistake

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

* Answer: line 9

<!-- Speaker note: Line 9 releases a brand-new Note, not the one that is playing. Like a MIDI note off, release must name the same note: save it in playing[k] when you press, and release that one. -->

<style scoped>pre, marp-pre { font-size: 0.65em; line-height: 1.25; }</style>

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Vary: a softer shape



- **Sine:** 
- **Which suits?:** 

[Open this step](https://tutorials.learningwaypoints.com/engineering/instrument/sound-from-the-pico/?full=step-4#step-4)

<!-- Speaker note: What this step is for: The same keys in a sine wave make the tone difference audible side by side with the square board. For students who need more support: A sketch of an envelope as a line rising and falling, with A, D, S and R marked. For early finishers: Make the joystick bend synthio notes too: each synthio.Note has a bend you can set (in octaves) from the stick's amount. The hard part, on purpose: Pitch and tone are easy to mix up. Play the two boards one after the other, same keys, and ask what stayed the same. When students get stuck: No sound from the jack. Ask: Which way is the audio switch? Fix: Away from the buzzer, towards the jack. Then check the headphones are fully in. / Notes never stop. Ask: Which Note does release get? Fix: The one saved when it was pressed (playing[k]), not a new one. / The sound crackles or cuts out. Ask: Is the loop doing anything slow, like printing every time? Fix: Remove prints from the loop; lower sample_rate if needed. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## On your Pico: no laptop

**Wire it.** The keypad and joystick plug into the base's header sockets on the same pins as before. The jack uses GP18 and GP19, which nothing else uses.

The synth program: the keypad from lesson 5, playing through synthio. It sends MIDI as well, so the board and music apps still hear it.

Try other envelopes: `attack_time=0.5` swells, `release_time=2` rings on.

No Maker base? Skip this optional lesson: the rest of the course doesn't need it. (Other boards with an audio jack work too; your teacher's notes have options.)

<!-- Speaker note: What this step is for: Hearing the keypad through headphones from the Pico alone shows the whole instrument working without a computer. -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 22px; }</style>

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Samples

**The synth makes 22050 samples a second. How many numbers does it work out for a 2-second note?**

* Answer: 44100

<!-- Speaker note: 22050 × 2 = 44 100 numbers, each one calculated as the note plays. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Instructions or sound

**MIDI sent 3 numbers to start a note. synthio calculates about 22 000 a second. What does that tell you?**

- They're the same amount of work
- synthio must be broken or too slow
- MIDI is a lower-quality kind of sound
- Making sound is more work than describing it

* Answer: Making sound is more work than describing it

<!-- Speaker note: Instructions are small; sound is big. That's why the laptop or the synth does the heavy work, and MIDI just says what to play. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Make: design a sound



<!-- Speaker note: What this step is for: Choosing a waveform and envelope for a particular listener applies the move as a design decision. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Exit ticket

**Two notes have the same pitch but sound different. What is the same about their waves, and what is different?**

* They repeat the same number of times a second (same frequency); their shape (waveform) or envelope is different.

<!-- Speaker note: Students answer on paper or a mini whiteboard before the reveal. Anyone who cannot answer needs the main idea again next lesson. Where this leads: Next: Modes (an instrument that remembers), then the challenge: an instrument for a player. Digital systems › Sound as numbers (samples); Science: waves (frequency and pitch). -->
