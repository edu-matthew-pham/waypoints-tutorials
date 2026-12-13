---
order: 16
unit: sound
optional: true
assumes: [js-event, js-query, input-value]
recipes: [console-log]
title: "Shape the sound"
summary: "Optional. A sound is a waveform and an envelope: the wave's shape sets its tone, and a gain that ramps up and down sets how it starts and fades. Sliders and a menu let the player choose."
language: html
hook: "A piano, a violin and a flute can all play middle C. What makes them sound different is the shape of the wave and how the note starts and fades."
---
- The **waveform** is the shape of the wave: `sine` is soft, `triangle` a little brighter, `square` hollow and buzzy, `sawtooth` bright and harsh.
- The **envelope** is how loud the note is over time: **attack** is how long it takes to get loud, **release** how long it takes to fade.

A **gain** is a volume knob between the oscillator and the speakers. Ramping it up then down makes the envelope:

```js
const amp = audio.createGain();
amp.gain.setValueAtTime(0, now);                                // silent at the start
amp.gain.linearRampToValueAtTime(0.5, now + attack);            // up to half volume
amp.gain.linearRampToValueAtTime(0, now + attack + release);    // fade out
osc.connect(amp);
amp.connect(audio.destination);
```

A slider is `<input type="range">`. Its value is text, so read it with `Number(...)`.

## Predict

```step
stage: predict
code: page.html#run
insight: "Predicting what a long attack sounds like ties the envelope to something students have heard."
refresher: waveform-envelope
check:
  type: predict
  q: "You slide Attack all the way to 1 and press Play. What do you hear?"
  options: ["The note swells in over a second, like a bowed string", "The note starts suddenly, like a pluck", "The note is higher", "Nothing for a second, then a sudden note"]
  actual: "It swells in: the gain ramps from silent to full over 1 second. A short attack (0.01) starts suddenly, like a pluck or a key."
```

## Run

```step
stage: run
code: page.html#run
try: { playground: dom, starter: "page.html#run", height: 420 }
check: { type: reflect, text: "I tried every wave, a short and a long attack, and a short and a long release." }
```

**Test it:** press **Run**. Try every wave, then move each slider and play again.

## Investigate

```step
stage: investigate
insight: "A slider's value is text: the value-is-text slip from Inputs, now breaking a sound instead of a sum."
check:
  type: bug
  code: page.html#bug
  text: "Nothing plays, and the Console says a value is non-finite. Click the line where it first goes wrong."
  answer: 11
  fault: runtime
  misconception: value-is-text
  explain: "Line 11 reads the slider's value as text, so now + attack + release joins text instead of adding, and the ramp gets something that isn't a number. Number(releaseBox.value) fixes it."
```

## Make: a sound for a player

```step
stage: make
insight: "Goals only: one more control that changes the sound, designed for someone."
try: { playground: dom, starter: "page.html#run", height: 460 }
hint:
  - "Copy the Attack label and slider, change the words and the id to volume, and read it the same way."
  - "const volume = Number(volumeBox.value); then ramp to volume instead of 0.5. Keep the slider between 0 and 1."
check: { type: code, text: "Add a Volume slider (id volume) and use its value in the envelope.", rules: { contains: ["id=\"volume\"", "#volume", "Number("] } }
```

Pick a player: a little kid, a drummer, someone who wants calm music. Add a **Volume** slider, then set the wave and sliders to a sound they'd like. Tell a partner who it's for and why you chose that sound.

```teacher
summary: "Optional. Students shape a note with a waveform (the oscillator's type, from a menu) and an envelope (a gain ramped up for the attack and down for the release, from sliders), find a slider value read as text, and add a volume control for a chosen player."
time: 50
timing: "Intro and Predict 10 min · Run 10 min · Investigate 5 min · Make 25 min"
goals:
  - I can change a sound's waveform.
  - I can shape how a note starts and fades with an envelope.
  - I can add a slider that changes the sound, reading its value as a number.
struggle: "The envelope is the new idea: a volume that changes over time, set ahead with ramps. Students who think of code as 'now' are surprised that the whole fade is scheduled at once."
before: |
  **The words match Build an instrument.** Waveform, envelope, attack and release are the same words that course uses for synthio on the Pico (it adds decay and sustain). Students who take both meet them twice.

  **Why the ramps are scheduled.** Web Audio is told the whole envelope when the note starts (silent now, loud at now + attack, silent again later) and plays it on its own clock. That's why `now` is saved once.

  **No note off yet.** Every note here has a fixed length. A real keyboard holds a note while the key is down and starts the release when it comes up; the project after this lesson does that for students who want it.

  **Classroom sound.** Square and sawtooth are loud at the same volume; keep headphones on or volume low.
running:
  - "Predict: play a short-attack and long-attack note yourself after the vote."
  - "Run: ask which wave each student would use for a calm sound, and which for a game."
  - "Investigate: ask what kind of value a slider gives, and where they met that before (Inputs)."
  - "Make: ask who the sound is for, and what they changed for that person."
stuck:
  - see: "Nothing plays after adding a slider."
    ask: "Is its value turned into a number?"
    fix: "Number(volumeBox.value)."
  - see: "A click at the start or end of each note."
    ask: "Does the gain start at 0 and end at 0?"
    fix: "setValueAtTime(0, now) first, and ramp back to 0 at the end."
  - see: "Volume does nothing."
    ask: "Is volume used in the ramp, or only read?"
    fix: "Ramp to volume instead of 0.5."
stretch: "Add decay and sustain: ramp up to full, down to a lower level, hold, then release."
support: "Give the Volume slider's HTML and ask only for the two lines in play."
leads: "Then the project: A synth for your instrument, played from the laptop keys or a MIDI instrument."
exit:
  q: "What does a long release sound like, and which line makes it?"
  a: "The note fades out slowly. The last ramp, down to 0 at now + attack + release."
explain: |
  A sound has a **waveform** (its shape, set by `osc.type`) and an **envelope** (how loud it is over time). A gain sits between the oscillator and the speakers; ramping it from 0 up to a volume over the attack, then back to 0 over the release, shapes the note.

  A slider gives its value as text. Read it with `Number(box.value)` before using it in sums.
solutions:
  step-4: page.html#sol-make
```

