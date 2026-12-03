---
marp: true
theme: default
html: true
---

# Dodge and catch, part 1

Construct games · Quick games (do at least one)

<!-- Speaker note: Students build Dodge and catch from scratch with plain shapes: a player sliding left and right, fallers created on a timer at random along the top, one Faller object with a Kind instance variable and two frames for good and bad, a collision event whose sub-event and Else decide by the touched faller's Kind, a HUD layer, game over and restart, then a speed-up. New ideas: creating on a timer (Every X seconds), creating an object picks it, and Wait delays only the actions after it. Three checks: Wait doesn't freeze the game, the sub-event sees only the touched faller, and Nib's Every tick + Wait timer. Ends with the finished part 1, which becomes the starter file for part 2. About 100 minutes (Two lessons. Lesson 1: Build 1 10 min · Build 2 25 min · Predict 3 min · Build 3 15 min. Lesson 2: Investigate 8 min · Build 4 20 min · Modify 8 min · Make 15 min.). -->

---

## Today

- I can make objects appear on a timer and set up each new one as it's created.
- I can use one object type with an instance variable for different kinds of thing, and a sub-event to tell them apart.
- I can choose between Every X seconds and Wait.

<!-- Speaker note: Before class: **Not yet checked in the real editor (1 Dec 2026).** Build the whole game from this page before class and check every step: the image editor and animation frames, the Directions property, that creating at Y 20 isn't destroyed by Destroy Outside Layout, that an off-layout Faller is destroyed at start and creating still works, Reset global variables and Restart layout, and the event and layer count (expected 9 events, 2 layers). Then save it as **dodge-and-catch-part-1.c3p**: that's the starter file for part 2 and for students whose game is broken. Take two screenshots for this page: the running game, and the finished event sheet. Free edition: fits as a guest (9 events of 25, 2 layers of 2, no families, no effects). Art is plain shapes on purpose; students can draw their own. For nicer art, point students to Construct's built-in asset packs rather than putting pack art in starter files (whether the packs can be redistributed isn't stated). Assumes the Construct start (lessons 1–4). The game is our own; nothing is taken from Scirra's tutorials. Teacher: Build 2: ask what 'creating an object picks it' means for the three actions after create. Teacher: Build 4: ask why the game-over event comes after the every-tick text event. -->

---

## Why it matters

> Lots of good games are one clear rule and a choice: grab the reward or avoid the risk. Getting that loop right (move, score, lose, play again) is most of making a game.

<!-- Speaker note: **The game:** shapes fall from the top. Slide left and right. Catch a green one: +1 point. Touch a red one: lose a life. Three lives, then game over; press Space to play again. Fallers come a little faster as you go. You'll build it from scratch, using plain coloured shapes for the art. (You can swap in your own drawings at the end.) Everything fits the free edition: 9 events and 2 layers. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/construct-games/dodge-and-catch/?full=step-1#step-1](https://tutorials.learningwaypoints.com/code/construct-games/dodge-and-catch/?full=step-1#step-1)

<!-- Speaker note: <!-- UNCHECKED in the editor: every Build step on this page (menu and property names, the image editor, Directions setting, animation speed). - -> 1. In Construct, start a **new project** called *Dodge and catch*. Save it to your computer straight away (**Menu › Project › Save as**), and again at the end of each build. 2. Add a **Sprite** called **Player**. In the image editor, fill it with one colour and make it a wide, short rectangle. Put it near the bottom of the layout. *Why a plain shape:* you're making the rules now; art can come later. 3. Give the Player the **8 Direction** behaviour and set its **Directions** property to **Left & right**. *Why:* the player should only slide, not fly up the screen. Add **Bound to Layout** too, so it can't slide off the edge. Press **Preview**: the arrow keys slide the player. No events yet: that's the behaviour. Students should be able to say: I made a new project, a Player that slides left and right along the bottom, and saved the project file. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/construct-games/dodge-and-catch/?full=step-2#step-2](https://tutorials.learningwaypoints.com/code/construct-games/dodge-and-catch/?full=step-2#step-2)

