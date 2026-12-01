---
order: 4
unit: start
title: Variables and sub-events
summary: "Finish Spell Caster with the guide's last four pages: goblins that take five hits (an instance variable, so each goblin has its own health), a score (a global variable, one for the whole game), the score shown on a HUD layer, new goblins every 3 seconds and a game over. Then a change of our own that the guide doesn't teach: a sub-event (an if inside an if) and Else, so a hurt goblin fades a little with each hit."
language: maths
hook: "Games remember things: a score, each enemy's health, whether a door is open. Where that memory lives decides what each rule can change."
---
Open your Spell Caster project from last lesson. This is the last stretch of the guide, then one addition of our own.

**A variable is a named value the game remembers and can change,** such as a score. Construct has two kinds you'll use today:

- An **instance variable** belongs to each instance. Give Goblin a *health* variable and every goblin keeps its own health.
- A **global variable** belongs to the whole game. There's one *Score*, whatever is on the layout.

## Predict: one goblin's health

```step
stage: predict
insight: "Predicting another goblin's health before building surfaces the belief that an instance variable is shared."
check:
  type: predict
  q: "Every goblin starts with health 5, an instance variable. You hit one goblin three times. What is the health of a different goblin that wasn't hit?"
  options: ["5", "2", "It depends which goblin was made first", "0"]
  actual: "5. Each goblin keeps its own health. The hits picked one goblin, so only its health went down, to 2."
```

## Build 1: health and score

```step
stage: run
insight: "Adding health as an instance variable and score as a global variable puts the two kinds side by side in one game."
check: { type: reflect, text: "I followed the guide's Using instance variables and Keeping score pages: goblins take five hits, and the score goes up when one is beaten." }
```

<!-- UNCHECKED in the editor: the guide's pages 6 to 9 (incl. whether the Player has Scroll To, which the HUD reason relies on); whether page 6 adds Goblin health ≤ 0 as its own event (this lesson's Build 3 assumes it does). -->

Follow the guide's next two pages:

1. **[Using instance variables](https://www.construct.net/en/tutorials/beginners-guide-construct-1/page-6)**: give Goblin a *health* instance variable starting at 5. A hit now subtracts 1 from health instead of destroying the goblin, and a new event destroys goblins whose health is 0 or less. *Why "less or equal" 0:* if a hit ever takes more than 1, health could skip past 0 and the goblin would never be destroyed.
2. **[Keeping score](https://www.construct.net/en/tutorials/beginners-guide-construct-1/page-7)**: add a global variable *Score* and add 1 to it when a goblin is beaten. *Why global:* the guide explains this one. A score stored on the Player would vanish when the player is destroyed.

## Build 2: show the score, then finish the game

```step
stage: run
insight: "The HUD layer is the second of the two layers the free edition allows; spawning and game over complete the game the guide builds."
check: { type: reflect, text: "I followed the guide's Displaying the score and Finishing touches pages: the score shows on a HUD layer, a goblin arrives every 3 seconds, and the game ends when a goblin touches the player. I saved my project." }
```

3. **[Displaying the score](https://www.construct.net/en/tutorials/beginners-guide-construct-1/page-8)**: add a **HUD** layer with a Text object, and set its text to `"Score: " & Score` every tick. *Why a separate layer:* the player's Scroll To behaviour moves the view, and a HUD layer that doesn't scroll keeps the score in the corner. *Why `&`:* it joins text and a number into one piece of text. This is your second layer, and the free edition allows two.
4. **[Finishing touches](https://www.construct.net/en/tutorials/beginners-guide-construct-1/page-9)**: create a new goblin every 3 seconds, just off the right edge, and destroy the player when a goblin touches it. *Why off the edge:* so goblins walk in rather than popping into view.

Press **Preview** and play a full game.

## Build 3: an if inside an if

```step
stage: run
insight: "Moving the health check under the collision event as a sub-event, with an Else, adds the one idea the guide doesn't teach, on a game students already understand."
check: { type: reflect, text: "I moved the health check into a sub-event of the collision event, added an Else that fades a hurt goblin, and tested it." }
```

The guide checks every goblin's health on every tick. It only needs checking at the moment a goblin is hit, so put the check *inside* the hit event, as a **sub-event**.

**A sub-event is an if inside an if.** It sits indented under another event (its parent), and it's only checked when the parent is true, for the instances the parent picked. **Else** runs when the event just above it wasn't true: if this, do that; otherwise, do something else.

<!-- UNCHECKED in the editor: Add sub-event and Add Else menu names and shortcuts (S, X); dragging actions between events; Set opacity. -->

1. Right-click the **Spell: on collision with Goblin** event and choose **Add › Add sub-event** (or select it and press **S**). Give the sub-event the condition **Goblin › Compare instance variable: health ≤ 0**.
2. Move the actions from the guide's *health ≤ 0* event into the new sub-event (drag them across), then delete the old event. *Why:* the check now happens only when a goblin is hit, and only for that goblin.
3. Right-click the sub-event and choose **Add › Add "Else"** (or press **X**). Give the Else the action **Goblin › Set opacity** to `Goblin.health * 20`. *Why:* a goblin with 4 health shows at 80%, one with 1 at 20%, so you can see who's nearly beaten.

It should look like this (indented rows are sub-events):

| Condition | Actions |
|---|---|
| Spell: on collision with Goblin | Spell: spawn SparkFlash · Goblin: subtract 1 from health · Spell: destroy |
| ↳ Goblin: health ≤ 0 | Goblin: destroy · System: add 1 to Score |
| ↳ Else | Goblin: set opacity to Goblin.health × 20 |

Press **Preview**. Hit a goblin once, then again: it fades a little each time, and disappears on the fifth hit.

## Investigate: what the sub-event sees

```step
stage: investigate
insight: "A planted bug and a picking question test the two ways sub-events go wrong: an action on the parent, and thinking a sub-event checks every instance."
tasks:
  - check:
      type: bug
      code: "working.txt#nib"
      text: "Nib built the sub-event, but every goblin vanishes the first time it's hit. Click the line where Nib first goes wrong."
      answer: 2
      fault: logic
      misconception: action-outside-subevent
      explain: "Line 2: Nib put Goblin: destroy on the parent event, so it runs on every hit, whatever the goblin's health. Actions on the parent don't wait for the sub-event's condition. Move destroy into the health ≤ 0 sub-event."
  - check:
      type: question
      q: "Three goblins have health 5, 3 and 1. A spell hits the goblin with health 3. Which goblins does the Else's Set opacity change?"
      options: ["Only the goblin that was hit", "All three goblins", "The two that weren't hit", "The goblin with health 1"]
      answer: 0
      feedback: [null, "Which goblins did the parent event pick?", "The Else is under the parent. Which goblin did the parent pick?", "Its health isn't 0 or less, but was it hit?"]
      explain: "The sub-event and its Else only run for what the parent picked: the goblin that was hit. Its health is now 2, which isn't 0 or less, so the Else sets its opacity to 40. The other goblins aren't touched."
      fault: logic
      misconception: sub-event-independent
```

### Find Nib's mistake

### Which goblins fade?

## Count your events

```step
stage: practise
insight: "Counting events makes the free edition's limit concrete before the quick games, where students plan their own events."
check: { type: reflect, text: "I counted the events in my Spell Caster (sub-events and Else count too) and saved my finished project." }
```

The free edition lets a guest use **25 events** and **2 layers**. Count yours: every row counts, including sub-events and Else. Spell Caster should come to about 10 or 11, with 2 layers. You'll plan within the same limit for your first quick game.

Keep your finished project file. The Top-down shooter tutorial grows this game, so you can come back to it.
