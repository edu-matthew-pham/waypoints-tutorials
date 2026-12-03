---
title: "Picking"
subtitle: "Construct start · Spell Caster · Lesson 3"
---

# Picking

**Name:** {{field-24}} **Date:** {{field-15}} **Class:** {{field-15}}

> **Key question:** Most games have many copies of the same thing: enemies, coins, bullets. The trick is saying which ones a rule is about, without writing a rule for each.


:::teacher-note

**In one sentence:** Students finish the guide's More game logic page: clicking casts a spell, a spell destroys the goblin it hits, goblins start in random directions and turn back toward the player when they leave the layout. The page names the idea first (many copies of one thing; a condition picks instances and the actions apply only to those) and checks it three times: one goblin destroyed per hit, every goblin turned when nothing picked them, only the outside goblins turned back.

**Students should be able to say:** I can make a spell appear from the player with Spawn. I can say which instances an event's actions will affect. I can explain why an action with no picking condition affects every instance.

**Width:** the unmarked parts are the floor every student does (predict, run, investigate and make). Typical adds the modify practice; wider adds the real-world contexts. They add contexts, not difficulty. Students work in the online tutorial alongside this sheet.

:::


## Predict


:::keep-together

**Five goblins are on screen. You'll add the event Spell on collision with Goblin → Goblin: destroy. A spell hits one goblin. How many goblins disappear?**

☐ None, because the action doesn't say which goblin

☐ All five

☐ The one nearest the player

☐ Only the one the spell hit

My prediction, and why:

{{lines-3}}

:::


:::teacher-note

**What happens:** Only the one that was hit. The condition picked it, so Goblin: destroy applies just to that goblin.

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

## Who gets picked?


:::keep-together

### When nothing picks

**On start of layout → Goblin: set angle to random(360). No condition mentions Goblin. Which goblins turn, and which way?**

☐ None, because no condition picked a goblin

☐ Only the first goblin

☐ Every goblin, all to the same random angle

☐ Every goblin, each to its own random angle

:::


:::teacher-note

**Answer:** Every goblin, each to its own random angle

When no condition has picked any goblins, an action about Goblin applies to all of them. It runs once for each goblin, so random(360) is worked out again for each one.

:::


:::keep-together

### This tick

**On one tick, goblin A is in the middle of the layout, goblin B is just past the right edge, and goblin C is past the top edge. Which goblins does Goblin: is outside layout → set angle toward Player turn?**

☐ B and C

☐ A only

☐ All three

☐ Only B, the first one found

:::


:::teacher-note

**Answer:** B and C

The condition picks every goblin it's true for: B and C. The action applies only to those two; A keeps going the way it was.

:::


## Make: one change of your own

Ideas: make a hit goblin spawn **two** spark flashes, make goblins turn back toward the **mouse** instead of the player, or make spells faster (that's a behaviour property, not an event). Before you press Preview, say which goblins or spells your change will affect.

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

## Exit ticket

:::keep-together

**Spell on collision with Goblin → Goblin: destroy. Why doesn't every goblin disappear?**

{{lines-3}}

:::


:::teacher-note

**Answer:** The condition picks only the goblin the spell hit, and the action applies only to the picked goblin.

:::

