---
title: "Spell Caster"
subtitle: "Construct start · Spell Caster · Lesson 1"
---

# Spell Caster

**Name:** {{field-24}} **Date:** {{field-15}} **Class:** {{field-15}}

> **Key question:** A whole game, start to finish, from objects, behaviours and an event sheet.


:::teacher-note

**In one sentence:** Students build all of Spell Caster with Scirra's Beginner's guide (pages 1–9), then answer four checks on this page and add one thing the guide doesn't teach: the health check moved into a sub-event of the hit event, with an Else that fades a hurt goblin. The student page is steps only; the ideas, the reasons and what to say are here.

**Students should be able to say:** I can build a game from objects, behaviours and events. I can explain that the event sheet is checked many times a second, and which instances a condition picks. I can put an if inside an if with a sub-event, and add an Else.

**Width:** the unmarked parts are the floor every student does (predict, run, investigate and make). Typical adds the modify practice; wider adds the real-world contexts. They add contexts, not difficulty. Students work in the online tutorial alongside this sheet.

:::


## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Check: how your events work


:::keep-together

### Every tick

**Nib writes this event: Goblin is overlapping Player → subtract 1 from Lives. A goblin touches the player for 2 seconds. About how many lives are lost?**

☐ About 120

☐ 1

☐ 2

☐ None

:::


:::teacher-note

**Answer:** About 120

The sheet is checked about 60 times a second. Is overlapping is true on every one of those ticks, so 2 seconds is about 120 lives. For once per touch, use On collision with another object.

:::


:::keep-together

### Which goblin?

**Five goblins are on screen. Spell on collision with Goblin → Goblin: destroy. A spell hits one goblin. How many goblins disappear?**

☐ All five

☐ Only the one that was hit

☐ The nearest one

☐ None

:::


:::teacher-note

**Answer:** Only the one that was hit

The condition picks the goblin that was hit, so the action applies only to that one.

:::


## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Check: the sub-event


:::keep-together

### Find Nib's mistake

**Every goblin Nib hits vanishes straight away. Click the line where Nib first goes wrong.**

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

Line 2: Goblin: destroy is on the parent, so it runs on every hit. Move it into the health ≤ 0 sub-event.

:::


:::keep-together

### Which goblins fade?

**Goblins have health 5, 3 and 1. A spell hits the one with 3. Which goblins does the Else fade?**

☐ Only the one that was hit

☐ The one with health 1

☐ The two that weren't hit

☐ All three

:::


:::teacher-note

**Answer:** Only the one that was hit

A sub-event and its Else run only for what the parent picked: the goblin that was hit. Its health is now 2, so it fades to 40.

:::


## Make it yours

Change one thing: goblin speed, how many hits they take, how often they appear, or the art. Save your finished project.

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

## Exit ticket

:::keep-together

**Why is a goblin's health an instance variable but the score a global variable?**

{{lines-3}}

:::


:::teacher-note

**Answer:** Each goblin needs its own health, so it's on each instance. There's one score for the whole game, so it's global.

:::

