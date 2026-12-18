---
marp: true
theme: default
html: true
---

# Endless runner, part 1

Construct games · Quick games (do at least one)

<!-- Speaker note: Students build an endless runner from scratch with plain shapes: a Player with the Platform behaviour (default controls off) standing on a Solid ground, a jump on a trigger (On Space pressed → simulate Jump), blocks created on a timer at the right edge and slid left with Bullet, a score that rises while a Playing flag is 1, a crash, a HUD layer, game over and restart, then a difficulty curve: Speed and SpawnEvery changed every 5 seconds, kept within a cap and a floor with min() and max(). Three checks: Is down vs On pressed for the jump, which blocks a speed change affects (picking on create), and Nib's curve with no floor. Ends with the finished part 1, which becomes the starter file for part 2 (the platformer adventure). About 100 minutes (Two lessons. Lesson 1: Build 1 15 min · Predict 5 min · Build 2 20 min · Build 3 (start) 10 min. Lesson 2: Build 3 (finish) 10 min · Build 4 10 min · Investigate 8 min · Modify 10 min · Make 12 min.). -->

---

## Today

- I can make a character jump with the Platform behaviour and a trigger event.
- I can make objects appear on a timer and set up each new one as it's created.
- I can make a game get harder over time, and keep it possible with a cap and a floor.

<!-- Speaker note: Before class: **Not yet checked in the real editor (13 Dec 2026).** Build the whole game from this page before class and check every step, especially: - the layout-size step (making the layout the window size); - the Platform behaviour's **Default controls** property and the **Simulate control** action's name; - the predict: does holding Space with **Is down** really jump again on each landing (the page says yes; if the Platform behaviour needs the jump released first, change the predict and its answer); - that `Ground.BBoxTop - 16` puts a 32 px block on the ground (origin in the centre) and that a block created at `LayoutWidth - 20` survives Destroy Outside Layout; - that an off-layout Block is destroyed at start and creating still works; - that Space both restarts the game and doesn't break anything when the Player is destroyed; - the event and layer count (expected 8 events, 2 layers). Then save it as **endless-runner-part-1.c3p** in this lesson's folder (plain shapes only, no asset-pack art): the page links it as the starter for part 2 and for students whose game is broken. Take two screenshots for this page: the running game, and the finished event sheet. Free edition: fits as a guest (8 events of 25, 2 layers of 2, no families, no effects). Assumes the Construct start (Spell Caster). Dodge and catch isn't needed: Build 2 teaches "creating an object picks it" again. The game is our own; Scirra's platformer tutorial isn't used or linked. **Why each step** (the student page leaves the reasons out; say them as you go): - Why Solid: the Platform behaviour treats anything solid as something to stand on. - Why: now nothing moves it until an event says so. - Why Destroy Outside Layout: blocks that slide off the left would pile up forever. - Why X `LayoutWidth - 20`: the block starts just inside the right edge. A block that starts completely outside the layout would be destroyed at once. - Why Y `Ground.BBoxTop - 16`: `BBoxTop` is the top edge of the ground, and 16 is half the block's height, so the block sits on the ground. - Why angle 180: Bullet moves things the way they face, and 180 degrees is left. - Why set the speed here: creating an object picks it, so this sets the speed of the new block only. - Why Playing: the game needs to know whether it's still going, and a variable is how it remembers. - Why a separate layer: the text stays on top of everything. - Why two conditions in one event: every condition must be true for the actions to run. The score only goes up on the timer and while the game is playing. - Why the game-over text comes after the every-tick text: the sheet runs top to bottom on every tick, so the last text set is the one you see. - Why reset global variables: restarting the layout puts the objects back, but global variables keep their values, so the next game would start with Playing at 0 and the old score. - Why `min` for Speed: it gives the smaller of the two numbers, so Speed never goes above 700, the cap. - Why `max` for SpawnEvery: it gives the bigger of the two, so blocks never come closer than 0.7 seconds apart, the floor. Without a cap and a floor, the game keeps getting harder until nobody can play it. **Ideas to name** (moved off the student page): - This is a **difficulty curve**: how a game gets harder over time. Too flat is boring; too steep is unfair. Teacher: Build 2: ask why the speed is set in the create event and not in an every-tick event. Teacher: Build 3: ask what each of the two conditions in the score event does on its own. -->

---

## Why it matters

> A runner is one button and one rule: jump or crash. What makes it a game is how it gets harder, and getting that curve right is a design job, not a coding one.

<!-- Speaker note: **The game:** press Space to jump the blocks. Your score goes up while you last; blocks come faster as you go. Use plain shapes for the art. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/construct-games/endless-runner/?full=step-1#step-1](https://tutorials.learningwaypoints.com/code/construct-games/endless-runner/?full=step-1#step-1)

