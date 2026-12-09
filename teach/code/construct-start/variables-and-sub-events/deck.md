---
marp: true
theme: default
html: true
---

# Variables and sub-events

Construct start · Spell Caster

<!-- Speaker note: Students finish Spell Caster with the guide's last four pages (Using instance variables, Keeping score, Displaying the score, Finishing touches), then make one change the guide doesn't teach: the health check moves into a sub-event of the hit event, with an Else that fades a hurt goblin. Checks: each goblin keeps its own health (instance variable), an action on the parent doesn't wait for the sub-event, and a sub-event and its Else run only for what the parent picked. Students count their events against the free edition's 25. About 70 minutes (Predict 3 min · Build 1 15 min · Build 2 20 min · Build 3 15 min · Investigate 10 min · Count 5 min. Many classes need a second lesson: stop after Build 2 and start the next lesson with Build 3.). -->

---

## Today

- I can give each instance its own value with an instance variable, and the whole game one value with a global variable.
- I can put an if inside an if with a sub-event, and add an Else.
- I can explain which instances a sub-event works on.

<!-- Speaker note: Before class: **Not yet checked in the real editor (1 Dec 2026).** Run through the guide's pages 6 to 9, then Build 3. Check: that page 6 adds a separate Goblin health ≤ 0 event (Build 3 moves its actions); the Add sub-event and Add "Else" menu names and the S and X shortcuts; that Set opacity takes 0 to 100; and the final event and layer count (expected about 10 or 11 events, 2 layers). Take a screenshot of the finished sheet for this page (credit: Spell Caster, from Scirra's Beginner's guide to Construct 3, CC BY 4.0). The sub-event and Else are our addition; the guide doesn't teach them. The game plays the same either way, except that hurt goblins now fade. Free edition: 25 events and 2 layers as a guest. The HUD layer is the second and last layer. Teacher: Build 1: read the guide's reason for a global Score aloud; it's a good one. Teacher: Build 3: draw the parent and sub-event as nested boxes on the board before students build it. -->

---

## Why it matters

> Games remember things: a score, each enemy's health, whether a door is open. Where that memory lives decides what each rule can change.

<!-- Speaker note: Open your Spell Caster project from last lesson. This is the last stretch of the guide, then one addition of our own. **A variable is a named value the game remembers and can change,** such as a score. Construct has two kinds you'll use today: - An **instance variable** belongs to each instance. Give Goblin a *health* variable and every goblin keeps its own health. - A **global variable** belongs to the whole game. There's one *Score*, whatever is on the layout. -->

---

<span style="background:#dbeafe; color:#1a1a1a; border:1.5px solid #3b82f6; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">💬 Discussion</span>

## Predict

**Every goblin starts with health 5, an instance variable. You hit one goblin three times. What is the health of a different goblin that wasn't hit?**

- 5
- 0
- 2
- It depends which goblin was made first

<!-- Speaker note: What happens: 5. Each goblin keeps its own health. The hits picked one goblin, so only its health went down, to 2. Take two or three predictions before anyone runs it. -->

<!-- Speaker note: Teacher: ask who chose 2, and why. It's the belief that health is one shared number. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## What happened?

* 5. Each goblin keeps its own health. The hits picked one goblin, so only its health went down, to 2.

<!-- Speaker note: Reveal after running. Ask who predicted it, and what made them think so. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/construct-start/variables-and-sub-events/?full=step-2#step-2](https://tutorials.learningwaypoints.com/code/construct-start/variables-and-sub-events/?full=step-2#step-2)

<!-- Speaker note: <!-- UNCHECKED in the editor: the guide's pages 6 to 9 (incl. whether the Player has Scroll To, which the HUD reason relies on); whether page 6 adds Goblin health ≤ 0 as its own event (this lesson's Build 3 assumes it does). - -> Follow the guide's next two pages: 1. **[Using instance variables](https://www.construct.net/en/tutorials/beginners-guide-construct-1/page-6)**: give Goblin a *health* instance variable starting at 5. A hit now subtracts 1 from health instead of destroying the goblin, and a new event destroys goblins whose health is 0 or less. *Why "less or equal" 0:* if a hit ever takes more than 1, health could skip past 0 and the goblin would never be destroyed. 2. **[Keeping score](https://www.construct.net/en/tutorials/beginners-guide-construct-1/page-7)**: add a global variable *Score* and add 1 to it when a goblin is beaten. *Why global:* the guide explains this one. A score stored on the Player would vanish when the player is destroyed. Students should be able to say: I followed the guide's Using instance variables and Keeping score pages: goblins take five hits, and the score goes up when one is beaten. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/construct-start/variables-and-sub-events/?full=step-3#step-3](https://tutorials.learningwaypoints.com/code/construct-start/variables-and-sub-events/?full=step-3#step-3)

