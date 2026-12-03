---
title: "A first game"
subtitle: "Construct start · Spell Caster · Lesson 1"
---

# A first game

**Name:** {{field-24}} **Date:** {{field-15}} **Class:** {{field-15}}

> **Key question:** Game engines like Construct let you make a working game in a few lessons, because the engine does the hard, repeated work. Your job is to say what should happen, and when.


:::teacher-note

**In one sentence:** Students start Spell Caster by following the first three pages of Scirra's Beginner's guide to Construct 3 (Getting started, Adding objects, Adding behaviors). By the end the player moves and goblins walk with an empty event sheet. The page names the ideas first (objects on a layout, behaviours, events to come), then checks the two common slips: one object type with many instances, and adding an event for movement a behaviour already does.

**Students should be able to say:** I can add objects to a layout and give them behaviours in Construct. I can explain why the player moves with no events. I can tell an object type from its instances.

**Width:** the unmarked parts are the floor every student does (predict, run, investigate and make). Typical adds the modify practice; wider adds the real-world contexts. They add contexts, not difficulty. Students work in the online tutorial alongside this sheet.

:::


## Predict


:::keep-together

**By the end of this lesson your event sheet will be empty: no events at all. The player will have the 8 Direction behaviour. When you press Preview and use the arrow keys, what will happen?**

☐ Nothing, because no event uses the keys

☐ The player moves

☐ The goblins move instead

☐ The player moves only after you add an event for each key

My prediction, and why:

{{lines-3}}

:::


:::teacher-note

**What happens:** The player moves. The 8 Direction behaviour moves it with the arrow keys every moment. No event is needed.

:::


## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Objects and copies


:::keep-together

### One object, many copies

**You've made five goblins on the layout by Ctrl-dragging. How many Goblin entries are in the Project bar's list of objects?**

☐ One: Goblin is one object type with five instances

☐ Six: the original plus five copies

☐ Five: one for each goblin

☐ None: copies aren't objects

:::


:::teacher-note

**Answer:** One: Goblin is one object type with five instances

Goblin is one object type; each goblin on the layout is an instance of it. They share its behaviours, and an event about Goblin can apply to any of them. Each instance still has its own position and angle.

:::


:::keep-together

### Find Nib's mistake

**Nib's player drifts forward on its own. Click the line where Nib first goes wrong.**

```
 1  Nib wants the player to move with the arrow keys.
 2  Nib gives the Player object the 8 Direction behaviour.
 3  Nib also adds an event: Every tick, move the Player forward 5 pixels.
 4  Nib plays the game, and the player drifts forward on its own, even with no key pressed.
```

Line: {{field-15}}

Why is it wrong?

{{lines-2}}

:::


:::teacher-note

**Answer:** line 3

Line 3: the 8 Direction behaviour already moves the player with the arrow keys. Nib added an event that also moves it, every tick, whether a key is pressed or not. Delete that event.

:::


:::typical

## Change one thing and see

<!-- UNCHECKED in the editor: Properties panel labels (Behaviors › Bullet › Speed; 8 Direction › Max speed). -->

Click one goblin. In the **Properties** panel, find its **Bullet** behaviour and its **Speed**. Before you change it, say what you expect: will every goblin change, or only the one you clicked? Then double the speed and press **Preview**.

Only the goblin you clicked speeds up. Every goblin has the Bullet behaviour, because it belongs to the Goblin object type, but each instance keeps its own settings, just as each has its own position. To change them all, select every goblin first (drag a box round them), then change the speed.

Now change one more thing of your own: the player's 8 Direction **Max speed**, the spell's speed, or the background picture. Save your project before you close the tab.

More on this: [A first game in Construct](../../construct/first-game/) builds the whole of Spell Caster in one lesson with Construct's guided tour, and asks more about behaviours and events.

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

:::


## Exit ticket

:::keep-together

**In Spell Caster, the player moves with the arrow keys but the event sheet is empty. What's making it move?**

{{lines-3}}

:::


:::teacher-note

**Answer:** The 8 Direction behaviour on the Player object. The engine moves it every moment; no event is needed.

:::

