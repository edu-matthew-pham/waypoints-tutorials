---
order: 3.2
unit: track
title: Test your water tracker
summary: "Write tests for the water tracker: first a sketch in your own words, then a runnable test you record by using the app and choosing what should happen. Break the app on purpose and watch the test catch it, run one test on several numbers (normal, boundary, over the goal), and see the same test as a table, a flow and the whole app's data flow."
language: maths
shape: build
hook: "To find the cap slip in the water tracker, you clicked Add twelve times and counted. A test does the clicking and the checking for you, every time you change the app."
---
In *A water tracker* you found a slip by clicking **Add** again and again and reading the screen. That works once. But every time you change the app, you'd have to do it all again, and you'd have to remember what to check.

A **test** is a short story of someone using your app, and what should happen:

- **What the user does:** click Add a glass 9 times.
- **What should be true then:** Glasses is 8, and the screen says *Glasses: 8 of 8*.

App Builder runs your tests for you on the **Tests** tab, from a fresh start each time, so a test never changes your app or what it remembers. You'll write tests in two levels: a **sketch** in your own words first, then a **runnable test** that App Builder can check.

This lesson starts from the finished water tracker.

## Sketch it: what should it do?

```step
stage: run
insight: "Saying what the app should do, in the student's own words and before any test syntax, is the plan the runnable tests are made from."
try: { playground: appbuilder, starter: "app.json#start", keep: build, tab: tests, level: 2, height: 680 }
guide: open
check:
  type: code
  text: "Two sketches on the Tests tab: \"Adding stops at the goal\" and \"Reset starts the day again\", each with a sentence saying what the user does and what they should see."
  rules: { contains: ["test: Adding stops at the goal (planned)", "test: Reset starts the day again (planned)"] }
hint:
  - "A sketch is a `Test:` line with a name, then a sentence or two in your own words. No dashes yet: that comes later."
  - "Press **+ Sketch**, change its name to *Adding stops at the goal*, and replace the sentence with what the user does and what they should see."
  - "Under **What makes a useful sketch?** on the Tests tab: say who does what, and what they should see or the app should remember. One thing per sketch."
```

The app opens on the **Tests** tab. Press **+ Sketch** twice and write two sketches:

```
Test: Adding stops at the goal
I click Add a glass past the goal, and it stops at 8 of 8.

Test: Reset starts the day again
I add some glasses, press Reset, and it goes back to 0 of 8.
```

Use your own words for the sentences, but keep those two names. Each sketch shows as ○ **planned**: it says what should happen, but App Builder can't run it yet.

## Record it: make the sketch runnable

```step
stage: run
insight: "Recording turns the sketch into exact steps, and ticking only what should happen keeps the student, not the recording, deciding what correct means."
try: { playground: appbuilder, starter: "app.json#sol-step-1", keep: build, tab: tests, level: 2, height: 720 }
guide: open
check:
  type: code
  text: "\"Adding stops at the goal\" is runnable and passes: it clicks Add a glass 9 times and expects 8 glasses."
  rules: { contains: ["test: Adding stops at the goal (passes)"] }
hint:
  - "Press **● Record a test**, then click **Add a glass** 9 times in the app beside the test text. The steps appear as you click."
  - "Press **■ Stop**. Under *This recording is for*, pick the sketch *Adding stops at the goal*."
  - "Tick only what should be true: *Glasses == 8* and *GlassText shows \"Glasses: 8 of 8\"*. Then press **Add this test**."
```

1. Press **● Record a test**. Your app starts fresh beside the test text.
2. Click **Add a glass** 9 times, one more than the goal. Watch the steps being written: *Click AddButton 9 times*.
3. Press **■ Stop**. App Builder plays your steps again and lists everything that changed.
4. Pick the sketch **Adding stops at the goal**, and tick only what **should** happen.
5. Press **Add this test**.

Your sentence stays as the plan, and the steps and checks go under it. The test turns ✓.

A recording only says what *did* happen. If the app had a bug, the recording would have the bug in it too. That's why nothing is ticked for you: deciding what *should* happen is your job.

## Break it on purpose

```step
stage: investigate
insight: "Watching a passing test fail after a deliberate slip, and reading what it did, shows why tests are worth keeping: they catch a slip without anyone counting clicks."
try: { playground: appbuilder, starter: "app.json#sol-step-2", keep: build, tab: events, level: 2, height: 720 }
tasks:
  - check:
      type: question
      q: "You changed the cap to Glasses ≤ Goal. On the Tests tab, press Table under your failing test. What does the Data column say for Glasses?"
      options: ["0 → 9", "0 → 8", "0 → 7", "8 → 0"]
      answer: 0
      feedback: [null, "That's what it did before you broke it. Look again at the Data column.", "Glasses is allowed to reach the goal: count the clicks it gets.", "That's what Reset does, and this test doesn't press Reset."]
      explain: "With ≤, Glasses = 8 still counts as 'not past the goal', so the 9th click adds one more. The test catches it at once: Glasses is 9 (should be 8)."
  - check:
      type: reflect
      text: "I changed it back to Glasses < Goal, and my test passes again."
```

### Break it and read the test

