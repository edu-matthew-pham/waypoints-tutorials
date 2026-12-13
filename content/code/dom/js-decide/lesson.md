---
order: 2
unit: warmup
optional: true
title: "Warm-up: decide with if"
summary: "Optional. if and else in JavaScript, comparing with > < >= and ===, and joining tests with && and ||."
language: html
recipes: [console-log]
hook: "A keyboard has a lowest and a highest key. Your code can check whether a note fits before it plays it."
---
An `if` runs its lines only when its test is true; `else` runs when it isn't.

```js
let note = 80;
if (note >= 60 && note <= 72) {
  console.log("Playing " + note);
} else {
  console.log("Out of range");
}
```

| Test | Means |
|---|---|
| `a > b`, `a < b` | more than, less than |
| `a >= b`, `a <= b` | or equal |
| `a === b`, `a !== b` | the same, not the same |
| `&&`, `\|\|` | and, or |

## Predict

```step
stage: predict
code: page.html#predict
insight: "The boundary case (72 is not more than 72) checks the comparison, not just the shape of if/else."
check:
  type: predict
  q: "What does the Console show?"
  options: ["Playing 72", "Too high", "Both lines", "Nothing"]
  actual: "Playing 72. 72 is not more than 72, so the test is false and the else runs."
```

## Run

```step
stage: run
code: page.html#run
try: { playground: dom, starter: "page.html#run", height: 380 }
check: { type: reflect, text: "I changed the note to 50, 66 and 80 and ran it each time." }
```

**Test it:** change `note` to 50, 66 and 80, and press **Run** each time.

## Investigate

```step
stage: investigate
insight: "= in an if is the one JavaScript slip a student fluent in another language still makes."
check:
  type: bug
  code: page.html#bug
  text: "Every note says Middle C, even 64. Click the line that is wrong."
  answer: 3
  fault: logic
  misconception: assign-in-if
  explain: "Line 3 uses one =, which sets note to 60 instead of asking. Asking is ===: if (note === 60)."
```


## Make

```step
stage: make
insight: "Goals only: an if/else if/else that keeps a note inside a range."
try: { playground: dom, starter: "page.html#make", height: 380 }
hint:
  - "Two tests: is it too high? is it too low?"
  - "if (note > 72) { note = note - 12; } else if (note < 60) { note = note + 12; }"
check: { type: code, text: "Move a note that's too high down an octave, and one that's too low up an octave, then show it.", rules: { contains: ["if (", "else", "note = note -", "note = note +", "console.log("] } }
```

A small keyboard only has notes 60 to 72. If a note is too high, move it down an octave; if it's too low, move it up an octave. Show the note. Test it with 50, 66 and 80.

```teacher
summary: "Optional warm-up: if, else and else if in JavaScript, comparisons (including ===) and && and ||, on note numbers."
time: 25
timing: "Predict and Run 8 min · Investigate 5 min · Make 12 min"
goals:
  - I can write an if and else in JavaScript.
  - I can compare with > < >= <= and ===.
  - I can join two tests with && or ||.
struggle: "The idea is familiar from Years 7–8; the syntax isn't. Round brackets round the test and curly braces round the lines are the usual slips, and = where === is meant."
before: |
  Optional; skip if the class did p5.js (Deciding what to do covers this). The DOM course's input, list, score and quiz lessons all use if and else, and Inputs uses ||, without teaching them.

  `===` is JavaScript's "the same"; `==` also exists but converts types in surprising ways, so the site uses only `===`. One `=` inside an if sets the variable and counts as true, so there is no error: the planted bug shows it.
running:
  - "Predict: ask who chose 'Too high', then ask whether 72 is more than 72."
  - "Investigate: ask what one = does on any other line."
  - "Make: ask students to test with a note in range too, not only the two out of range."
stuck:
  - see: "Unexpected token or a red error at the if."
    ask: "Are there round brackets round the test and curly braces round the lines?"
    fix: "if (note > 72) { … } else { … }"
  - see: "Every note takes the same branch."
    ask: "Is there one = in the test?"
    fix: "Use === to ask, or > and < here."
stretch: "Give each note a name (60 is C, 62 is D …) with else if, or use % 12 so it works in any octave."
support: "Give the if with the else if missing."
leads: "Next warm-up: lists of notes."
exit:
  q: "Why does if (note > 72) say no when note is 72?"
  a: "72 isn't more than 72. Use >= for 'or equal'."
explain: |
  `if (test) { … } else { … }` runs the first lines when the test is true, the second when it's false. `else if` adds another test in between.

  Compare with `>`, `<`, `>=`, `<=`, `===` (the same) and `!==` (not the same). Join tests with `&&` (both true) or `||` (either true). One `=` sets a variable, so never use it to ask.
solutions:
  step-4: page.html#sol-make
```

```code page.html#predict
<script>
  let note = 72;
  if (note > 72) {
    console.log("Too high");
  } else {
    console.log("Playing " + note);
  }
</script>
```

```code page.html#run
<script>
  let note = 80;
  if (note >= 60 && note <= 72) {
    console.log("Playing " + note);
  } else {
    console.log("Out of range");
  }
</script>
```

```code page.html#bug
<script>
  let note = 64;
  if (note = 60) {
    console.log("Middle C");
  } else {
    console.log("Note " + note);
  }
</script>
```

```code page.html#make
<script>
  let note = 80;
  // Too high (over 72)? Move it down an octave.
  // Too low (under 60)? Move it up an octave.
  // Then show the note.

</script>
```

```code page.html#sol-make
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
