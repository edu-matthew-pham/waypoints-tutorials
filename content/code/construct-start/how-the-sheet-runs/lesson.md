---
order: 2
unit: start
title: How the sheet runs
summary: "Write your first event in Spell Caster: every tick, turn the player to face the mouse. An event is an if → do rule: a condition on the left, actions on the right. The engine checks the whole event sheet again and again, about 60 times a second (each check is a tick), so a rule like Every tick keeps happening. Some conditions are triggers instead (a green arrow): they fire once, at the moment something happens, such as a click."
language: maths
hook: "A game isn't a list of steps that runs once. It's a set of rules the engine keeps checking, many times a second, for as long as the game runs."
---
Open your Spell Caster project from last lesson (**Menu › Project › Open**, then the file you saved).

So far the engine moves things for you with behaviours. Now you'll write your first **event**, on the **event sheet**.

**An event is an if → do rule.** You may have met this as an *if* in another tool. On the left is the **condition**, a yes-or-no question ("is the mouse button being clicked?"). On the right are the **actions**: what to do when the answer is yes. In Construct it looks like a row:

| Condition (if…) | Actions (…do this) |
|---|---|
| Every tick | Player: set angle toward the mouse |

## Predict: once or all the time?

```step
stage: predict
insight: "Predicting before building surfaces the idea that a sheet runs once, like a script; Preview shows the engine checks it every tick."
check:
  type: predict
  q: "The game starts with the mouse in the top-left corner. Then you move the mouse round the player. With the event above, what does the player do?"
  options: ["Keeps turning to face the mouse wherever it goes", "Turns to face the top-left corner once, at the start, then stops", "Turns only when you click", "Nothing until you press a key"]
  actual: "It keeps turning to follow the mouse. The engine checks the event sheet again on every tick, about 60 times a second, and Every tick is true every time, so the action runs again and again."
```

## Build: your first event block

```step
stage: run
insight: "Writing the event in the real editor settles the prediction and shows where conditions and actions go."
check: { type: reflect, text: "I followed the guide's Your first event block page, pressed Preview, and watched the player follow the mouse. I saved my project." }
```

<!-- UNCHECKED in the editor: the guide's page 4 steps; the condition-swap steps in Modify. -->

Follow the guide's **[Your first event block](https://www.construct.net/en/tutorials/beginners-guide-construct-1/page-4)** page. You'll:

1. Switch to the **Event sheet 1** tab. *Why:* the layout is where things are; the event sheet is where the rules are.
2. Add an event with the condition **System › Every tick**. *Why:* System holds the conditions that aren't about one object, such as time.
3. Add the action **Player › Set angle toward position**, with the mouse's X and Y. *Why:* the player should face where you're aiming.

Press **Preview** and move the mouse round. Was your prediction right?

**Why it keeps working.** The engine doesn't run your sheet once from top to bottom like a list of instructions. It checks every event, top to bottom, on every **tick**: about 60 times a second. *Every tick* is true every time it's checked, so the player is turned again 60 times a second.

## Modify: change one thing and see

```step
stage: modify
insight: "Swapping Every tick for a trigger and watching the difference shows the two kinds of condition: true every tick, or once at the moment."
tasks:
  - check:
      type: question
      q: "You replace Every tick with Mouse › On left button clicked, keeping the same action. Now what does the player do?"
      options: ["Turns to face the mouse once each time you click, then stays put", "Keeps following the mouse, the same as before", "Turns only while you hold the button down", "Spins round and round"]
      answer: 0
      feedback: [null, "Try it. Move the mouse without clicking. Does the player follow?", "Hold the button down and move the mouse. Does it follow?", "Nothing here adds to the angle; it's set toward the mouse."]
      explain: "On left button clicked is a trigger: it's true once, at the moment of the click, not on every tick. So the player turns once per click and then stays facing that way."
  - check: { type: reflect, text: "I swapped the condition, checked my answer with Preview, then changed it back to Every tick and saved." }
```

### Predict the swap

### Try it, then change it back

To replace a condition, double-click it on the event sheet, or right-click it and choose **Replace condition**. Add a **Mouse** object to the project first if the guide hasn't had you add one yet (double-click the layout, then choose Mouse).

Look at the new condition: it has a small **green arrow**. That marks a **trigger**, a condition that fires once, at the moment something happens. Conditions without the arrow, like *Every tick*, are checked on every tick and are true for as long as they hold.

Change it back to **Every tick** before you go on. The guide's next pages expect it.

## Investigate: touching, every tick

```step
stage: investigate
insight: "Applying the every-tick idea to a condition that sounds like a moment catches the most common trap: Is overlapping is not a trigger."
check:
  type: question
  q: "Nib writes this event: Goblin is overlapping Player → subtract 1 from Lives. A goblin walks into the player and stays touching for 2 seconds. Roughly how many lives does the player lose?"
  options: ["About 120", "1", "2", "None, because overlapping isn't a trigger"]
  answer: 0
  feedback: [null, "Does Is overlapping have a green arrow?", "That would be one a second. How often is the sheet checked?", "Not a trigger means it isn't once: it's every tick while it's true."]
  explain: "Is overlapping has no green arrow: it's true on every tick the two touch. At about 60 ticks a second, 2 seconds is about 120 ticks, so about 120 lives. For once per touch, use the trigger On collision with another object."
  fault: logic
  misconception: overlap-fires-once
```

Spell Caster uses **On collision with another object** for spells hitting goblins, a trigger: once per hit. You'll add it next lesson.

Save your project before you close the tab.
