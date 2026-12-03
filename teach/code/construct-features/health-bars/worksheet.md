---
title: "Health bars"
subtitle: "Game features · Key features · Lesson 1"
---

# Health bars

**Name:** {{field-24}} **Date:** {{field-15}} **Class:** {{field-15}}

> **Key question:** Players read a bar faster than a number. A health bar answers 'how close am I?' in a glance.


:::teacher-note

**In one sentence:** Key feature. Students build a reference version in its own project (one enemy with a health bar whose width is 50 × Health / MaxHealth, the bar's origin on its left edge), then a player bar on a HUD layer with no parallax, then see what goes wrong with two enemies and one bar (with nothing picking an enemy, Enemy.Health reads the first) and fix it with a container and For each. Finally they add health bars to their own game, with a help ladder of hints.

**Students should be able to say:** I can make a bar whose width shows health as a fraction. I can keep a bar on screen with a HUD layer. I can give each enemy its own bar and explain which bar an event changes.

**Width:** the unmarked parts are the floor every student does (predict, run, investigate and make). Typical adds the modify practice; wider adds the real-world contexts. They add contexts, not difficulty. Students work in the online tutorial alongside this sheet.

:::


## Predict


:::keep-together

My prediction, and why:

{{lines-3}}

:::


## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}


:::typical

## Change one thing and see

Try it, then move the origin back to the left edge.

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

:::


## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Two enemies, one bar

**One bar for each enemy.** Construct has a tool for this: a **container**. Put Bar and BarBack in the Enemy's container (select Enemy, then in the Properties panel find **Container** and add them). Now every enemy is created with its own bar, and when an event picks an enemy, it picks that enemy's bar too. Then change the every-tick event's condition to **System: for each Enemy**: it picks one enemy at a time, with its own bars, so each bar is set from its own enemy. Try it in your reference version with two or three enemies.

:::keep-together

**Nib Ctrl-drags a second enemy but keeps one Bar. Nib clicks the second enemy three times. What does the bar show?**

☐ Jumping between the two enemies

☐ Still full, over the first enemy

☐ Two fifths full, over the second enemy

☐ Showing both healths added up

:::


:::teacher-note

**Answer:** Still full, over the first enemy

Nothing in the every-tick event picks an enemy, so Enemy.X and Enemy.Health read the first enemy. The bar sits over it and stays full. Each enemy needs its own bar, and an event that picks an enemy needs to pick its bar too.

:::


## Make: On your own: add it to your game

Have a go first: you've got a working reference version. Bring it into your game: the objects, the instance variables, the events. Check it with more than one enemy if your game has more than one.

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

## Exit ticket

:::keep-together

**An enemy has Health 2 and MaxHealth 8, and a full bar is 40 wide. How wide is its bar, and why does it need its own bar?**

{{lines-3}}

:::


:::teacher-note

**Answer:** 10 pixels (2/8 of 40). With several enemies, an event must pick each enemy with its own bar (a container and For each), or every bar reads the first enemy.

:::

