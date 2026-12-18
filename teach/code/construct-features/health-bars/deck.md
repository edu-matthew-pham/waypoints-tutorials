---
marp: true
theme: default
html: true
---

# Health bars

Game features · Key features

<!-- Speaker note: Key feature. Students build a reference version in its own project (one enemy with a health bar whose width is 50 × Health / MaxHealth, the bar's origin on its left edge), then a player bar on a HUD layer with no parallax, then see what goes wrong with two enemies and one bar (with nothing picking an enemy, Enemy.Health reads the first) and fix it with a container and For each. Finally they add health bars to their own game, with a help ladder of hints. About 60 minutes (Predict 3 min · Reference version 20 min · Modify 5 min · HUD bar 10 min · Investigate and containers 10 min · On your own: the rest, or homework). -->

---

## Today

- I can make a bar whose width shows health as a fraction.
- I can keep a bar on screen with a HUD layer.
- I can give each enemy its own bar and explain which bar an event changes.

<!-- Speaker note: Before class: **Not yet checked in the real editor (1 Dec 2026).** Build the reference version from this page and check: moving the origin in the image editor, Mouse › On object clicked, Set width, the HUD layer's parallax property, and especially that **containers are available in the free edition** (families aren't) and that For each Enemy sets each enemy's own bar. If containers turn out to need seats, the free-edition fallback is a Bar with an EnemyUID instance variable and For each Bar → pick Enemy by UID; tell Matthew so the page can change. Save the finished project as **health-bars-reference.c3p** (with two or three enemies and containers) for students who need the last rung. Take a screenshot of the running reference version for the top of the page. Fits the free edition: about 6 events and 2 layers. Prerequisite: the Construct start (instance variables, picking, HUD layer). No particular game is assumed. **Why each step** (the student page leaves the reasons out; say them as you go): - Why two: the bar needs a fraction, Health out of MaxHealth, and different enemies can have different maximums. - Why left: when the width shrinks, it shrinks toward the origin, so the bar empties from the right like a real one. Add a grey copy called BarBack, also with the origin on the left, behind it (right-click › Z order › Send to back). - Why every tick: the bar follows the enemy and keeps up with its health, whatever changes it. - Why `- 25`: the bar is 50 wide and starts at its left end, so starting 25 to the left centres it over the enemy. - Why: a layer with no parallax stays put when the view scrolls, so the bar stays in the corner. (That's your second layer, the free edition's limit.) - Why a global variable here: there's one player and one bar, so one value for the whole game is enough. **Ideas to name** (moved off the student page): - **One bar for each enemy.** Construct has a tool for this: a **container**. Put Bar and BarBack in the Enemy's container (select Enemy, then in the Properties panel find **Container** and add them). Now every enemy is created with its own bar, and when an event picks an enemy, it picks that enemy's bar too. Then change the every-tick event's condition to **System: for each Enemy**: it picks one enemy at a time, with its own bars, so each bar is set from its own enemy. Try it in your reference version with two or three enemies. Teacher: On your own: ask each student which objects in their game have health before they copy anything. -->

---

## Why it matters

> Players read a bar faster than a number. A health bar answers 'how close am I?' in a glance.

<!-- Speaker note: Build a small **reference version** in its own project first, then add health bars to your own game. -->

---

<span style="background:#dbeafe; color:#1a1a1a; border:1.5px solid #3b82f6; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">💬 Discussion</span>

## Predict



<!-- Speaker note: Take two or three predictions before anyone runs it. -->

<!-- Speaker note: Teacher: ask for the fraction before the pixels. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/construct-features/health-bars/?full=step-2#step-2](https://tutorials.learningwaypoints.com/code/construct-features/health-bars/?full=step-2#step-2)

<!-- Speaker note: <!-- UNCHECKED in the editor: every Build step on this page (origin setting in the image editor, Mouse › On object clicked, Set width, layer parallax, Containers). - -> 1. Start a **new project** called *Health bars reference* and save it. 2. Add a Sprite **Enemy** (any shape), with two instance variables: **Health** and **MaxHealth**, both 5. 3. Add a Sprite **Bar**: a red rectangle, 50 pixels wide and 6 high. In the image editor, move its **origin** to the middle of the **left** edge. Make a grey copy, **BarBack**, with the same origin, and send it to the back (right-click › Z order › Send to back). 4. Add the **Mouse** object, then these events: | Condition | Actions | |---|---| | System: every tick | BarBack: set position to (`Enemy.X - 25`, `Enemy.Y - 40`) · Bar: set position to (`Enemy.X - 25`, `Enemy.Y - 40`) · Bar: set width to `50 * Enemy.Health / Enemy.MaxHealth` | | Mouse: on object clicked Enemy | Enemy: subtract 1 from Health | | Enemy: Health ≤ 0 | Enemy: destroy · Bar: destroy · BarBack: destroy | **Test it:** click the enemy five times. The bar shrinks, then both disappear. Students should be able to say: My reference project has an enemy with a bar above it; clicking the enemy shrinks the bar, and on the last click the enemy and its bar disappear. I saved it. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Change one thing and see

