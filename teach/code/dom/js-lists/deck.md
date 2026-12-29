---
marp: true
theme: default
html: true
---

# Warm-up: lists of notes

The DOM and the browser console · Warm-up: JavaScript from what you know

<!-- Speaker note: Optional warm-up: arrays in JavaScript (places from 0, length, push) and for … of, on a scale and a chord. About 25 minutes (Predict and Run 8 min · Investigate 5 min · Make 12 min). The Run, Modify and Make slides have the live playground in them; the tutorial link under it is the backup. -->

---

## Today

- I can make an array and read an item from its place.
- I can add to an array with push.
- I can use for … of to do something with every item.

<!-- Speaker note: Before class: Optional; skip if the class did p5.js (Lists and loops, Objects and stars). Building a list and the quiz challenge use arrays, push and loops without teaching them. `const scale = [...]` and then `scale.push(74)` surprises students who just learnt const: the name always points at the same array, but the array can change. One sentence on the page says so; don't go further. -->

---

## Why it matters

> A scale is a list of notes. Keep them in one array and a loop can play them all.

<!-- Speaker note: An **array** keeps a list of values in one variable. ```js const scale = [60, 62, 64, 65, 67, 69, 71, 72]; // C major console.log(scale[0]); // 60: places count from 0 console.log(scale.length); // 8 items scale.push(74); // add one to the end for (const note of scale) { // each item in turn console.log(note); } ``` `const` here means `scale` is always this array; you can still add to it. -->

---

<span style="background:#dbeafe; color:#1a1a1a; border:1.5px solid #3b82f6; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">💬 Discussion</span>

## Predict

```html
<script>
  const scale = [60, 62, 64, 65, 67, 69, 71, 72];
  console.log(scale[2]);
</script>
```

**What does the Console show?**

- 62
- 64
- 65
- undefined

<!-- Speaker note: What happens: 64. Places count from 0: scale[0] is 60, scale[1] is 62, scale[2] is 64. Take two or three predictions before anyone runs it. -->

<!-- Speaker note: Teacher: ask what place 0 holds before they answer. -->

<style scoped>pre, marp-pre { font-size: 0.61em; line-height: 1.25; }</style>

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## What happened?

* 64. Places count from 0: scale[0] is 60, scale[1] is 62, scale[2] is 64.

<!-- Speaker note: Reveal after running. Ask who predicted it, and what made them think so. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Run it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/dom/js-lists/?full=step-2#step-2](https://tutorials.learningwaypoints.com/code/dom/js-lists/?full=step-2#step-2)

<!-- Speaker note: **Test it:** press **Run**. Then push one more note and run it again. Students should be able to say: I ran it, saw every note of the scale, then added a note with push and saw it at the end. -->

<!-- Speaker note: Teacher: ask how many lines the loop printed, and why. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Investigate

**Nib wanted the top note of the scale, but the Console says undefined. Click the line that is wrong.**

```
 1  <script>
 2    const scale = [60, 62, 64, 65, 67, 69, 71, 72];
 3    console.log(scale[8]);
 4  </script>
```

* Answer: line 3

<!-- Speaker note: Line 3 asks for place 8, but 8 notes sit in places 0 to 7. The last one is scale[scale.length - 1]. What this step is for: The last place is length - 1; asking for place length is the off-by-one slip. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Make

A **chord** is notes played together: C major is 60, 64 and 67. Make it as an array, push 72 onto it, then show every note an octave higher.

[Open this step](https://tutorials.learningwaypoints.com/code/dom/js-lists/?full=step-4#step-4)

<!-- Speaker note: What this step is for: Goals only: build an array, add to it with push, and loop over it. Hints, in order: A C major chord is notes 60, 64 and 67. / chord.push(72); then for (const note of chord) { console.log(note + 12); } For students who need more support: Give the array and the loop, and ask only for the push. For early finishers: Make a minor scale from the major one: lower the 3rd, 6th and 7th notes by 1. The hard part, on purpose: Counting from 0, as in App Builder 2 and Python. for … of reads well; students who know index loops may reach for one instead, which is fine. When students get stuck: undefined in the Console. Ask: How many items are there, and what's the last place? Fix: The last place is length - 1. / The loop prints 0, 1, 2. Ask: Did you write for … in instead of for … of? Fix: for … of gives the items; for … in gives the places. -->

<!-- Speaker note: Teacher: ask students to read the chord out loud as note names. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Exit ticket

**A scale has 8 notes. What is the place of the last one?**

* 7, because places count from 0. In code: scale.length - 1.

<!-- Speaker note: Students answer on paper or a mini whiteboard before the reveal. Anyone who cannot answer needs the main idea again next lesson. Where this leads: Then the DOM course: find and change parts of a page. -->
