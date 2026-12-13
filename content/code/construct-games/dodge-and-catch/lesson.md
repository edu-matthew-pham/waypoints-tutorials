---
order: 1
unit: quick
title: "Dodge and catch, part 1"
summary: "A quick game: catch the green fallers, dodge the red ones. New: making objects on a timer, and Wait."
language: maths
hook: "Lots of good games are one clear rule and a choice: grab the reward or avoid the risk. Getting that loop right (move, score, lose, play again) is most of making a game."
---
**The game:** catch green (+1), dodge red (−1 life). Three lives, then Space to play again. Use plain shapes for the art.

## Build 1: the player

```step
stage: run
insight: "A first build from scratch, using only behaviours, reuses the start's first idea in a new game."
check: { type: reflect, text: "I made a new project, a Player that slides left and right along the bottom, and saved the project file." }
```

<!-- UNCHECKED in the editor: every Build step on this page (menu and property names, the image editor, Directions setting, animation speed). -->

1. In Construct, start a **new project** called *Dodge and catch*. Save it to your computer straight away (**Menu › Project › Save as**), and again at the end of each build.
2. Add a **Sprite** called **Player**. In the image editor, fill it with one colour and make it a wide, short rectangle. Put it near the bottom of the layout.
3. Give the Player the **8 Direction** behaviour and set its **Directions** property to **Left & right**. Add **Bound to Layout**.

**Test it:** the arrow keys slide the player.

## Build 2: things that fall

```step
stage: run
insight: "Creating instances on a timer and setting them up in the same event shows that creating an object picks it."
check: { type: reflect, text: "Fallers appear at random along the top every second and fall down; some are green and some are red." }
```

4. Add a Sprite called **Faller**: a small circle. Give it **two animation frames**: frame 0 green, frame 1 red. Set the animation's **Speed** to 0.
5. Give Faller an **instance variable** called **Kind**, a text, starting as `good`.
6. Give Faller the **Bullet** behaviour (speed about 150) and **Destroy Outside Layout**. Drag it off the layout.
7. On the event sheet, add a global number **SpawnEvery** set to 1, then this event:

| Condition | Actions |
|---|---|
| System: every SpawnEvery seconds | System: create Faller on layer 0 at X `random(LayoutWidth)`, Y `20` · Faller: set angle to 90 · Faller: set Kind to `choose("good", "good", "bad")` |

8. Add one more event, so bad fallers look bad:

| Condition | Actions |
|---|---|
| Faller: Kind = `"bad"` | Faller: set animation frame to 1 |

**Test it:** green and red circles fall, about one a second.

## Predict: does Wait freeze the game?

```step
stage: predict
insight: "Predicting before using Wait surfaces the belief that it pauses the game; Build 3 settles it."
check:
  type: predict
  q: "When you touch a red faller, you'll fade the player, Wait 0.5 seconds, then make the player solid again. What happens during that half-second?"
  options: ["The player looks faded and everything else keeps going", "The whole game freezes for half a second", "Nothing falls for half a second", "The player can't move for half a second"]
  actual: "Only the player looks faded; fallers keep falling and you can keep moving. Wait delays just the actions after it in that event. The engine keeps checking the rest of the sheet every tick."
```

## Build 3: catch or dodge

```step
stage: run
insight: "A parent event picks the touched faller and a sub-event with Else decides by its Kind: picking and sub-events from the start, in a new game."
check: { type: reflect, text: "Catching a green faller adds a point; touching a red one takes a life and the player flashes. I checked what Wait does while the player is faded." }
```

9. Add global numbers **Score** (0) and **Lives** (3).
10. Add this event with a sub-event and an Else:

| Condition | Actions |
|---|---|
| Player: on collision with Faller | |
| ↳ Faller: Kind = `"good"` | System: add 1 to Score · Faller: destroy |
| ↳ Else | System: subtract 1 from Lives · Faller: destroy · Player: set opacity to 40 · System: wait 0.5 seconds · Player: set opacity to 100 |

**Test it:** catch a green one, touch a red one. Was your prediction about Wait right?

## Investigate: which faller, and Nib's timer

```step
stage: investigate
insight: "One picking question and one planted bug, at the two places this game's events usually go wrong."
tasks:
  - check:
      type: question
      q: "A green faller and a red faller are both on screen. The player touches the red one. The sub-event asks Faller: Kind = \"good\". Which faller does it look at?"
      options: ["Only the red one the player touched, so the Else runs", "Both, so a point and a life change", "The green one, because it's good", "Whichever faller was made first"]
      answer: 0
      feedback: [null, "Which faller did the parent event pick?", "The sub-event only sees what the parent picked.", "Order of creation doesn't matter here. What did the collision pick?"]
      explain: "On collision with Faller picks the faller that was touched: the red one. The sub-event checks only that faller, finds its Kind isn't good, so the Else runs and you lose a life."
  - check:
      type: bug
      code: "working.txt#nib"
      text: "Nib wanted one new faller a second. After a second, fallers pour in, about 60 a second. Click the line where Nib first goes wrong."
      answer: 2
      fault: logic
      misconception: wait-pauses-all
      explain: "Line 2: Every tick runs 60 times a second, and Wait doesn't pause that. Each tick starts its own 1-second wait, so a second later a faller is created on every tick. For something that repeats, use the condition Every 1 seconds."
```

### Which faller?

### Find Nib's mistake

## Build 4: score, lives and game over

```step
stage: run
insight: "A HUD layer, a game-over event and a restart finish the core loop; restarting shows that global variables outlive the layout."
check: { type: reflect, text: "The score and lives show on a HUD layer; at 0 lives the game ends, and Space starts a new game with the score back at 0. I saved the project." }
```

11. Add a second layer called **HUD**, above the first. Add a **Text** object called **Info** on it, in a top corner.
12. Add the **Keyboard** object, then these events, in this order:

| Condition | Actions |
|---|---|
| System: every tick | Info: set text to `"Score: " & Score & "   Lives: " & Lives` |
| System: Lives ≤ 0 | Player: destroy · Info: set text to `"Game over! Score: " & Score & ". Press Space to play again."` |
| Keyboard: on Space pressed; System: Lives ≤ 0 | System: reset global variables · System: restart layout |

**Test it:** lose all three lives, then press Space.

## Modify: faster and faster

```step
stage: modify
insight: "Changing one variable over time turns a toy into a game with a difficulty curve."
check: { type: reflect, text: "I added the speed-up event, predicted how long until fallers come every 0.3 seconds, and checked it." }
```

Add one more event:

| Condition | Actions |
|---|---|
| System: every 10 seconds | System: set SpawnEvery to `max(0.3, SpawnEvery - 0.1)` |

Before you play: how long until fallers come every 0.3 seconds? Then test it.

## Make: make it yours

```step
stage: make
insight: "One change of their own, with the event count in view, is the first taste of designing within limits."
check: { type: reflect, text: "I made at least one change of my own, counted my events (25 or fewer), and saved my finished part 1." }
```

Change one thing and test it: faster falling, a rarer red faller, a gold faller worth 3, or your own art.

Save your project. Broken, or did a different quick game? Start part 2 from [dodge-and-catch-part-1.c3p](dodge-and-catch-part-1.c3p).
