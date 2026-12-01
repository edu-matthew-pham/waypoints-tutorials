---
order: 10
unit: own
title: Your own game
summary: "Plan, build and test a game of your own in Construct, from the pieces you've learnt: behaviours, events, picking, variables, sub-events, spawning and time, plus any features and longer games you chose. Start with the core loop (move, score, lose, play again), add what your teacher has asked for, test it with someone, and improve one thing from what you saw."
language: maths
hook: "Following a tutorial shows you how; making your own game shows you can. Nobody has written the steps for your game, so the ideas have to be yours."
---
Have a go first. Help's there if you need it: under each step, the hints go from the idea, to where you did it before, to part of the answer. Using them is fine. Try one more thing on your own before the next hint.

**Your teacher decides what your game must include**: for example, a quick game polished well, or a longer game, or a number of features. Check with them before you plan.

**Ideas** (or your own):

- **Coin collector:** move around a screen picking up coins before a timer runs out; enemies wander.
- **Target clicker:** targets pop up and disappear; click them before they go; misses cost you.
- **Endless scroller:** the world moves past and you dodge or jump what comes.
- **Platformer sprint:** reach the flag across a short level as fast as you can.
- **Your quick game, changed:** a new rule, a new kind of thing, a new way to lose.

## Plan

```step
stage: info
insight: "A one-line pitch, a core loop and an event estimate keep a first original game small enough to finish."
check: { type: reflect, text: "I wrote my game's one-line pitch, its core loop (how you move, score, lose and play again), the objects it needs, and roughly how many events it will take. My teacher has seen my plan." }
hint:
  - "Start from one rule and one choice, like Dodge and catch: catch this, avoid that."
  - "Look back at your quick game: list its objects and events. Which could your game reuse?"
  - "A good first plan has 3 to 6 objects and about 10 to 15 events. Free edition: 25 events and 2 layers."
```

Write down, in your own document or on paper:

1. **The pitch**, one sentence: "You're a ___ who has to ___ before ___."
2. **The core loop:** how the player moves, how they score, how they lose, how they play again.
3. **Objects**, and the behaviours each one needs.
4. **Events**, as rough rows (when → do). Count them. On the free edition you have 25 events and 2 layers.

## Build the core loop

```step
stage: run
insight: "Building the smallest playable version first gives a game to test early, before features."
check: { type: reflect, text: "My game is playable from start to game over and can be played again. I've saved the project file." }
hint:
  - "Get one thing working, press Preview, then add the next. Movement first (a behaviour), then scoring, then losing."
  - "You did this in Dodge and catch: a behaviour to move, a collision event with a sub-event to score or lose, a HUD layer for the score, and Reset global variables before Restart layout."
  - "If something happens to every enemy when it should be one: which condition picks the one you mean?"
```

Build the smallest version you can play from start to game over. Plain shapes are fine for now. Save after each working step.

## Add what your game needs

```step
stage: run
insight: "Choosing and adding features is where students combine what they've learnt; the Game features library carries the how."
check: { type: reflect, text: "I added what my teacher asked for (and anything else my game needed), and I can say which events each part uses." }
hint:
  - "What would make your game more fun or clearer to play? Pick one thing and add only that."
  - "Look in Game features: each key feature has a reference version to build first, then add to your game. The Reference page lists smaller features to look up in Construct's manual."
  - "For nicer art, use one of Construct's built-in asset packs in your own game (your teacher can show you where they are)."
```

## Test with someone

```step
stage: practise
insight: "Watching someone else play shows what the maker can't see: unclear rules, unfair difficulty, bugs."
check: { type: reflect, text: "Someone played my game without me explaining it. I wrote down where they got stuck or confused, and one thing they liked." }
```

Let a classmate play without telling them how. Watch, don't help. Write down where they got stuck, what they didn't understand, and one thing they liked.

## Improve one thing and show your teacher

```step
stage: make
insight: "Changing one thing because of the test closes the design loop."
check: { type: reflect, text: "I changed one thing because of my test, I can explain how one of my events works (when → do, and which instances it picks), and I've shown my teacher the game and its event sheet." }
```

Choose the one change that would help the next player most, make it, and play it again. Then show your teacher the game and its event sheet, and be ready to explain one event: when it happens, what it does, and which instances it picks.
