---
title: "A practice tracker"
subtitle: "App Builder apps · Apps that respond · Lesson 1"
---

# A practice tracker

**Name:** {{field-24}} **Date:** {{field-15}} **Class:** {{field-15}}

> **Key question:** Apps that track things, like steps, screen time or practice, all do the same small job underneath: remember a number, change it when you do something, and show it.


:::teacher-note

**In one sentence:** Students build a practice tracker in App Builder: a text input, a Save button and a total. A variable holds the total, the button's On clicked event adds to it, and a Set text action shows it. Students first display the total, then replace the fixed increment with the number entered.

**Students should be able to say:** I can lay out a screen in App Builder with text, a text box and a button. I can make a button change a number the app remembers. I can make the screen show the new number after it changes.

**Width:** the unmarked parts are the floor every student does (predict, run, investigate and make). Typical adds the modify practice; wider adds the real-world contexts. They add contexts, not difficulty. Students work in the online tutorial alongside this sheet.

:::


## Try the finished app

This is the app you'll build, open on the **Run** tab. Type some minutes and click **Save** a few times. On the left, beside *Minutes*, you can see its value now, next to the value it started at.

## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Check: how the text is made


:::keep-together

### Read the text

**Minutes is 45. The Set text action says "You've practised " &amp; Minutes &amp; " minutes". What does the screen show?**

☐ You've practised 45 minutes

☐ You've practised &amp; 45 &amp; minutes

☐ You've practised Minutes minutes

☐ 45

:::


:::teacher-note

**Answer:** You've practised 45 minutes

Words in quote marks are shown as they are. Minutes, outside the quotes, is replaced by its value. The &amp; signs join the pieces into one line.

:::


:::keep-together

### Find Nib's mistake

**Nib's screen never changes from 0 minutes. Click the line that explains why.**

```
 1  Nib adds a variable, Minutes, starting at 0.
 2  Nib adds an event: On start of screen, set TotalText text to "You've practised " & Minutes & " minutes".
 3  Nib adds an event: when SaveButton is clicked, add int(MinutesInput.text) to variable Minutes.
 4  Nib types 20, clicks Save, and the screen still says 0 minutes.
```

Line: {{field-15}}

Why is it wrong?

{{lines-2}}

:::


:::teacher-note

**Answer:** line 2

Line 2: On start of screen runs once, when the app opens. After that nothing sets the text again, so it keeps saying 0. Nib needs a Set text action in the Save event too.

:::


:::typical

## Make it yours: Reset and sessions

You've built the tracker. These are optional ideas to try on your own, with no checks to complete:

- Add a Reset button that clears the minutes and updates the display.
- Track how many practice sessions have been saved in a new variable.
- Display the session count on the screen. If you made a Reset button, try clearing both counters.

Then show your tracker to someone. Ask them to use it without help. What did they try that you didn't expect?

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

:::


## Exit ticket

:::keep-together

**A variable called Score goes from 3 to 4 when a button is clicked, but the screen still says 3. What's missing?**

{{lines-3}}

:::


:::teacher-note

**Answer:** A Set text action in the button's event, so the screen shows the new score.

:::