```code page.html#run
<label>Wave <select id="wave"><option>sine</option><option>triangle</option><option>square</option><option>sawtooth</option></select></label>
<label>Attack <input id="attack" type="range" min="0.01" max="1" step="0.01" value="0.02"></label>
<label>Release <input id="release" type="range" min="0.05" max="2" step="0.01" value="0.5"></label>
<button id="play">Play</button>
<script>
  const audio = new AudioContext();
  const wave = document.querySelector("#wave");
  const attackBox = document.querySelector("#attack");
  const releaseBox = document.querySelector("#release");
  function noteToFreq(note) {
    return 440 * Math.pow(2, (note - 69) / 12);
  }
  function play(note) {
    audio.resume();
    const attack = Number(attackBox.value);
    const release = Number(releaseBox.value);
    const now = audio.currentTime;
    const osc = audio.createOscillator();
    const amp = audio.createGain();
    osc.type = wave.value;
    osc.frequency.value = noteToFreq(note);
    amp.gain.setValueAtTime(0, now);
    amp.gain.linearRampToValueAtTime(0.5, now + attack);
    amp.gain.linearRampToValueAtTime(0, now + attack + release);
    osc.connect(amp);
    amp.connect(audio.destination);
    osc.start(now);
    osc.stop(now + attack + release);
  }
  document.querySelector("#play").addEventListener("click", function () { play(60); });
</script>
```

```code page.html#bug
<label>Release <input id="release" type="range" min="0.05" max="2" step="0.01" value="0.5"></label>
<button id="play">Play</button>
<script>
  const audio = new AudioContext();
  const releaseBox = document.querySelector("#release");
  function noteToFreq(note) {
    return 440 * Math.pow(2, (note - 69) / 12);
  }
  function play(note) {
    audio.resume();
    const release = releaseBox.value;
    const now = audio.currentTime;
    const osc = audio.createOscillator();
    const amp = audio.createGain();
    osc.frequency.value = noteToFreq(note);
    amp.gain.setValueAtTime(0, now);
    amp.gain.linearRampToValueAtTime(0.5, now + 0.02);
    amp.gain.linearRampToValueAtTime(0, now + 0.02 + release);
    osc.connect(amp);
    amp.connect(audio.destination);
    osc.start(now);
    osc.stop(now + 0.02 + release);
  }
  document.querySelector("#play").addEventListener("click", function () { play(60); });
</script>
```

```code page.html#sol-make
<label>Wave <select id="wave"><option>sine</option><option>triangle</option><option>square</option><option>sawtooth</option></select></label>
<label>Attack <input id="attack" type="range" min="0.01" max="1" step="0.01" value="0.02"></label>
<label>Release <input id="release" type="range" min="0.05" max="2" step="0.01" value="0.5"></label>
<label>Volume <input id="volume" type="range" min="0" max="1" step="0.01" value="0.5"></label>
<button id="play">Play</button>
<script>
  const audio = new AudioContext();
  const wave = document.querySelector("#wave");
  const attackBox = document.querySelector("#attack");
  const releaseBox = document.querySelector("#release");
  const volumeBox = document.querySelector("#volume");
  function noteToFreq(note) {
    return 440 * Math.pow(2, (note - 69) / 12);
  }
  function play(note) {
    audio.resume();
    const attack = Number(attackBox.value);
    const release = Number(releaseBox.value);
    const volume = Number(volumeBox.value);
    const now = audio.currentTime;
    const osc = audio.createOscillator();
    const amp = audio.createGain();
    osc.type = wave.value;
    osc.frequency.value = noteToFreq(note);
    amp.gain.setValueAtTime(0, now);
    amp.gain.linearRampToValueAtTime(volume, now + attack);
    amp.gain.linearRampToValueAtTime(0, now + attack + release);
    osc.connect(amp);
    amp.connect(audio.destination);
    osc.start(now);
    osc.stop(now + attack + release);
  }
  document.querySelector("#play").addEventListener("click", function () { play(60); });
</script>
```
