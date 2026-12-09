---
marp: true
theme: default
html: true
---

# Picking

Construct start · Spell Caster

<!-- Speaker note: Students finish the guide's More game logic page: clicking casts a spell, a spell destroys the goblin it hits, goblins start in random directions and turn back toward the player when they leave the layout. The page names the idea first (many copies of one thing; a condition picks instances and the actions apply only to those) and checks it three times: one goblin destroyed per hit, every goblin turned when nothing picked them, only the outside goblins turned back. About 55 minutes (Predict 3 min · Build 1 8 min · Build 2 12 min · Build 3 12 min · Investigate 8 min · Make 10 min). -->

---

## Today

- I can make a spell appear from the player with Spawn.
- I can say which instances an event's actions will affect.
- I can explain why an action with no picking condition affects every instance.

<!-- Speaker note: Before class: **Not yet checked in the real editor (1 Dec 2026).** Run through the guide's page 5 and check the event tables on this page match it (which object spawns the spark flash, the order of actions, whether On start of layout is how the guide sets random directions). Adjust the tables if the guide differs. Event count after this lesson: about 5. Teacher: Build 2: hit one goblin in a crowd, on the projector, and ask who decided which goblin. -->

---

## Why it matters

> Most games have many copies of the same thing: enemies, coins, bullets. The trick is saying which ones a rule is about, without writing a rule for each.

<!-- Speaker note: Open your Spell Caster project from last lesson. Your game has several goblins, and soon it will have lots of spells. They're **many copies of one thing**: instances of one object type. When you write an event about *Goblin*, which goblins does it mean? Construct's answer is **picking**: - A condition **picks** the instances it's true for. *Spell on collision with Goblin* picks the goblin that was hit. - The actions in that event apply **only to the picked instances**. -->

---

<span style="background:#dbeafe; color:#1a1a1a; border:1.5px solid #3b82f6; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">💬 Discussion</span>

## Predict

**Five goblins are on screen. You'll add the event Spell on collision with Goblin → Goblin: destroy. A spell hits one goblin. How many goblins disappear?**

- None, because the action doesn't say which goblin
- All five
- The one nearest the player
- Only the one the spell hit

<!-- Speaker note: What happens: Only the one that was hit. The condition picked it, so Goblin: destroy applies just to that goblin. Take two or three predictions before anyone runs it. -->

<!-- Speaker note: Teacher: many say all five, from experience with code that loops over everything. Leave it to Build 2. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## What happened?

* Only the one that was hit. The condition picked it, so Goblin: destroy applies just to that goblin.

<!-- Speaker note: Reveal after running. Ask who predicted it, and what made them think so. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/construct-start/picking/?full=step-2#step-2](https://tutorials.learningwaypoints.com/code/construct-start/picking/?full=step-2#step-2)

<!-- Speaker note: <!-- UNCHECKED in the editor: the guide's page 5 steps, in the order below; event wording as Construct shows it. - -> Follow the guide's **[More game logic](https://www.construct.net/en/tutorials/beginners-guide-construct-1/page-5)** page. First: - **Mouse › On left button clicked → Player › Spawn another object: Spell.** *Why spawn from the player:* the new spell is a new instance, created where the player is and facing the way the player faces, so its Bullet behaviour flies it toward the mouse. Press **Preview** and click. The spells fly, but pass straight through goblins. Students should be able to say: I followed the first part of the guide's More game logic page: clicking now casts a spell from the player. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/construct-start/picking/?full=step-3#step-3](https://tutorials.learningwaypoints.com/code/construct-start/picking/?full=step-3#step-3)

<!-- Speaker note: Carry on with the guide: a spell that hits a goblin destroys it, makes a spark flash, and is destroyed itself. | Condition | Actions | |---|---| | Spell: on collision with Goblin | Spell: spawn SparkFlash · Goblin: destroy · Spell: destroy | *Why the spell is destroyed too:* otherwise it carries on through the goblin and hits the next one. Press **Preview** and hit one goblin in a crowd. Was your prediction right? The condition picked one spell and one goblin, and every action in that row applied only to them. Students should be able to say: I added the event for a spell hitting a goblin, played it, and checked how many goblins disappear per hit. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/construct-start/picking/?full=step-4#step-4](https://tutorials.learningwaypoints.com/code/construct-start/picking/?full=step-4#step-4)

<!-- Speaker note: Finish the page. You'll add two events: | Condition | Actions | |---|---| | System: on start of layout | Goblin: set angle to random(360) | | Goblin: is outside layout | Goblin: set angle toward Player | *Why random:* so the goblins don't all march off the same way. *Why toward the player:* the goblins' Bullet behaviour keeps them moving forwards, so turning them back at the edge keeps them in the game. Press **Preview**. The goblins scatter, wander off the edge, and come back for you. Save your project. Students should be able to say: I finished the More game logic page: goblins start in random directions and turn back toward the player when they leave the layout. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## When nothing picks

**On start of layout → Goblin: set angle to random(360). No condition mentions Goblin. Which goblins turn, and which way?**

- None, because no condition picked a goblin
- Only the first goblin
- Every goblin, all to the same random angle
- Every goblin, each to its own random angle

* Answer: Every goblin, each to its own random angle

<!-- Speaker note: When no condition has picked any goblins, an action about Goblin applies to all of them. It runs once for each goblin, so random(360) is worked out again for each one. -->

<!-- Speaker note: Teacher: for the start-of-layout question, ask why the goblins head off in different directions if it's one action. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## This tick

**On one tick, goblin A is in the middle of the layout, goblin B is just past the right edge, and goblin C is past the top edge. Which goblins does Goblin: is outside layout → set angle toward Player turn?**

- B and C
- A only
- All three
- Only B, the first one found

* Answer: B and C

<!-- Speaker note: The condition picks every goblin it's true for: B and C. The action applies only to those two; A keeps going the way it was. -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 25px; }</style>

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Make: one change of your own

Ideas: make a hit goblin spawn **two** spark flashes, make goblins turn back toward the **mouse** instead of the player, or make spells faster (that's a behaviour property, not an event). Before you press Preview, say which goblins or spells your change will affect.

<!-- Speaker note: What this step is for: Changing an event's action and predicting which instances it touches puts picking to use. For students who need more support: Draw five goblins on the board. For each event, circle the ones it picks. For early finishers: Make goblins that are outside the layout turn toward the mouse, and goblins inside it speed up slightly every second. Which events pick which goblins? The hard part, on purpose: Picking is invisible: nothing on the event sheet shows which goblins were picked. Have students say aloud which goblins each event touches before they press Preview. When students get stuck: Spells appear but go the wrong way. Ask: Which way is the player facing when you click? Fix: The spell takes the player's angle. Check the Every tick event from lesson 2 is still there. / All goblins disappear when one is hit. Ask: Read me the condition on that event. Fix: The destroy action is probably in an event without the collision condition (such as Every tick). Move it into the Spell on collision with Goblin event. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Exit ticket

**Spell on collision with Goblin → Goblin: destroy. Why doesn't every goblin disappear?**

* The condition picks only the goblin the spell hit, and the action applies only to the picked goblin.

<!-- Speaker note: Students answer on paper or a mini whiteboard before the reveal. Anyone who cannot answer needs the main idea again next lesson. Where this leads: Next: Variables and sub-events, the guide's last four pages plus a sub-event and Else of our own. -->