<!-- Speaker note: 4. Add a Sprite called **Faller**: a small circle. Give it **two animation frames**: frame 0 green, frame 1 red. Set the animation's **Speed** to 0. *Why speed 0:* otherwise it flickers between the two colours; you'll choose the frame with an event. 5. Give Faller an **instance variable** called **Kind**, a text, starting as `good`. *Why an instance variable:* every faller needs to know for itself whether it's good or bad. 6. Give Faller the **Bullet** behaviour (speed about 150) and **Destroy Outside Layout**. *Why Destroy Outside Layout:* fallers you miss would otherwise pile up below the screen forever. Then drag the Faller off the side of the layout, into the grey area: events will make every faller you play with, and this one is removed as soon as the game starts. 7. On the event sheet, add a global number **SpawnEvery** set to 1, then this event: | Condition | Actions | |---|---| | System: every SpawnEvery seconds | System: create Faller on layer 0 at X `random(LayoutWidth)`, Y `20` · Faller: set angle to 90 · Faller: set Kind to `choose("good", "good", "bad")` | *Why Y 20, not above the top:* Destroy Outside Layout would remove a faller that starts completely outside the layout. *Why set angle to 90:* Bullet moves things the way they face, and 90 degrees is straight down. *Why `choose`:* it picks one of the values at random, so about two in three are good. **Creating an object picks it.** The actions after *create Faller* apply only to the new faller, not every faller on screen. That's picking again: the start's big idea. 8. Add one more event, so bad fallers look bad: | Condition | Actions | |---|---| | Faller: Kind = `"bad"` | Faller: set animation frame to 1 | Press **Preview**. Green and red circles fall, about one a second. Students should be able to say: Fallers appear at random along the top every second and fall down; some are green and some are red. -->

---

<span style="background:#dbeafe; color:#1a1a1a; border:1.5px solid #3b82f6; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">💬 Discussion</span>

## Predict

**When you touch a red faller, you'll fade the player, Wait 0.5 seconds, then make the player solid again. What happens during that half-second?**

- The whole game freezes for half a second
- Nothing falls for half a second
- The player looks faded and everything else keeps going
- The player can't move for half a second

<!-- Speaker note: What happens: Only the player looks faded; fallers keep falling and you can keep moving. Wait delays just the actions after it in that event. The engine keeps checking the rest of the sheet every tick. Take two or three predictions before anyone runs it. -->

<!-- Speaker note: Teacher: take a show of hands on 'the whole game freezes'. Build 3 settles it. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## What happened?

* Only the player looks faded; fallers keep falling and you can keep moving. Wait delays just the actions after it in that event. The engine keeps checking the rest of the sheet every tick.

<!-- Speaker note: Reveal after running. Ask who predicted it, and what made them think so. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/construct-games/dodge-and-catch/?full=step-4#step-4](https://tutorials.learningwaypoints.com/code/construct-games/dodge-and-catch/?full=step-4#step-4)

<!-- Speaker note: 9. Add global numbers **Score** (0) and **Lives** (3). 10. Add this event with a sub-event and an Else: | Condition | Actions | |---|---| | Player: on collision with Faller | | | ↳ Faller: Kind = `"good"` | System: add 1 to Score · Faller: destroy | | ↳ Else | System: subtract 1 from Lives · Faller: destroy · Player: set opacity to 40 · System: wait 0.5 seconds · Player: set opacity to 100 | *Why the parent has no actions:* its job is to pick the faller you touched. The sub-event then asks about **that** faller's Kind. *Why destroy in both:* a caught faller should vanish either way. Press **Preview**. Was your prediction about Wait right? **Wait or Every X seconds?** *Every X seconds* is a condition: it makes an event happen again and again, on a timer. *Wait* is an action: it delays the actions after it in one event, once. Use Every for things that repeat; use Wait for "do this, then a moment later, that". Students should be able to say: Catching a green faller adds a point; touching a red one takes a life and the player flashes. I checked what Wait does while the player is faded. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Which faller?

**A green faller and a red faller are both on screen. The player touches the red one. The sub-event asks Faller: Kind = "good". Which faller does it look at?**

- Only the red one the player touched, so the Else runs
- Whichever faller was made first
- The green one, because it's good
- Both, so a point and a life change

* Answer: Only the red one the player touched, so the Else runs

<!-- Speaker note: On collision with Faller picks the faller that was touched: the red one. The sub-event checks only that faller, finds its Kind isn't good, so the Else runs and you lose a life. -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 25px; }</style>

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Find Nib's mistake

**Nib wanted one new faller a second. After a second, fallers pour in, about 60 a second. Click the line where Nib first goes wrong.**

