---
title: "Warm-up: values that change"
subtitle: "The DOM and the browser console · Warm-up: JavaScript from what you know · Lesson 1"
---

# Warm-up: values that change

**Name:** {{field-24}} **Date:** {{field-15}} **Class:** {{field-15}}

> **Key question:** Music software stores every note as a number: middle C is 60. Change the number and the note changes.


:::teacher-note

**In one sentence:** Optional warm-up for students who haven't done p5.js: let and const, changing a variable from itself, and text that looks like a number. All in the Console.

**Students should be able to say:** I can make a variable with let and change it. I can say when to use const. I can tell text from a number, and say why "60" + 12 is 6012.

**Width:** the unmarked parts are the floor every student does (predict, run, investigate and make). Typical adds the modify practice; wider adds the real-world contexts. They add contexts, not difficulty. Students work in the online tutorial alongside this sheet.

:::


## Predict


```html
<script>
  let note = 60;
  note = note + 12;
  note = note + 1;
  console.log(note);
</script>
```

:::keep-together

**What does the Console show?**

☐ 60

☐ 61

☐ 72

☐ 73

My prediction, and why:

{{lines-3}}

:::


:::teacher-note

**What happens:** 73. note starts at 60, goes up 12 to 72, then up 1 to 73. Each line uses the value the line before left.

:::


## Run

Run the program in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Investigate


:::keep-together

### Text or number?

**console.log("60" + 12) shows what?**

☐ 72

☐ 6012

☐ 60 12

☐ An error

:::


:::teacher-note

**Answer:** 6012

"60" is text, so + joins: 6012. A box on a web page always gives text, so you'll use Number() to turn it into a number first.

:::


:::keep-together

### Spot the bug

**The Console says: Assignment to constant variable. Click the line that is wrong.**

```
 1  <script>
 2    const note = 60;
 3    note = note + 12;
 4    console.log(note);
 5  </script>
```

Line: {{field-15}}

Why is it wrong?

{{lines-2}}

:::


:::teacher-note

**Answer:** line 2

Line 2 makes note with const, so it can never change, and line 3 tries to change it. Use let for a value that changes.

:::


## Make

Start on any note, move it up an octave, then down 3 keys. Show the note after each move.

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

:::teacher-note

**One possible solution.** Other correct programs are fine; check that the program runs and does what the task asks.

```html
<script>
  let note = 60;
  note = note + 12;
  console.log(note);
  note = note - 3;
  console.log(note);
</script>
```

:::


## Exit ticket

:::keep-together

**Why does console.log("60" + 12) show 6012?**

{{lines-3}}

:::


:::teacher-note

**Answer:** "60" is text, so + joins the two. Number("60") + 12 adds to 72.

:::

