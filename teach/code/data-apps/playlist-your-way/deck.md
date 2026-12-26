---
marp: true
theme: default
html: true
---

# On your own: the playlist, your way

Data apps · On your own

<!-- Speaker note: The "On your own" lesson before the Data apps challenge. Students add five features to the finished Search, filter and sort playlist with no videos: a count of songs over 4 minutes, a filter by a typed artist, the total minutes and longest song of what was found, and a remembered last artist with a first-visit greeting. The new buttons and texts are placed and named; students write every event. Every algorithm was taught earlier in the course. Checks read the finished sheet, so any route that works passes. About 60 minutes (Try and sketch 8 min · Goals 1–2 17 min · Goals 3–4 17 min · Goal 5 8 min · Test 6 min · Look back 4 min). -->

---

## Today

- I can add features to a data app from goals alone, using algorithms I've learned.
- I can choose a starting value for a best so far that works when nothing is found.
- I can write a test for something I want my app to get right.
- I can tell which help I needed, and try with less next time.

<!-- Speaker note: Before class: This is the middle step between the guided lessons and the challenge: goals with checks, no videos. Say so: "No video today. You've got every algorithm. Build it any way you like; the checks tick when it works." Goal 3 passes two ways: a second loop over Results after the filter, or adding each length inside the filter's own loop. Both are worth showing; the second does it in one pass. Goal 4's new thinking is the starting value. Records and fields started the longest at Songs[0], which is safe there because the playlist always has songs. Here Results can be empty (an artist with no songs), and Results[0] then stops the app with an error. Starting at 0 and "none" works every time. The fold above the hints asks about it. Hints link back to the earlier lesson's step, which still has its video. Help never goes away, it just comes later. Lengths in the playlist: Blue Sky (Kai) 3, Arc (Mo) 5, Cove (Lu) 4, Nova (Kai) 2, Tidal (Rae) 7, Lanterns (Mo) 3. Over 4 minutes: 2. Mo: 2 songs, 8 min, longest Arc. Kai: 2 songs, 5 min, longest Blue Sky. Two short steps are about the student's own test. Before Goal 1 they sketch one thing the app should get right; after the last goal they record or type it. They choose what to test and what to call it. The sketch step ticks for any test, and the last one ticks when at least one test passes and none fail, so leftover sketches don't matter. The checks can't tell a good test from an easy one: ask why they picked it. New to the Tests tab? It's taught in App Builder apps › Test your water tracker, not in this course. If your class hasn't done that lesson, do it first or record one test together on the board. "Close and reopen the app" can't be recorded; students type it as a step. Teacher: Start: read the first line on the page aloud together. Ask who'd like to try Goal 1 with no hints at all. Teacher: Goal 4: before anyone builds it, ask: what if nobody by that artist is in the playlist? Teacher: Look back: pairs tell each other one goal that was all theirs. -->

---

## Why it matters

> It's the same playlist you've built all course. This time there are no videos: you've got every algorithm it needs.

<!-- Speaker note: **You're ready: no video this time.** Build it any way you like; the checks tick when it works. This is your playlist from *Search, filter and sort*, with a few new buttons and texts placed and named for you. Each goal uses an algorithm you've already built: a running total, a best so far, a filter that copies matching rows into a second table, and a value remembered between visits. Have a go first. Help's there if you need it: under each goal, the hints go from the idea, to where you did it before (with that lesson's video), to part of the answer. -->

---

<span style="background:#dbeafe; color:#1a1a1a; border:1.5px solid #3b82f6; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">💬 Discussion</span>

## Think, pair, share

**Your app finds the longest song by one artist. What should it say if that artist has no songs in the playlist?**

- What would the app do if it looked for row 0 and there wasn't one?
- What answer would make sense to the user?

<!-- Speaker note: Testing the empty case is part of building an algorithm, not an extra. A starting value of 0 and "none" works whether or not anything is found. Give 30 seconds alone, 2 minutes in pairs, then take answers from both sides. There is no single right answer: ask for a reason, and let students change their minds. -->

---

## Try the finished app

Click **Songs over 4 min**. Type *Mo* in the search box and click **By artist**, then read the line under the tables. Press **↻ Restart**: the app should remember who you looked for.

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/data-apps/playlist-your-way/?full=step-2#step-2](https://tutorials.learningwaypoints.com/code/data-apps/playlist-your-way/?full=step-2#step-2)

<!-- Speaker note: Choose one thing you want your app to get right. 1. On the **Tests** tab, press **+ Sketch**. 2. Give it a name, then write what you'd do and what you'd expect to see. *Like this: I search for Mo, then Kai. It should only show Kai's songs.* It doesn't have to be neat. You'll run it once your app's built. New to tests? [Test your water tracker](../../apps/test-water-tracker/) shows you how. -->

