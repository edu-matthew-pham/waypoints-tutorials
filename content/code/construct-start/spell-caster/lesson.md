---
order: 1
unit: start
title: "Spell Caster"
summary: "Build your first Construct game by following Scirra's Beginner's guide: a wizard who casts spells at goblins. Then check a few ideas and add one thing the guide doesn't teach: an if inside an if."
language: maths
hook: "A whole game, start to finish, from objects, behaviours and an event sheet."
---
You'll build **Spell Caster** with Scirra's [Beginner's guide to Construct](https://www.construct.net/en/tutorials/beginners-guide-construct-1), then come back here for the checks and one extra step.

## Part 1: guide pages 1–5

```step
stage: run
insight: "Students build the first half of the game from Scirra's guide: objects, behaviours, the first events, picking."
check: { type: reflect, text: "I followed pages 1–5 of the guide and saved my project." }
```

1. Open the [Beginner's guide](https://www.construct.net/en/tutorials/beginners-guide-construct-1) and the [Construct editor](https://editor.construct.net) side by side.
2. Follow pages 1 to 5, from *Getting started* to *More game logic*.
3. Save your project (**Menu › Project › Save as**).

**Test it:** you move with the arrow keys, the player faces the mouse, clicking fires spells, and goblins wander and vanish when hit.

## Part 2: guide pages 6–9

```step
stage: run
insight: "Students finish the game from the guide: instance variables, score, HUD layer, finishing touches."
check: { type: reflect, text: "I followed pages 6–9 of the guide and saved my project." }
```

1. Follow [pages 6 to 9](https://www.construct.net/en/tutorials/beginners-guide-construct-1/page-6), from *Using instance variables* to *Finishing touches*.
2. Save.

**Test it:** goblins take several hits, the score shows in a corner, and the game ends when a goblin touches you.

## Check: how your events work

```step
stage: investigate
insight: "Two questions at the two places beginners slip: conditions that are true every tick, and which instances an action touches."
tasks:
  - check:
      type: question
      q: "Nib writes this event: Goblin is overlapping Player → subtract 1 from Lives. A goblin touches the player for 2 seconds. About how many lives are lost?"
      options: ["About 120", "1", "2", "None"]
      answer: 0
      feedback: [null, "Does Is overlapping have a green arrow?", "How often is the sheet checked?", "Is the condition true while they touch?"]
      explain: "The sheet is checked about 60 times a second. Is overlapping is true on every one of those ticks, so 2 seconds is about 120 lives. For once per touch, use On collision with another object."
      fault: logic
      misconception: overlap-fires-once
  - check:
      type: question
      q: "Five goblins are on screen. Spell on collision with Goblin → Goblin: destroy. A spell hits one goblin. How many goblins disappear?"
      options: ["Only the one that was hit", "All five", "None", "The nearest one"]
      answer: 0
      feedback: [null, "Which goblin did the condition pick?", "Try it. Do they all vanish?", "Which goblin did the condition pick?"]
      explain: "The condition picks the goblin that was hit, so the action applies only to that one."
```

### Every tick

### Which goblin?

## Extra: an if inside an if

```step
stage: run
insight: "The one idea the guide doesn't teach: a sub-event with an Else, on a game students already understand."
check: { type: reflect, text: "I moved the health check into a sub-event, added an Else that fades a hurt goblin, and tested it." }
```

<!-- UNCHECKED in the editor: Add sub-event and Add Else menu names and shortcuts (S, X); dragging actions between events; Set opacity. -->

1. Select the **Spell: on collision with Goblin** event and press **S** (add sub-event). Condition: **Goblin › Compare instance variable: health ≤ 0**.
2. Drag the actions from the guide's *health ≤ 0* event into the new sub-event. Delete the old event.
3. Select the sub-event and press **X** (add Else). Action: **Goblin › Set opacity** to `Goblin.health * 20`.

| Condition | Actions |
|---|---|
| Spell: on collision with Goblin | Spell: spawn SparkFlash · Goblin: subtract 1 from health · Spell: destroy |
| ↳ Goblin: health ≤ 0 | Goblin: destroy · System: add 1 to Score |
| ↳ Else | Goblin: set opacity to Goblin.health × 20 |

**Test it:** a goblin fades a little with each hit and vanishes on the fifth.

## Check: the sub-event

```step
stage: investigate
insight: "A planted bug and a picking question: an action left on the parent, and thinking a sub-event checks every instance."
tasks:
  - check:
      type: bug
      code: "working.txt#nib"
      text: "Every goblin Nib hits vanishes straight away. Click the line where Nib first goes wrong."
      answer: 2
      fault: logic
      misconception: action-outside-subevent
      explain: "Line 2: Goblin: destroy is on the parent, so it runs on every hit. Move it into the health ≤ 0 sub-event."
  - check:
      type: question
      q: "Goblins have health 5, 3 and 1. A spell hits the one with 3. Which goblins does the Else fade?"
      options: ["Only the one that was hit", "All three", "The two that weren't hit", "The one with health 1"]
      answer: 0
      feedback: [null, "Which goblin did the parent pick?", "Which goblin did the parent pick?", "Was it hit?"]
      explain: "A sub-event and its Else run only for what the parent picked: the goblin that was hit. Its health is now 2, so it fades to 40."
      fault: logic
      misconception: sub-event-independent
```

### Find Nib's mistake

### Which goblins fade?

## Make it yours

```step
stage: make
insight: "One change of their own on a finished game."
check: { type: reflect, text: "I changed one thing about Spell Caster, tested it and saved." }
```

Change one thing: goblin speed, how many hits they take, how often they appear, or the art. Save your finished project.
