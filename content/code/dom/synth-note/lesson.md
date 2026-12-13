---
order: 15
unit: sound
optional: true
assumes: [js-event, js-query]
recipes: [console-log]
title: "A note from a number"
summary: "Optional. Play a sound from a button with Web Audio: an oscillator at a frequency, started and stopped. Note numbers become frequencies with one function, so the page can play any key."
language: html
hook: "Every synth, from a phone app to a stage keyboard, starts the same way: a wave at a frequency, switched on and off."
---
The browser has a synth built in: **Web Audio**. An **oscillator** makes a wave; its **frequency** (in hertz) is the pitch.

```js
const audio = new AudioContext();
function play(note) {
  audio.resume();                                  // browsers keep sound off until a click
  const osc = audio.createOscillator();
  osc.frequency.value = noteToFreq(note);
  osc.connect(audio.destination);                  // to the speakers
  osc.start();
  osc.stop(audio.currentTime + 0.5);               // half a second
}
```

**Notes are numbers.** Note 69 is the A that orchestras tune to, 440 hertz. Every 12 notes up doubles the frequency, so `noteToFreq` turns any note number into hertz. Copy it as it is:

```js
function noteToFreq(note) {
  return 440 * Math.pow(2, (note - 69) / 12);
}
```

## Predict

```step
stage: predict
code: page.html#run
insight: "Committing to what 72 sounds like next to 60 checks the octave idea before hearing it."
refresher: notes-are-numbers
check:
  type: predict
  q: "The first button plays note 60, the second note 72. How does the second sound?"
  options: ["The same note, higher (an octave up)", "Twelve times higher", "A different note, a little higher", "Louder"]
  actual: "The same note, an octave higher: 72 is 60 + 12, and its frequency is double (523 Hz against 262 Hz)."
```

## Run

```step
stage: run
code: page.html#run
try: { playground: dom, starter: "page.html#run", height: 380 }
check: { type: reflect, text: "I pressed Run, played both buttons, and heard the same note an octave apart." }
```

**Test it:** press **Run**, then the two buttons. Headphones on.

## Investigate

```step
stage: investigate
insight: "Putting the note number straight into frequency is the slip that mixes up the two kinds of number."
check:
  type: bug
  code: page.html#bug
  text: "Every button plays a low rumble, much lower than middle C. Click the line that is wrong."
  answer: 10
  fault: logic
  misconception: note-is-frequency
  explain: "Line 10 sets the frequency to the note number, so note 60 plays at 60 hertz, a rumble. The note has to go through noteToFreq first."
```

## Make

```step
stage: make
insight: "Goals only: buttons made from an array of note numbers, each playing its note."
try: { playground: dom, starter: "page.html#make", height: 420 }
hint:
  - "Keep the notes in an array, then make one button per note in a for … of loop."
  - "Inside the loop: const b = document.createElement(\"button\"); b.textContent = note; b.addEventListener(\"click\", function () { play(note); }); keys.append(b);"
check: { type: code, text: "Make a button for every note of a scale, from an array, and play each one.", rules: { contains: ["[", "for (", "createElement(", "play(note)"] } }
```

Make a row of buttons that plays a scale: C major is 60, 62, 64, 65, 67, 69, 71, 72. Keep the notes in an array and make the buttons with a loop.

