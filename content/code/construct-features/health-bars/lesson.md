---
order: 1
unit: key
title: Health bars
summary: "Show health as a bar that shrinks: one over an enemy's head, and one for the player in the corner of the screen. You build a small reference version first, in a project of its own, then add health bars to your own game. It uses the two big ideas from the Construct start: an instance variable, so each enemy has its own health, and picking, so each bar shows the right enemy. The player's bar sits on a HUD layer that stays put."
language: maths
hook: "Players read a bar faster than a number. A health bar answers 'how close am I?' in a glance."
---
A health bar is a coloured rectangle whose **width shows a fraction**: full health, full width; half health, half width. Each enemy keeps its own health in an **instance variable** (as the goblins did in Spell Caster), and an event sets the bar's width from it every tick.

You'll build a **reference version** first: a tiny project with one enemy and its bar, so it works on its own, whatever state your game is in. Then you'll add health bars to your own game.

## Predict: how wide?

```step
stage: predict
insight: "Working out one width before building makes the bar's formula a fraction, not a mystery."
check:
  type: number
  q: "A full bar is 50 pixels wide. The enemy's MaxHealth is 5 and its Health is 3. How many pixels wide should the bar be?"
  answer: 30
  explain: "3 out of 5 is three fifths; three fifths of 50 is 30. In Construct: 50 * Enemy.Health / Enemy.MaxHealth."
```

## Build: the reference version

```step
stage: run
insight: "A one-enemy project keeps the feature separate from any student's game, so the idea is clear before it's moved."
check: { type: reflect, text: "My reference project has an enemy with a bar above it; clicking the enemy shrinks the bar, and on the last click the enemy and its bar disappear. I saved it." }
```

<!-- UNCHECKED in the editor: every Build step on this page (origin setting in the image editor, Mouse › On object clicked, Set width, layer parallax, Containers). -->

1. Start a **new project** called *Health bars reference* and save it.
2. Add a Sprite **Enemy** (any shape), with two instance variables: **Health** and **MaxHealth**, both 5. *Why two:* the bar needs a fraction, Health out of MaxHealth, and different enemies can have different maximums.
3. Add a Sprite **Bar**: a red rectangle, 50 pixels wide and 6 high. In the image editor, move its **origin** to the middle of the **left** edge. *Why left:* when the width shrinks, it shrinks toward the origin, so the bar empties from the right like a real one. Add a grey copy called **BarBack**, also with the origin on the left, behind it (right-click › Z order › Send to back).
4. Add the **Mouse** object, then these events:

| Condition | Actions |
|---|---|
| System: every tick | BarBack: set position to (`Enemy.X - 25`, `Enemy.Y - 40`) · Bar: set position to (`Enemy.X - 25`, `Enemy.Y - 40`) · Bar: set width to `50 * Enemy.Health / Enemy.MaxHealth` |
| Mouse: on object clicked Enemy | Enemy: subtract 1 from Health |
| Enemy: Health ≤ 0 | Enemy: destroy · Bar: destroy · BarBack: destroy |

*Why every tick:* the bar follows the enemy and keeps up with its health, whatever changes it. *Why `- 25`:* the bar is 50 wide and starts at its left end, so starting 25 to the left centres it over the enemy.

Press **Preview** and click the enemy five times. If you give the enemy a behaviour that moves it, the bar follows.

## Modify: change one thing and see

```step
stage: modify
insight: "Moving the origin and watching the bar shrink from both ends shows why the origin matters."
check:
  type: question
  q: "You move the Bar's origin to its centre and play again. What happens as the enemy loses health?"
  options: ["Off to the left, shrinking from both ends", "Still centred, shrinking from the right", "Still centred, shrinking from both ends", "It grows as health goes down"]
  answer: 0
  feedback: [null, "Try it. Which way does a bar shrink: toward its origin, or toward its left edge?", "Close: it does shrink from both ends. But where is its centre placed?", "Width still goes down with health."]
  explain: "Width shrinks toward the origin. With the origin in the centre, both ends move in; and because the events still place it 25 to the left of the enemy, the shrinking bar sits off to the left. Put the origin back on the left edge."
```

Try it, then move the origin back to the left edge.

## Build: the player's bar on a HUD layer

```step
stage: run
insight: "A second bar on its own layer shows the HUD step: things that stay on screen while the game view moves."
check: { type: reflect, text: "A player health bar sits in the corner on a HUD layer and shrinks when the enemy touches the player." }
```

5. Add a Sprite **Player** with **8 Direction**, and a global number **PlayerHealth** set to 10.
6. Add a layer called **HUD** above the first, and set its **parallax** to 0, 0. *Why:* a layer with no parallax stays put when the view scrolls, so the bar stays in the corner. (That's your second layer, the free edition's limit.)
7. On the HUD layer, add a Sprite **PlayerBar** (green, 200 wide, origin on the left) in the top-left corner, and these events:

| Condition | Actions |
|---|---|
| System: every tick | PlayerBar: set width to `200 * PlayerHealth / 10` |
| Player: on collision with Enemy | System: subtract 1 from PlayerHealth |

*Why a global variable here:* there's one player and one bar, so one value for the whole game is enough.

## Investigate: two enemies, one bar

```step
stage: investigate
insight: "Adding a second enemy to the reference version exposes picking: with no condition picking an enemy, Enemy.Health reads the first one."
check:
  type: question
  q: "Nib Ctrl-drags a second enemy but keeps one Bar. Nib clicks the second enemy three times. What does the bar show?"
  options: ["Still full, over the first enemy", "Two fifths full, over the second enemy", "Jumping between the two enemies", "Showing both healths added up"]
  answer: 0
  feedback: [null, "In the every-tick event, which enemy does Enemy.Health mean? Has any condition picked one?", "Nothing in that event picks the second enemy.", "The every-tick event runs once and reads one enemy. Which one?"]
  explain: "Nothing in the every-tick event picks an enemy, so Enemy.X and Enemy.Health read the first enemy. The bar sits over it and stays full. Each enemy needs its own bar, and an event that picks an enemy needs to pick its bar too."
```

**One bar for each enemy.** Construct has a tool for this: a **container**. Put Bar and BarBack in the Enemy's container (select Enemy, then in the Properties panel find **Container** and add them). Now every enemy is created with its own bar, and when an event picks an enemy, it picks that enemy's bar too. Then change the every-tick event's condition to **System: for each Enemy**: it picks one enemy at a time, with its own bars, so each bar is set from its own enemy. Try it in your reference version with two or three enemies.

## On your own: add it to your game

```step
stage: make
insight: "Moving the feature into a student's own game, with help in steps, is where they work out where it goes and what to rename."
check: { type: reflect, text: "My own game has health bars that show the right health for each enemy (and the player, if it needs one). I can say which events set the bars." }
hint:
  - "Which things in your game have health? Each needs an instance variable for it (or a global variable if there's only one, like the player)."
  - "Your reference version has everything: open it beside your game, and copy one object and one event at a time, renaming Enemy to your own object's name."
  - "Several enemies? Put the bars in the enemy's container and use For each Enemy as the condition that sets them."
```

Have a go first: you've got a working reference version. Bring it into your game: the objects, the instance variables, the events. Check it with more than one enemy if your game has more than one. If your reference version doesn't work, download a finished one to compare: [health-bars-reference.c3p](health-bars-reference.c3p).
