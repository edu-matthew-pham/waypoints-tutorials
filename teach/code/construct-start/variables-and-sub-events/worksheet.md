---
title: "Variables and sub-events"
subtitle: "Construct start · Spell Caster · Lesson 4"
---

# Variables and sub-events

**Name:** {{field-24}} **Date:** {{field-15}} **Class:** {{field-15}}

> **Key question:** Games remember things: a score, each enemy's health, whether a door is open. Where that memory lives decides what each rule can change.


:::teacher-note

**In one sentence:** Students finish Spell Caster with the guide's last four pages (Using instance variables, Keeping score, Displaying the score, Finishing touches), then make one change the guide doesn't teach: the health check moves into a sub-event of the hit event, with an Else that fades a hurt goblin. Checks: each goblin keeps its own health (instance variable), an action on the parent doesn't wait for the sub-event, and a sub-event and its Else run only for what the parent picked. Students count their events against the free edition's 25.

**Students should be able to say:** I can give each instance its own value with an instance variable, and the whole game one value with a global variable. I can put an if inside an if with a sub-event, and add an Else. I can explain which instances a sub-event works on.

**Width:** the unmarked parts are the floor every student does (predict, run, investigate and make). Typical adds the modify practice; wider adds the real-world contexts. They add contexts, not difficulty. Students work in the online tutorial alongside this sheet.

:::


## Predict


:::keep-together

**Every goblin starts with health 5, an instance variable. You hit one goblin three times. What is the health of a different goblin that wasn't hit?**

☐ 5

☐ 0

☐ 2

☐ It depends which goblin was made first

My prediction, and why:

{{lines-3}}

:::


:::teacher-note

**What happens:** 5. Each goblin keeps its own health. The hits picked one goblin, so only its health went down, to 2.

:::


## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## What the sub-event sees


:::keep-together

### Find Nib's mistake

**Nib built the sub-event, but every goblin vanishes the first time it's hit. Click the line where Nib first goes wrong.**

```
 1  Spell: on collision with Goblin → Goblin: subtract 1 from health · Spell: destroy
 2  (same event, one more action) Goblin: destroy
 3    ↳ sub-event: Goblin: health ≤ 0 → System: add 1 to Score
 4    ↳ Else → Goblin: set opacity to Goblin.health × 20
```

Line: {{field-15}}

Why is it wrong?

{{lines-2}}

:::


:::teacher-note

**Answer:** line 2

Line 2: Nib put Goblin: destroy on the parent event, so it runs on every hit, whatever the goblin's health. Actions on the parent don't wait for the sub-event's condition. Move destroy into the health ≤ 0 sub-event.

:::


:::keep-together

### Which goblins fade?

**Three goblins have health 5, 3 and 1. A spell hits the goblin with health 3. Which goblins does the Else's Set opacity change?**

☐ Only the goblin that was hit

☐ All three goblins

☐ The goblin with health 1

☐ The two that weren't hit

:::


:::teacher-note

**Answer:** Only the goblin that was hit

The sub-event and its Else only run for what the parent picked: the goblin that was hit. Its health is now 2, which isn't 0 or less, so the Else sets its opacity to 40. The other goblins aren't touched.

:::


## Count your events

The free edition lets a guest use **25 events** and **2 layers**. Count yours: every row counts, including sub-events and Else. Spell Caster should come to about 10 or 11, with 2 layers. You'll plan within the same limit for your first quick game.

Keep your finished project file. The Top-down shooter tutorial grows this game, so you can come back to it.

## Exit ticket

:::keep-together

**Why is a goblin's health an instance variable but the score a global variable?**

{{lines-3}}

:::


:::teacher-note

**Answer:** Each goblin needs its own health, so it's on each instance. There's one score for the whole game, so it's global (and it isn't lost when an object is destroyed).

:::

