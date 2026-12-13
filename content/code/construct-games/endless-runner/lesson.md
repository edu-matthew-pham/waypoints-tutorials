---
order: 2
unit: quick
title: "Endless runner, part 1"
summary: "Build a quick game: blocks slide towards you along the ground, and you jump over them. The longer you last, the higher your score, and the game gets harder as you go. It uses ideas from the Construct start (behaviours, triggers, picking, variables) in a new game, plus the Platform behaviour for jumping and a difficulty curve: two variables that change over time, kept within limits with max() and min(). Fits the free edition: 8 events, 2 layers."
language: maths
hook: "A runner is one button and one rule: jump or crash. What makes it a game is how it gets harder, and getting that curve right is a design job, not a coding one."
---
**The game:** your runner stands near the left of the screen. Blocks slide in from the right along the ground. Press Space to jump over them. Your score goes up the whole time you're alive. If you hit a block, the game is over; press Space to play again. Every few seconds the blocks come faster and closer together.

You'll build it from scratch, using plain coloured shapes for the art. (You can swap in your own drawings at the end.) Everything fits the free edition: 8 events and 2 layers.

## Build 1: a runner that jumps

```step
stage: run
insight: "The Platform behaviour and Solid make jumping work without events; turning off default controls hands the jump to a trigger event."
check: { type: reflect, text: "I made a new project with a Ground and a Player that jumps when I press Space, and saved the project file." }
```

<!-- UNCHECKED in the editor: every Build step on this page (menu and property names, Default controls, Simulate control, layout size, Platform property names). -->

1. In Construct, start a **new project** called *Endless runner*. Save it to your computer straight away (**Menu › Project › Save as**), and again at the end of each build. In the layout's properties, make the layout the **same size as the window**, so the whole game fits on one screen.
2. Add a **Sprite** called **Ground**: a long, flat rectangle along the bottom of the layout, as wide as the layout. Give it the **Solid** behaviour. *Why Solid:* the Platform behaviour treats anything solid as something to stand on.
3. Add a Sprite called **Player**: a tall rectangle, about a third of the way in from the left, standing on the ground. Give it the **Platform** behaviour.

Press **Preview**: the arrow keys run and jump. But a runner doesn't walk; the world comes to it.

4. Select the Player and set the Platform behaviour's **Default controls** to **No**. *Why:* now nothing moves it until an event says so.
5. Add the **Keyboard** object to the project, then this event:

| Condition | Actions |
|---|---|
| Keyboard: on Space pressed | Player: simulate Platform pressing Jump |

Press **Preview**. Space jumps; the arrow keys do nothing.

## Predict: pressed or down?

```step
stage: predict
insight: "Predicting the held key surfaces the trigger vs every-tick idea from the start in a new setting, before students change the event."
check:
  type: predict
  q: "Nib changes the jump event's condition from 'On Space pressed' to 'Space is down', then holds Space for three seconds. What happens?"
  options: ["The runner jumps again every time it lands, for as long as Space is held", "The runner jumps once, then stays on the ground", "The runner floats in the air while Space is held", "Nothing: Is down only works for arrow keys"]
  actual: "It keeps jumping. 'Is down' is true on every tick that the key is held, so the jump is pressed again and again, and the Platform behaviour jumps whenever the runner is back on the ground. 'On Space pressed' is a trigger (the green arrow): it happens once, at the moment the key goes down."
```

Try Nib's change, then put **On Space pressed** back. Which feels better to play, and why?

## Build 2: blocks that come at you

```step
stage: run
insight: "Creating blocks on a timer and setting each one's speed as it's created reuses 'creating an object picks it' from Dodge and catch, or meets it here for the first time."
check: { type: reflect, text: "Blocks appear at the right on the ground every couple of seconds and slide left past the runner." }
```

6. Add global numbers **Speed** (300) and **SpawnEvery** (2).
7. Add a Sprite called **Block**: a square, 32 by 32 pixels, in a different colour. Give it the **Bullet** behaviour and **Destroy Outside Layout**. Then drag the Block off the side of the layout, into the grey area: events will make every block you play with. *Why Destroy Outside Layout:* blocks that slide off the left would pile up forever.
8. Add this event:

| Condition | Actions |
|---|---|
| System: every SpawnEvery seconds | System: create Block on layer 0 at X `LayoutWidth - 20`, Y `Ground.BBoxTop - 16` · Block: set angle to 180 · Block: set Bullet speed to `Speed` |

*Why X `LayoutWidth - 20`:* the block starts just inside the right edge. A block that starts completely outside the layout would be destroyed at once. *Why Y `Ground.BBoxTop - 16`:* `BBoxTop` is the top edge of the ground, and 16 is half the block's height, so the block sits on the ground. *Why angle 180:* Bullet moves things the way they face, and 180 degrees is left. *Why set the speed here:* creating an object picks it, so this sets the speed of the new block only.

Press **Preview** and jump the blocks. Nothing happens if you hit one yet.

## Build 3: score, crash and play again

