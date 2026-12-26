---
marp: true
theme: default
html: true
---

# On your own: a reading tracker

App Builder apps · On your own

<!-- Speaker note: The first of two "On your own" lessons before the challenge. Students build a reading tracker from a ready-made screen, with no videos: add typed pages to a variable, show the total (Every tick or in each event), a progress bar and a goal message, a cheer that plays once, and a dark mode switch. Every move was taught in Apps that respond and Keep track. The checks read the finished event sheet, so any route that works passes. Each goal has three hints: the idea, a link to the lesson step where they built it (with its video), then part of the answer. About 60 minutes (Try and sketch 8 min · Goals 1–2 13 min · Goal 3 13 min · Goals 4–5 16 min · Test 6 min · Look back 4 min). -->

---

## Today

- I can build a small app from goals alone, using moves I've learned.
- I can choose ≥ instead of = when a number can jump past the goal.
- I can write a test for something I want my app to get right.
- I can tell which help I needed, and try with less next time.

<!-- Speaker note: Before class: The point of the lesson is the step back in support (gradual release: guided lessons, then checks only, then the open challenge). Say so: "No video today. You've got every move. Build it any way you like; the checks tick when it works." The checks read the finished sheet text, so there's more than one way through. Goal 2 passes with one Every tick event (the water tracker's way) or with Set text in the Add and Reset events (the practice tracker's way). The second needs Set text in both, which is a good talking point: Every tick is the version you can't forget. The new thinking is in Goal 3: pages arrive in jumps, so Pages = Goal is usually never true (90 then 25 is 115). The fold above the hints asks about exactly this; students who used = in the water tracker often copy it here. The bar can also pass 300 wide after 100 pages: `min(Pages / Goal * 300, 300)` caps it (mentioned on the page, not checked). Hints link back to the earlier lesson's step, which still has its video. That's the last rung on purpose: help never goes away, it just comes later. If reading doesn't suit your class, any counting goal works (laps, minutes outside, questions practised). The app is about counting towards a goal. Two short steps are about the student's own test. Before Goal 1 they sketch one thing the app should get right; after the last goal they record or type it. They choose what to test and what to call it. The sketch step ticks for any test, and the last one ticks when at least one test passes and none fail, so leftover sketches don't matter. The checks can't tell a good test from an easy one: ask why they picked it. Teacher: Start: read the first line on the page aloud together. Ask who'd like to try Goal 1 with no hints at all. Teacher: Goal 3: before anyone builds the message, ask: 90 pages, then 25. Is Pages = 100 ever true? Teacher: Look back: pairs tell each other one goal that was all theirs. -->

---

## Why it matters

> Every lesson so far showed each new move in a video. This one has no videos: you've already got every move it needs.

<!-- Speaker note: **You're ready: no video this time.** Build it any way you like; the checks tick when it works. Every goal uses something you've already built in an earlier lesson: a variable and a button from the practice tracker, Every tick and a progress bar from the water tracker, a cheer from *Goal reached*, and a button that switches from the chores checklist. Have a go first. Help's there if you need it: under each goal, the hints go from the idea, to where you did it before (with that lesson's video), to part of the answer. Using them is fine. Try one more step on your own before the next one. -->

---

<span style="background:#dbeafe; color:#1a1a1a; border:1.5px solid #3b82f6; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">💬 Discussion</span>

## Think, pair, share

**A game shows you a level with no tutorial, just the goal. How do you know you're ready for that?**

- What have you already done that this needs?
- Where would you look if you got stuck?

<!-- Speaker note: Needing less help is a sign of progress, not the lesson getting harder for no reason. Every goal today uses a move they've built before, and the hints point back to where. Give 30 seconds alone, 2 minutes in pairs, then take answers from both sides. There is no single right answer: ask for a reason, and let students change their minds. -->

---

## Try the finished app

This is the app you'll build, open on the **Run** tab. Type a number of pages and click **Add pages** a few times. Watch what happens when you pass 100, then press **Reset** and try the 🌙 button.

The screen is ready for you: every object is there and named. There are no variables and no events yet. That part is yours.

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps/reading-tracker/?full=step-2#step-2](https://tutorials.learningwaypoints.com/code/apps/reading-tracker/?full=step-2#step-2)

<!-- Speaker note: Choose one thing you want your app to get right. 1. On the **Tests** tab, press **+ Sketch**. 2. Give it a name, then write what you'd do and what you'd expect to see. *Like this: I read some pages, then press Reset. It should go back to 0.* It doesn't have to be neat. You'll run it once your app's built. -->

---

