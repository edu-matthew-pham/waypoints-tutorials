---
marp: true
theme: default
html: true
---

# A note from a number

The DOM and the browser console · Sound in the browser

<!-- Speaker note: Optional. Students play a note from a button with Web Audio (an oscillator, connected, started and stopped), turn note numbers into frequencies with a given function, and make a scale of buttons from an array. About 50 minutes (Intro and Predict 8 min · Run 7 min · Investigate 5 min · Make 25 min). The Run, Modify and Make slides have the live playground in them; the tutorial link under it is the backup. -->

---

## Today

- I can play a note from a button with Web Audio.
- I can say how a note number becomes a frequency (12 up doubles it).
- I can make a row of note buttons from an array.

<!-- Speaker note: Before class: **Where this fits.** The Sound in the browser unit is optional, after the DOM core. It starts a synth that a MIDI instrument can play later (the project after Shape the sound), and it shares "notes are numbers" with the Build an instrument course. **Sound in the classroom.** Headphones, or the volume low: thirty pages beeping at once is a lot. Chrome and Edge keep a page silent until someone clicks on it; `audio.resume()` inside the click handler turns sound on, so it must stay in `play`. If a student hears nothing, it is almost always the volume, a missing `connect`, or `start` left out. **noteToFreq is a copy-for-now line.** The maths (each note is the twelfth root of 2 higher) is in Science or Music, not here. Students only need: 12 up doubles the frequency, and 69 is 440 Hz. **Why the reasons aren't on the page.** Student pages in this unit are kept short; the why is here. -->

---

## Why it matters

> Every synth, from a phone app to a stage keyboard, starts the same way: a wave at a frequency, switched on and off.

<!-- Speaker note: The browser has a synth built in: **Web Audio**. An **oscillator** makes a wave; its **frequency** (in hertz) is the pitch. ```js const audio = new AudioContext(); function play(note) { audio.resume(); // browsers keep sound off until a click const osc = audio.createOscillator(); osc.frequency.value = noteToFreq(note); osc.connect(audio.destination); // to the speakers osc.start(); osc.stop(audio.currentTime + 0.5); // half a second } ``` **Notes are numbers.** Note 69 is the A that orchestras tune to, 440 hertz. Every 12 notes up doubles the frequency, so `noteToFreq` turns any note number into hertz. Copy it as it is: ```js function noteToFreq(note) { return 440 * Math.pow(2, (note - 69) / 12); } ``` -->

---

<span style="background:#dbeafe; color:#1a1a1a; border:1.5px solid #3b82f6; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">💬 Discussion</span>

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

**The first button plays note 60, the second note 72. How does the second sound?**

- A different note, a little higher
- Twelve times higher
- Louder
- The same note, higher (an octave up)

<!-- Speaker note: What happens: The same note, an octave higher: 72 is 60 + 12, and its frequency is double (523 Hz against 262 Hz). Take two or three predictions before anyone runs it. -->

<!-- Speaker note: Teacher: ask what 'an octave higher' sounds like before anyone plays it. Sing it if you're brave. -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 19px; }</style>

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## What happened?

* The same note, an octave higher: 72 is 60 + 12, and its frequency is double (523 Hz against 262 Hz).

<!-- Speaker note: Reveal after running. Ask who predicted it, and what made them think so. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Run it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/dom/synth-note/?full=step-2#step-2](https://tutorials.learningwaypoints.com/code/dom/synth-note/?full=step-2#step-2)

<!-- Speaker note: **Test it:** press **Run**, then the two buttons. Headphones on. Students should be able to say: I pressed Run, played both buttons, and heard the same note an octave apart. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Investigate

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

* Answer: line 10

<!-- Speaker note: Line 10 sets the frequency to the note number, so note 60 plays at 60 hertz, a rumble. The note has to go through noteToFreq first. What this step is for: Putting the note number straight into frequency is the slip that mixes up the two kinds of number. -->

<!-- Speaker note: Teacher: ask what kind of number 60 is, and what kind the oscillator wants. -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 25px; }</style>

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Make

Make a row of buttons that plays a scale: C major is 60, 62, 64, 65, 67, 69, 71, 72. Keep the notes in an array and make the buttons with a loop.

[Open this step](https://tutorials.learningwaypoints.com/code/dom/synth-note/?full=step-4#step-4)

<!-- Speaker note: What this step is for: Goals only: buttons made from an array of note numbers, each playing its note. Hints, in order: Keep the notes in an array, then make one button per note in a for … of loop. / Inside the loop: const b = document.createElement("button"); b.textContent = note; b.addEventListener("click", function () { play(note); }); keys.append(b); For students who need more support: Give the array and the loop, and ask only for the line that plays the note. For early finishers: Play a chord (three notes at once) from one button, or play the scale by itself with setTimeout. The hard part, on purpose: Very little new JavaScript. The new parts are audio words (oscillator, frequency, destination) and keeping the two kinds of number apart: note numbers for people, hertz for the speaker. When students get stuck: No sound at all. Ask: Is the volume up, and does play connect and start the oscillator? Fix: osc.connect(audio.destination); osc.start(); and audio.resume() in play. / Every button plays the last note. Ask: Was the loop variable made with var? Fix: Use const or let in for (const note of notes); var shares one variable between all the handlers. / The note never stops. Ask: Is there an osc.stop? Fix: osc.stop(audio.currentTime + 0.5); -->

<!-- Speaker note: Teacher: ask students to play their scale from bottom to top and check it sounds like do-re-mi. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Exit ticket

**Note 57 is 12 below 69. What frequency is it?**

* 220 Hz: half of 440, because 12 down halves the frequency.

<!-- Speaker note: Students answer on paper or a mini whiteboard before the reveal. Anyone who cannot answer needs the main idea again next lesson. Where this leads: Next: Shape the sound, the wave type and how the note fades in and out. -->
