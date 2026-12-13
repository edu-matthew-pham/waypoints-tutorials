---
order: 3
unit: warmup
optional: true
title: "Warm-up: lists of notes"
summary: "Optional. Arrays in JavaScript: places count from 0, length, push, and a for … of loop over every item."
language: html
recipes: [console-log]
hook: "A scale is a list of notes. Keep them in one array and a loop can play them all."
---
An **array** keeps a list of values in one variable.

```js
const scale = [60, 62, 64, 65, 67, 69, 71, 72];   // C major
console.log(scale[0]);        // 60: places count from 0
console.log(scale.length);    // 8 items
scale.push(74);               // add one to the end
for (const note of scale) {   // each item in turn
  console.log(note);
}
```

`const` here means `scale` is always this array; you can still add to it.

## Predict

```step
stage: predict
code: page.html#predict
insight: "Asking for place 2 checks counting from 0 before the loop."
check:
  type: predict
  q: "What does the Console show?"
  options: ["64", "62", "65", "undefined"]
  actual: "64. Places count from 0: scale[0] is 60, scale[1] is 62, scale[2] is 64."
```

## Run

```step
stage: run
code: page.html#run
try: { playground: dom, starter: "page.html#run", height: 380 }
check: { type: reflect, text: "I ran it, saw every note of the scale, then added a note with push and saw it at the end." }
```

**Test it:** press **Run**. Then push one more note and run it again.

## Investigate

```step
stage: investigate
insight: "The last place is length - 1; asking for place length is the off-by-one slip."
check:
  type: bug
  code: page.html#bug
  text: "Nib wanted the top note of the scale, but the Console says undefined. Click the line that is wrong."
  answer: 3
  fault: logic
  misconception: list-index-range
  explain: "Line 3 asks for place 8, but 8 notes sit in places 0 to 7. The last one is scale[scale.length - 1]."
```


## Make

```step
stage: make
insight: "Goals only: build an array, add to it with push, and loop over it."
try: { playground: dom, starter: "page.html#make", height: 380 }
hint:
  - "A C major chord is notes 60, 64 and 67."
  - "chord.push(72); then for (const note of chord) { console.log(note + 12); }"
check: { type: code, text: "Make a chord as an array, push one more note, and show every note an octave higher.", rules: { contains: ["[", "push(", "for (", " of ", "console.log("] } }
```

A **chord** is notes played together: C major is 60, 64 and 67. Make it as an array, push 72 onto it, then show every note an octave higher.

```teacher
summary: "Optional warm-up: arrays in JavaScript (places from 0, length, push) and for … of, on a scale and a chord."
time: 25
timing: "Predict and Run 8 min · Investigate 5 min · Make 12 min"
goals:
  - I can make an array and read an item from its place.
  - I can add to an array with push.
  - I can use for … of to do something with every item.
struggle: "Counting from 0, as in App Builder 2 and Python. for … of reads well; students who know index loops may reach for one instead, which is fine."
before: |
  Optional; skip if the class did p5.js (Lists and loops, Objects and stars). Building a list and the quiz challenge use arrays, push and loops without teaching them.

  `const scale = [...]` and then `scale.push(74)` surprises students who just learnt const: the name always points at the same array, but the array can change. One sentence on the page says so; don't go further.
running:
  - "Predict: ask what place 0 holds before they answer."
  - "Run: ask how many lines the loop printed, and why."
  - "Make: ask students to read the chord out loud as note names."
stuck:
  - see: "undefined in the Console."
    ask: "How many items are there, and what's the last place?"
    fix: "The last place is length - 1."
  - see: "The loop prints 0, 1, 2."
    ask: "Did you write for … in instead of for … of?"
    fix: "for … of gives the items; for … in gives the places."
stretch: "Make a minor scale from the major one: lower the 3rd, 6th and 7th notes by 1."
support: "Give the array and the loop, and ask only for the push."
leads: "Then the DOM course: find and change parts of a page."
exit:
  q: "A scale has 8 notes. What is the place of the last one?"
  a: "7, because places count from 0. In code: scale.length - 1."
explain: |
  `[60, 64, 67]` makes an array. `chord[0]` is the first item: places count from 0, so the last is `chord[chord.length - 1]`. `chord.push(72)` adds one to the end. `for (const note of chord) { … }` runs the lines once for each item, with `note` holding it.
solutions:
  step-4: page.html#sol-make
```

```code page.html#predict
<script>
  const scale = [60, 62, 64, 65, 67, 69, 71, 72];
  console.log(scale[2]);
</script>
```

```code page.html#run
<script>
  const scale = [60, 62, 64, 65, 67, 69, 71, 72];
  console.log("First note: " + scale[0]);
  console.log("How many: " + scale.length);
  for (const note of scale) {
    console.log(note);
  }
</script>
```

```code page.html#bug
<script>
  const scale = [60, 62, 64, 65, 67, 69, 71, 72];
  console.log(scale[8]);
</script>
```

```code page.html#make
<script>
  // A C major chord is 60, 64 and 67.
  // Push 72 onto it, then show every note an octave higher.

</script>
```

```code page.html#sol-make
<script>
  const chord = [60, 64, 67];
  chord.push(72);
  for (const note of chord) {
    console.log(note + 12);
  }
</script>
```
