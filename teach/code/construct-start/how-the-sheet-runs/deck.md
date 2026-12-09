---
marp: true
theme: default
html: true
---

# How the sheet runs

Construct start · Spell Caster

<!-- Speaker note: Students write Spell Caster's first event from the guide's Your first event block page (Every tick: set the player's angle toward the mouse). The page names the event as an if → do rule, then checks two ideas: the engine checks the whole sheet every tick (about 60 times a second), and triggers (green arrow) fire once at the moment. Swapping Every tick for On left button clicked makes the difference visible; a question on Is overlapping checks students can apply it. About 50 minutes (Predict 3 min · Build 15 min · Modify 15 min · Investigate 7 min · spare 10 min (catch-up from lesson 1)). -->

---

## Today

- I can add an event with a condition and an action in Construct.
- I can explain why an Every tick event keeps happening.
- I can tell a trigger (green arrow) from a condition that's checked every tick.

<!-- Speaker note: Before class: **Not yet checked in the real editor (1 Dec 2026).** Run through the guide's page 4 and the condition swap: check where the Mouse object gets added, and that Replace condition is on the right-click menu. Students open last lesson's saved project file. Anyone without one can rebuild pages 1–3 quickly from the guide (about 15 minutes), or pair up. Event count after this lesson: 1. Teacher: Build: ask which side of the row is the if and which is the do. -->

---

## Why it matters

> A game isn't a list of steps that runs once. It's a set of rules the engine keeps checking, many times a second, for as long as the game runs.

<!-- Speaker note: Open your Spell Caster project from last lesson (**Menu › Project › Open**, then the file you saved). So far the engine moves things for you with behaviours. Now you'll write your first **event**, on the **event sheet**. **An event is an if → do rule.** You may have met this as an *if* in another tool. On the left is the **condition**, a yes-or-no question ("is the mouse button being clicked?"). On the right are the **actions**: what to do when the answer is yes. In Construct it looks like a row: | Condition (if…) | Actions (…do this) | |---|---| | Every tick | Player: set angle toward the mouse | -->

---

<span style="background:#dbeafe; color:#1a1a1a; border:1.5px solid #3b82f6; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">💬 Discussion</span>

## Predict

**The game starts with the mouse in the top-left corner. Then you move the mouse round the player. With the event above, what does the player do?**

- Keeps turning to face the mouse wherever it goes
- Turns to face the top-left corner once, at the start, then stops
- Nothing until you press a key
- Turns only when you click

<!-- Speaker note: What happens: It keeps turning to follow the mouse. The engine checks the event sheet again on every tick, about 60 times a second, and Every tick is true every time, so the action runs again and again. Take two or three predictions before anyone runs it. -->

<!-- Speaker note: Teacher: take a show of hands. Many choose 'turns once at the start'. That's the idea to change. -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 28px; }</style>

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## What happened?

* It keeps turning to follow the mouse. The engine checks the event sheet again on every tick, about 60 times a second, and Every tick is true every time, so the action runs again and again.

<!-- Speaker note: Reveal after running. Ask who predicted it, and what made them think so. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/construct-start/how-the-sheet-runs/?full=step-2#step-2](https://tutorials.learningwaypoints.com/code/construct-start/how-the-sheet-runs/?full=step-2#step-2)

<!-- Speaker note: <!-- UNCHECKED in the editor: the guide's page 4 steps; the condition-swap steps in Modify. - -> Follow the guide's **[Your first event block](https://www.construct.net/en/tutorials/beginners-guide-construct-1/page-4)** page. You'll: 1. Switch to the **Event sheet 1** tab. *Why:* the layout is where things are; the event sheet is where the rules are. 2. Add an event with the condition **System › Every tick**. *Why:* System holds the conditions that aren't about one object, such as time. 3. Add the action **Player › Set angle toward position**, with the mouse's X and Y. *Why:* the player should face where you're aiming. Press **Preview** and move the mouse round. Was your prediction right? **Why it keeps working.** The engine doesn't run your sheet once from top to bottom like a list of instructions. It checks every event, top to bottom, on every **tick**: about 60 times a second. *Every tick* is true every time it's checked, so the player is turned again 60 times a second. Students should be able to say: I followed the guide's Your first event block page, pressed Preview, and watched the player follow the mouse. I saved my project. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Change one thing and see



- **Predict the swap:** 
- **Try it, then change it back:** To replace a condition, double-click it on the event sheet, or right-click it and choose **Replace condition**. Add a **Mouse** object to the project first if t

<!-- Speaker note: What this step is for: Swapping Every tick for a trigger and watching the difference shows the two kinds of condition: true every tick, or once at the moment. For students who need more support: Keep the event table on the board: condition left, actions right, with 'if' and 'do' written above. For early finishers: Add a second action to the Every tick event that makes something else follow the mouse every tick. Then predict: what would change if it were a trigger instead? The hard part, on purpose: The build is short, so the hard part is the idea: many students think the sheet runs once, top to bottom, like a script. The Modify swap is where it lands; don't let them skip predicting it. When students get stuck: Set angle toward position doesn't offer Mouse.X. Ask: Is there a Mouse object in the project? Fix: Double-click the layout and add the Mouse object; then type Mouse.X and Mouse.Y. / A student's player stopped following the mouse after the Modify step. Ask: What's the condition now? Fix: Change it back to System › Every tick. -->

<!-- Speaker note: Teacher: before they swap, ask what a click is: a moment, or something that lasts? -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Touching, every tick

**Nib writes this event: Goblin is overlapping Player → subtract 1 from Lives. A goblin walks into the player and stays touching for 2 seconds. Roughly how many lives does the player lose?**

- 1
- None, because overlapping isn't a trigger
- 2
- About 120

* Answer: About 120

<!-- Speaker note: Is overlapping has no green arrow: it's true on every tick the two touch. At about 60 ticks a second, 2 seconds is about 120 ticks, so about 120 lives. For once per touch, use the trigger On collision with another object. What this step is for: Applying the every-tick idea to a condition that sounds like a moment catches the most common trap: Is overlapping is not a trigger. -->

<!-- Speaker note: Teacher: ask how many ticks there are in 2 seconds. -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 27px; }</style>

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Exit ticket

**Why does an event with the condition Every tick keep running for the whole game?**

* The engine checks the whole event sheet on every tick, about 60 times a second, and Every tick is true each time, so its actions run every tick.

<!-- Speaker note: Students answer on paper or a mini whiteboard before the reveal. Anyone who cannot answer needs the main idea again next lesson. Where this leads: Next: Picking, the guide's More game logic page: spells, collisions and goblins that turn back. Spawning and timers come back in the quick games. -->
