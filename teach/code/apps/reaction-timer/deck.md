---
marp: true
theme: default
html: true
---

# A reaction timer

App Builder apps · Keep track

<!-- Speaker note: An optional lesson after the water tracker. Students build a reaction timer: a Wait screen whose After event shows NOW! after a random 2 to 5 seconds, an Every 0.1 seconds event that counts the time while ready is true, and a Key Space event that ends the round (or says it was too soon). The idea to take away: timers belong to a screen and start when it starts, so going to the screen again starts them again. Make it yours keeps a best time. About 50 minutes (Try 5 min · Build 1–4 25 min · Check 5 min · Make it yours 15 min). -->

---

## Today

- I can make something happen after a wait, or again and again, with After and Every.
- I can say when a timer starts.
- I can make an app react to a key.

<!-- Speaker note: Before class: Timers belong to a screen. An After or Every event starts counting when its screen starts (On start of screen, or Go to that screen), not when it is added or when a button is clicked. That's why the Start button goes to a Wait screen: each round is a fresh start for that screen's timers. A button can't start an After timer on its own screen. `random(4)` gives a whole number from 0 to 3, so `2 + random(4)` waits 2, 3, 4 or 5 seconds. The time counts in tenths (Every 0.1 seconds), so it is accurate to about a tenth of a second: fine for a game, not a science measurement. Every tick would count about 60 times a second, but then reactionTime would need dividing by 60, which is a harder step. Keys: the app hears keys only while it has the keyboard, so students click the app (or its Start button) first. In the editor preview the same is true. Teacher: Before Build 1 (whole class): who can guess when NOW! will appear? Why does a random wait make the game fair? Teacher: Build 2: ask what would happen without the ready sub-event (the time would count from the moment the screen opened). Teacher: Build 3: everyone presses too soon once on purpose. -->

---

## Why it matters

> How fast are you? Apps that wait, count time or react to a key need timers and keys, and in App Builder a timer belongs to a screen.

<!-- Speaker note: So far your apps have waited for a click. This one waits for time to pass, counts it, and listens for a key. App Builder has three blocks for that, all in the **System** and **Keyboard** groups: **After … seconds** runs once, **Every … seconds** runs again and again, and **Key … is pressed** runs when someone presses a key. The new idea is where timers live: an After or Every event starts counting when **its screen starts**. -->

---

## Try the finished app

This is the finished app, open on the **Run** tab. Click **Start**, wait for **NOW!**, then press the space bar. Try pressing too soon once, too. Each round waits a different time.

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps/reaction-timer/?full=step-2#step-2](https://tutorials.learningwaypoints.com/code/apps/reaction-timer/?full=step-2#step-2)

<!-- Speaker note: Why on the Wait screen? An After event starts counting when its screen starts. The Start button goes to the Wait screen, so every round starts a fresh wait. The screens are made for you: Start, with its button, and Wait, with a Signal text that says *Wait for it…*. The Wait screen's **On start of screen** event already sets ready to false and reactionTime to 0. 1. Click the **Wait** screen, then the **Events** tab. 2. Choose **+ Add event**, **+ Condition**, **System**, **After … seconds**: `2 + random(4)`. `random(4)` is a whole number from 0 to 3. 3. Add the actions **Set Signal text to** `"NOW!"` and **Set variable ready to** `true`. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps/reaction-timer/?full=step-3#step-3](https://tutorials.learningwaypoints.com/code/apps/reaction-timer/?full=step-3#step-3)

<!-- Speaker note: Why Every and not After? After runs once. Every runs again and again, so ten times a second is a stopwatch that counts in tenths. 1. On the Wait screen, add an event **System**, **Every … seconds**: `0.1` 2. From the event's **⋯** menu choose **Add a sub-event**, with the condition **Variable ready = true**. 3. Give the sub-event the action **Add 0.1 to variable reactionTime** (choose *reactionTime* in the variable box). -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps/reaction-timer/?full=step-4#step-4](https://tutorials.learningwaypoints.com/code/apps/reaction-timer/?full=step-4#step-4)

