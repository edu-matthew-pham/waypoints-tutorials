---
marp: true
theme: default
html: true
---

# Editable Event Text

App features · Text and custom code

<!-- Speaker note: Edit a score counter as Event Text, then check the same events in Blocks and Run. About 20 minutes. -->

---

## Today

- I can change an event in Text and check it in Blocks.
- I can test a comparison at its boundary.

<!-- Speaker note: Before class: Students need variables, click events and setting text. Level 4 enables editable Event Text. Teacher: Ask students to reach the threshold by two paths, for example 5 + 5 and 5 + 1 + 1 + 1 + 1 + 1. Teacher: The code check reads the event sheet. Ask students to show their Text edit and its matching Blocks event. -->

---

## Try the finished feature

Press **+5** twice. Look at the score and the badge. Press **Reset**, then **+1**. Check which parts of the display change.

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps-features/event-text/?full=step-2#step-2](https://tutorials.learningwaypoints.com/code/apps-features/event-text/?full=step-2#step-2)

<!-- Speaker note: Open **Events → Text**. In the `## PlusButton clicked` event, change `ScoreText.text = "Score: score"` to `ScoreText.text = "Score: {score}"`. Braces insert the value of `score` into the label. Below it, add `## BonusButton clicked`, followed by `- score += 5` and `- ScoreText.text = "Score: {score}"` on separate lines. The heading says when the event runs. The lines beginning with dashes say what it does. Wait for the valid status. In **Blocks**, find the new event, then run the app and try **+1** followed by **+5**. You should see **Score: 6**. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps-features/event-text/?full=step-3#step-3](https://tutorials.learningwaypoints.com/code/apps-features/event-text/?full=step-3#step-3)

<!-- Speaker note: Write a new heading `## score >= 10` and give it one action that sets `BadgeText.text` to `"Double digits!"`. Add a `## ResetButton clicked` event that sets `score = 0`, `ScoreText.text = "Score: 0"` and `BadgeText.text = "Keep playing"` on three action lines. Check **9**, **10** and **Reset** in Run. If Text shows a red underline, read the message and fix the line before you test. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Check what gets displayed

**What does `"Score: {score}"` display after the app adds 5 to a score of 1?**

- Score: score
- Score: 6
- Score: 5

* Answer: Score: 6

<!-- Speaker note: The event adds first. The next action inserts the new value, 6, into the message. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Make it yours with a different threshold

Change the threshold to 15 and use a badge message that fits. Try 14, then exactly 15, then Reset. Check that both views show the same event after the edit.

[Open this step](https://tutorials.learningwaypoints.com/code/apps-features/event-text/?full=step-5#step-5)

<!-- Speaker note: For students who need more support: Start by changing just the message on the +1 button and checking it in Run. For early finishers: Add another milestone and check what happens when both conditions are true. The hard part, on purpose: Students sometimes expect the text they typed to run while a line is invalid. Ask them to find the editor status before changing the program again. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Exit ticket

**How do you tell whether the threshold is inclusive?**

* Run the app at exactly 10 and see whether the badge appears.

<!-- Speaker note: Students answer on paper or a mini whiteboard before the reveal. Anyone who cannot answer needs the main idea again next lesson. -->
