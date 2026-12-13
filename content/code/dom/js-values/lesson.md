---
order: 1
unit: warmup
optional: true
title: "Warm-up: values that change"
summary: "Optional. JavaScript's let and const, changing a variable from itself, and why \"60\" + 12 is not 72. Skip it if you did Drawing and animation with p5.js."
language: html
recipes: [console-log]
hook: "Music software stores every note as a number: middle C is 60. Change the number and the note changes."
---
**Skip this unit if you did *Drawing and animation with p5.js*.** You've met variables, decisions and lists before (App Builder, MakeCode, Python). This unit shows how JavaScript writes them, using **note numbers**: middle C is 60, the next key up is 61, and 12 higher is the same note an octave up.

```js
let note = 60;              // let: a variable you can change
note = note + 12;           // up an octave: note is now 72
const name = "Middle C";    // const: a name that never changes
console.log(note);          // shows 72 in the Console
```

Text in quotes is **text**, even when it looks like a number: `"60" + 12` joins them into `"6012"`. `Number("60") + 12` gives 72.

## Predict

```step
stage: predict
code: page.html#predict
insight: "Tracing three changes to one variable checks that each line uses the value the line before left."
check:
  type: predict
  q: "What does the Console show?"
  options: ["73", "60", "72", "61"]
  actual: "73. note starts at 60, goes up 12 to 72, then up 1 to 73. Each line uses the value the line before left."
```

## Run

```step
stage: run
code: page.html#run
try: { playground: dom, starter: "page.html#run", height: 380 }
check: { type: reflect, text: "I pressed Run and read 73 and 6012 in the Console." }
```

**Test it:** press **Run** and read the Console under the page.

## Investigate

```step
stage: investigate
insight: "const and text-that-looks-like-a-number are the two slips the DOM course runs into first."
tasks:
  - check:
      type: question
      q: "console.log(\"60\" + 12) shows what?"
      options: ["6012", "72", "An error", "60 12"]
      answer: 0
      feedback: [null, "Look at the quotes round 60. What kind of value is it?", "JavaScript doesn't stop. What does + do with text?", "+ doesn't add a space."]
      explain: "\"60\" is text, so + joins: 6012. A box on a web page always gives text, so you'll use Number() to turn it into a number first."
  - check:
      type: bug
      code: page.html#bug
      text: "The Console says: Assignment to constant variable. Click the line that is wrong."
      answer: 2
      fault: runtime
      misconception: const-reassign
      explain: "Line 2 makes note with const, so it can never change, and line 3 tries to change it. Use let for a value that changes."
```

### Text or number?

### Spot the bug

## Make

```step
stage: make
insight: "Goals only: a variable that changes up and down, shown after each change."
try: { playground: dom, starter: "page.html#make", height: 380 }
hint:
  - "Start with let note = 60; then change note twice."
  - "note = note + 12; moves up an octave, note = note - 3; moves down 3 keys. Show it with console.log after each."
check: { type: code, text: "Start on a note, move it up, then down, and show it after each move.", rules: { contains: ["let note", "note = note +", "note = note -", "console.log("] } }
```

Start on any note, move it up an octave, then down 3 keys. Show the note after each move.

```teacher
summary: "Optional warm-up for students who haven't done p5.js: let and const, changing a variable from itself, and text that looks like a number. All in the Console."
time: 25
timing: "Predict and Run 8 min · Investigate 7 min · Make 10 min"
goals:
  - I can make a variable with let and change it.
  - I can say when to use const.
  - I can tell text from a number, and say why "60" + 12 is 6012.
struggle: "Very little for students who've programmed before; the new parts are the words let and const and the Console. The trap that matters later is text that looks like a number: every input box gives text."
before: |
  **Why this unit exists.** The DOM course uses variables, if/else and arrays without teaching them, because its usual route comes after p5.js. Years 7–8 teach these ideas in App Builder, MakeCode or Python, so this unit only shows the JavaScript way of writing them. It is optional: students who did p5.js skip it.

  **Why notes.** Every example uses MIDI note numbers (60 is middle C, +12 an octave). The synth lessons at the end of the course build on it, and so does the Build an instrument course. Students don't need to read music.

  **Why the reasons aren't on the page.** Student pages are kept short (code, Test it, a few checks). The why is here and in the class talk.
running:
  - "Predict: ask what note is after each line, out loud."
  - "Investigate: ask what the quotes do to 60."
  - "Make: ask which notes they started and ended on, and whether it matched the Console."
stuck:
  - see: "Assignment to constant variable."
    ask: "Was the variable made with const?"
    fix: "Use let for a value that changes."
  - see: "Nothing in the Console."
    ask: "Did you press Run, and is there a console.log?"
    fix: "Add console.log(note) and press Run."
stretch: "Make a variable for the key you're in, and show the note's name (C, D, E …) with an if. (Next lesson.)"
support: "Give the first two lines and ask for only the third change."
leads: "Next warm-up: decide with if."
exit:
  q: "Why does console.log(\"60\" + 12) show 6012?"
  a: "\"60\" is text, so + joins the two. Number(\"60\") + 12 adds to 72."
explain: |
  `let note = 60;` makes a variable called note. `note = note + 12;` works out the right side first (72), then stores it back in note. `const` makes a name that can never change: use it for values that stay the same.

  Text in quotes is text, even "60". `+` joins text, so `"60" + 12` is `"6012"`. `Number("60")` turns text into a number.
solutions:
  step-4: page.html#sol-make
```

```code page.html#predict
<script>
  let note = 60;
  note = note + 12;
  note = note + 1;
  console.log(note);
</script>
```

```code page.html#run
<script>
  let note = 60;
  note = note + 12;
  note = note + 1;
  console.log(note);
  console.log("60" + 12);
  console.log(Number("60") + 12);
</script>
```

```code page.html#bug
<script>
  const note = 60;
  note = note + 12;
  console.log(note);
</script>
```

```code page.html#make
<script>
  // Start on a note, move it up an octave, then down 3 keys.
  // Show the note after each move.

</script>
```

```code page.html#sol-make
<script>
  let note = 60;
  note = note + 12;
  console.log(note);
  note = note - 3;
  console.log(note);
</script>
```