```
 1  Nib wants one new faller every second.
 2  Event: System: every tick → System: wait 1 second
 3  (same event, next action) System: create Faller at a random X along the top
 4  Nib plays: nothing for a second, then fallers pour in, about 60 every second.
```

* Answer: line 2

<!-- Speaker note: Line 2: Every tick runs 60 times a second, and Wait doesn't pause that. Each tick starts its own 1-second wait, so a second later a faller is created on every tick. For something that repeats, use the condition Every 1 seconds. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/construct-games/dodge-and-catch/?full=step-6#step-6](https://tutorials.learningwaypoints.com/code/construct-games/dodge-and-catch/?full=step-6#step-6)

<!-- Speaker note: 11. Add a second layer called **HUD**, above the first. Add a **Text** object called **Info** on it, in a top corner. *Why a separate layer:* the text stays on top of everything. That's your second and last layer in the free edition. 12. Add these events, in this order: | Condition | Actions | |---|---| | System: every tick | Info: set text to `"Score: " & Score & " Lives: " & Lives` | | System: Lives ≤ 0 | Player: destroy · Info: set text to `"Game over! Score: " & Score & ". Press Space to play again."` | | Keyboard: on Space pressed; System: Lives ≤ 0 | System: reset global variables · System: restart layout | *Why this order:* the sheet runs top to bottom every tick, so when the game is over, the game-over text is set last and is the one you see. *Why reset global variables:* restarting the layout puts the objects back, but global variables keep their values, so the next game would start with 0 lives. (Add the **Keyboard** object to the project first.) Play a whole game, lose, and press Space. Students should be able to say: The score and lives show on a HUD layer; at 0 lives the game ends, and Space starts a new game with the score back at 0. I saved the project. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Faster and faster

Add one more event:

| Condition | Actions |
|---|---|
| System: every 10 seconds | System: set SpawnEvery to `max(0.3, SpawnEvery - 0.1)` |

*Why `max`:* it gives the bigger of the two numbers, so SpawnEvery never drops below 0.3 and the game stays possible. Before you play, work out how long until fallers come every 0.3 seconds. Then play and see.

<!-- Speaker note: What this step is for: Changing one variable over time turns a toy into a game with a difficulty curve. For students who need more support: Print the finished event table for students who need it, and have them build one row at a time, ticking it off. For early finishers: Add a third kind: a gold faller worth 3 points, rarer than the others. What do you change in choose(), the frames and the sub-events? How many events did it cost? The hard part, on purpose: The first build from scratch, with no guide's screenshots. Students who followed the guide closely now have to find menus themselves; the 'why' lines are the support. The other trap is Wait: students who've used a 'pause' block elsewhere expect it to freeze everything. When students get stuck: Fallers go sideways or up. Ask: Which way do fallers face when they're created? Fix: Bullet moves the way the object faces. Check the create event sets the angle to 90. / Every faller turns red. Ask: Which event sets frame 1, and what does it pick? Fix: It needs the condition Faller: Kind = "bad". Without it, every faller is picked. / The new game starts with 0 lives, or the old score. Ask: What does Restart layout put back, and what doesn't it? Fix: Add System: reset global variables before restart layout. / Fallers flicker between green and red. Ask: What's the animation speed? Fix: Set the Faller's animation speed to 0. -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 27px; }</style>

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Make it yours

Change something about the game and say what it changes for the player: faster falling, a rarer bad faller, a bonus faller worth 3 points (a third Kind and a third frame), or your own drawings instead of shapes. Count your events: you should be at 9, so you have room.

Keep your project file. **Part 2** puts this game inside a story, and your teacher has a starter file of the finished part 1 if yours is broken or you built a different quick game.

<!-- Speaker note: What this step is for: One change of their own, with the event count in view, is the first taste of designing within limits. -->

<!-- Speaker note: Teacher: ask each student to say what their change does for the player, not just what they changed. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Exit ticket

**You want a new enemy every 2 seconds. Do you use Every 2 seconds or Wait 2 seconds, and why?**

* Every 2 seconds: it's a condition that makes the event happen again and again on a timer. Wait only delays the actions after it in one event, once.

<!-- Speaker note: Students answer on paper or a mini whiteboard before the reveal. Anyone who cannot answer needs the main idea again next lesson. Where this leads: Part 2 (planned): a visual novel where this game is a scene, and the story branches on the player's choices and the score together. Other quick games: Endless runner, Top-down shooter, Rhythm game. Then Your own game. -->
