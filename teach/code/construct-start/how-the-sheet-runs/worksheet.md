---
title: "How the sheet runs"
subtitle: "Construct start · Spell Caster · Lesson 2"
---

# How the sheet runs

**Name:** {{field-24}} **Date:** {{field-15}} **Class:** {{field-15}}

> **Key question:** A game isn't a list of steps that runs once. It's a set of rules the engine keeps checking, many times a second, for as long as the game runs.


:::teacher-note

**In one sentence:** Students write Spell Caster's first event from the guide's Your first event block page (Every tick: set the player's angle toward the mouse). The page names the event as an if → do rule, then checks two ideas: the engine checks the whole sheet every tick (about 60 times a second), and triggers (green arrow) fire once at the moment. Swapping Every tick for On left button clicked makes the difference visible; a question on Is overlapping checks students can apply it.

**Students should be able to say:** I can add an event with a condition and an action in Construct. I can explain why an Every tick event keeps happening. I can tell a trigger (green arrow) from a condition that's checked every tick.

**Width:** the unmarked parts are the floor every student does (predict, run, investigate and make). Typical adds the modify practice; wider adds the real-world contexts. They add contexts, not difficulty. Students work in the online tutorial alongside this sheet.

:::


## Predict


:::keep-together

**The game starts with the mouse in the top-left corner. Then you move the mouse round the player. With the event above, what does the player do?**

☐ Keeps turning to face the mouse wherever it goes

☐ Turns to face the top-left corner once, at the start, then stops

☐ Nothing until you press a key

☐ Turns only when you click

My prediction, and why:

{{lines-3}}

:::


:::teacher-note

**What happens:** It keeps turning to follow the mouse. The engine checks the event sheet again on every tick, about 60 times a second, and Every tick is true every time, so the action runs again and again.

:::


## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}


:::typical

## Change one thing and see


**Predict the swap.** 

**Try it, then change it back.** To replace a condition, double-click it on the event sheet, or right-click it and choose **Replace condition**. Add a **Mouse** object to the project first if the guide hasn't had you add one yet (double-click the layout, then choose Mouse).

Look at the new condition: it has a small **green arrow**. That marks a **trigger**, a condition that fires once, at the moment something happens. Conditions without the arrow, like *Every tick*, are checked on every tick and are true for as long as they hold.

Change it back to **Every tick** before you go on. The guide's next pages expect it.

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

:::


## Touching, every tick

Spell Caster uses **On collision with another object** for spells hitting goblins, a trigger: once per hit. You'll add it next lesson.

Save your project before you close the tab.

:::keep-together

**Nib writes this event: Goblin is overlapping Player → subtract 1 from Lives. A goblin walks into the player and stays touching for 2 seconds. Roughly how many lives does the player lose?**

☐ 1

☐ None, because overlapping isn't a trigger

☐ 2

☐ About 120

:::


:::teacher-note

**Answer:** About 120

Is overlapping has no green arrow: it's true on every tick the two touch. At about 60 ticks a second, 2 seconds is about 120 ticks, so about 120 lives. For once per touch, use the trigger On collision with another object.

:::


## Exit ticket

:::keep-together

**Why does an event with the condition Every tick keep running for the whole game?**

{{lines-3}}

:::


:::teacher-note

**Answer:** The engine checks the whole event sheet on every tick, about 60 times a second, and Every tick is true each time, so its actions run every tick.

:::