<span style="background:#dbeafe; color:#1a1a1a; border:1.5px solid #3b82f6; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">💬 Discussion</span>

## Is it ever exactly 100? <span style="font-size:.6em;color:#64748b">(5 min)</span>

Before Goal 3, write 90 on the board, then + 25. Ask: is Pages = 100 true now? Was it ever? Then ask which comparison would catch 115.

<!-- Speaker note: = only works when the number lands exactly on the goal, as one glass at a time did in the water tracker. ≥ catches any jump past it. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps/reading-tracker/?full=step-3#step-3](https://tutorials.learningwaypoints.com/code/apps/reading-tracker/?full=step-3#step-3)

<!-- Speaker note: Make two variables: *Pages*, starting at 0, and *Goal*, starting at 100. Then make **Add pages** add the number typed in the box to *Pages*. You can't see it working yet: watch *Pages* in the sidebar while you run it. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps/reading-tracker/?full=step-4#step-4](https://tutorials.learningwaypoints.com/code/apps/reading-tracker/?full=step-4#step-4)

<!-- Speaker note: TotalText should always show how many pages you've read, such as *Pages: 30 of 100*. Make **Reset** set *Pages* back to 0, and check the screen says 0 again after you press it. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps/reading-tracker/?full=step-5#step-5](https://tutorials.learningwaypoints.com/code/apps/reading-tracker/?full=step-5#step-5)

<!-- Speaker note: **BarBack** is grey and 300 wide; **BarFill** sits on top of it with no width yet. Make BarFill's width follow *Pages*, so it's full at 100. Then make **Message** say *Goal reached!* once you've read 100 pages or more, and *Keep going* before that. Test it by adding 90, then 25. If the bar runs off the end past 100, `min(…, 300)` keeps it at 300 at most. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps/reading-tracker/?full=step-6#step-6](https://tutorials.learningwaypoints.com/code/apps/reading-tracker/?full=step-6#step-6)

<!-- Speaker note: **Cheer** is a sound object, already on the screen. Make it play once when you reach the goal: not again on every tick, and not again when you add more pages. After **Reset**, reaching 100 again should cheer again. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps/reading-tracker/?full=step-7#step-7](https://tutorials.learningwaypoints.com/code/apps/reading-tracker/?full=step-7#step-7)

<!-- Speaker note: Make **🌙 Dark** switch the screen to a dark background and change the button to *☀️ Light*. The next click switches it back. Changing the Title's colour to white (and back) keeps it readable. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps/reading-tracker/?full=step-8#step-8](https://tutorials.learningwaypoints.com/code/apps/reading-tracker/?full=step-8#step-8)

<!-- Speaker note: Your app's ready for the test you sketched. 1. Record it or type it. 2. Tick what *should* happen. Did it fail? Good, your test found something! Check your app first, then your test. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Make: Look back

Every goal used a move you'd built before, and nothing on this page showed you the clicks.

- Which goals did you do on your own, with no hints?
- For any you used help on, which hint was enough? That's the one to try without next time.

Tell a partner one goal that was all you.

<!-- Speaker note: What this step is for: Naming which goals were done unaided, and which help was used, makes the release visible to the student as progress. For students who need more support: Point to the hint links first: each opens the step where they built that move, with its video. For a student who needs more, pair them with someone on the same goal, not someone who's finished. For early finishers: Let the user set their own goal: a second input and a Set goal button that sets Goal from int(...). Check the bar and the cheer still work. The hard part, on purpose: No video can feel like being dropped. Say at the start that every goal is something they've already built, that hints are there and fine to use, and that the aim is one more step on their own than last time, not zero help. When students get stuck: Adding pages joins them on like text (Pages: 03025). Ask: What kind of thing does a text input give you? Fix: Text. int(PagesInput.text) turns it into a number first. / Goal reached! never appears, or flickers. Ask: Is Pages ever exactly 100? Try 90, then 25. Fix: Use ≥ in the condition, so 115 counts too. / The cheer plays over and over. Ask: How often is the condition checked? Fix: Every tick. Add Trigger once while true as its last condition. / Dark mode switches but comes straight back. Ask: How many events say ThemeButton is clicked? Fix: Make it one event, with a sub-event and an Else. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Exit ticket

**Your tracker adds pages in jumps of 25 from 90. Why does Pages = Goal never show the message?**

* 90 + 25 is 115, which isn't 100, so = is never true. Pages ≥ Goal is true at 115.

<!-- Speaker note: Students answer on paper or a mini whiteboard before the reveal. Anyone who cannot answer needs the main idea again next lesson. Where this leads: Next: Team cards, the second On your own lesson, where students make the objects as well as the events. -->
