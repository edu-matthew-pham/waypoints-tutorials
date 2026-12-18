---
title: "Warm-up: lists of notes"
subtitle: "The DOM and the browser console · Warm-up: JavaScript from what you know · Lesson 3"
---

# Warm-up: lists of notes

**Name:** {{field-24}} **Date:** {{field-15}} **Class:** {{field-15}}

> **Key question:** A scale is a list of notes. Keep them in one array and a loop can play them all.


:::teacher-note

**In one sentence:** Optional warm-up: arrays in JavaScript (places from 0, length, push) and for … of, on a scale and a chord.

**Students should be able to say:** I can make an array and read an item from its place. I can add to an array with push. I can use for … of to do something with every item.

**Width:** the unmarked parts are the floor every student does (predict, run, investigate and make). Typical adds the modify practice; wider adds the real-world contexts. They add contexts, not difficulty. Students work in the online tutorial alongside this sheet.

:::


## Predict


```html
<script>
  const scale = [60, 62, 64, 65, 67, 69, 71, 72];
  console.log(scale[2]);
</script>
```

:::keep-together

**What does the Console show?**

☐ 62

☐ 64

☐ 65

☐ undefined

My prediction, and why:

{{lines-3}}

:::


:::teacher-note

**What happens:** 64. Places count from 0: scale[0] is 60, scale[1] is 62, scale[2] is 64.

:::


## Run

Run the program in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Investigate


:::keep-together

**Nib wanted the top note of the scale, but the Console says undefined. Click the line that is wrong.**

```
 1  <script>
 2    const scale = [60, 62, 64, 65, 67, 69, 71, 72];
 3    console.log(scale[8]);
 4  </script>
```

Line: {{field-15}}

Why is it wrong?

{{lines-2}}

:::


:::teacher-note

**Answer:** line 3

Line 3 asks for place 8, but 8 notes sit in places 0 to 7. The last one is scale[scale.length - 1].

:::


## Make

A **chord** is notes played together: C major is 60, 64 and 67. Make it as an array, push 72 onto it, then show every note an octave higher.

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

:::teacher-note

**One possible solution.** Other correct programs are fine; check that the program runs and does what the task asks.

```html
<script>
  const chord = [60, 64, 67];
  chord.push(72);
  for (const note of chord) {
    console.log(note + 12);
  }
</script>
```

:::


## Exit ticket

:::keep-together

**A scale has 8 notes. What is the place of the last one?**

{{lines-3}}

:::


:::teacher-note

**Answer:** 7, because places count from 0. In code: scale.length - 1.

:::

