---
title: "Shape the sound"
subtitle: "The DOM and the browser console · Sound in the browser · Lesson 16"
---

# Shape the sound

**Name:** {{field-24}} **Date:** {{field-15}} **Class:** {{field-15}}

> **Key question:** A piano, a violin and a flute can all play middle C. What makes them sound different is the shape of the wave and how the note starts and fades.


:::teacher-note

**In one sentence:** Optional. Students shape a note with a waveform (the oscillator's type, from a menu) and an envelope (a gain ramped up for the attack and down for the release, from sliders), find a slider value read as text, and add a volume control for a chosen player.

**Students should be able to say:** I can change a sound's waveform. I can shape how a note starts and fades with an envelope. I can add a slider that changes the sound, reading its value as a number.

**Width:** the unmarked parts are the floor every student does (predict, run, investigate and make). Typical adds the modify practice; wider adds the real-world contexts. They add contexts, not difficulty. Students work in the online tutorial alongside this sheet.

:::


## Predict


```html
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

:::keep-together

**You slide Attack all the way to 1 and press Play. What do you hear?**

☐ Nothing for a second, then a sudden note

☐ The note is higher

☐ The note swells in over a second, like a bowed string

☐ The note starts suddenly, like a pluck

My prediction, and why:

{{lines-3}}

:::


:::teacher-note

**What happens:** It swells in: the gain ramps from silent to full over 1 second. A short attack (0.01) starts suddenly, like a pluck or a key.

:::


## Run

Run the program in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Investigate


:::keep-together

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

Line: {{field-15}}

Why is it wrong?

{{lines-2}}

:::


:::teacher-note

**Answer:** line 11

Line 11 reads the slider's value as text, so now + attack + release joins text instead of adding, and the ramp gets something that isn't a number. Number(releaseBox.value) fixes it.

:::


## Make: a sound for a player

Pick a player: a little kid, a drummer, someone who wants calm music. Add a **Volume** slider, then set the wave and sliders to a sound they'd like. Tell a partner who it's for and why you chose that sound.

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

:::teacher-note

**One possible solution.** Other correct programs are fine; check that the program runs and does what the task asks.

```html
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

:::


## Exit ticket

:::keep-together

**What does a long release sound like, and which line makes it?**

{{lines-3}}

:::


:::teacher-note

**Answer:** The note fades out slowly. The last ramp, down to 0 at now + attack + release.

:::

