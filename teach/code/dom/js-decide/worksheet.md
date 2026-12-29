---
title: "Warm-up: decide with if"
subtitle: "The DOM and the browser console · Warm-up: JavaScript from what you know · Lesson 2"
---

# Warm-up: decide with if

**Name:** {{field-24}} **Date:** {{field-15}} **Class:** {{field-15}}

> **Key question:** A keyboard has a lowest and a highest key. Your code can check whether a note fits before it plays it.


:::teacher-note

**In one sentence:** Optional warm-up: if, else and else if in JavaScript, comparisons (including ===) and && and ||, on note numbers.

**Students should be able to say:** I can write an if and else in JavaScript. I can compare with &gt; &lt; &gt;= &lt;= and ===. I can join two tests with &amp;&amp; or ||.

**Width:** the unmarked parts are the floor every student does (predict, run, investigate and make). Typical adds the modify practice; wider adds the real-world contexts. They add contexts, not difficulty. Students work in the online tutorial alongside this sheet.

:::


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

:::keep-together

**What does the Console show?**

☐ Both lines

☐ Too high

☐ Nothing

☐ Playing 72

My prediction, and why:

{{lines-3}}

:::


:::teacher-note

**What happens:** Playing 72. 72 is not more than 72, so the test is false and the else runs.

:::


## Run

Run the program in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Investigate


:::keep-together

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

Line: {{field-15}}

Why is it wrong?

{{lines-2}}

:::


:::teacher-note

**Answer:** line 3

Line 3 uses one =, which sets note to 60 instead of asking. Asking is ===: if (note === 60).

:::


## Make

A small keyboard only has notes 60 to 72. If a note is too high, move it down an octave; if it's too low, move it up an octave. Show the note. Test it with 50, 66 and 80.

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

:::teacher-note

**One possible solution.** Other correct programs are fine; check that the program runs and does what the task asks.

```html
<script>
  let note = 80;
  if (note > 72) {
    note = note - 12;
  } else if (note < 60) {
    note = note + 12;
  }
  console.log(note);
</script>
```

:::


## Exit ticket

:::keep-together

**Why does if (note &gt; 72) say no when note is 72?**

{{lines-3}}

:::


:::teacher-note

**Answer:** 72 isn't more than 72. Use &gt;= for 'or equal'.

:::

