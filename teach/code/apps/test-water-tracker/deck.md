---
marp: true
theme: default
html: true
---

# Test your water tracker

App Builder apps · Keep track

<!-- Speaker note: Students write tests for the finished water tracker on App Builder's Tests tab. They sketch two tests in their own words, make one runnable by recording it (choosing what should happen from what did), break the cap on purpose and watch the test catch it, run the test on test data (7, 8 and 9 clicks: normal, boundary, over), then see one test at three levels of abstraction: Table, Flow and the app's data flow diagram. The Make step makes the second sketch runnable. About 50 minutes (Sketch 8 min · Record 10 min · Break it 8 min · More numbers 10 min · Three ways 7 min · Test Reset 7 min). -->

---

## Today

- I can say what my app should do in a sketch, before I test it.
- I can record a test and choose what should happen.
- I can use a test to catch a slip without clicking through the app.
- I can test a number below the goal, at it and past it.
- I can say what the Table, the Flow and the whole-app view each show.

<!-- Speaker note: Before class: This lesson starts from the finished water tracker (Level 2), so it comes straight after A water tracker. It needs App Builder 2.8.1 (the Tests tab). Two levels of test: a **sketch** is a Test: line with words under it and no steps; it shows as planned and never runs. A **runnable test** has steps (- Click AddButton 9 times) and Expect: lines. Recording refines a sketch: its steps and checks go under the sketch's words, which stay as the plan (and become the use case's Plan line in the Spec export). Tests run on a fresh copy of the app each time, away from the running app and its remembered data. Writing or running a test never changes the student's app. The checks read the student's tests through App Builder: each test adds a line to what the page checks (`test: Adding stops at the goal (passes)`), so a step ticks when the right test exists and passes, however it was made. Break it on purpose uses ≤ for the cap because the slip sits exactly at the boundary, which the test data step then makes explicit. Make sure everyone changes it back: the next step's test data needs a working cap. The data flow diagram (Map tab › Data) uses Yourdon/DeMarco shapes: the user as a rectangle, events as circles, data stores as open-ended boxes. It is drawn from what the tests ran, so untested events are dashed, and adding tests fills it in. Fixed values that no event changes (Goal) are left off. Teacher: Before recording (whole class): read a sketch aloud. Ask what the computer would need to know to check it. That gap is what the runnable test fills. Teacher: After Break it: how many clicks would you have needed to find that by hand? How often would you do it? Teacher: Test data: on the board, 7 | 8 | 9. Which one is the boundary, and why do slips like ≤ hide there? Teacher: Three ways to see a test: put a Table and the data flow diagram side by side. What did the diagram leave out? Why is that useful? -->

---

## Why it matters

> Clicking Add again and again to check your app gets old fast. A test does the clicking and the checking for you.

<!-- Speaker note: In *A water tracker* you checked the app by clicking **Add** over and over. A **test** does that for you, every time you change the app. A test says what someone does (*click Add a glass 9 times*) and what should happen (*it stops at 8*). Tests run on a fresh copy, so they never change your app. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps/test-water-tracker/?full=step-1#step-1](https://tutorials.learningwaypoints.com/code/apps/test-water-tracker/?full=step-1#step-1)

<!-- Speaker note: Start with a **sketch**: a test in your own words. Press **+ Sketch** twice and write these two. Keep the names; the sentences can be yours. ![The Tests tab with two sketches, "Adding stops at the goal" and "Reset starts the day again", each marked planned.](tests-sketches.png) Sketches show as ○ **planned**: App Builder can't run them yet. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps/test-water-tracker/?full=step-2#step-2](https://tutorials.learningwaypoints.com/code/apps/test-water-tracker/?full=step-2#step-2)

