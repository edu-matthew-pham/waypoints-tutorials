---
marp: true
theme: default
html: true
---

# Notes on a grid

The DOM and the browser console · Sound in the browser

<!-- Speaker note: Optional, before the Web Audio lessons. Basic music theory on a grid, like MakeCode's music editor: rows of a scale, beats and tempo, bars, melody and chords, major and minor, a drum beat. No coding. About 45 minutes (Intro and Predict 8 min · Run 7 min · Investigate 10 min · Make 20 min). -->

---

## Today

- I can work out how long a beat lasts from the tempo.
- I can tell a melody from a chord on the grid.
- I can say what changes between a major and a minor scale.
- I can change key and say what happens to the note numbers.
- I can build a loop with a melody, a chord and a drum beat.

<!-- Speaker note: Before class: **Why this lesson.** The synth lessons and Build an instrument use note numbers, scales and chords without teaching rhythm. This lesson gives everyone the same small music vocabulary first, on a grid that looks like MakeCode's music editor (students who used that will recognise it). It needs no code. **What the grid shows.** Rows are notes of the chosen scale, so a minor or pentatonic scale relabels them; every row's note number is shown, which links back to "notes are numbers". Columns are beats, not quavers, to keep tempo simple: beats a minute, and every 4 beats a bar. **Sound.** Headphones, or volume low. Each cell sounds when clicked, so students hear a note before they place it. **Later.** The synth project offers a step sequencer as a stretch: students build a grid like this one in their own page. -->

---

## Why it matters

> Every song you know is notes placed on beats. Put them on a grid and you can see the music before you hear it.

<!-- Speaker note: Music is **notes over time**. On this grid: - each **row** is a note of a scale, with its name and note number (60 is middle C); - each **column** is a **beat**; every 4 beats is a **bar**; - **tempo** is how many beats a minute, so 120 is twice as fast as 60; - one note a beat makes a **melody**; several notes on one beat make a **chord**; - the **key** is the note the scale starts on; changing key moves every note by the same amount. Click a cell to put a note on it, then **Play**. The piano under the grid shows which keys the scale uses: every key is one note number, black keys too. -->

---

<span style="background:#dbeafe; color:#1a1a1a; border:1.5px solid #3b82f6; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">💬 Discussion</span>

## Predict

**The tempo is 120 beats a minute. How long is one beat?**

- 1 second
- 2 seconds
- 120 seconds
- Half a second

<!-- Speaker note: What happens: Half a second: 120 beats in 60 seconds is 2 beats every second. At 60 beats a minute, a beat lasts 1 second. Take two or three predictions before anyone runs it. -->

<!-- Speaker note: Teacher: ask how many beats fit in a second at 120. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

{{embed: https://tutorials.learningwaypoints.com/_playground-board/index.html?id=deck%2Fcode%2Fdom%2Fnotes-grid%2Fstep-2&code=widget%3A+sequencer%0Abeats%3A+8%0Atempo%3A+120%0Anotes%3A+0%3A0+1%3A1+2%3A2+3%3A3+4%3A4+5%3A5+6%3A6+7%3A7%0A&fresh=1}}

[Open this step in the tutorial](https://tutorials.learningwaypoints.com/code/dom/notes-grid/?full=step-2#step-2)

<!-- Speaker note: **Test it:** press **Play**, then move the tempo slider while it plays. -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 25px; }</style>

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## What happened?

* Half a second: 120 beats in 60 seconds is 2 beats every second. At 60 beats a minute, a beat lasts 1 second.

<!-- Speaker note: Reveal after running. Ask who predicted it, and what made them think so. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Investigate

{{embed: https://tutorials.learningwaypoints.com/_playground-board/index.html?id=deck%2Fcode%2Fdom%2Fnotes-grid%2Fstep-3&code=widget%3A+sequencer%0Abeats%3A+8%0Atempo%3A+100%0A&fresh=1}}

[Open this step in the tutorial](https://tutorials.learningwaypoints.com/code/dom/notes-grid/?full=step-3#step-3)

<!-- Speaker note: What this step is for: A chord and a change of scale show that notes on a grid are just note numbers chosen by a pattern. -->

<!-- Speaker note: Teacher: play C–E–G as a chord, then in minor; ask which sounds happier. -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 25px; }</style>

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Major or minor

**Change the scale to minor. What note number is the third row from the bottom now?**

* Answer: 63

<!-- Speaker note: 63 (D# or E flat): a minor scale is a major scale with its third note one key lower. That one note is a lot of the sad sound. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Change the key

**Set the scale back to major and change the key to G. What note number is the bottom row now?**

* Answer: 67

<!-- Speaker note: 67: the key is the note the scale starts on. Changing key from C to G adds 7 to every row, so the tune keeps its shape, just higher. Musicians call this transposing. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Make: a loop for a player

Make a loop for the player you're designing for. Choose the tempo and scale on purpose: calm or energetic, happy or sad. Tell a partner what you chose and why.

[Open this step](https://tutorials.learningwaypoints.com/code/dom/notes-grid/?full=step-4#step-4)

<!-- Speaker note: What this step is for: Goals only: a melody, a chord and a beat, at a tempo chosen for someone. Hints, in order: Start with the drums: a kick on beats 1 and 5, a snare on beats 3 and 7. / Then a melody: one note on most beats. Notes next to each other in the scale sound smooth; big jumps sound bold. For students who need more support: Give the drum pattern and ask only for the melody. For early finishers: Make the same melody in major and in minor and play both to a partner. Which suits your player? The hard part, on purpose: Very little; it's a quick win for students who don't read music. The hard part is choosing on purpose: tempo and scale for a mood, not at random. When students get stuck: No sound. Ask: Is the volume up and is it playing? Fix: Press Play; click a cell to hear one note. / The chord check won't tick. Ask: Are the three notes in the same column? Fix: A chord is notes on the same beat. -->

<!-- Speaker note: Teacher: ask who the loop is for, and which choice (tempo, scale, drums) suits them. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Exit ticket

**At 90 beats a minute, does a beat last more or less than a second?**

* Less: 90 beats in 60 seconds is one and a half beats a second, so about 0.67 seconds a beat.

<!-- Speaker note: Students answer on paper or a mini whiteboard before the reveal. Anyone who cannot answer needs the main idea again next lesson. Where this leads: Next: A note from a number, where code plays notes like these. -->
