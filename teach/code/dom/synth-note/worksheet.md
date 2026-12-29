---
title: "A note from a number"
subtitle: "The DOM and the browser console · Sound in the browser · Lesson 15"
---

# A note from a number

**Name:** {{field-24}} **Date:** {{field-15}} **Class:** {{field-15}}

> **Key question:** Every synth, from a phone app to a stage keyboard, starts the same way: a wave at a frequency, switched on and off.


:::teacher-note

**In one sentence:** Optional. Students play a note from a button with Web Audio (an oscillator, connected, started and stopped), turn note numbers into frequencies with a given function, and make a scale of buttons from an array.

**Students should be able to say:** I can play a note from a button with Web Audio. I can say how a note number becomes a frequency (12 up doubles it). I can make a row of note buttons from an array.

**Width:** the unmarked parts are the floor every student does (predict, run, investigate and make). Typical adds the modify practice; wider adds the real-world contexts. They add contexts, not difficulty. Students work in the online tutorial alongside this sheet.

:::


## Predict


```html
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

:::keep-together

**The first button plays note 60, the second note 72. How does the second sound?**

☐ A different note, a little higher

☐ Twelve times higher

☐ Louder

☐ The same note, higher (an octave up)

My prediction, and why:

{{lines-3}}

:::


:::teacher-note

**What happens:** The same note, an octave higher: 72 is 60 + 12, and its frequency is double (523 Hz against 262 Hz).

:::


## Run

Run the program in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Investigate


:::keep-together

**Every button plays a low rumble, much lower than middle C. Click the line that is wrong.**

```
 1  <button id="play">Play</button>
 2  <script>
 3    const audio = new AudioContext();
 4    function noteToFreq(note) {
 5      return 440 * Math.pow(2, (note - 69) / 12);
 6    }
 7    function play(note) {
 8      audio.resume();
 9      const osc = audio.createOscillator();
10      osc.frequency.value = note;
11      osc.connect(audio.destination);
12      osc.start();
13      osc.stop(audio.currentTime + 0.5);
14    }
15    document.querySelector("#play").addEventListener("click", function () { play(60); });
16  </script>
```

Line: {{field-15}}

Why is it wrong?

{{lines-2}}

:::


:::teacher-note

**Answer:** line 10

Line 10 sets the frequency to the note number, so note 60 plays at 60 hertz, a rumble. The note has to go through noteToFreq first.

:::


## Make

Make a row of buttons that plays a scale: C major is 60, 62, 64, 65, 67, 69, 71, 72. Keep the notes in an array and make the buttons with a loop.

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

:::teacher-note

**One possible solution.** Other correct programs are fine; check that the program runs and does what the task asks.

```html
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

:::


## Exit ticket

:::keep-together

**Note 57 is 12 below 69. What frequency is it?**

{{lines-3}}

:::


:::teacher-note

**Answer:** 220 Hz: half of 440, because 12 down halves the frequency.

:::

