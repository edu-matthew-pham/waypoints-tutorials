---
title: "Test your water tracker"
subtitle: "App Builder apps · Keep track · Lesson 3.2"
---

# Test your water tracker

**Name:** {{field-24}} **Date:** {{field-15}} **Class:** {{field-15}}

> **Key question:** Clicking Add again and again to check your app gets old fast. A test does the clicking and the checking for you.


:::teacher-note

**In one sentence:** Students write tests for the finished water tracker on App Builder's Tests tab. They sketch two tests in their own words, make one runnable by recording it (choosing what should happen from what did), break the cap on purpose and watch the test catch it, run the test on test data (7, 8 and 9 clicks: normal, boundary, over), then see one test at three levels of abstraction: Table, Flow and the app's data flow diagram. The Make step makes the second sketch runnable.

**Students should be able to say:** I can say what my app should do in a sketch, before I test it. I can record a test and choose what should happen. I can use a test to catch a slip without clicking through the app. I can test a number below the goal, at it and past it. I can say what the Table, the Flow and the whole-app view each show.

**Width:** the unmarked parts are the floor every student does (predict, run, investigate and make). Typical adds the modify practice; wider adds the real-world contexts. They add contexts, not difficulty. Students work in the online tutorial alongside this sheet.

:::


## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Break it on purpose


:::keep-together

### Break it

**With ≤, press Table under your test. What happened to Glasses?**

☐ 0 → 8

☐ 8 → 0

☐ 0 → 9

☐ 0 → 7

:::


:::teacher-note

**Answer:** 0 → 9

With ≤, 8 still counts as 'not past the goal', so the 9th click adds one more. The test catches it straight away.

:::


## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Three ways to see a test


:::keep-together

### Which view?

**Which view shows the real numbers, step by step?**

☐ Table

☐ The Design tab

☐ The Events tab

☐ In the whole app (the data flow diagram)

:::


:::teacher-note

**Answer:** Table

The Table shows one run with its real numbers. The Flow draws the same steps. In the whole app leaves the numbers out and shows the whole app.

:::


:::keep-together

### What's not tested?

**Press In the whole app →. Which event is dashed?**

☐ Glasses = Goal

☐ every tick

☐ ResetButton clicked

☐ AddButton clicked

:::


:::teacher-note

**Answer:** ResetButton clicked

Dashed means no test runs it yet. Your Reset test is still a sketch, so nothing has checked Reset.

:::


:::typical

## Your turn: test Reset

Make *Reset starts the day again* a real test: record it, or type the steps under its sentence. Then open **In the whole app →**: nothing should be dashed.

**Another idea:** test the goal message. What should it say after 8 clicks? After 3?

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

:::teacher-note

**One possible answer.** Other correct answers are fine; check that each one does what the task asks.

```maths
{"version":2,"name":"Water tracker","features":{"level":2},"variables":[{"name":"Glasses","value":0},{"name":"Goal","value":8}],"screens":[{"id":"main","name":"Water","objects":[{"name":"GlassText","kind":"text","instanceVars":[],"instances":[{"id":"w1","x":229,"y":40,"w":342,"h":36,"text":"Glasses: 0 of 8","visible":true,"vars":{}}]},{"name":"AddButton","kind":"button","instanceVars":[],"instances":[{"id":"w2","x":229,"y":100,"w":342,"h":52,"text":"Add a glass","visible":true,"vars":{}}]},{"name":"ResetButton","kind":"button","instanceVars":[],"instances":[{"id":"w3","x":229,"y":170,"w":342,"h":46,"text":"Reset","visible":true,"vars":{}}]},{"name":"Message","kind":"text","instanceVars":[],"instances":[{"id":"m1","x":229,"y":240,"w":342,"h":32,"text":"","visible":true,"vars":{}}]},{"name":"BarBack","kind":"shape","instanceVars":[],"instances":[{"id":"m2","x":229,"y":290,"w":300,"h":24,"text":"","visible":true,"vars":{},"color":"#d5dae3"}]},{"name":"BarFill","kind":"shape","instanceVars":[],"instances":[{"id":"m3","x":229,"y":290,"w":300,"h":24,"text":"","visible":true,"vars":{},"color":"#2f8fdd"}]}],"events":[{"id":"w1","else":false,"conds":[{"type":"everyTick"}],"actions":[{"type":"setText","target":"GlassText","value":"\"Glasses: {Glasses} of {Goal}\""},{"type":"setSize","target":"BarFill","prop":"w","value":"Glasses / Goal * 300"}],"children":[]},{"id":"w2","else":false,"conds":[{"type":"onClicked","target":"AddButton"}],"actions":[],"children":[{"id":"w2a","else":false,"conds":[{"type":"compareVar","var":"Glasses","op":"<","value":"Goal"}],"actions":[{"type":"addTo","value":"1","var":"Glasses"}],"children":[]}]},{"id":"w3","else":false,"conds":[{"type":"onClicked","target":"ResetButton"}],"actions":[{"type":"setVar","var":"Glasses","value":"0"}],"children":[]},{"id":"w4","else":false,"conds":[{"type":"compareVar","var":"Glasses","op":"=","value":"Goal"}],"actions":[{"type":"setText","target":"Message","value":"\"Goal reached!\""}],"children":[]},{"id":"w5","else":true,"conds":[],"actions":[{"type":"setText","target":"Message","value":"\"Keep going\""}],"children":[]}]}],"device":"web","tests":"Test: Adding stops at the goal\nI click Add a glass past the goal, and it stops at 8 of 8.\n- Click AddButton {clicks} times\nExpect:\n- Glasses == {glasses}\nTest data:\n| clicks | glasses | kind |\n|---|---|---|\n| 7 | 7 | normal |\n| 8 | 8 | at the goal |\n| 9 | 8 | past the goal |\n\nTest: Reset starts the day again\nI add some glasses, press Reset, and it goes back to 0 of 8.\n- Click AddButton 3 times\n- Click ResetButton\nExpect:\n- Glasses == 0\n- GlassText shows \"Glasses: 0 of 8\""}
```

:::

:::


## Exit ticket

:::keep-together

**Your test passes. Does that mean your app has no bugs?**

{{lines-3}}

:::


:::teacher-note

**Answer:** No. It means the app does what that test checks, for those steps and values. A part no test runs (dashed in the data flow diagram) hasn't been checked at all.

:::

