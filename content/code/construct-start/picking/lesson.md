---
order: 3
unit: start
title: Picking
summary: "Cast spells, hit goblins, and bring wandering goblins back, from the guide's More game logic page. A game has many copies of the same thing, so the big idea is picking: a condition picks only the instances it's true for (the goblin the spell hit, the goblins outside the layout), and the actions in that event apply only to those. When nothing has picked a goblin, an action about Goblin applies to every goblin."
language: maths
hook: "Most games have many copies of the same thing: enemies, coins, bullets. The trick is saying which ones a rule is about, without writing a rule for each."
---
Open your Spell Caster project from last lesson.

Your game has several goblins, and soon it will have lots of spells. They're **many copies of one thing**: instances of one object type. When you write an event about *Goblin*, which goblins does it mean? Construct's answer is **picking**:

- A condition **picks** the instances it's true for. *Spell on collision with Goblin* picks the goblin that was hit.
- The actions in that event apply **only to the picked instances**.

## Predict: which goblins disappear?

```step
stage: predict
insight: "Predicting before building sets up picking: the condition picks the hit goblin, so the action destroys only that one."
check:
  type: predict
  q: "Five goblins are on screen. You'll add the event Spell on collision with Goblin → Goblin: destroy. A spell hits one goblin. How many goblins disappear?"
  options: ["Only the one the spell hit", "All five", "None, because the action doesn't say which goblin", "The one nearest the player"]
  actual: "Only the one that was hit. The condition picked it, so Goblin: destroy applies just to that goblin."
```

## Build 1: cast spells

```step
stage: run
insight: "Spawning makes a new instance at a picked object's position, so the spell starts at the player."
check: { type: reflect, text: "I followed the first part of the guide's More game logic page: clicking now casts a spell from the player." }
```

<!-- UNCHECKED in the editor: the guide's page 5 steps, in the order below; event wording as Construct shows it. -->

Follow the guide's **[More game logic](https://www.construct.net/en/tutorials/beginners-guide-construct-1/page-5)** page. First:

- **Mouse › On left button clicked → Player › Spawn another object: Spell.** *Why spawn from the player:* the new spell is a new instance, created where the player is and facing the way the player faces, so its Bullet behaviour flies it toward the mouse.

Press **Preview** and click. The spells fly, but pass straight through goblins.

## Build 2: hit goblins

```step
stage: run
insight: "Building the collision event lets students check their prediction: only the hit goblin goes."
check: { type: reflect, text: "I added the event for a spell hitting a goblin, played it, and checked how many goblins disappear per hit." }
```

Carry on with the guide: a spell that hits a goblin destroys it, makes a spark flash, and is destroyed itself.

| Condition | Actions |
|---|---|
| Spell: on collision with Goblin | Spell: spawn SparkFlash · Goblin: destroy · Spell: destroy |

*Why the spell is destroyed too:* otherwise it carries on through the goblin and hits the next one.

Press **Preview** and hit one goblin in a crowd. Was your prediction right? The condition picked one spell and one goblin, and every action in that row applied only to them.

## Build 3: goblins that come back

```step
stage: run
insight: "Two events about Goblin, one with no picking condition and one that picks some goblins, set up the investigate questions."
check: { type: reflect, text: "I finished the More game logic page: goblins start in random directions and turn back toward the player when they leave the layout." }
```

Finish the page. You'll add two events:

| Condition | Actions |
|---|---|
| System: on start of layout | Goblin: set angle to random(360) |
| Goblin: is outside layout | Goblin: set angle toward Player |

*Why random:* so the goblins don't all march off the same way. *Why toward the player:* the goblins' Bullet behaviour keeps them moving forwards, so turning them back at the edge keeps them in the game.

Press **Preview**. The goblins scatter, wander off the edge, and come back for you. Save your project.

## Investigate: who gets picked?

```step
stage: investigate
insight: "Two questions on the events just built: what happens when nothing picks the goblins, and which goblins a condition picks this tick."
tasks:
  - check:
      type: question
      q: "On start of layout → Goblin: set angle to random(360). No condition mentions Goblin. Which goblins turn, and which way?"
      options: ["Every goblin, each to its own random angle", "Every goblin, all to the same random angle", "None, because no condition picked a goblin", "Only the first goblin"]
      answer: 0
      feedback: [null, "Watch them at the start of the game. Do they all head the same way?", "Do the goblins turn at the start? Then something happened to them.", "Count the directions the goblins head off in."]
      explain: "When no condition has picked any goblins, an action about Goblin applies to all of them. It runs once for each goblin, so random(360) is worked out again for each one."
  - check:
      type: question
      q: "On one tick, goblin A is in the middle of the layout, goblin B is just past the right edge, and goblin C is past the top edge. Which goblins does Goblin: is outside layout → set angle toward Player turn?"
      options: ["B and C", "All three", "A only", "Only B, the first one found"]
      answer: 0
      feedback: [null, "Is A outside the layout?", "Which goblins is the condition true for?", "A condition picks every instance it's true for, not just one."]
      explain: "The condition picks every goblin it's true for: B and C. The action applies only to those two; A keeps going the way it was."
```

### When nothing picks

### This tick

## Make: one change of your own

```step
stage: make
insight: "Changing an event's action and predicting which instances it touches puts picking to use."
check: { type: reflect, text: "I made one change of my own to these events, said which instances it would affect before I pressed Preview, and saved my project." }
```

Ideas: make a hit goblin spawn **two** spark flashes, make goblins turn back toward the **mouse** instead of the player, or make spells faster (that's a behaviour property, not an event). Before you press Preview, say which goblins or spells your change will affect.
