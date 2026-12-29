---
marp: true
theme: default
html: true
---

# On your own: team cards

App Builder apps · On your own

<!-- Speaker note: The second "On your own" lesson before the challenge. Students build team cards with no videos and less set up: the three screens and three copies of a Player picture are given; students add the object variables, the Details and Team objects, variables that carry the clicked player to Details, a Rating function that gives back goals × 2 + assists, a team list, and one All screens Home event. Every move was taught in the screens, characters and tidy units. Checks read the finished sheet, so any route that works passes; objects are named on the page so the checks can find them. About 60 minutes (Try and sketch 8 min · Goals 1–2 18 min · Goal 3 8 min · Goals 4–5 16 min · Test 6 min · Hand in and look back 4 min). -->

---

## Today

- I can build an app across three screens from goals alone.
- I can carry what was clicked to another screen with variables.
- I can write a function that gives back a value and use it.
- I can write a test for something I want my app to get right.

<!-- Speaker note: Before class: This lesson steps support back further than the reading tracker: the screens exist, but students add most objects themselves, using the names on the page (NameText, StatsText, RatingText, AddButton, TeamList, HomeButton) so the checks can find them. Goal 2 joins two earlier moves: picking (the clicked copy is Player in that event only) and carrying (a variable keeps its value across screens). The click event sets playerName, playerGoals and playerAssists, then goes to Details; On start of screen there sets the text. Setting the Details texts from the Home click won't work: an action can only reach objects on its own screen. Goal 5 passes only with an All screens event. A student who writes a Home event on each screen has a working app; that's a good moment to ask what they'd change if a third screen needed Home. Hints link back to the earlier lesson's step, which still has its video. Help never goes away, it just comes later. Any set of things with two numbers works instead of players (books: pages and stars; pets: age and tricks). Keep the formula small. Two short steps are about the student's own test. Before Goal 1 they sketch one thing the app should get right; after the last goal they record or type it. They choose what to test and what to call it. The sketch step ticks for any test, and the last one ticks when at least one test passes and none fail, so leftover sketches don't matter. The checks can't tell a good test from an easy one: ask why they picked it. "Add the same player twice" (in the hints) has no set answer. The finished app allows it; a student who decides it shouldn't has to change their app to pass their own test. Teacher: Start: ask who can say which earlier lesson each goal comes from, before anyone opens App Builder. Teacher: Goal 2: if several are stuck, ask the fold's question to the class: on Details, what can the app still read? Teacher: Goal 3: work out Bea's rating together (21) before students check their function. Teacher: End: pairs say one goal that was all theirs. -->

---

## Why it matters

> Last time the screen was made for you. This time you make the objects too: you've got every move it needs.

