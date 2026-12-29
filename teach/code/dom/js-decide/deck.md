---
marp: true
theme: default
html: true
---

# Warm-up: decide with if

The DOM and the browser console · Warm-up: JavaScript from what you know

<!-- Speaker note: Optional warm-up: if, else and else if in JavaScript, comparisons (including ===) and && and ||, on note numbers. About 25 minutes (Predict and Run 8 min · Investigate 5 min · Make 12 min). The Run, Modify and Make slides have the live playground in them; the tutorial link under it is the backup. -->

---

## Today

- I can write an if and else in JavaScript.
- I can compare with &gt; &lt; &gt;= &lt;= and ===.
- I can join two tests with &amp;&amp; or ||.

<!-- Speaker note: Before class: Optional; skip if the class did p5.js (Deciding what to do covers this). The DOM course's input, list, score and quiz lessons all use if and else, and Inputs uses ||, without teaching them. `===` is JavaScript's "the same"; `==` also exists but converts types in surprising ways, so the site uses only `===`. One `=` inside an if sets the variable and counts as true, so there is no error: the planted bug shows it. -->

---

## Why it matters

> A keyboard has a lowest and a highest key. Your code can check whether a note fits before it plays it.

<!-- Speaker note: An `if` runs its lines only when its test is true; `else` runs when it isn't. ```js let note = 80; if (note >= 60 && note <= 72) { console.log("Playing " + note); } else { console.log("Out of range"); } ``` | Test | Means | |---|---| | `a > b`, `a < b` | more than, less than | | `a >= b`, `a <= b` | or equal | | `a === b`, `a !== b` | the same, not the same | | `&&`, `\|\|` | and, or | -->

---

<span style="background:#dbeafe; color:#1a1a1a; border:1.5px solid #3b82f6; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">💬 Discussion</span>

## Predict

```html
<script>
  let note = 72;
  if (note > 72) {
    console.log("Too high");
  } else {
    console.log("Playing " + note);
  }
</script>
```

**What does the Console show?**

- Both lines
- Too high
- Nothing
- Playing 72

<!-- Speaker note: What happens: Playing 72. 72 is not more than 72, so the test is false and the else runs. Take two or three predictions before anyone runs it. -->

<!-- Speaker note: Teacher: ask who chose 'Too high', then ask whether 72 is more than 72. -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 26px; }</style>

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## What happened?

* Playing 72. 72 is not more than 72, so the test is false and the else runs.

<!-- Speaker note: Reveal after running. Ask who predicted it, and what made them think so. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Run it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/dom/js-decide/?full=step-2#step-2](https://tutorials.learningwaypoints.com/code/dom/js-decide/?full=step-2#step-2)

<!-- Speaker note: **Test it:** change `note` to 50, 66 and 80, and press **Run** each time. Students should be able to say: I changed the note to 50, 66 and 80 and ran it each time. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Investigate

**Every note says Middle C, even 64. Click the line that is wrong.**

```
 1  <script>
 2    let note = 64;
 3    if (note = 60) {
 4      console.log("Middle C");
 5    } else {
 6      console.log("Note " + note);
 7    }
 8  </script>
```

* Answer: line 3

<!-- Speaker note: Line 3 uses one =, which sets note to 60 instead of asking. Asking is ===: if (note === 60). What this step is for: = in an if is the one JavaScript slip a student fluent in another language still makes. -->

<!-- Speaker note: Teacher: ask what one = does on any other line. -->

<style scoped>pre, marp-pre { font-size: 0.85em; line-height: 1.25; }</style>

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Make

A small keyboard only has notes 60 to 72. If a note is too high, move it down an octave; if it's too low, move it up an octave. Show the note. Test it with 50, 66 and 80.

[Open this step](https://tutorials.learningwaypoints.com/code/dom/js-decide/?full=step-4#step-4)

<!-- Speaker note: What this step is for: Goals only: an if/else if/else that keeps a note inside a range. Hints, in order: Two tests: is it too high? is it too low? / if (note > 72) { note = note - 12; } else if (note < 60) { note = note + 12; } For students who need more support: Give the if with the else if missing. For early finishers: Give each note a name (60 is C, 62 is D …) with else if, or use % 12 so it works in any octave. The hard part, on purpose: The idea is familiar from Years 7–8; the syntax isn't. Round brackets round the test and curly braces round the lines are the usual slips, and = where === is meant. When students get stuck: Unexpected token or a red error at the if. Ask: Are there round brackets round the test and curly braces round the lines? Fix: if (note > 72) { … } else { … } / Every note takes the same branch. Ask: Is there one = in the test? Fix: Use === to ask, or > and < here. -->

<!-- Speaker note: Teacher: ask students to test with a note in range too, not only the two out of range. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Exit ticket

**Why does if (note &gt; 72) say no when note is 72?**

* 72 isn't more than 72. Use &gt;= for 'or equal'.

<!-- Speaker note: Students answer on paper or a mini whiteboard before the reveal. Anyone who cannot answer needs the main idea again next lesson. Where this leads: Next warm-up: lists of notes. -->
