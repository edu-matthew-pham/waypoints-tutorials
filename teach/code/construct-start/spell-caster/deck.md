---
marp: true
theme: default
html: true
---

# Spell Caster

Construct start · Spell Caster

<!-- Speaker note: Students build all of Spell Caster with Scirra's Beginner's guide (pages 1–9), then answer four checks on this page and add one thing the guide doesn't teach: the health check moved into a sub-event of the hit event, with an Else that fades a hurt goblin. The student page is steps only; the ideas, the reasons and what to say are here. About 150 minutes (About two or three lessons. Lesson 1: Part 1 (guide pages 1–5). Lesson 2: Part 2 (pages 6–9) and the first check. Lesson 3 (or end of lesson 2): the extra step, the second check, Make it yours. Students who already know Construct can go faster; pace is your call.). -->

---

## Today

- I can build a game from objects, behaviours and events.
- I can explain that the event sheet is checked many times a second, and which instances a condition picks.
- I can put an if inside an if with a sub-event, and add an Else.

<!-- Speaker note: Before class: **Not yet checked in the real editor (13 Dec 2026).** Build Spell Caster from the guide, then the extra step. Check: that page 6 adds a separate *Goblin health ≤ 0* event (the extra step moves its actions); the S and X shortcuts for sub-event and Else; that Set opacity takes 0 to 100; and the final event and layer count (about 10–11 events, 2 layers). Take a screenshot of the finished sheet for the page (credit: Spell Caster, from Scirra's Beginner's guide to Construct 3, CC BY 4.0). **Why the guide, not our own walkthrough (13 Dec 2026):** Scirra's guide is clear and has screenshots; this page adds only what it doesn't: a few checks at the points students get wrong, and the sub-event. The in-editor guided tour builds the same game in one go; the written guide splits across lessons more easily. **Ideas to name as you go** (the student page doesn't explain them): - **Objects and instances:** Goblin is one object type; each goblin on the layout is an instance. - **Behaviours move things without events** (8 Direction, Bullet). Adding an event to move the player as well makes it drift (`move-needs-event`). - **The sheet runs every tick**, about 60 times a second, not once like a script (`sheet-runs-once`). Triggers (green arrow) happen once at the moment; other conditions are true every tick they hold (`overlap-fires-once`). - **Picking:** a condition picks the instances it's true for, and actions apply only to those; with nothing picked, an action applies to all (`action-hits-all`). - **Variables:** an instance variable belongs to each copy (every goblin's own health); a global variable to the whole game (Score) (`instance-var-shared`). - **Sub-events and Else:** an if inside an if, checked only for what the parent picked; Else runs when the event above was false (`sub-event-independent`). Actions on the parent always run (`action-outside-subevent`). Seats: paid seats remove the limits. In the free edition as a guest, Spell Caster fits (25 events, 2 layers). Teacher: Part 1: before students start, ask what they think will make the player move. Come back to it after page 3. Teacher: Check 1: ask who said 1 life. That's the belief that a condition happens once. Teacher: Extra step: draw the parent and sub-event as nested boxes on the board first. Teacher: Check 2: for Nib's bug, ask what the parent's actions wait for. (Nothing.) -->

---

## Why it matters

> A whole game, start to finish, from objects, behaviours and an event sheet.

<!-- Speaker note: You'll build **Spell Caster** with Scirra's [Beginner's guide to Construct](https://www.construct.net/en/tutorials/beginners-guide-construct-1), then come back here for the checks and one extra step. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/construct-start/spell-caster/?full=step-1#step-1](https://tutorials.learningwaypoints.com/code/construct-start/spell-caster/?full=step-1#step-1)

<!-- Speaker note: 1. Open the [Beginner's guide](https://www.construct.net/en/tutorials/beginners-guide-construct-1) and the [Construct editor](https://editor.construct.net) side by side. 2. Follow pages 1 to 5, from *Getting started* to *More game logic*. 3. Save your project (**Menu › Project › Save as**). **Test it:** you move with the arrow keys, the player faces the mouse, clicking fires spells, and goblins wander and vanish when hit. Students should be able to say: I followed pages 1–5 of the guide and saved my project. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/construct-start/spell-caster/?full=step-2#step-2](https://tutorials.learningwaypoints.com/code/construct-start/spell-caster/?full=step-2#step-2)

<!-- Speaker note: 1. Follow [pages 6 to 9](https://www.construct.net/en/tutorials/beginners-guide-construct-1/page-6), from *Using instance variables* to *Finishing touches*. 2. Save. **Test it:** goblins take several hits, the score shows in a corner, and the game ends when a goblin touches you. Students should be able to say: I followed pages 6–9 of the guide and saved my project. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Every tick

**Nib writes this event: Goblin is overlapping Player → subtract 1 from Lives. A goblin touches the player for 2 seconds. About how many lives are lost?**

- About 120
- 1
- 2
- None

* Answer: About 120

<!-- Speaker note: The sheet is checked about 60 times a second. Is overlapping is true on every one of those ticks, so 2 seconds is about 120 lives. For once per touch, use On collision with another object. -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 27px; }</style>

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Which goblin?

**Five goblins are on screen. Spell on collision with Goblin → Goblin: destroy. A spell hits one goblin. How many goblins disappear?**

- All five
- Only the one that was hit
- The nearest one
- None

* Answer: Only the one that was hit

<!-- Speaker note: The condition picks the goblin that was hit, so the action applies only to that one. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/construct-start/spell-caster/?full=step-4#step-4](https://tutorials.learningwaypoints.com/code/construct-start/spell-caster/?full=step-4#step-4)

<!-- Speaker note: <!-- UNCHECKED in the editor: Add sub-event and Add Else menu names and shortcuts (S, X); dragging actions between events; Set opacity. - -> 1. Select the **Spell: on collision with Goblin** event and press **S** (add sub-event). Condition: **Goblin › Compare instance variable: health ≤ 0**. 2. Drag the actions from the guide's *health ≤ 0* event into the new sub-event. Delete the old event. 3. Select the sub-event and press **X** (add Else). Action: **Goblin › Set opacity** to `Goblin.health * 20`. | Condition | Actions | |---|---| | Spell: on collision with Goblin | Spell: spawn SparkFlash · Goblin: subtract 1 from health · Spell: destroy | | ↳ Goblin: health ≤ 0 | Goblin: destroy · System: add 1 to Score | | ↳ Else | Goblin: set opacity to Goblin.health × 20 | **Test it:** a goblin fades a little with each hit and vanishes on the fifth. Students should be able to say: I moved the health check into a sub-event, added an Else that fades a hurt goblin, and tested it. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Find Nib's mistake

**Every goblin Nib hits vanishes straight away. Click the line where Nib first goes wrong.**

```
 1  Spell: on collision with Goblin → Goblin: subtract 1 from health · Spell: destroy
 2  (same event, one more action) Goblin: destroy
 3    ↳ sub-event: Goblin: health ≤ 0 → System: add 1 to Score
 4    ↳ Else → Goblin: set opacity to Goblin.health × 20
```

* Answer: line 2

<!-- Speaker note: Line 2: Goblin: destroy is on the parent, so it runs on every hit. Move it into the health ≤ 0 sub-event. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Which goblins fade?

**Goblins have health 5, 3 and 1. A spell hits the one with 3. Which goblins does the Else fade?**

- Only the one that was hit
- The one with health 1
- The two that weren't hit
- All three

* Answer: Only the one that was hit

<!-- Speaker note: A sub-event and its Else run only for what the parent picked: the goblin that was hit. Its health is now 2, so it fades to 40. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Make it yours

Change one thing: goblin speed, how many hits they take, how often they appear, or the art. Save your finished project.

<!-- Speaker note: What this step is for: One change of their own on a finished game. For students who need more support: Print the finished event table so students can compare row by row. Pair a student who's stuck with one who's a page ahead. For early finishers: Give goblins a speed instance variable with a random start, and use a sub-event so a hit goblin also slows down. How many events did that cost? The hard part, on purpose: Following the guide is easy; understanding it isn't. Students copy events without knowing why they work. The checks are where you find out, so stop the class at each one and talk it through. The sub-event step is the one part not in the guide, so slow down there. When students get stuck: The player drifts on its own. Ask: What already moves the player? Is there also an event that moves it? Fix: Delete the extra movement event; the 8 Direction behaviour does it. / Every goblin disappears on the first hit. Ask: Which event is Goblin: destroy in? Fix: It's on the parent. Drag it into the health ≤ 0 sub-event. / Goblins never disappear after the extra step. Ask: Is the sub-event indented under the collision event, and is its condition ≤ 0? Fix: A row that isn't indented is a separate event. Attach it to the parent. / The score moves off screen. Ask: Which layer is the Text on? Fix: Put it on the HUD layer and check the layer's parallax is 0, 0, as the guide says. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Exit ticket

**Why is a goblin's health an instance variable but the score a global variable?**

* Each goblin needs its own health, so it's on each instance. There's one score for the whole game, so it's global.

<!-- Speaker note: Students answer on paper or a mini whiteboard before the reveal. Anyone who cannot answer needs the main idea again next lesson. Where this leads: Next: one quick game in Construct games (Dodge and catch or the Endless runner), then your own game. The full Foundations lessons in the library go deeper on each idea. -->
