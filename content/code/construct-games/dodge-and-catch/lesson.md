---
order: 1
unit: quick
title: "Dodge and catch, part 1"
summary: "Build a quick game: things fall from the top, you slide left and right to catch the good ones and dodge the bad ones. Everything you need is from the Construct start (behaviours, events, picking, variables, sub-events), used in a new game, plus two new ideas: making new objects on a timer with Every X seconds, and Wait, which delays only the actions after it, not the whole game. One object type with a Kind variable makes both good and bad fallers, and a sub-event works out which kind you touched. Fits the free edition: 9 events, 2 layers."
language: maths
hook: "Lots of good games are one clear rule and a choice: grab the reward or avoid the risk. Getting that loop right (move, score, lose, play again) is most of making a game."
---
**The game:** shapes fall from the top. Slide left and right. Catch a green one: +1 point. Touch a red one: lose a life. Three lives, then game over; press Space to play again. Fallers come a little faster as you go.

You'll build it from scratch, using plain coloured shapes for the art. (You can swap in your own drawings at the end.) Everything fits the free edition: 9 events and 2 layers.

## Build 1: the player

```step
stage: run
insight: "A first build from scratch, using only behaviours, reuses the start's first idea in a new game."
check: { type: reflect, text: "I made a new project, a Player that slides left and right along the bottom, and saved the project file." }
```

<!-- UNCHECKED in the editor: every Build step on this page (menu and property names, the image editor, Directions setting, animation speed). -->

1. In Construct, start a **new project** called *Dodge and catch*. Save it to your computer straight away (**Menu › Project › Save as**), and again at the end of each build.
2. Add a **Sprite** called **Player**. In the image editor, fill it with one colour and make it a wide, short rectangle. Put it near the bottom of the layout. *Why a plain shape:* you're making the rules now; art can come later.
3. Give the Player the **8 Direction** behaviour and set its **Directions** property to **Left & right**. *Why:* the player should only slide, not fly up the screen. Add **Bound to Layout** too, so it can't slide off the edge.

Press **Preview**: the arrow keys slide the player. No events yet: that's the behaviour.

## Build 2: things that fall

```step
stage: run
insight: "Creating instances on a timer and setting them up in the same event shows that creating an object picks it."
check: { type: reflect, text: "Fallers appear at random along the top every second and fall down; some are green and some are red." }
```

4. Add a Sprite called **Faller**: a small circle. Give it **two animation frames**: frame 0 green, frame 1 red. Set the animation's **Speed** to 0. *Why speed 0:* otherwise it flickers between the two colours; you'll choose the frame with an event.
5. Give Faller an **instance variable** called **Kind**, a text, starting as `good`. *Why an instance variable:* every faller needs to know for itself whether it's good or bad.
6. Give Faller the **Bullet** behaviour (speed about 150) and **Destroy Outside Layout**. *Why Destroy Outside Layout:* fallers you miss would otherwise pile up below the screen forever. Then drag the Faller off the side of the layout, into the grey area: events will make every faller you play with, and this one is removed as soon as the game starts.
7. On the event sheet, add a global number **SpawnEvery** set to 1, then this event:

| Condition | Actions |
|---|---|
| System: every SpawnEvery seconds | System: create Faller on layer 0 at X `random(LayoutWidth)`, Y `20` · Faller: set angle to 90 · Faller: set Kind to `choose("good", "good", "bad")` |

*Why Y 20, not above the top:* Destroy Outside Layout would remove a faller that starts completely outside the layout. *Why set angle to 90:* Bullet moves things the way they face, and 90 degrees is straight down. *Why `choose`:* it picks one of the values at random, so about two in three are good.

**Creating an object picks it.** The actions after *create Faller* apply only to the new faller, not every faller on screen. That's picking again: the start's big idea.

8. Add one more event, so bad fallers look bad:

| Condition | Actions |
|---|---|
| Faller: Kind = `"bad"` | Faller: set animation frame to 1 |

Press **Preview**. Green and red circles fall, about one a second.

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

*Why the parent has no actions:* its job is to pick the faller you touched. The sub-event then asks about **that** faller's Kind. *Why destroy in both:* a caught faller should vanish either way.

Press **Preview**. Was your prediction about Wait right?

**Wait or Every X seconds?** *Every X seconds* is a condition: it makes an event happen again and again, on a timer. *Wait* is an action: it delays the actions after it in one event, once. Use Every for things that repeat; use Wait for "do this, then a moment later, that".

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

11. Add a second layer called **HUD**, above the first. Add a **Text** object called **Info** on it, in a top corner. *Why a separate layer:* the text stays on top of everything. That's your second and last layer in the free edition.
12. Add these events, in this order:

| Condition | Actions |
|---|---|
| System: every tick | Info: set text to `"Score: " & Score & "   Lives: " & Lives` |
| System: Lives ≤ 0 | Player: destroy · Info: set text to `"Game over! Score: " & Score & ". Press Space to play again."` |
| Keyboard: on Space pressed; System: Lives ≤ 0 | System: reset global variables · System: restart layout |

*Why this order:* the sheet runs top to bottom every tick, so when the game is over, the game-over text is set last and is the one you see. *Why reset global variables:* restarting the layout puts the objects back, but global variables keep their values, so the next game would start with 0 lives. (Add the **Keyboard** object to the project first.)

Play a whole game, lose, and press Space.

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

*Why `max`:* it gives the bigger of the two numbers, so SpawnEvery never drops below 0.3 and the game stays possible. Before you play, work out how long until fallers come every 0.3 seconds. Then play and see.

## Make: make it yours

```step
stage: make
insight: "One change of their own, with the event count in view, is the first taste of designing within limits."
check: { type: reflect, text: "I made at least one change of my own, counted my events (25 or fewer), and saved my finished part 1." }
```

Change something about the game and say what it changes for the player: faster falling, a rarer bad faller, a bonus faller worth 3 points (a third Kind and a third frame), or your own drawings instead of shapes. Count your events: you should be at 9, so you have room.

Keep your project file. **Part 2** puts this game inside a story. If yours is broken, or you built a different quick game, start part 2 from the finished part 1: [dodge-and-catch-part-1.c3p](dodge-and-catch-part-1.c3p).
