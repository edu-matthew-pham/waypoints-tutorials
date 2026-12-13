---
order: 2
unit: quick
title: "Endless runner, part 1"
summary: "A quick game: jump the blocks that slide towards you. New: the Platform behaviour, and a game that gets harder over time."
language: maths
hook: "A runner is one button and one rule: jump or crash. What makes it a game is how it gets harder, and getting that curve right is a design job, not a coding one."
---
**The game:** press Space to jump the blocks. Your score goes up while you last; blocks come faster as you go. Use plain shapes for the art.

## Build 1: a runner that jumps

```step
stage: run
insight: "The Platform behaviour and Solid make jumping work without events; turning off default controls hands the jump to a trigger event."
check: { type: reflect, text: "I made a new project with a Ground and a Player that jumps when I press Space, and saved the project file." }
```

<!-- UNCHECKED in the editor: every Build step on this page (menu and property names, Default controls, Simulate control, layout size, Platform property names). -->

1. Start a **new project** called *Endless runner* and save it (**Menu › Project › Save as**). Make the layout the **same size as the window**.
2. Add a Sprite **Ground**: a flat rectangle along the bottom, as wide as the layout. Add **Solid**.
3. Add a Sprite **Player**: a tall rectangle on the ground, a third of the way in. Add **Platform**.

**Test it:** the arrow keys run and jump. Next, the runner stays put and jumps only.

4. Select the Player and set the Platform behaviour's **Default controls** to **No**.
5. Add the **Keyboard** object to the project, then this event:

| Condition | Actions |
|---|---|
| Keyboard: on Space pressed | Player: simulate Platform pressing Jump |

**Test it:** Space jumps; the arrow keys do nothing.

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

Try Nib's change, then put **On Space pressed** back.

## Build 2: blocks that come at you

```step
stage: run
insight: "Creating blocks on a timer and setting each one's speed as it's created reuses 'creating an object picks it' from Dodge and catch, or meets it here for the first time."
check: { type: reflect, text: "Blocks appear at the right on the ground every couple of seconds and slide left past the runner." }
```

6. Add global numbers **Speed** (300) and **SpawnEvery** (2).
7. Add a Sprite **Block** (32 × 32). Add **Bullet** and **Destroy Outside Layout**. Drag it off the layout.
8. Add this event:

| Condition | Actions |
|---|---|
| System: every SpawnEvery seconds | System: create Block on layer 0 at X `LayoutWidth - 20`, Y `Ground.BBoxTop - 16` · Block: set angle to 180 · Block: set Bullet speed to `Speed` |

**Test it:** blocks slide in along the ground. Nothing happens if you hit one yet.

## Build 3: score, crash and play again

```step
stage: run
insight: "A Playing flag lets one variable switch scoring and the restart on and off: variables and conditions from the start, used as game state."
check: { type: reflect, text: "My score goes up while I'm alive; hitting a block ends the game; Space starts a new game with the score back at 0. I saved the project." }
```

9. Add global numbers **Score** (0) and **Playing** (1).
10. Add a second layer called **HUD**, above the first, with a **Text** object called **Info** in a top corner.
11. Add these events, in this order:

| Condition | Actions |
|---|---|
| System: every 0.1 seconds; System: Playing = 1 | System: add 1 to Score |
| Player: on collision with Block | System: set Playing to 0 · Player: destroy |
| System: every tick | Info: set text to `"Score: " & Score` |
| System: Playing = 0 | Info: set text to `"Game over! Score: " & Score & ". Press Space to play again."` |
| Keyboard: on Space pressed; System: Playing = 0 | System: reset global variables · System: restart layout |

**Test it:** crash, then press Space.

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

**Test it:** after 30 seconds, blocks come faster and closer together.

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

1. Change the Player's Platform **Jump strength** or **Gravity**. Predict first, then test.
2. Change one number in the curve. Aim for a new player to last about 30 seconds.

## Make: make it yours

```step
stage: make
insight: "One change of their own, with the event count in view, is the first taste of designing within limits."
check: { type: reflect, text: "I made at least one change of my own, counted my events (25 or fewer), and saved my finished part 1." }
```

Change one thing and test it: tall blocks, a block in the air to stay under, a best score, or your own art.

Save your project. Broken, or did a different quick game? Start part 2 from [endless-runner-part-1.c3p](endless-runner-part-1.c3p).