<!-- Speaker note: Why check ready? The space bar works whenever the Wait screen is open. ready is only true once NOW! shows, so it tells a fair press from a guess. 1. On the Wait screen, add an event **Keyboard**, **Key … is pressed**, and choose **Space** in the key box. 2. Add a sub-event **Variable ready = true** with the action **Go to screen Start**. The Start screen already shows *Your time* when it starts. 3. On the **Run** tab, click Start, wait for NOW! and press the space bar. Keys go to the app once you've clicked in it. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps/reaction-timer/?full=step-5#step-5](https://tutorials.learningwaypoints.com/code/apps/reaction-timer/?full=step-5#step-5)

<!-- Speaker note: Press Space before NOW! and nothing happens. Tell the player instead: from the ready sub-event's **⋯** menu choose **Add an Else below**, with **Set Signal text to** `"Too soon! Wait for NOW!"`. Then try pressing too soon on the Run tab. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Once or again?

**Your app has a Wait screen with an event After 3 seconds. The player clicks Start (which goes to Wait), and later Start again. How many times does the After event run?**

- Never, because nothing clicked it
- Twice: once each time the Wait screen starts
- Once, the first time only
- Every 3 seconds while the app is open

* Answer: Twice: once each time the Wait screen starts

<!-- Speaker note: An After event runs once, a set time after its screen starts. Going to the Wait screen again starts it again, so the timer runs again. -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 27px; }</style>

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Make a clock

**Which event would make a clock that shows the seconds going up, 1, 2, 3…?**

- Every 1 seconds: add 1 to Seconds
- On start of screen: add 1 to Seconds
- After 1 seconds: add 1 to Seconds
- Every tick: add 1 to Seconds

* Answer: Every 1 seconds: add 1 to Seconds

<!-- Speaker note: Every 1 seconds runs again and again, once a second, for as long as its screen is open. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Make it yours: a best time

Keep the player's best (smallest) time and show it on the Start screen.

- Add a variable *best* starting at 99 (a time nobody will beat by accident), and a Text called *BestText* on the Start screen.
- In the Start screen's **On start of screen** event, add a sub-event with two conditions, **Variable reactionTime > 0** and **Variable reactionTime < best**, that sets best to reactionTime.
- Add another sub-event, **Variable best < 99**, that sets BestText to `"Best: {best} seconds"`.

Then play three rounds. Ask someone else to beat your best.

**Another idea:** a fairer start. Make the wait longer or shorter by changing `2 + random(4)`, or use a different key: click the Key event and choose another key in its box. A **Key … is released** event (also in Keyboard) could time how long someone holds a key down.

[Open this step](https://tutorials.learningwaypoints.com/code/apps/reaction-timer/?full=step-7#step-7)

<!-- Speaker note: What this step is for: Keeping a best time reuses variables, a condition with two parts and the Start screen's own start event, so the move is used again in a new place. For students who need more support: Give the finished Wait screen events as a table and have students check theirs row by row. For early finishers: Make it a two-player game: one player presses A and the other L; the first to press after NOW! wins the round (Key A is pressed and Key L is pressed, each checking ready). The hard part, on purpose: Keys only reach the app once it has been clicked, and a timer only starts when its screen starts. Both feel like the app is broken the first time; say so before Build 3. When students get stuck: NOW! never appears. Ask: Which screen is the After event on? Fix: It must be on the Wait screen. Events on the Start screen start their timers when Start starts. / Pressing the space bar does nothing. Ask: Have you clicked in the app since it started? Fix: Click the app once (or use the Start button) so it has the keyboard, then press Space. / The time is too big, such as 4.3 seconds, even when I pressed quickly. Ask: When does reactionTime start going up? Fix: The Add 0.1 must be inside the ready = true sub-event, not on the Every event itself. -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 16px; }</style>

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Exit ticket

**A game shows "Go!" 3 seconds after its Play screen opens. Which event, and on which screen?**

* After 3 seconds, on the Play screen. It starts counting when the Play screen starts, and runs once.

<!-- Speaker note: Students answer on paper or a mini whiteboard before the reveal. Anyone who cannot answer needs the main idea again next lesson. Where this leads: Next: Goal reached: sound and video, back on the water tracker. -->