1. On the **Events** tab, find the cap: the sub-event *Variable Glasses < Goal*. Click its condition and change **<** to **≤** (*is at most*).
2. Go to the **Tests** tab. Your test now fails ✗, and it says what happened.
3. Press **Table** under it, then **Flow**. Find where it went wrong.

### Fix it

Change **≤** back to **<**. The test passes again.

The test did the nine clicks and the counting for you, and it will do them again every time you change the app.

## Test data: one test, several numbers

```step
stage: run
insight: "Running one test on a normal, a boundary and an over-the-goal value shows why the boundary is where slips hide, and that a test's numbers are test data, not part of the app."
try: { playground: appbuilder, starter: "app.json#sol-step-2", keep: build, tab: tests, level: 2, height: 720 }
guide: open
check:
  type: code
  text: "\"Adding stops at the goal\" runs on three rows of test data (7, 8 and 9 clicks), and every row passes."
  rules: { contains: ["clicks 7", "clicks 8", "clicks 9"], lacks: ["(fails)"] }
hint:
  - "Put `{clicks}` where the 9 is, and `{glasses}` where the 8 is in `Glasses == 8`. Then add a `Test data:` table under the test."
  - "The table's first line names the columns: `| clicks | glasses | kind |`. Then one line per row."
  - "Over the goal, 9 clicks should still give 8 glasses. Take out the GlassText check, or the 7-click row will fail it."
```

9 clicks is one number you chose. What about exactly 8 clicks, the **boundary**, where the cap starts to matter? And 7, just under it? Slips like ≤ in place of < hide right at the boundary.

Change the test so the numbers come from a table:

```
- Click AddButton {clicks} times
Expect:
- Glasses == {glasses}
Test data:
| clicks | glasses | kind |
|---|---|---|
| 7 | 7 | normal |
| 8 | 8 | boundary |
| 9 | 8 | over the goal |
```

App Builder runs the test once per row. Each row shows as its own result, named with its values.

## Up a layer: from one run to the whole app

```step
stage: investigate
insight: "The same test seen as a table of values, a flow of steps and the app's data flow diagram is abstraction made visible: each layer leaves out detail the last one had."
try: { playground: appbuilder, starter: "app.json#sol-step-4", keep: build, tab: tests, level: 2, height: 720 }
tasks:
  - check:
      type: question
      q: "Which view shows the real values, step by step, for one run of a test?"
      options: ["Table", "In the whole app (the data flow diagram)", "The Events tab", "The Design tab"]
      answer: 0
      feedback: [null, "The data flow diagram leaves values out: it shows where data goes, for the whole app.", "The Events tab shows what the app does in general, not one run.", "Design shows the screen, not what happened."]
      explain: "The Table is the most concrete: one run, real values, in order. The Flow draws the same steps. In the whole app leaves the values out and shows how data moves through every event your tests ran."
  - check:
      type: question
      q: "Press In the whole app → under one of your tests. Which event is dashed, because no test runs it yet?"
      options: ["ResetButton clicked", "AddButton clicked", "every tick", "Glasses = Goal"]
      answer: 0
      feedback: [null, "Your adding test clicks AddButton, so it's solid.", "Every tick runs all the time, including while your tests run.", "Your tests reach the goal, so this one runs."]
      explain: "Nothing presses Reset yet: your Reset test is still a sketch. A part of the app that no test runs is a part you haven't checked."
```

### Which view?

Under any test, try the three buttons, from the most concrete to the most abstract:

- **Table:** one run of the test, step by step, with the real values: what the user did, which event ran, what data changed, what the screen showed. Then *expected* against *actual*.
- **Flow:** the same steps as a picture.
- **In the whole app →:** the **data flow diagram** on the Map tab. It leaves out the values and the order, and shows how data moves: from the user, through each event, into the data the app keeps, and back to the screen.

### What isn't tested yet?

Every view is drawn from what happened when your tests ran, so the data flow diagram grows as you add tests. Open **In the whole app →** and look for a dashed event: one no test runs yet.

## Make it yours: test Reset

```step
stage: modify
insight: "Refining the second sketch alone, by recording or typing, is the whole move used again without steps to follow."
try: { playground: appbuilder, starter: "app.json#sol-step-4", keep: build, tab: tests, level: 2, height: 720 }
guide: open
check:
  type: code
  text: "\"Reset starts the day again\" is runnable and passes, and no test is still a sketch or failing."
  rules: { contains: ["test: Reset starts the day again (passes)"], lacks: ["(planned)", "(fails)"] }
hint:
  - "Record it: press **● Record a test**, add a few glasses, press **Reset**, then **■ Stop** and pick the Reset sketch."
  - "Tick what should be true after Reset: Glasses is 0, and the screen says 0 of 8."
  - "Or type it under the sketch's sentence: `- Click AddButton 3 times`, `- Click ResetButton`, then `Expect:` and `- Glasses == 0`."
```

Make your second sketch, *Reset starts the day again*, runnable: record it, or type the steps and checks under its sentence. Then open **In the whole app →** again: nothing is dashed any more.

**Another idea:** a test for the goal message. After 8 clicks, what should the screen say? And after 3?