```teacher
summary: "Optional. Students play a note from a button with Web Audio (an oscillator, connected, started and stopped), turn note numbers into frequencies with a given function, and make a scale of buttons from an array."
time: 50
timing: "Intro and Predict 8 min · Run 7 min · Investigate 5 min · Make 25 min"
goals:
  - I can play a note from a button with Web Audio.
  - I can say how a note number becomes a frequency (12 up doubles it).
  - I can make a row of note buttons from an array.
struggle: "Very little new JavaScript. The new parts are audio words (oscillator, frequency, destination) and keeping the two kinds of number apart: note numbers for people, hertz for the speaker."
before: |
  **Where this fits.** The Sound in the browser unit is optional, after the DOM core. It starts a synth that a MIDI instrument can play later (the project after Shape the sound), and it shares "notes are numbers" with the Build an instrument course.

  **Sound in the classroom.** Headphones, or the volume low: thirty pages beeping at once is a lot. Chrome and Edge keep a page silent until someone clicks on it; `audio.resume()` inside the click handler turns sound on, so it must stay in `play`. If a student hears nothing, it is almost always the volume, a missing `connect`, or `start` left out.

  **noteToFreq is a copy-for-now line.** The maths (each note is the twelfth root of 2 higher) is in Science or Music, not here. Students only need: 12 up doubles the frequency, and 69 is 440 Hz.

  **Why the reasons aren't on the page.** Student pages in this unit are kept short; the why is here.
running:
  - "Predict: ask what 'an octave higher' sounds like before anyone plays it. Sing it if you're brave."
  - "Investigate: ask what kind of number 60 is, and what kind the oscillator wants."
  - "Make: ask students to play their scale from bottom to top and check it sounds like do-re-mi."
stuck:
  - see: "No sound at all."
    ask: "Is the volume up, and does play connect and start the oscillator?"
    fix: "osc.connect(audio.destination); osc.start(); and audio.resume() in play."
  - see: "Every button plays the last note."
    ask: "Was the loop variable made with var?"
    fix: "Use const or let in for (const note of notes); var shares one variable between all the handlers."
  - see: "The note never stops."
    ask: "Is there an osc.stop?"
    fix: "osc.stop(audio.currentTime + 0.5);"
stretch: "Play a chord (three notes at once) from one button, or play the scale by itself with setTimeout."
support: "Give the array and the loop, and ask only for the line that plays the note."
leads: "Next: Shape the sound, the wave type and how the note fades in and out."
exit:
  q: "Note 57 is 12 below 69. What frequency is it?"
  a: "220 Hz: half of 440, because 12 down halves the frequency."
explain: |
  `new AudioContext()` is the browser's synth. `createOscillator()` makes a wave; its `frequency.value` is the pitch in hertz. `connect(audio.destination)` sends it to the speakers, and `start()` and `stop(time)` switch it on and off.

  People count notes (60 is middle C); the oscillator wants hertz. `noteToFreq(note)` turns one into the other: 69 is 440 Hz, and every 12 notes up doubles it.
solutions:
  step-4: page.html#sol-make
```

```code page.html#run
<button id="low">Note 60</button>
<button id="high">Note 72</button>
<script>
  const audio = new AudioContext();
  function noteToFreq(note) {
    return 440 * Math.pow(2, (note - 69) / 12);
  }
  function play(note) {
    audio.resume();
    const osc = audio.createOscillator();
    osc.frequency.value = noteToFreq(note);
    osc.connect(audio.destination);
    osc.start();
    osc.stop(audio.currentTime + 0.5);
  }
  document.querySelector("#low").addEventListener("click", function () { play(60); });
  document.querySelector("#high").addEventListener("click", function () { play(72); });
</script>
```

```code page.html#bug
<button id="play">Play</button>
<script>
  const audio = new AudioContext();
  function noteToFreq(note) {
    return 440 * Math.pow(2, (note - 69) / 12);
  }
  function play(note) {
    audio.resume();
    const osc = audio.createOscillator();
    osc.frequency.value = note;
    osc.connect(audio.destination);
    osc.start();
    osc.stop(audio.currentTime + 0.5);
  }
  document.querySelector("#play").addEventListener("click", function () { play(60); });
</script>
```

```code page.html#make
<div id="keys"></div>
<script>
  const audio = new AudioContext();
  const keys = document.querySelector("#keys");
  function noteToFreq(note) {
    return 440 * Math.pow(2, (note - 69) / 12);
  }
  function play(note) {
    audio.resume();
    const osc = audio.createOscillator();
    osc.frequency.value = noteToFreq(note);
    osc.connect(audio.destination);
    osc.start();
    osc.stop(audio.currentTime + 0.5);
  }
  // Make a button for each note of C major: 60 62 64 65 67 69 71 72

</script>
```

```code page.html#sol-make
<div id="keys"></div>
<script>
  const audio = new AudioContext();
  const keys = document.querySelector("#keys");
  function noteToFreq(note) {
    return 440 * Math.pow(2, (note - 69) / 12);
  }
  function play(note) {
    audio.resume();
    const osc = audio.createOscillator();
    osc.frequency.value = noteToFreq(note);
    osc.connect(audio.destination);
    osc.start();
    osc.stop(audio.currentTime + 0.5);
  }
  const notes = [60, 62, 64, 65, 67, 69, 71, 72];
  for (const note of notes) {
    const b = document.createElement("button");
    b.textContent = note;
    b.addEventListener("click", function () { play(note); });
    keys.append(b);
  }
</script>
```