Try it, then move the origin back to the left edge.

<!-- Speaker note: What this step is for: Moving the origin and watching the bar shrink from both ends shows why the origin matters. For students who need more support: Give students the reference version's event table printed, and have them build it before reading the why lines. For early finishers: Make the bar change colour (two animation frames) when health drops below a third, using a sub-event. The hard part, on purpose: The two-enemies question: students expect the bar to 'know' which enemy it belongs to. Nothing connects them until a container does, and an event still has to pick an enemy. When students get stuck: The bar shrinks from both ends. Ask: Where's the bar's origin? Fix: Move it to the middle of the left edge in the image editor. / The player bar moves away when the view scrolls. Ask: Which layer is it on, and what's that layer's parallax? Fix: Put it on the HUD layer with parallax 0, 0. / With several enemies, all bars show the same health. Ask: Which enemy does Enemy.Health mean in that event? Fix: Put the bars in the enemy's container and use System: for each Enemy as the condition. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/construct-features/health-bars/?full=step-4#step-4](https://tutorials.learningwaypoints.com/code/construct-features/health-bars/?full=step-4#step-4)

<!-- Speaker note: 5. Add a Sprite **Player** with **8 Direction**, and a global number **PlayerHealth** set to 10. 6. Add a layer called **HUD** above the first, and set its **parallax** to 0, 0. 7. On the HUD layer, add a Sprite **PlayerBar** (green, 200 wide, origin on the left) in the top-left corner, and these events: | Condition | Actions | |---|---| | System: every tick | PlayerBar: set width to `200 * PlayerHealth / 10` | | Player: on collision with Enemy | System: subtract 1 from PlayerHealth | Students should be able to say: A player health bar sits in the corner on a HUD layer and shrinks when the enemy touches the player. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Two enemies, one bar

**Nib Ctrl-drags a second enemy but keeps one Bar. Nib clicks the second enemy three times. What does the bar show?**

- Jumping between the two enemies
- Still full, over the first enemy
- Two fifths full, over the second enemy
- Showing both healths added up

* Answer: Still full, over the first enemy

<!-- Speaker note: Nothing in the every-tick event picks an enemy, so Enemy.X and Enemy.Health read the first enemy. The bar sits over it and stays full. Each enemy needs its own bar, and an event that picks an enemy needs to pick its bar too. What this step is for: Adding a second enemy to the reference version exposes picking: with no condition picking an enemy, Enemy.Health reads the first one. -->

<!-- Speaker note: Teacher: let the class argue about the bar before anyone tries it. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Make: On your own: add it to your game

Have a go first: you've got a working reference version. Bring it into your game: the objects, the instance variables, the events. Check it with more than one enemy if your game has more than one. If your reference version doesn't work, download a finished one to compare: [health-bars-reference.c3p](health-bars-reference.c3p).

<!-- Speaker note: What this step is for: Moving the feature into a student's own game, with help in steps, is where they work out where it goes and what to rename. Hints, in order: Which things in your game have health? Each needs an instance variable for it (or a global variable if there's only one, like the player). / Your reference version has everything: open it beside your game, and copy one object and one event at a time, renaming Enemy to your own object's name. / Several enemies? Put the bars in the enemy's container and use For each Enemy as the condition that sets them. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Exit ticket

**An enemy has Health 2 and MaxHealth 8, and a full bar is 40 wide. How wide is its bar, and why does it need its own bar?**

* 10 pixels (2/8 of 40). With several enemies, an event must pick each enemy with its own bar (a container and For each), or every bar reads the first enemy.

<!-- Speaker note: Students answer on paper or a mini whiteboard before the reveal. Anyone who cannot answer needs the main idea again next lesson. Where this leads: Other key features (planned): Inventory, Keys and locked doors, Game states and menus, Saving, Enemies, Power-ups. -->
