---
marp: true
theme: default
html: true
---

# A first game

Construct start · Spell Caster

<!-- Speaker note: Students start Spell Caster by following the first three pages of Scirra's Beginner's guide to Construct 3 (Getting started, Adding objects, Adding behaviors). By the end the player moves and goblins walk with an empty event sheet. The page names the ideas first (objects on a layout, behaviours, events to come), then checks the two common slips: one object type with many instances, and adding an event for movement a behaviour already does. About 60 minutes (Predict 3 min · Build 1 15 min · Build 2 20 min · Investigate 8 min · Modify 10 min). -->

---

## Today

- I can add objects to a layout and give them behaviours in Construct.
- I can explain why the player moves with no events.
- I can tell an object type from its instances.

<!-- Speaker note: Before class: **Not yet checked in the real editor (1 Dec 2026).** The guide's page names and order were checked against the live guide by search; the steps on this page have not been followed click by click. Before class, run through Build 1, Build 2 and the Modify step, and check: the behaviour list the guide gives each object, that changing one goblin's Bullet speed in the Properties panel changes only that instance, and that dragging a box selects every goblin. Try Construct first on a student laptop: open editor.construct.net. Construct needs WebGL (graphics support in the browser); without it the editor loads but can't open any layout views. Locked-down or old laptops are the usual cause; try another or an updated browser. The free edition is enough, with no sign-in: guests get 25 events and 2 layers. Spell Caster ends the Construct start at about 11 events and 2 layers (count them in lesson 4). Students must save the project file to their device each lesson (Menu › Project › Save as), because Construct keeps nothing for a guest; they open the same file next lesson. The guide is by Scirra, licensed CC BY 4.0, and supplies its own pictures for the game. This lesson links to it and doesn't copy it. Construct's in-editor guided tour builds the whole game in one go, so it doesn't fit four lessons; students who did it can still answer these pages' checks. The Foundations lesson A first game in Construct (code/construct) uses the tour. Teacher: Build 1: ask why the sprites are renamed. (Events refer to objects by name.) Teacher: Build 2: after Preview, ask what moved the player, and why the goblins never come back. -->

---

## Why it matters

> Game engines like Construct let you make a working game in a few lessons, because the engine does the hard, repeated work. Your job is to say what should happen, and when.

