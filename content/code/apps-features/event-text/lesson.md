---
order: 11
unit: text-code
title: "Editable Event Text"
summary: "Edit a score counter as Event Text, then check the same events in Blocks and Run."
language: maths
shape: build
---
You can change the same event sheet in two ways. In this lesson you’ll type your changes in **Text** and check the result in **Blocks** and **Run**. You'll use the click events and variables you already know.

## Try the finished feature

```step
stage: info
try: { playground: appbuilder, starter: "app.json#done", tab: run, level: 4, height: 560 }
check: { type: reflect, text: "I reached double digits, then used Reset to start over." }
```

Press **+5** twice. Look at the score and the badge. Press **Reset**, then **+1**. Check which parts of the display change.

## Fix the score and add a bonus

```step
appPicture: [{ click: PlusBtn }, { click: BonusBtn }]
stage: run
try: { playground: appbuilder, starter: "app.json#start", keep: build, level: 4, height: 640 }
guide: open
check:
  type: code
  text: "The +1 and +5 buttons both update the score and display its new value."
  rules: {"event": [["when PlusBtn is clicked", "Add 1 to variable Score", "Set ScoreText text to \"Score: {Score}\""], ["when BonusBtn is clicked", "Add 5 to variable Score", "Set ScoreText text to \"Score: {Score}\""]]}
hint:
  - "Open Events and choose Text. Find the line that writes the score label."
  - "The word Score is inside a quoted message. Use braces around the variable to insert its current value."
  - "Use the PlusBtn event as a model for the BonusBtn event. Change the heading and the amount added."
```

Open **Events → Text**. In the `## PlusBtn clicked` event, change `ScoreText.text = "Score: Score"` to `ScoreText.text = "Score: {Score}"`. Braces insert the value of `Score` into the label.

Below it, add `## BonusBtn clicked`, followed by `- Score += 5` and `- ScoreText.text = "Score: {Score}"` on separate lines. The heading says when the event runs. The lines beginning with dashes say what it does. Wait for the valid status. In **Blocks**, find the new event, then run the app and try **+1** followed by **+5**. You should see **Score: 6**.

```test
Test: +1 adds one and shows it
- Click PlusBtn 3 times
Expect:
- Score == 3
- The screen shows "3"

Test: +5 adds five and shows it
- Click BonusBtn 2 times
Expect:
- Score == 10
- The screen shows "10"
```

## Set a threshold and reset the counter

```step
appPicture: [{ click: BonusBtn }, { click: BonusBtn }]
stage: run
try: { playground: appbuilder, starter: "app.json#sol-step-2", keep: build, level: 4, height: 640 }
guide: open
check:
  type: code
  text: "A score of 10 shows the badge, and Reset sets the score and both labels back to their starting values."
  rules: {"event": [["when Variable Score ≥ 10", "Set BadgeText text to \"Double digits!\""], ["when ResetBtn is clicked", "Set variable Score to 0", "Set ScoreText text to \"Score: 0\"", "Set BadgeText text to \"Keep playing\""]]}
hint:
  - "The badge depends on the score. It should work whether +1 or +5 takes you to 10."
  - "Write a separate comparison event for Score at or above 10. Give Reset its own click event."
  - "Reset needs three actions, one for the number and one for each label. Try Ctrl+Space in Text for suggestions."
```

Write a new heading `## Score >= 10` and give it one action that sets `BadgeText.text` to `"Double digits!"`. Add a `## ResetBtn clicked` event that sets `Score = 0`, `ScoreText.text = "Score: 0"` and `BadgeText.text = "Keep playing"` on three action lines. Check **9**, **10** and **Reset** in Run. If Text shows a red underline, read the message and fix the line before you test.

```test
Test: A score of 10 shows the badge
- Click BonusBtn 2 times
Expect:
- The screen shows "Double digits!"

Test: Below 10 there's no badge
- Click BonusBtn
Expect:
- The screen doesn't show "Double digits!"

Test: Reset goes back to the start
- Click BonusBtn 2 times
- Click ResetBtn
Expect:
- Score == 0
- The screen shows "0"
- The screen doesn't show "Double digits!"
```

## Check what gets displayed

```step
stage: investigate
check:
  type: question
  q: "What does `\"Score: {Score}\"` display after the app adds 5 to a score of 1?"
  options:
    - "Score: 5"
    - "Score: Score"
    - "Score: 6"
  answer: 2
  feedback: ["Five is the amount added. The label reads the new total.", "The braces ask App Builder to look up the variable’s value.", null]
  explain: "The event adds first. The next action inserts the new value, 6, into the message."
```

## Make it yours with a different threshold

```step
stage: make
try: { playground: appbuilder, starter: "app.json#sol-step-3", keep: build, level: 4, height: 640 }
check: { type: reflect, text: "I changed the threshold and tested just below it, at it, and after Reset." }
```

Change the threshold to 15 and use a badge message that fits. Try 14, then exactly 15, then Reset. Check that both views show the same event after the edit.
