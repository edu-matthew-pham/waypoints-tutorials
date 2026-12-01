---
order: 1
unit: start
title: A first game
summary: "Start Spell Caster, a small top-down game, by following the first three pages of Scirra's Beginner's guide to Construct 3. You make a layout, add the player, goblins and spells as objects, and give them behaviours. A behaviour is something the engine does for an object every moment, such as moving it with the arrow keys, so by the end the player moves and goblins walk with no events written at all. You also meet the difference between an object type (Goblin) and its copies on the layout (instances)."
language: maths
hook: "Game engines like Construct let you make a working game in a few lessons, because the engine does the hard, repeated work. Your job is to say what should happen, and when."
---
**Construct 3** is a game engine that runs in your browser. People use it to make games, and to try out ideas for apps before anyone builds them for real.

Over the next four lessons you'll build **Spell Caster**: you move a wizard, cast spells at goblins, and keep score. You'll follow Scirra's own [Beginner's guide to Construct 3](https://www.construct.net/en/tutorials/beginners-guide-construct-1), a stretch at a time. Scirra make Construct and keep the guide up to date with the editor, so its pictures match what you see. These pages wrap the guide: before each stretch they name the idea you're about to use, and after it they ask a few questions about what you built.

This lesson covers the guide's first three pages. A Construct game is made of:

- **Objects** on a **layout**. The layout is the game's world (one level or screen). Objects are the things in it: the player, a goblin, a spell, the background.
- **Behaviours.** Give an object a behaviour and the engine looks after it for you, every moment. *8 Direction* moves an object with the arrow keys. *Bullet* flies it forward.
- **Events**, rows that say *when* something happens and *what to do* then. You'll write your first one next lesson.

## Predict: will the player move?

```step
stage: predict
insight: "Committing to an answer before building sets up the lesson's move: something can move with no event that mentions it, because a behaviour does the work."
check:
  type: predict
  q: "By the end of this lesson your event sheet will be empty: no events at all. The player will have the 8 Direction behaviour. When you press Preview and use the arrow keys, what will happen?"
  options: ["The player moves", "Nothing, because no event uses the keys", "The player moves only after you add an event for each key", "The goblins move instead"]
  actual: "The player moves. The 8 Direction behaviour moves it with the arrow keys every moment. No event is needed."
```

## Build 1: a layout and objects

```step
stage: run
insight: "Building the layout and naming the objects comes before anything moves; names are how events will refer to objects later."
check: { type: reflect, text: "I followed the guide's first two pages: a new project, a tiled background, and four sprites renamed Player, Goblin, Spell and SparkFlash. I saved my project to my computer." }
```

Open Construct at [editor.construct.net](https://editor.construct.net). Nothing to install, and you don't need to sign in. If it offers a guided tour, you can skip it: we're using the written guide, a page at a time.

<!-- UNCHECKED in the editor: page names and order checked against the live guide by search, 1 Dec 2026; not yet followed click by click. -->

Follow the guide from the start:

1. **[Getting started](https://www.construct.net/en/tutorials/beginners-guide-construct-1)**: make a new project, then a tiled background that covers the layout. *Why:* the layout is your game's world, and the background is just the first object on it.
2. **[Adding objects](https://www.construct.net/en/tutorials/beginners-guide-construct-1/page-2)**: lock the background, then add four sprites from the guide's pictures and rename them **Player**, **Goblin**, **Spell** and **SparkFlash**. *Why lock:* so you don't drag the background by accident. *Why rename:* events use these names, and "Sprite3" won't mean anything next week.

**Save as you go.** Construct keeps nothing for you unless you sign in. Use **Menu › Project › Save as** and save the project file to your computer, then open the same file at the start of next lesson.

## Build 2: behaviours

```step
stage: run
insight: "Adding behaviours and pressing Preview settles the prediction: the player moves and the goblins walk, with an empty event sheet."
check: { type: reflect, text: "I followed the guide's Adding behaviors page, made more goblins, pressed Preview, and checked what the arrow keys do with no events." }
```

3. **[Adding behaviors](https://www.construct.net/en/tutorials/beginners-guide-construct-1/page-3)**: give each object the behaviours the guide lists: *8 Direction* and *Bound to Layout* on the Player, *Bullet* on the Spell and the Goblin, and the rest as the guide says. *Why:* each behaviour is a job the engine does every moment, so you don't have to.
4. Still on that page, hold **Ctrl** and drag the Goblin to make more goblins. *Why:* every goblin is a copy of one object, so anything you set up for Goblin works for all of them.

Press **Preview** (the play button) and try the arrow keys. Was your prediction right? Your event sheet is empty, and the player still moves: that's the 8 Direction behaviour. The goblins walk off forwards, because Bullet keeps them moving in the direction they face. (They wander off and never come back. You'll fix that in lesson 3.)

## Investigate: objects and copies

```step
stage: investigate
insight: "Two checks at the two places beginners slip: one object type with many instances, and adding an event for movement a behaviour already does."
tasks:
  - check:
      type: question
      q: "You've made five goblins on the layout by Ctrl-dragging. How many Goblin entries are in the Project bar's list of objects?"
      options: ["One: Goblin is one object type with five instances", "Five: one for each goblin", "Six: the original plus five copies", "None: copies aren't objects"]
      answer: 0
      feedback: [null, "Look in the Project bar. Is there a Goblin2?", "The first goblin is a copy too. They're all instances of one type.", "They're on the layout, so they're objects. What kind?"]
      explain: "Goblin is one object type; each goblin on the layout is an instance of it. They share its behaviours, and an event about Goblin can apply to any of them. Each instance still has its own position and angle."
  - check:
      type: bug
      code: "working.txt#nib"
      text: "Nib's player drifts forward on its own. Click the line where Nib first goes wrong."
      answer: 3
      fault: logic
      misconception: move-needs-event
      explain: "Line 3: the 8 Direction behaviour already moves the player with the arrow keys. Nib added an event that also moves it, every tick, whether a key is pressed or not. Delete that event."
```

### One object, many copies

Construct calls each copy an **instance**. You'll see why that matters in lesson 3, when one spell hits one goblin.

### Find Nib's mistake

## Modify: change one thing and see

```step
stage: modify
insight: "Changing a behaviour's property shows where movement is controlled: on the object, not on the event sheet."
check: { type: reflect, text: "I changed the Goblin's Bullet speed, predicted what would happen, checked it with Preview, and changed one more behaviour property of my own. I saved my project." }
```

<!-- UNCHECKED in the editor: Properties panel labels (Behaviors › Bullet › Speed; 8 Direction › Max speed). -->

Click one goblin. In the **Properties** panel, find its **Bullet** behaviour and its **Speed**. Before you change it, say what you expect: will every goblin change, or only the one you clicked? Then double the speed and press **Preview**.

Only the goblin you clicked speeds up. Every goblin has the Bullet behaviour, because it belongs to the Goblin object type, but each instance keeps its own settings, just as each has its own position. To change them all, select every goblin first (drag a box round them), then change the speed.

Now change one more thing of your own: the player's 8 Direction **Max speed**, the spell's speed, or the background picture. Save your project before you close the tab.

More on this: [A first game in Construct](../../construct/first-game/) builds the whole of Spell Caster in one lesson with Construct's guided tour, and asks more about behaviours and events.