<!-- Speaker note: <!-- UNCHECKED in the editor: every Build step on this page (menu and property names, Default controls, Simulate control, layout size, Platform property names). - -> 1. Start a **new project** called *Endless runner* and save it (**Menu › Project › Save as**). Make the layout the **same size as the window**. 2. Add a Sprite **Ground**: a flat rectangle along the bottom, as wide as the layout. Add **Solid**. 3. Add a Sprite **Player**: a tall rectangle on the ground, a third of the way in. Add **Platform**. **Test it:** the arrow keys run and jump. Next, the runner stays put and jumps only. 4. Select the Player and set the Platform behaviour's **Default controls** to **No**. 5. Add the **Keyboard** object to the project, then this event: | Condition | Actions | |---|---| | Keyboard: on Space pressed | Player: simulate Platform pressing Jump | **Test it:** Space jumps; the arrow keys do nothing. Students should be able to say: I made a new project with a Ground and a Player that jumps when I press Space, and saved the project file. -->

---

<span style="background:#dbeafe; color:#1a1a1a; border:1.5px solid #3b82f6; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">💬 Discussion</span>

## Predict

**Nib changes the jump event's condition from 'On Space pressed' to 'Space is down', then holds Space for three seconds. What happens?**

- The runner jumps once, then stays on the ground
- The runner floats in the air while Space is held
- The runner jumps again every time it lands, for as long as Space is held
- Nothing: Is down only works for arrow keys

<!-- Speaker note: What happens: It keeps jumping. 'Is down' is true on every tick that the key is held, so the jump is pressed again and again, and the Platform behaviour jumps whenever the runner is back on the ground. 'On Space pressed' is a trigger (the green arrow): it happens once, at the moment the key goes down. Take two or three predictions before anyone runs it. -->

<!-- Speaker note: Teacher: take a show of hands on 'jumps once'. Trying Nib's change settles it. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## What happened?

* It keeps jumping. 'Is down' is true on every tick that the key is held, so the jump is pressed again and again, and the Platform behaviour jumps whenever the runner is back on the ground. 'On Space pressed' is a trigger (the green arrow): it happens once, at the moment the key goes down.

<!-- Speaker note: Reveal after running. Ask who predicted it, and what made them think so. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/construct-games/endless-runner/?full=step-3#step-3](https://tutorials.learningwaypoints.com/code/construct-games/endless-runner/?full=step-3#step-3)

<!-- Speaker note: 6. Add global numbers **Speed** (300) and **SpawnEvery** (2). 7. Add a Sprite **Block** (32 × 32). Add **Bullet** and **Destroy Outside Layout**. Drag it off the layout. 8. Add this event: | Condition | Actions | |---|---| | System: every SpawnEvery seconds | System: create Block on layer 0 at X `LayoutWidth - 20`, Y `Ground.BBoxTop - 16` · Block: set angle to 180 · Block: set Bullet speed to `Speed` | **Test it:** blocks slide in along the ground. Nothing happens if you hit one yet. Students should be able to say: Blocks appear at the right on the ground every couple of seconds and slide left past the runner. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/construct-games/endless-runner/?full=step-4#step-4](https://tutorials.learningwaypoints.com/code/construct-games/endless-runner/?full=step-4#step-4)

<!-- Speaker note: 9. Add global numbers **Score** (0) and **Playing** (1). 10. Add a second layer called **HUD**, above the first, with a **Text** object called **Info** in a top corner. 11. Add these events, in this order: | Condition | Actions | |---|---| | System: every 0.1 seconds; System: Playing = 1 | System: add 1 to Score | | Player: on collision with Block | System: set Playing to 0 · Player: destroy | | System: every tick | Info: set text to `"Score: " & Score` | | System: Playing = 0 | Info: set text to `"Game over! Score: " & Score & ". Press Space to play again."` | | Keyboard: on Space pressed; System: Playing = 0 | System: reset global variables · System: restart layout | **Test it:** crash, then press Space. Students should be able to say: My score goes up while I'm alive; hitting a block ends the game; Space starts a new game with the score back at 0. I saved the project. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/construct-games/endless-runner/?full=step-5#step-5](https://tutorials.learningwaypoints.com/code/construct-games/endless-runner/?full=step-5#step-5)

<!-- Speaker note: 12. Add one more event: | Condition | Actions | |---|---| | System: every 5 seconds; System: Playing = 1 | System: set Speed to `min(700, Speed + 25)` · System: set SpawnEvery to `max(0.7, SpawnEvery - 0.1)` | **Test it:** after 30 seconds, blocks come faster and closer together. Students should be able to say: Every 5 seconds, new blocks come a bit faster and a bit closer together, and the game stays possible however long I last. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Which blocks?