---

<span style="background:#dbeafe; color:#1a1a1a; border:1.5px solid #3b82f6; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">💬 Discussion</span>

## Where does the best start? <span style="font-size:.6em;color:#64748b">(5 min)</span>

Before Goal 4, write two starting values on the board: Results[0], and 0 with "none". Ask students to try each in their heads with Mo, then with an artist who isn't in the playlist.

<!-- Speaker note: Both work for Mo. Only the second works when Results is empty. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/data-apps/playlist-your-way/?full=step-3#step-3](https://tutorials.learningwaypoints.com/code/data-apps/playlist-your-way/?full=step-3#step-3)

<!-- Speaker note: Make **Songs over 4 min** count the songs longer than 4 minutes and show it in **CountText**, such as *Over 4 min: 2*. Click it twice: the count should stay the same. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/data-apps/playlist-your-way/?full=step-4#step-4](https://tutorials.learningwaypoints.com/code/data-apps/playlist-your-way/?full=step-4#step-4)

<!-- Speaker note: Type an artist's name in the search box and click **By artist**. Results should show only that artist's songs, and the songs table stays as it is. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/data-apps/playlist-your-way/?full=step-5#step-5](https://tutorials.learningwaypoints.com/code/data-apps/playlist-your-way/?full=step-5#step-5)

<!-- Speaker note: When **By artist** has filled Results, make **SummaryText** say how many songs were found and how long they are altogether, such as *2 songs, 8 min* for Mo. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/data-apps/playlist-your-way/?full=step-6#step-6](https://tutorials.learningwaypoints.com/code/data-apps/playlist-your-way/?full=step-6#step-6)

<!-- Speaker note: Make the summary end with the longest song found: *2 songs, 8 min. Longest: Arc*. Then try an artist with no songs at all: the app shouldn't stop with an error. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/data-apps/playlist-your-way/?full=step-7#step-7](https://tutorials.learningwaypoints.com/code/data-apps/playlist-your-way/?full=step-7#step-7)

<!-- Speaker note: Make the app remember the last artist you looked for, even after it's closed. **WelcomeText** at the top says *Welcome!* the first time, and *Last time: Mo* when you come back. Test it with **↻ Restart**, then **Forget saved data**. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/data-apps/playlist-your-way/?full=step-8#step-8](https://tutorials.learningwaypoints.com/code/data-apps/playlist-your-way/?full=step-8#step-8)

<!-- Speaker note: Your app's ready for the test you sketched. 1. Record it or type it. 2. Tick what *should* happen. Did it fail? Good, your test found something! Check your app first, then your test. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Make: Look back

Every goal used an algorithm you'd built before: a count, a filter, a total, a best so far and a remembered value.

- Which goals did you do with no hints?
- For any you used help on, which hint was enough? That's the one to try without next time.

You've got the tools for the challenge: a data app of your own.

<!-- Speaker note: What this step is for: Naming the goals done unaided, and the help used, makes the release visible as progress before the open challenge. For students who need more support: Point to the hint links first: each opens the step where they built that algorithm, with its video. Pair a student who's stuck with someone on the same goal, not someone who's finished. For early finishers: A Clear search button that empties Results and SummaryText, and forgets the last artist (set it back to ""). The hard part, on purpose: No video can feel like being dropped. Say at the start that every goal is an algorithm they've already built, that hints are there and fine to use, and that the aim is one more step on their own than last time. When students get stuck: The count keeps growing each click. Ask: Where does the count start, each time the button is clicked? Fix: Set it to 0 first in the click event, before the loop. / By artist finds nothing for mo. Ask: Is mo the same text as Mo? Fix: Not for =. lower() on both sides makes them match. / Old songs stay in Results. Ask: What happens to Results before the loop? Fix: Clear table Results first. / The app stops with an error for an artist with no songs. Ask: What is Results[0] when Results is empty? Fix: There isn't one. Start the best at 0 and the title at "none". -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Exit ticket

**Why does starting the longest at Results[0] break when nothing is found?**

* Results has no rows, so there is no row 0 (no Results[0]) and App Builder stops with an error. Starting at 0 and "none" works whether or not anything is found.

<!-- Speaker note: Students answer on paper or a mini whiteboard before the reveal. Anyone who cannot answer needs the main idea again next lesson. Where this leads: Next: the challenge, a data app of their own for a real user. It has no checks either: they choose the table and the algorithms. -->
