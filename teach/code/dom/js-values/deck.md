---
marp: true
theme: default
html: true
---

# Warm-up: values that change

The DOM and the browser console · Warm-up: JavaScript from what you know

<!-- Speaker note: Optional warm-up for students who haven't done p5.js: let and const, changing a variable from itself, and text that looks like a number. All in the Console. About 25 minutes (Predict and Run 8 min · Investigate 7 min · Make 10 min). The Run, Modify and Make slides have the live playground in them; the tutorial link under it is the backup. -->

---

## Today

- I can make a variable with let and change it.
- I can say when to use const.
- I can tell text from a number, and say why "60" + 12 is 6012.

<!-- Speaker note: Before class: **Why this unit exists.** The DOM course uses variables, if/else and arrays without teaching them, because its usual route comes after p5.js. Years 7–8 teach these ideas in App Builder, MakeCode or Python, so this unit only shows the JavaScript way of writing them. It is optional: students who did p5.js skip it. **Why notes.** Every example uses MIDI note numbers (60 is middle C, +12 an octave). The synth lessons at the end of the course build on it, and so does the Build an instrument course. Students don't need to read music. **Why the reasons aren't on the page.** Student pages are kept short (code, Test it, a few checks). The why is here and in the class talk. -->

---

## Why it matters

> Music software stores every note as a number: middle C is 60. Change the number and the note changes.

<!-- Speaker note: **Skip this unit if you did *Drawing and animation with p5.js*.** You've met variables, decisions and lists before (App Builder, MakeCode, Python). This unit shows how JavaScript writes them, using **note numbers**: middle C is 60, the next key up is 61, and 12 higher is the same note an octave up. ```js let note = 60; // let: a variable you can change note = note + 12; // up an octave: note is now 72 const name = "Middle C"; // const: a name that never changes console.log(note); // shows 72 in the Console ``` Text in quotes is **text**, even when it looks like a number: `"60" + 12` joins them into `"6012"`. `Number("60") + 12` gives 72. -->

---

<span style="background:#dbeafe; color:#1a1a1a; border:1.5px solid #3b82f6; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">💬 Discussion</span>

## Predict

```html
<script>
  let note = 60;
  note = note + 12;
  note = note + 1;
  console.log(note);
</script>
```

**What does the Console show?**

- 60
- 61
- 72
- 73

<!-- Speaker note: What happens: 73. note starts at 60, goes up 12 to 72, then up 1 to 73. Each line uses the value the line before left. Take two or three predictions before anyone runs it. -->

<!-- Speaker note: Teacher: ask what note is after each line, out loud. -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 27px; }</style>

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## What happened?

* 73. note starts at 60, goes up 12 to 72, then up 1 to 73. Each line uses the value the line before left.

<!-- Speaker note: Reveal after running. Ask who predicted it, and what made them think so. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Run it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/dom/js-values/?full=step-2#step-2](https://tutorials.learningwaypoints.com/code/dom/js-values/?full=step-2#step-2)

<!-- Speaker note: **Test it:** press **Run** and read the Console under the page. Students should be able to say: I pressed Run and read 73 and 6012 in the Console. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Text or number?

**console.log("60" + 12) shows what?**

- 72
- 6012
- 60 12
- An error

* Answer: 6012

<!-- Speaker note: "60" is text, so + joins: 6012. A box on a web page always gives text, so you'll use Number() to turn it into a number first. -->

<!-- Speaker note: Teacher: ask what the quotes do to 60. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Spot the bug

**The Console says: Assignment to constant variable. Click the line that is wrong.**

```
 1  <script>
 2    const note = 60;
 3    note = note + 12;
 4    console.log(note);
 5  </script>
```

* Answer: line 2

<!-- Speaker note: Line 2 makes note with const, so it can never change, and line 3 tries to change it. Use let for a value that changes. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Make

Start on any note, move it up an octave, then down 3 keys. Show the note after each move.

[Open this step](https://tutorials.learningwaypoints.com/code/dom/js-values/?full=step-4#step-4)

<!-- Speaker note: What this step is for: Goals only: a variable that changes up and down, shown after each change. Hints, in order: Start with let note = 60; then change note twice. / note = note + 12; moves up an octave, note = note - 3; moves down 3 keys. Show it with console.log after each. For students who need more support: Give the first two lines and ask for only the third change. For early finishers: Make a variable for the key you're in, and show the note's name (C, D, E …) with an if. (Next lesson.) The hard part, on purpose: Very little for students who've programmed before; the new parts are the words let and const and the Console. The trap that matters later is text that looks like a number: every input box gives text. When students get stuck: Assignment to constant variable. Ask: Was the variable made with const? Fix: Use let for a value that changes. / Nothing in the Console. Ask: Did you press Run, and is there a console.log? Fix: Add console.log(note) and press Run. -->

<!-- Speaker note: Teacher: ask which notes they started and ended on, and whether it matched the Console. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Exit ticket

**Why does console.log("60" + 12) show 6012?**

* "60" is text, so + joins the two. Number("60") + 12 adds to 72.

<!-- Speaker note: Students answer on paper or a mini whiteboard before the reveal. Anyone who cannot answer needs the main idea again next lesson. Where this leads: Next warm-up: decide with if. -->