<!-- Speaker note: **Construct 3** is a game engine that runs in your browser. People use it to make games, and to try out ideas for apps before anyone builds them for real. Over the next four lessons you'll build **Spell Caster**: you move a wizard, cast spells at goblins, and keep score. You'll follow Scirra's own [Beginner's guide to Construct 3](https://www.construct.net/en/tutorials/beginners-guide-construct-1), a stretch at a time. Scirra make Construct and keep the guide up to date with the editor, so its pictures match what you see. These pages wrap the guide: before each stretch they name the idea you're about to use, and after it they ask a few questions about what you built. This lesson covers the guide's first three pages. A Construct game is made of: - **Objects** on a **layout**. The layout is the game's world (one level or screen). Objects are the things in it: the player, a goblin, a spell, the background. - **Behaviours.** Give an object a behaviour and the engine looks after it for you, every moment. *8 Direction* moves an object with the arrow keys. *Bullet* flies it forward. - **Events**, rows that say *when* something happens and *what to do* then. You'll write your first one next lesson. -->

---

<span style="background:#dbeafe; color:#1a1a1a; border:1.5px solid #3b82f6; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">💬 Discussion</span>

## Predict

**By the end of this lesson your event sheet will be empty: no events at all. The player will have the 8 Direction behaviour. When you press Preview and use the arrow keys, what will happen?**

- Nothing, because no event uses the keys
- The player moves
- The goblins move instead
- The player moves only after you add an event for each key

<!-- Speaker note: What happens: The player moves. The 8 Direction behaviour moves it with the arrow keys every moment. No event is needed. Take two or three predictions before anyone runs it. -->

<!-- Speaker note: Teacher: most say nothing happens because no event uses the keys. Leave it open until they press Preview. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## What happened?

* The player moves. The 8 Direction behaviour moves it with the arrow keys every moment. No event is needed.

<!-- Speaker note: Reveal after running. Ask who predicted it, and what made them think so. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/construct-start/first-game/?full=step-2#step-2](https://tutorials.learningwaypoints.com/code/construct-start/first-game/?full=step-2#step-2)

<!-- Speaker note: Open Construct at [editor.construct.net](https://editor.construct.net). Nothing to install, and you don't need to sign in. If it offers a guided tour, you can skip it: we're using the written guide, a page at a time. <!-- UNCHECKED in the editor: page names and order checked against the live guide by search, 1 Dec 2026; not yet followed click by click. - -> Follow the guide from the start: 1. **[Getting started](https://www.construct.net/en/tutorials/beginners-guide-construct-1)**: make a new project, then a tiled background that covers the layout. *Why:* the layout is your game's world, and the background is just the first object on it. 2. **[Adding objects](https://www.construct.net/en/tutorials/beginners-guide-construct-1/page-2)**: lock the background, then add four sprites from the guide's pictures and rename them **Player**, **Goblin**, **Spell** and **SparkFlash**. *Why lock:* so you don't drag the background by accident. *Why rename:* events use these names, and "Sprite3" won't mean anything next week. **Save as you go.** Construct keeps nothing for you unless you sign in. Use **Menu › Project › Save as** and save the project file to your computer, then open the same file at the start of next lesson. Students should be able to say: I followed the guide's first two pages: a new project, a tiled background, and four sprites renamed Player, Goblin, Spell and SparkFlash. I saved my project to my computer. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/construct-start/first-game/?full=step-3#step-3](https://tutorials.learningwaypoints.com/code/construct-start/first-game/?full=step-3#step-3)

<!-- Speaker note: 3. **[Adding behaviors](https://www.construct.net/en/tutorials/beginners-guide-construct-1/page-3)**: give each object the behaviours the guide lists: *8 Direction* and *Bound to Layout* on the Player, *Bullet* on the Spell and the Goblin, and the rest as the guide says. *Why:* each behaviour is a job the engine does every moment, so you don't have to. 4. Still on that page, hold **Ctrl** and drag the Goblin to make more goblins. *Why:* every goblin is a copy of one object, so anything you set up for Goblin works for all of them. Press **Preview** (the play button) and try the arrow keys. Was your prediction right? Your event sheet is empty, and the player still moves: that's the 8 Direction behaviour. The goblins walk off forwards, because Bullet keeps them moving in the direction they face. (They wander off and never come back. You'll fix that in lesson 3.) Students should be able to say: I followed the guide's Adding behaviors page, made more goblins, pressed Preview, and checked what the arrow keys do with no events. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## One object, many copies

**You've made five goblins on the layout by Ctrl-dragging. How many Goblin entries are in the Project bar's list of objects?**

- One: Goblin is one object type with five instances
- Six: the original plus five copies
- Five: one for each goblin
- None: copies aren't objects

* Answer: One: Goblin is one object type with five instances

<!-- Speaker note: Goblin is one object type; each goblin on the layout is an instance of it. They share its behaviours, and an event about Goblin can apply to any of them. Each instance still has its own position and angle. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Find Nib's mistake

**Nib's player drifts forward on its own. Click the line where Nib first goes wrong.**

```
 1  Nib wants the player to move with the arrow keys.
 2  Nib gives the Player object the 8 Direction behaviour.
 3  Nib also adds an event: Every tick, move the Player forward 5 pixels.
 4  Nib plays the game, and the player drifts forward on its own, even with no key pressed.
```

* Answer: line 3

<!-- Speaker note: Line 3: the 8 Direction behaviour already moves the player with the arrow keys. Nib added an event that also moves it, every tick, whether a key is pressed or not. Delete that event. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Change one thing and see

<!-- UNCHECKED in the editor: Properties panel labels (Behaviors › Bullet › Speed; 8 Direction › Max speed). -->

Click one goblin. In the **Properties** panel, find its **Bullet** behaviour and its **Speed**. Before you change it, say what you expect: will every goblin change, or only the one you clicked? Then double the speed and press **Preview**.

Only the goblin you clicked speeds up. Every goblin has the Bullet behaviour, because it belongs to the Goblin object type, but each instance keeps its own settings, just as each has its own position. To change them all, select every goblin first (drag a box round them), then change the speed.

Now change one more thing of your own: the player's 8 Direction **Max speed**, the spell's speed, or the background picture. Save your project before you close the tab.

More on this: [A first game in Construct](../../construct/first-game/) builds the whole of Spell Caster in one lesson with Construct's guided tour, and asks more about behaviours and events.

<!-- Speaker note: What this step is for: Changing a behaviour's property shows where movement is controlled: on the object, not on the event sheet. For students who need more support: Pair students for the build: one reads the guide's step, one clicks, swapping each page. For early finishers: Make one goblin twice as fast and twice the size of the others without making a new object type. What does that tell you about instances? The hard part, on purpose: The guide is long and well illustrated, so fast builders click through without reading what each step is for. Stop the class after Build 1 and ask why the sprites were renamed; stop again after Preview and ask what moved the player. When students get stuck: The editor says it failed to initialise WebGL, or the layout is blank. Ask: Which browser are you using? Fix: Try an up-to-date Chrome or Edge, or another laptop. If none work, pair the student with someone whose laptop does. / A student's project is gone next lesson. Ask: Where did you save it? Fix: Guests' projects aren't kept by Construct. Rebuild from the guide (about 15 minutes for these pages) and save to the device with Save as. / A student thinks each goblin is a separate object. Ask: How many Goblins are in the Project bar? Fix: One object type, many instances. Click two goblins in turn and compare their Properties. -->

<!-- Speaker note: Teacher: insist on a prediction before they change the speed. -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 18px; }</style>

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Exit ticket

**In Spell Caster, the player moves with the arrow keys but the event sheet is empty. What's making it move?**

* The 8 Direction behaviour on the Player object. The engine moves it every moment; no event is needed.

<!-- Speaker note: Students answer on paper or a mini whiteboard before the reveal. Anyone who cannot answer needs the main idea again next lesson. Where this leads: Next: How the sheet runs, the guide's Your first event block, where students write their first event and meet Every tick and triggers. -->