```step
stage: run
insight: "A Playing flag lets one variable switch scoring and the restart on and off: variables and conditions from the start, used as game state."
check: { type: reflect, text: "My score goes up while I'm alive; hitting a block ends the game; Space starts a new game with the score back at 0. I saved the project." }
```

9. Add global numbers **Score** (0) and **Playing** (1). *Why Playing:* the game needs to know whether it's still going, and a variable is how it remembers.
10. Add a second layer called **HUD**, above the first, with a **Text** object called **Info** in a top corner. *Why a separate layer:* the text stays on top of everything.
11. Add these events, in this order:

| Condition | Actions |
|---|---|
| System: every 0.1 seconds; System: Playing = 1 | System: add 1 to Score |
| Player: on collision with Block | System: set Playing to 0 · Player: destroy |
| System: every tick | Info: set text to `"Score: " & Score` |
| System: Playing = 0 | Info: set text to `"Game over! Score: " & Score & ". Press Space to play again."` |
| Keyboard: on Space pressed; System: Playing = 0 | System: reset global variables · System: restart layout |

*Why two conditions in one event:* every condition must be true for the actions to run. The score only goes up on the timer **and** while the game is playing. *Why the game-over text comes after the every-tick text:* the sheet runs top to bottom on every tick, so the last text set is the one you see. *Why reset global variables:* restarting the layout puts the objects back, but global variables keep their values, so the next game would start with Playing at 0 and the old score.

Play a whole game, crash, and press Space.

## Build 4: faster and faster

```step
stage: run
insight: "Two variables changed on a timer make a difficulty curve; max() and min() keep each one within limits."
check: { type: reflect, text: "Every 5 seconds, new blocks come a bit faster and a bit closer together, and the game stays possible however long I last." }
```

12. Add one more event:

| Condition | Actions |
|---|---|
| System: every 5 seconds; System: Playing = 1 | System: set Speed to `min(700, Speed + 25)` · System: set SpawnEvery to `max(0.7, SpawnEvery - 0.1)` |

*Why `min` for Speed:* it gives the smaller of the two numbers, so Speed never goes above 700, the **cap**. *Why `max` for SpawnEvery:* it gives the bigger of the two, so blocks never come closer than 0.7 seconds apart, the **floor**. Without a cap and a floor, the game keeps getting harder until nobody can play it.

This is a **difficulty curve**: how a game gets harder over time. Too flat is boring; too steep is unfair.

## Investigate: which blocks speed up, and Nib's curve

```step
stage: investigate
insight: "One picking question and one planted bug, at the two places a difficulty curve usually goes wrong."
tasks:
  - check:
      type: question
      q: "Speed has just gone up from 400 to 425. Three blocks are already sliding across the screen. What happens to them?"
      options: ["They keep their old speed until they leave", "They all speed up to 425 straight away", "They stop until the next block is created", "Only the block nearest the runner speeds up"]
      answer: 0
      feedback: [null, "Which blocks does 'set Bullet speed to Speed' pick, and when does it run?", "Nothing stops them. When was each block's speed set?", "No event picks the nearest block. When was each block's speed set?"]
      explain: "A block's speed is set once, in the create event, and that action picks only the new block. Changing the Speed variable later doesn't touch blocks that already exist. The curve shows up in the blocks that come next."
  - check:
      type: bug
      code: "working.txt#nib"
      text: "Nib's runner was fine for the first minute. Then blocks poured out on top of each other, and nobody could jump them. Click the line where Nib first goes wrong."
      answer: 2
      fault: logic
      misconception: ramp-without-limit
      explain: "Line 2: SpawnEvery goes down by 0.2 every 5 seconds with nothing to stop it. After 50 seconds it reaches 0, so 'every SpawnEvery seconds' makes a block on every tick. A floor fixes it: max(0.7, SpawnEvery - 0.2)."
```

### Which blocks?

### Find Nib's mistake

## Modify: tune the feel

```step
stage: modify
insight: "Changing Platform properties and the curve's numbers, and predicting first, turns tuning into a design decision."
check: { type: reflect, text: "I predicted, then changed the Player's Jump strength or Gravity, and one number in the curve. I can say what each change did for the player." }
```

Select the Player and find the Platform behaviour's **Jump strength** and **Gravity**. Before you change one, say what you think will happen: a higher jump, a floatier one, a faster fall? Then try it.

Now change one number in the curve: the 5 seconds, the 25, the 0.1, the cap or the floor. Is the game harder too soon, or too late? Aim for a game that a new player survives for about 30 seconds.

## Make: make it yours

```step
stage: make
insight: "One change of their own, with the event count in view, is the first taste of designing within limits."
check: { type: reflect, text: "I made at least one change of my own, counted my events (25 or fewer), and saved my finished part 1." }
```

Change something about the game and say what it changes for the player: tall blocks you must jump early, a block in the air you must stay under, a best score that stays after a restart (hint: Reset global variables resets every global variable, so think about where else a best score could go), or your own drawings instead of shapes. Count your events: you should be at 8, so you have room.

Keep your project file. **Part 2** grows this into a platformer adventure with levels. If yours is broken, or you built a different quick game, start part 2 from the finished part 1: [endless-runner-part-1.c3p](endless-runner-part-1.c3p).
