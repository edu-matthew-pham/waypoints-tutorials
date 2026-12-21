---
order: 3.2
unit: track
title: Test your water tracker
summary: "Write tests for the water tracker: sketch them in your own words, record one, break the app and watch the test catch it, try more numbers, and see a test three ways."
language: maths
shape: build
hook: "Clicking Add again and again to check your app gets old fast. A test does the clicking and the checking for you."
---
In *A water tracker* you checked the app by clicking **Add** over and over. A **test** does that for you, every time you change the app.

A test says what someone does (*click Add a glass 9 times*) and what should happen (*it stops at 8*). Tests run on a fresh copy, so they never change your app.

## Sketch your tests

```step
stage: run
insight: "Saying what the app should do, in the student's own words and before any test syntax, is the plan the runnable tests are made from."
try: { playground: appbuilder, starter: "app.json#start", keep: build, tab: tests, level: 2, height: 680 }
guide: open
check:
  type: code
  text: "Two sketches: \"Adding stops at the goal\" and \"Reset starts the day again\"."
  rules: { contains: ["test: Adding stops at the goal (planned)", "test: Reset starts the day again (planned)"] }
hint:
  - "Press **+ Sketch**, change the name, and write one sentence: what you do, and what should happen."
  - "Stuck on the sentence? Open **What makes a useful sketch?** on the Tests tab."
```

Start with a **sketch**: a test in your own words. Press **+ Sketch** twice and write these two. Keep the names; the sentences can be yours.

![The Tests tab with two sketches, "Adding stops at the goal" and "Reset starts the day again", each marked planned.](tests-sketches.png)

Sketches show as ○ **planned**: App Builder can't run them yet.

## Record a test

```step
stage: run
insight: "Recording turns the sketch into exact steps, and ticking only what should happen keeps the student, not the recording, deciding what correct means."
try: { playground: appbuilder, starter: "app.json#sol-step-1", keep: build, tab: tests, level: 2, height: 720 }
guide: open
check:
  type: code
  text: "\"Adding stops at the goal\" runs and passes."
  rules: { contains: ["test: Adding stops at the goal (passes)"] }
hint:
  - "Press **● Record a test**, then click **Add a glass** 9 times in the app that opens beside your tests."
  - "Press **■ Stop**, pick *Adding stops at the goal*, tick *Glasses == 8*, then **Add this test**."
```

1. Press **● Record a test**.
2. Click **Add a glass** 9 times.
3. Press **■ Stop**.
4. Pick *Adding stops at the goal*, and tick what **should** happen.
5. Press **Add this test**.

![The recording panel after Stop: the steps "Click AddButton 9 times", the sketch picked, and Glasses == 8 and "Glasses: 8 of 8" ticked.](tests-recording.png)

Nothing is ticked for you. If the app had a bug, the recording would have it too, so you decide what's right.

## Break it on purpose

```step
stage: investigate
insight: "Watching a passing test fail after a deliberate slip, and reading what it did, shows why tests are worth keeping: they catch a slip without anyone counting clicks."
try: { playground: appbuilder, starter: "app.json#sol-step-2", keep: build, tab: events, level: 2, height: 720 }
tasks:
  - check:
      type: question
      q: "With ≤, press Table under your test. What happened to Glasses?"
      options: ["0 → 9", "0 → 8", "0 → 7", "8 → 0"]
      answer: 0
      feedback: [null, "That's what it did before you broke it. Look again at the Data column.", "Glasses is allowed to reach the goal: count the clicks it gets.", "That's what Reset does, and this test doesn't press Reset."]
      explain: "With ≤, 8 still counts as 'not past the goal', so the 9th click adds one more. The test catches it straight away."
  - check:
      type: reflect
      text: "I changed it back to <, and my test passes again."
```

### Break it

On the **Events** tab, change the cap from **<** to **≤** (*is at most*):

![Event 2: when AddButton is clicked, a sub-event "Variable Glasses < Goal" adds 1 to Glasses.](events-cap.png)

Now open **Tests**. What does your test say?