<!-- Speaker note: 1. Press **● Record a test**. 2. Click **Add a glass** 9 times. 3. Press **■ Stop**. 4. Pick *Adding stops at the goal*, and tick what **should** happen. 5. Press **Add this test**. ![The recording panel after Stop: the steps "Click AddButton 9 times", the sketch picked, and Glasses == 8 and "Glasses: 8 of 8" ticked.](tests-recording.png) Nothing is ticked for you. If the app had a bug, the recording would have it too, so you decide what's right. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Break it

**With ≤, press Table under your test. What happened to Glasses?**

- 0 → 8
- 8 → 0
- 0 → 9
- 0 → 7

* Answer: 0 → 9

<!-- Speaker note: With ≤, 8 still counts as 'not past the goal', so the 9th click adds one more. The test catches it straight away. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps/test-water-tracker/?full=step-4#step-4](https://tutorials.learningwaypoints.com/code/apps/test-water-tracker/?full=step-4#step-4)

<!-- Speaker note: 9 clicks is just one number. Slips like ≤ hide right at the goal: 8 clicks. Run the test on 7, 8 and 9: Each row runs as its own test. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Which view?

**Which view shows the real numbers, step by step?**

- Table
- The Design tab
- The Events tab
- In the whole app (the data flow diagram)

* Answer: Table

<!-- Speaker note: The Table shows one run with its real numbers. The Flow draws the same steps. In the whole app leaves the numbers out and shows the whole app. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## What's not tested?

**Press In the whole app →. Which event is dashed?**

- Glasses = Goal
- every tick
- ResetButton clicked
- AddButton clicked

* Answer: ResetButton clicked

<!-- Speaker note: Dashed means no test runs it yet. Your Reset test is still a sketch, so nothing has checked Reset. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Your turn: test Reset

Make *Reset starts the day again* a real test: record it, or type the steps under its sentence. Then open **In the whole app →**: nothing should be dashed.

**Another idea:** test the goal message. What should it say after 8 clicks? After 3?

[Open this step](https://tutorials.learningwaypoints.com/code/apps/test-water-tracker/?full=step-6#step-6)

<!-- Speaker note: What this step is for: Refining the second sketch alone, by recording or typing, is the whole move used again without steps to follow. Hints, in order: Record it: add a few glasses, press **Reset**, then **■ Stop** and pick the Reset sketch. / Or type it under the sentence: `- Click AddButton 3 times`, `- Click ResetButton`, `Expect:`, `- Glasses == 0`. For students who need more support: Do the first recording together on the board. Students then record the Reset test the same way in Make it yours. For early finishers: Write a test for the progress bar: after 2 clicks, BarFill.width should be 75. Then add it as a column to the test data: 2 clicks → 75. The hard part, on purpose: Ticking what should happen is a judgement, and the recording offers everything that did happen, bugs included. Some students will tick everything. Ask, for each line: would it be wrong if this weren't true? When students get stuck: The Record panel doesn't offer the sketch. Ask: Is the sketch's Test: line followed only by words, with no dashes? Fix: A sketch has no steps. If it already has a - line it isn't a sketch any more; record a new test instead, or delete the steps. / The test fails straight after recording. Ask: Which lines did you tick? Would the app be wrong without each one? Fix: Untick or delete the lines that aren't what should happen (the screen's exact text at a step you don't care about, for example). / With test data, the 7-click row fails on the screen text. Ask: What does the screen say after 7 clicks? Fix: Take out the GlassText line, or make it a column too: | clicks | glasses | text |. / The step doesn't tick, though the test passes. Ask: Is the test's name exactly as the step gives it? Fix: The check looks for the names Adding stops at the goal and Reset starts the day again. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Exit ticket

**Your test passes. Does that mean your app has no bugs?**

* No. It means the app does what that test checks, for those steps and values. A part no test runs (dashed in the data flow diagram) hasn't been checked at all.

<!-- Speaker note: Students answer on paper or a mini whiteboard before the reveal. Anyone who cannot answer needs the main idea again next lesson. Where this leads: Next: A reaction timer, or Goal reached: sound and video. Any later app can have tests: the On your own lessons ask for them. -->
