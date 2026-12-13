---
order: 14
unit: sound
optional: true
title: "Notes on a grid"
summary: "Optional. Music basics on a grid, like MakeCode's music editor: rows are notes of a scale, columns are beats. Tempo, bars, a melody, a chord, major and minor, a key change, and a drum beat."
language: maths
hook: "Every song you know is notes placed on beats. Put them on a grid and you can see the music before you hear it."
---
Music is **notes over time**. On this grid:
- each **row** is a note of a scale, with its name and note number (60 is middle C);
- each **column** is a **beat**; every 4 beats is a **bar**;
- **tempo** is how many beats a minute, so 120 is twice as fast as 60;
- one note a beat makes a **melody**; several notes on one beat make a **chord**;
- the **key** is the note the scale starts on; changing key moves every note by the same amount.

Click a cell to put a note on it, then **Play**. The piano under the grid shows which keys the scale uses: every key is one note number, black keys too.

## Predict

```step
stage: predict
insight: "Working out a beat's length from the tempo before trying it makes beats a minute concrete."
refresher: notes-are-numbers
check:
  type: predict
  q: "The tempo is 120 beats a minute. How long is one beat?"
  options: ["Half a second", "2 seconds", "1 second", "120 seconds"]
  actual: "Half a second: 120 beats in 60 seconds is 2 beats every second. At 60 beats a minute, a beat lasts 1 second."
```

## Run

```step
stage: run
try: { playground: board, starter: "board.yml#scale", height: 560 }
tasks:
  - check: { type: board, text: "Press Play. The notes walk up the scale, one a beat.", when: "n_plays >= 1", explain: "Eight notes, eight beats: C major from 60 to 72." }
  - check: { type: board, text: "Slow it to 60 beats a minute and play it again.", when: "tempo_bpm <= 62 and n_plays >= 2", explain: "At 60 beats a minute each beat lasts a whole second: the same tune, twice as slow as 120." }
```

**Test it:** press **Play**, then move the tempo slider while it plays.

### Play it

### Slow it down

## Investigate

```step
stage: investigate
insight: "A chord and a change of scale show that notes on a grid are just note numbers chosen by a pattern."
try: { playground: board, starter: "board.yml#chord", height: 560 }
tasks:
  - check: { type: board, text: "Put C, E and G (rows 60, 64 and 67) all on beat 1. Play it: that's a chord.", when: "max_chord >= 3 and n_plays >= 1", explain: "Notes on the same beat sound together. C, E and G make C major, the happy-sounding chord." }
  - check: { type: number, q: "Change the scale to minor. What note number is the third row from the bottom now?", answer: 63, explain: "63 (D# or E flat): a minor scale is a major scale with its third note one key lower. That one note is a lot of the sad sound." }
  - check: { type: number, q: "Set the scale back to major and change the key to G. What note number is the bottom row now?", answer: 67, explain: "67: the key is the note the scale starts on. Changing key from C to G adds 7 to every row, so the tune keeps its shape, just higher. Musicians call this transposing." }
```

### A chord

### Major or minor

### Change the key

## Make: a loop for a player

```step
stage: make
insight: "Goals only: a melody, a chord and a beat, at a tempo chosen for someone."
try: { playground: board, starter: "board.yml#make", height: 640 }
hint:
  - "Start with the drums: a kick on beats 1 and 5, a snare on beats 3 and 7."
  - "Then a melody: one note on most beats. Notes next to each other in the scale sound smooth; big jumps sound bold."
check: { type: board, text: "Make a loop with a melody on at least 6 beats, a chord somewhere, a kick and a snare, and play it.", when: "melody_beats >= 6 and max_chord >= 2 and n_kick >= 2 and n_snare >= 2 and n_plays >= 1", explain: "That's a loop with all three parts: melody, harmony (the chord) and rhythm (the drums)." }
```

Make a loop for the player you're designing for. Choose the tempo and scale on purpose: calm or energetic, happy or sad. Tell a partner what you chose and why.

```teacher
summary: "Optional, before the Web Audio lessons. Basic music theory on a grid, like MakeCode's music editor: rows of a scale, beats and tempo, bars, melody and chords, major and minor, a drum beat. No coding."
time: 45
timing: "Intro and Predict 8 min · Run 7 min · Investigate 10 min · Make 20 min"
goals:
  - I can work out how long a beat lasts from the tempo.
  - I can tell a melody from a chord on the grid.
  - I can say what changes between a major and a minor scale.
  - I can change key and say what happens to the note numbers.
  - I can build a loop with a melody, a chord and a drum beat.
struggle: "Very little; it's a quick win for students who don't read music. The hard part is choosing on purpose: tempo and scale for a mood, not at random."
before: |
  **Why this lesson.** The synth lessons and Build an instrument use note numbers, scales and chords without teaching rhythm. This lesson gives everyone the same small music vocabulary first, on a grid that looks like MakeCode's music editor (students who used that will recognise it). It needs no code.

  **What the grid shows.** Rows are notes of the chosen scale, so a minor or pentatonic scale relabels them; every row's note number is shown, which links back to "notes are numbers". Columns are beats, not quavers, to keep tempo simple: beats a minute, and every 4 beats a bar.

  **Sound.** Headphones, or volume low. Each cell sounds when clicked, so students hear a note before they place it.

  **Later.** The synth project offers a step sequencer as a stretch: students build a grid like this one in their own page.
running:
  - "Predict: ask how many beats fit in a second at 120."
  - "Investigate: play C–E–G as a chord, then in minor; ask which sounds happier."
  - "Make: ask who the loop is for, and which choice (tempo, scale, drums) suits them."
stuck:
  - see: "No sound."
    ask: "Is the volume up and is it playing?"
    fix: "Press Play; click a cell to hear one note."
  - see: "The chord check won't tick."
    ask: "Are the three notes in the same column?"
    fix: "A chord is notes on the same beat."
stretch: "Make the same melody in major and in minor and play both to a partner. Which suits your player?"
support: "Give the drum pattern and ask only for the melody."
leads: "Next: A note from a number, where code plays notes like these."
exit:
  q: "At 90 beats a minute, does a beat last more or less than a second?"
  a: "Less: 90 beats in 60 seconds is one and a half beats a second, so about 0.67 seconds a beat."
explain: |
  The grid is time going left to right, one column a beat, and notes going up. **Tempo** is beats a minute: at 120, a beat lasts half a second. Notes on different beats make a **melody**; notes on the same beat sound together as a **chord**. A **scale** decides which notes the rows are: **minor** has its third note one key lower than **major**, which gives it a sadder sound.
```

```code board.yml#scale
widget: sequencer
beats: 8
tempo: 120
notes: 0:0 1:1 2:2 3:3 4:4 5:5 6:6 7:7
```

```code board.yml#chord
widget: sequencer
beats: 8
tempo: 100
```

```code board.yml#make
widget: sequencer
beats: 8
tempo: 100
drums: on
```
