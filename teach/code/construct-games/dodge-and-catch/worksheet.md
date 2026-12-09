---
title: "Dodge and catch, part 1"
subtitle: "Construct games · Quick games (do at least one) · Lesson 1"
---

# Dodge and catch, part 1

**Name:** {{field-24}} **Date:** {{field-15}} **Class:** {{field-15}}

> **Key question:** Lots of good games are one clear rule and a choice: grab the reward or avoid the risk. Getting that loop right (move, score, lose, play again) is most of making a game.


:::teacher-note

**In one sentence:** Students build Dodge and catch from scratch with plain shapes: a player sliding left and right, fallers created on a timer at random along the top, one Faller object with a Kind instance variable and two frames for good and bad, a collision event whose sub-event and Else decide by the touched faller's Kind, a HUD layer, game over and restart, then a speed-up. New ideas: creating on a timer (Every X seconds), creating an object picks it, and Wait delays only the actions after it. Three checks: Wait doesn't freeze the game, the sub-event sees only the touched faller, and Nib's Every tick + Wait timer. Ends with the finished part 1, which becomes the starter file for part 2.

**Students should be able to say:** I can make objects appear on a timer and set up each new one as it's created. I can use one object type with an instance variable for different kinds of thing, and a sub-event to tell them apart. I can choose between Every X seconds and Wait.

**Width:** the unmarked parts are the floor every student does (predict, run, investigate and make). Typical adds the modify practice; wider adds the real-world contexts. They add contexts, not difficulty. Students work in the online tutorial alongside this sheet.

:::


## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Predict


:::keep-together

**When you touch a red faller, you'll fade the player, Wait 0.5 seconds, then make the player solid again. What happens during that half-second?**

☐ The whole game freezes for half a second

☐ Nothing falls for half a second

☐ The player looks faded and everything else keeps going

☐ The player can't move for half a second

My prediction, and why:

{{lines-3}}

:::


:::teacher-note

**What happens:** Only the player looks faded; fallers keep falling and you can keep moving. Wait delays just the actions after it in that event. The engine keeps checking the rest of the sheet every tick.

:::


## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Which faller, and Nib's timer


:::keep-together

### Which faller?

**A green faller and a red faller are both on screen. The player touches the red one. The sub-event asks Faller: Kind = "good". Which faller does it look at?**

☐ Only the red one the player touched, so the Else runs

☐ Whichever faller was made first

☐ The green one, because it's good

☐ Both, so a point and a life change

:::


:::teacher-note

**Answer:** Only the red one the player touched, so the Else runs

On collision with Faller picks the faller that was touched: the red one. The sub-event checks only that faller, finds its Kind isn't good, so the Else runs and you lose a life.

:::


:::keep-together

### Find Nib's mistake

**Nib wanted one new faller a second. After a second, fallers pour in, about 60 a second. Click the line where Nib first goes wrong.**

```
 1  Nib wants one new faller every second.
 2  Event: System: every tick → System: wait 1 second
 3  (same event, next action) System: create Faller at a random X along the top
 4  Nib plays: nothing for a second, then fallers pour in, about 60 every second.
```

Line: {{field-15}}

Why is it wrong?

{{lines-2}}

:::


:::teacher-note

**Answer:** line 2

Line 2: Every tick runs 60 times a second, and Wait doesn't pause that. Each tick starts its own 1-second wait, so a second later a faller is created on every tick. For something that repeats, use the condition Every 1 seconds.

:::


## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}


:::typical

## Faster and faster

Add one more event:

| Condition | Actions |
|---|---|
| System: every 10 seconds | System: set SpawnEvery to `max(0.3, SpawnEvery - 0.1)` |

*Why `max`:* it gives the bigger of the two numbers, so SpawnEvery never drops below 0.3 and the game stays possible. Before you play, work out how long until fallers come every 0.3 seconds. Then play and see.

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

:::


## Make it yours

Change something about the game and say what it changes for the player: faster falling, a rarer bad faller, a bonus faller worth 3 points (a third Kind and a third frame), or your own drawings instead of shapes. Count your events: you should be at 9, so you have room.

Keep your project file. **Part 2** puts this game inside a story, and your teacher has a starter file of the finished part 1 if yours is broken or you built a different quick game.

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

## Exit ticket

:::keep-together

**You want a new enemy every 2 seconds. Do you use Every 2 seconds or Wait 2 seconds, and why?**

{{lines-3}}

:::


:::teacher-note

**Answer:** Every 2 seconds: it's a condition that makes the event happen again and again on a timer. Wait only delays the actions after it in one event, once.

:::

