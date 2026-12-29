---
marp: true
theme: default
html: true
---

# Shape the sound

The DOM and the browser console · Sound in the browser

<!-- Speaker note: Optional. Students shape a note with a waveform (the oscillator's type, from a menu) and an envelope (a gain ramped up for the attack and down for the release, from sliders), find a slider value read as text, and add a volume control for a chosen player. About 50 minutes (Intro and Predict 10 min · Run 10 min · Investigate 5 min · Make 25 min). The Run, Modify and Make slides have the live playground in them; the tutorial link under it is the backup. -->

---

## Today

- I can change a sound's waveform.
- I can shape how a note starts and fades with an envelope.
- I can add a slider that changes the sound, reading its value as a number.

<!-- Speaker note: Before class: **The words match Build an instrument.** Waveform, envelope, attack and release are the same words that course uses for synthio on the Pico (it adds decay and sustain). Students who take both meet them twice. **Why the ramps are scheduled.** Web Audio is told the whole envelope when the note starts (silent now, loud at now + attack, silent again later) and plays it on its own clock. That's why `now` is saved once. **No note off yet.** Every note here has a fixed length. A real keyboard holds a note while the key is down and starts the release when it comes up; the project after this lesson does that for students who want it. **Classroom sound.** Square and sawtooth are loud at the same volume; keep headphones on or volume low. -->

---

## Why it matters

> A piano, a violin and a flute can all play middle C. What makes them sound different is the shape of the wave and how the note starts and fades.

<!-- Speaker note: - The **waveform** is the shape of the wave: `sine` is soft, `triangle` a little brighter, `square` hollow and buzzy, `sawtooth` bright and harsh. - The **envelope** is how loud the note is over time: **attack** is how long it takes to get loud, **release** how long it takes to fade. A **gain** is a volume knob between the oscillator and the speakers. Ramping it up then down makes the envelope: ```js const amp = audio.createGain(); amp.gain.setValueAtTime(0, now); // silent at the start amp.gain.linearRampToValueAtTime(0.5, now + attack); // up to half volume amp.gain.linearRampToValueAtTime(0, now + attack + release); // fade out osc.connect(amp); amp.connect(audio.destination); ``` A slider is `<input type="range">`. Its value is text, so read it with `Number(...)`. -->

---

<span style="background:#dbeafe; color:#1a1a1a; border:1.5px solid #3b82f6; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">💬 Discussion</span>

## Predict

_The program is 32 lines long: open it in the tutorial and read it together._

[Open this step](https://tutorials.learningwaypoints.com/code/dom/synth-shape/?full=step-1#step-1)

**You slide Attack all the way to 1 and press Play. What do you hear?**

- Nothing for a second, then a sudden note
- The note is higher
- The note swells in over a second, like a bowed string
- The note starts suddenly, like a pluck

<!-- Speaker note: What happens: It swells in: the gain ramps from silent to full over 1 second. A short attack (0.01) starts suddenly, like a pluck or a key. Take two or three predictions before anyone runs it. -->

<!-- Speaker note: Teacher: play a short-attack and long-attack note yourself after the vote. -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 24px; }</style>

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## What happened?

* It swells in: the gain ramps from silent to full over 1 second. A short attack (0.01) starts suddenly, like a pluck or a key.

<!-- Speaker note: Reveal after running. Ask who predicted it, and what made them think so. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Run it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/dom/synth-shape/?full=step-2#step-2](https://tutorials.learningwaypoints.com/code/dom/synth-shape/?full=step-2#step-2)

<!-- Speaker note: **Test it:** press **Run**. Try every wave, then move each slider and play again. Students should be able to say: I tried every wave, a short and a long attack, and a short and a long release. -->

<!-- Speaker note: Teacher: ask which wave each student would use for a calm sound, and which for a game. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Investigate

**Nothing plays, and the Console says a value is non-finite. Click the line where it first goes wrong.**

```
 1  <label>Release <input id="release" type="range" min="0.05" max="2" step="0.01" value="0.5"></label>
 2  <button id="play">Play</button>
 3  <script>
 4    const audio = new AudioContext();
 5    const releaseBox = document.querySelector("#release");
 6    function noteToFreq(note) {
 7      return 440 * Math.pow(2, (note - 69) / 12);
 8    }
 9    function play(note) {
10      audio.resume();
11      const release = releaseBox.value;
12      const now = audio.currentTime;
13      const osc = audio.createOscillator();
14      const amp = audio.createGain();
15      osc.frequency.value = noteToFreq(note);
16      amp.gain.setValueAtTime(0, now);
17      amp.gain.linearRampToValueAtTime(0.5, now + 0.02);
18      amp.gain.linearRampToValueAtTime(0, now + 0.02 + release);
19      osc.connect(amp);
20      amp.connect(audio.destination);
21      osc.start(now);
22      osc.stop(now + 0.02 + release);
23    }
24    document.querySelector("#play").addEventListener("click", function () { play(60); });
25  </script>
```

* Answer: line 11

<!-- Speaker note: Line 11 reads the slider's value as text, so now + attack + release joins text instead of adding, and the ramp gets something that isn't a number. Number(releaseBox.value) fixes it. What this step is for: A slider's value is text: the value-is-text slip from Inputs, now breaking a sound instead of a sum. -->

<!-- Speaker note: Teacher: ask what kind of value a slider gives, and where they met that before (Inputs). -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 20px; }</style>

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Make: a sound for a player

Pick a player: a little kid, a drummer, someone who wants calm music. Add a **Volume** slider, then set the wave and sliders to a sound they'd like. Tell a partner who it's for and why you chose that sound.

[Open this step](https://tutorials.learningwaypoints.com/code/dom/synth-shape/?full=step-4#step-4)

<!-- Speaker note: What this step is for: Goals only: one more control that changes the sound, designed for someone. Hints, in order: Copy the Attack label and slider, change the words and the id to volume, and read it the same way. / const volume = Number(volumeBox.value); then ramp to volume instead of 0.5. Keep the slider between 0 and 1. For students who need more support: Give the Volume slider's HTML and ask only for the two lines in play. For early finishers: Add decay and sustain: ramp up to full, down to a lower level, hold, then release. The hard part, on purpose: The envelope is the new idea: a volume that changes over time, set ahead with ramps. Students who think of code as 'now' are surprised that the whole fade is scheduled at once. When students get stuck: Nothing plays after adding a slider. Ask: Is its value turned into a number? Fix: Number(volumeBox.value). / A click at the start or end of each note. Ask: Does the gain start at 0 and end at 0? Fix: setValueAtTime(0, now) first, and ramp back to 0 at the end. / Volume does nothing. Ask: Is volume used in the ramp, or only read? Fix: Ramp to volume instead of 0.5. -->

<!-- Speaker note: Teacher: ask who the sound is for, and what they changed for that person. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Exit ticket

**What does a long release sound like, and which line makes it?**

* The note fades out slowly. The last ramp, down to 0 at now + attack + release.

<!-- Speaker note: Students answer on paper or a mini whiteboard before the reveal. Anyone who cannot answer needs the main idea again next lesson. Where this leads: Then the project: A synth for your instrument, played from the laptop keys or a MIDI instrument. -->
