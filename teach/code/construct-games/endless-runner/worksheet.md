---
title: "Endless runner, part 1"
subtitle: "Construct games · Quick games (do at least one) · Lesson 2"
---

# Endless runner, part 1

**Name:** {{field-24}} **Date:** {{field-15}} **Class:** {{field-15}}

> **Key question:** A runner is one button and one rule: jump or crash. What makes it a game is how it gets harder, and getting that curve right is a design job, not a coding one.


:::teacher-note

**In one sentence:** Students build an endless runner from scratch with plain shapes: a Player with the Platform behaviour (default controls off) standing on a Solid ground, a jump on a trigger (On Space pressed → simulate Jump), blocks created on a timer at the right edge and slid left with Bullet, a score that rises while a Playing flag is 1, a crash, a HUD layer, game over and restart, then a difficulty curve: Speed and SpawnEvery changed every 5 seconds, kept within a cap and a floor with min() and max(). Three checks: Is down vs On pressed for the jump, which blocks a speed change affects (picking on create), and Nib's curve with no floor. Ends with the finished part 1, which becomes the starter file for part 2 (the platformer adventure).

**Students should be able to say:** I can make a character jump with the Platform behaviour and a trigger event. I can make objects appear on a timer and set up each new one as it's created. I can make a game get harder over time, and keep it possible with a cap and a floor.

**Width:** the unmarked parts are the floor every student does (predict, run, investigate and make). Typical adds the modify practice; wider adds the real-world contexts. They add contexts, not difficulty. Students work in the online tutorial alongside this sheet.

:::


## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Predict

Try Nib's change, then put **On Space pressed** back.

:::keep-together

**Nib changes the jump event's condition from 'On Space pressed' to 'Space is down', then holds Space for three seconds. What happens?**

☐ The runner jumps once, then stays on the ground

☐ The runner floats in the air while Space is held

☐ The runner jumps again every time it lands, for as long as Space is held

☐ Nothing: Is down only works for arrow keys

My prediction, and why:

{{lines-3}}

:::


:::teacher-note

**What happens:** It keeps jumping. 'Is down' is true on every tick that the key is held, so the jump is pressed again and again, and the Platform behaviour jumps whenever the runner is back on the ground. 'On Space pressed' is a trigger (the green arrow): it happens once, at the moment the key goes down.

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

## Which blocks speed up, and Nib's curve


:::keep-together

### Which blocks?

**Speed has just gone up from 400 to 425. Three blocks are already sliding across the screen. What happens to them?**

☐ They stop until the next block is created

☐ They keep their old speed until they leave

☐ Only the block nearest the runner speeds up

☐ They all speed up to 425 straight away

:::


:::teacher-note

**Answer:** They keep their old speed until they leave

A block's speed is set once, in the create event, and that action picks only the new block. Changing the Speed variable later doesn't touch blocks that already exist. The curve shows up in the blocks that come next.

:::


:::keep-together

### Find Nib's mistake

**Nib's runner was fine for the first minute. Then blocks poured out on top of each other, and nobody could jump them. Click the line where Nib first goes wrong.**

```
 1  Nib wants the game to get harder as it goes.
 2  Event: System: every 5 seconds → System: set SpawnEvery to SpawnEvery - 0.2
 3  Event: System: every 5 seconds → System: set Speed to min(700, Speed + 25)
 4  Event: System: every SpawnEvery seconds → System: create Block at the right, on the ground
 5  Nib plays: fine for a minute, then blocks pour out on top of each other.
```

Line: {{field-15}}

Why is it wrong?

{{lines-2}}

:::


:::teacher-note

**Answer:** line 2

Line 2: SpawnEvery goes down by 0.2 every 5 seconds with nothing to stop it. After 50 seconds it reaches 0, so 'every SpawnEvery seconds' makes a block on every tick. A floor fixes it: max(0.7, SpawnEvery - 0.2).

:::


:::typical

## Tune the feel

1. Change the Player's Platform **Jump strength** or **Gravity**. Predict first, then test.
2. Change one number in the curve. Aim for a new player to last about 30 seconds.

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

:::


## Make it yours

Change one thing and test it: tall blocks, a block in the air to stay under, a best score, or your own art.

Save your project. Broken, or did a different quick game? Start part 2 from [endless-runner-part-1.c3p](endless-runner-part-1.c3p).

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

## Exit ticket

:::keep-together

**Your runner game gets impossible after two minutes. What would you check, and how would you fix it?**

{{lines-3}}

:::


:::teacher-note

**Answer:** Check the variables the curve changes (how often blocks come and how fast). Something has no limit. Add a floor with max() (for example, max(0.7, SpawnEvery - 0.1)) or a cap with min().

:::