### Fix it

Change it back to **<**.

## Try more numbers

```step
stage: run
insight: "Running one test on a normal, a boundary and an over-the-goal value shows why the boundary is where slips hide, and that a test's numbers are test data, not part of the app."
try: { playground: appbuilder, starter: "app.json#sol-step-2", keep: build, tab: tests, level: 2, height: 720 }
guide: open
check:
  type: code
  text: "The test runs on 7, 8 and 9 clicks, and every row passes."
  rules: { contains: ["clicks 7", "clicks 8", "clicks 9"], lacks: ["(fails)"] }
hint:
  - "Copy the test above over your old one, or change 9 to `{clicks}` and 8 to `{glasses}` and add the table."
  - "Is the 7 row failing? Take out the GlassText line: after 7 clicks the screen says 7 of 8."
```

9 clicks is just one number. Slips like ≤ hide right at the goal: 8 clicks. Run the test on 7, 8 and 9:

```
- Click AddButton {clicks} times
Expect:
- Glasses == {glasses}
Test data:
| clicks | glasses | kind |
|---|---|---|
| 7 | 7 | normal |
| 8 | 8 | at the goal |
| 9 | 8 | past the goal |
```

Each row runs as its own test.

## Three ways to see a test

```step
stage: investigate
insight: "The same test seen as a table of values, a flow of steps and the app's data flow diagram is abstraction made visible: each layer leaves out detail the last one had."
try: { playground: appbuilder, starter: "app.json#sol-step-4", keep: build, tab: tests, level: 2, height: 720 }
tasks:
  - check:
      type: question
      q: "Which view shows the real numbers, step by step?"
      options: ["Table", "In the whole app (the data flow diagram)", "The Events tab", "The Design tab"]
      answer: 0
      feedback: [null, "The data flow diagram leaves values out: it shows where data goes, for the whole app.", "The Events tab shows what the app does in general, not one run.", "Design shows the screen, not what happened."]
      explain: "The Table shows one run with its real numbers. The Flow draws the same steps. In the whole app leaves the numbers out and shows the whole app."
  - check:
      type: question
      q: "Press In the whole app →. Which event is dashed?"
      options: ["ResetButton clicked", "AddButton clicked", "every tick", "Glasses = Goal"]
      answer: 0
      feedback: [null, "Your adding test clicks AddButton, so it's solid.", "Every tick runs all the time, including while your tests run.", "Your tests reach the goal, so this one runs."]
      explain: "Dashed means no test runs it yet. Your Reset test is still a sketch, so nothing has checked Reset."
```

### Which view?

Under each test there are three buttons:

- **Table:** the numbers, step by step.
- **Flow:** the same steps as a picture.
- **In the whole app →:** how data moves through the whole app (a *data flow diagram*).

![The Flow for 7 clicks: the user clicks AddButton 7 times, the event runs, Glasses goes from 0 to 7, and the screen shows "Glasses: 7 of 8".](tests-flow.png)

### What's not tested?

Open **In the whole app →**. A dashed event is one no test runs yet.

## Your turn: test Reset

```step
stage: modify
insight: "Refining the second sketch alone, by recording or typing, is the whole move used again without steps to follow."
try: { playground: appbuilder, starter: "app.json#sol-step-4", keep: build, tab: tests, level: 2, height: 720 }
guide: open
check:
  type: code
  text: "\"Reset starts the day again\" runs and passes, and nothing is planned or failing."
  rules: { contains: ["test: Reset starts the day again (passes)"], lacks: ["(planned)", "(fails)"] }
hint:
  - "Record it: add a few glasses, press **Reset**, then **■ Stop** and pick the Reset sketch."
  - "Or type it under the sentence: `- Click AddButton 3 times`, `- Click ResetButton`, `Expect:`, `- Glasses == 0`."
```

Make *Reset starts the day again* a real test: record it, or type the steps under its sentence. Then open **In the whole app →**: nothing should be dashed.

**Another idea:** test the goal message. What should it say after 8 clicks? After 3?