<!-- Speaker note: **You're ready: no video this time, and less is made for you.** Build it any way you like; the checks tick when it works. This app uses the moves from the second half of the course: screens and a variable that carries between them from the values journal, copies with their own values from Creature stats, a function that gives back a value from Creature scores, and an All screens event from Tidy up the journal. The three screens are there, and the Home screen has three copies of a *Player* picture. Everything else is yours to add, using the names on this page so the checks can find them. Have a go first. Help's there if you need it: under each goal, the hints go from the idea, to where you did it before (with that lesson's video), to part of the answer. -->

---

<span style="background:#dbeafe; color:#1a1a1a; border:1.5px solid #3b82f6; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">💬 Discussion</span>

## Think, pair, share

**You click a player on one screen and their card opens on another. How does the second screen know who you clicked?**

- What does each screen have of its own?
- What belongs to the whole app?

<!-- Speaker note: Objects belong to one screen; variables belong to the whole app. The click event copies what it needs into variables before changing screen. Give 30 seconds alone, 2 minutes in pairs, then take answers from both sides. There is no single right answer: ask for a reason, and let students change their minds. -->

---

## Try the finished app

This is the app you'll build. Click a player, read their card, add them to your team, then go **Home** and try another.

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps/team-cards/?full=step-2#step-2](https://tutorials.learningwaypoints.com/code/apps/team-cards/?full=step-2#step-2)

<!-- Speaker note: Choose one thing you want your app to get right. 1. On the **Tests** tab, press **+ Sketch**. 2. Give it a name, then write what you'd do and what you'd expect to see. *Like this: I click Bea. It should open Bea's card.* It doesn't have to be neat. You'll run it once your app's built. -->

---

<span style="background:#dbeafe; color:#1a1a1a; border:1.5px solid #3b82f6; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">💬 Discussion</span>

## What can Details still read? <span style="font-size:.6em;color:#64748b">(5 min)</span>

Draw three boxes for Home, Details and Team, and a box outside them labelled Variables. Put Player in Home. Ask: when the app is on Details, which of these can it read? Then draw the arrow from the click event into Variables, and from Variables into Details.

<!-- Speaker note: Details can't see Player. Variables set in the click event can. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps/team-cards/?full=step-3#step-3](https://tutorials.learningwaypoints.com/code/apps/team-cards/?full=step-3#step-3)

<!-- Speaker note: Give **Player** three object variables: *name*, *goals* and *assists*. Then give each copy its own values: | Copy | name | goals | assists | |---|---|---|---| | ⭐ first | Ari | 12 | 4 | | ❤️ second | Bea | 5 | 11 | | 🙂 third | Cy | 8 | 8 | -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps/team-cards/?full=step-4#step-4](https://tutorials.learningwaypoints.com/code/apps/team-cards/?full=step-4#step-4)

<!-- Speaker note: On **Details**, add two Texts: *NameText* and *StatsText*. When you click a player on Home, the app should go to Details and show that player's name, and their goals and assists (such as *Goals: 5 Assists: 11*). -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps/team-cards/?full=step-5#step-5](https://tutorials.learningwaypoints.com/code/apps/team-cards/?full=step-5#step-5)

<!-- Speaker note: On Details, add a Text called *RatingText*. Make a function **Rating** that takes a player's goals and assists and gives back their rating: goals × 2 + assists. Use it so RatingText shows the rating of the player you clicked. Ari's is 28. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps/team-cards/?full=step-6#step-6](https://tutorials.learningwaypoints.com/code/apps/team-cards/?full=step-6#step-6)

<!-- Speaker note: Add a button *AddButton* to Details, labelled *Add to my team*. Clicking it adds the player's name to a list called **team**. On the **Team** screen, show the list with a List object called *TeamList*. The **My team** button on Home should open the Team screen. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps/team-cards/?full=step-7#step-7](https://tutorials.learningwaypoints.com/code/apps/team-cards/?full=step-7#step-7)

<!-- Speaker note: Add a **Home** button to Details and to Team, both called *HomeButton*. Write one event that sends either of them back to Home, not one event on each screen. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps/team-cards/?full=step-8#step-8](https://tutorials.learningwaypoints.com/code/apps/team-cards/?full=step-8#step-8)

<!-- Speaker note: Your app's ready for the test you sketched. 1. Record it or type it. 2. Tick what *should* happen. Did it fail? Good, your test found something! Check your app first, then your test. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Make: Hand it in, and look back



- **Share it:** Click **Share** at the top of App Builder, copy the link, and send it to your teacher the way your class hands work in. If your teacher would rather have a file
- **Look back:** Across these two lessons you built two apps with no videos. - Which goals did you do with no hints at all? - Which hint was enough when you did use one? Next ti

[Open this step](https://tutorials.learningwaypoints.com/code/apps/team-cards/?full=step-9#step-9)

<!-- Speaker note: What this step is for: Sharing the working app gives the teacher something to run; naming the help used makes the release visible as progress. For students who need more support: Point to the hint links first. For Goal 2, draw the three screens as boxes and the variables as a box outside them all, with arrows in and out. For early finishers: Sort the team: a second list, or only add a name if it isn't on the list already (the List … contains condition). The hard part, on purpose: Goal 2 is the hard one: Details can't read Player.name, because the Player is on Home. Students who try it get an error that names the object; the fold above the hints asks the question that unlocks it. When students get stuck: Details shows nothing, or an error about Player. Ask: Is there a Player on the Details screen? Fix: No. Set variables from Player.name and the rest in the click event, then read the variables on Details. / Every player shows the same name. Ask: Did each copy get its own values, or only the first? Fix: Click each copy in Design and type its own name, goals and assists. / The rating is blank or 0. Ask: What does the function give back? Fix: It needs Set return value to goals * 2 + assists, and the call needs two values: Rating(playerGoals, playerAssists). / Home works on one screen but not the other. Ask: Are both buttons called HomeButton exactly? Fix: An All screens event matches objects by name, so both need the same name. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Exit ticket

**Why can't the Details screen use Player.name?**

* Player is an object on Home, and each screen has only its own objects. A variable belongs to the whole app, so the click event copies the values into variables for Details to read.

<!-- Speaker note: Students answer on paper or a mini whiteboard before the reveal. Anyone who cannot answer needs the main idea again next lesson. Where this leads: Next: the challenge, a prototype of their own for a real person. They've now built two apps with no videos; the challenge has no checks either. -->