<!-- Speaker note: 3. **[Displaying the score](https://www.construct.net/en/tutorials/beginners-guide-construct-1/page-8)**: add a **HUD** layer with a Text object, and set its text to `"Score: " & Score` every tick. *Why a separate layer:* the player's Scroll To behaviour moves the view, and a HUD layer that doesn't scroll keeps the score in the corner. *Why `&`:* it joins text and a number into one piece of text. This is your second layer, and the free edition allows two. 4. **[Finishing touches](https://www.construct.net/en/tutorials/beginners-guide-construct-1/page-9)**: create a new goblin every 3 seconds, just off the right edge, and destroy the player when a goblin touches it. *Why off the edge:* so goblins walk in rather than popping into view. Press **Preview** and play a full game. Students should be able to say: I followed the guide's Displaying the score and Finishing touches pages: the score shows on a HUD layer, a goblin arrives every 3 seconds, and the game ends when a goblin touches the player. I saved my project. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/construct-start/variables-and-sub-events/?full=step-4#step-4](https://tutorials.learningwaypoints.com/code/construct-start/variables-and-sub-events/?full=step-4#step-4)

<!-- Speaker note: The guide checks every goblin's health on every tick. It only needs checking at the moment a goblin is hit, so put the check *inside* the hit event, as a **sub-event**. **A sub-event is an if inside an if.** It sits indented under another event (its parent), and it's only checked when the parent is true, for the instances the parent picked. **Else** runs when the event just above it wasn't true: if this, do that; otherwise, do something else. <!-- UNCHECKED in the editor: Add sub-event and Add Else menu names and shortcuts (S, X); dragging actions between events; Set opacity. - -> 1. Right-click the **Spell: on collision with Goblin** event and choose **Add › Add sub-event** (or select it and press **S**). Give the sub-event the condition **Goblin › Compare instance variable: health ≤ 0**. 2. Move the actions from the guide's *health ≤ 0* event into the new sub-event (drag them across), then delete the old event. *Why:* the check now happens only when a goblin is hit, and only for that goblin. 3. Right-click the sub-event and choose **Add › Add "Else"** (or press **X**). Give the Else the action **Goblin › Set opacity** to `Goblin.health * 20`. *Why:* a goblin with 4 health shows at 80%, one with 1 at 20%, so you can see who's nearly beaten. It should look like this (indented rows are sub-events): | Condition | Actions | |---|---| | Spell: on collision with Goblin | Spell: spawn SparkFlash · Goblin: subtract 1 from health · Spell: destroy | | ↳ Goblin: health ≤ 0 | Goblin: destroy · System: add 1 to Score | | ↳ Else | Goblin: set opacity to Goblin.health × 20 | Press **Preview**. Hit a goblin once, then again: it fades a little each time, and disappears on the fifth hit. Students should be able to say: I moved the health check into a sub-event of the collision event, added an Else that fades a hurt goblin, and tested it. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Find Nib's mistake

**Nib built the sub-event, but every goblin vanishes the first time it's hit. Click the line where Nib first goes wrong.**

```
 1  Spell: on collision with Goblin → Goblin: subtract 1 from health · Spell: destroy
 2  (same event, one more action) Goblin: destroy
 3    ↳ sub-event: Goblin: health ≤ 0 → System: add 1 to Score
 4    ↳ Else → Goblin: set opacity to Goblin.health × 20
```

* Answer: line 2

<!-- Speaker note: Line 2: Nib put Goblin: destroy on the parent event, so it runs on every hit, whatever the goblin's health. Actions on the parent don't wait for the sub-event's condition. Move destroy into the health ≤ 0 sub-event. -->

<!-- Speaker note: Teacher: for Nib's bug, ask what the parent's actions wait for. (Nothing.) -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Which goblins fade?

**Three goblins have health 5, 3 and 1. A spell hits the goblin with health 3. Which goblins does the Else's Set opacity change?**

- Only the goblin that was hit
- All three goblins
- The goblin with health 1
- The two that weren't hit

* Answer: Only the goblin that was hit

<!-- Speaker note: The sub-event and its Else only run for what the parent picked: the goblin that was hit. Its health is now 2, which isn't 0 or less, so the Else sets its opacity to 40. The other goblins aren't touched. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Exit ticket

**Why is a goblin's health an instance variable but the score a global variable?**

* Each goblin needs its own health, so it's on each instance. There's one score for the whole game, so it's global (and it isn't lost when an object is destroyed).

<!-- Speaker note: Students answer on paper or a mini whiteboard before the reveal. Anyone who cannot answer needs the main idea again next lesson. Where this leads: Next: one quick game in Construct games, such as Dodge and catch, then your own game. Spell Caster comes back in the Top-down shooter tutorial. -->