**Speed has just gone up from 400 to 425. Three blocks are already sliding across the screen. What happens to them?**

- They stop until the next block is created
- They keep their old speed until they leave
- Only the block nearest the runner speeds up
- They all speed up to 425 straight away

* Answer: They keep their old speed until they leave

<!-- Speaker note: A block's speed is set once, in the create event, and that action picks only the new block. Changing the Speed variable later doesn't touch blocks that already exist. The curve shows up in the blocks that come next. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Find Nib's mistake

**Nib's runner was fine for the first minute. Then blocks poured out on top of each other, and nobody could jump them. Click the line where Nib first goes wrong.**

```
 1  Nib wants the game to get harder as it goes.
 2  Event: System: every 5 seconds → System: set SpawnEvery to SpawnEvery - 0.2
 3  Event: System: every 5 seconds → System: set Speed to min(700, Speed + 25)
 4  Event: System: every SpawnEvery seconds → System: create Block at the right, on the ground
 5  Nib plays: fine for a minute, then blocks pour out on top of each other.
```

* Answer: line 2

<!-- Speaker note: Line 2: SpawnEvery goes down by 0.2 every 5 seconds with nothing to stop it. After 50 seconds it reaches 0, so 'every SpawnEvery seconds' makes a block on every tick. A floor fixes it: max(0.7, SpawnEvery - 0.2). -->

<style scoped>pre, marp-pre { font-size: 0.85em; line-height: 1.25; }</style>

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Tune the feel

1. Change the Player's Platform **Jump strength** or **Gravity**. Predict first, then test.
2. Change one number in the curve. Aim for a new player to last about 30 seconds.

<!-- Speaker note: What this step is for: Changing Platform properties and the curve's numbers, and predicting first, turns tuning into a design decision. For students who need more support: Print the finished event table for students who need it, and have them build one row at a time, ticking it off. For the curve, give them the numbers to try and ask only which version felt fairer. For early finishers: Add a second kind of block, high up, that the runner must stay under (or duck under with a second key). Use one Block object with a Kind instance variable, as in Dodge and catch. How many events did it cost? The hard part, on purpose: The first build from scratch for students who didn't do Dodge and catch: menus have to be found without the guide's screenshots, so the 'why' lines are the support. The idea students get wrong is that changing Speed changes blocks already moving; Investigate settles it. Tuning the curve is the design half: students tend to make it either flat or impossible. When students get stuck: The runner falls through the ground. Ask: What tells the Platform behaviour that the ground is something to stand on? Fix: Give the Ground the Solid behaviour. / The runner still walks with the arrow keys, or jumps on the up arrow. Ask: Which property lets the Platform behaviour read the keyboard by itself? Fix: Set Default controls to No on the Player's Platform behaviour. / Blocks go right, or float in the air. Ask: Which way do blocks face when they're created, and where is Y? Fix: Set the angle to 180 in the create event, and check Y is Ground.BBoxTop - 16 for a 32 px block. / No blocks ever appear. Ask: Where does each new block start, and what does Destroy Outside Layout do to it? Fix: Create at X LayoutWidth - 20, inside the layout, not past its right edge. / The new game starts with Game over, or the old score. Ask: What does Restart layout put back, and what doesn't it? Fix: Add System: reset global variables before restart layout. -->

<!-- Speaker note: Teacher: ask students to say their prediction out loud before they change Jump strength or Gravity. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Make it yours

Change one thing and test it: tall blocks, a block in the air to stay under, a best score, or your own art.

Save your project. Broken, or did a different quick game? Start part 2 from [endless-runner-part-1.c3p](endless-runner-part-1.c3p).

<!-- Speaker note: What this step is for: One change of their own, with the event count in view, is the first taste of designing within limits. -->

<!-- Speaker note: Teacher: ask each student to say what their change does for the player, not just what they changed. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Exit ticket

**Your runner game gets impossible after two minutes. What would you check, and how would you fix it?**

* Check the variables the curve changes (how often blocks come and how fast). Something has no limit. Add a floor with max() (for example, max(0.7, SpawnEvery - 0.1)) or a cap with min().

<!-- Speaker note: Students answer on paper or a mini whiteboard before the reveal. Anyone who cannot answer needs the main idea again next lesson. Where this leads: Part 2 (planned): a platformer adventure with tilemaps, solid tiles, a player hitbox, animations and levels as chapters. Other quick games: Dodge and catch, Top-down shooter, Rhythm game. Then Your own game. -->
