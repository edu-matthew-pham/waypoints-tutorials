---
marp: true
theme: default
html: true
---

# Object groups and OR events

App features · Feedback and cleaner logic

<!-- Speaker note: A short, self-contained build (no videos) on replacing repeated button events with an Object Group and combining two conditions in one OR event. About 15 minutes (Try 2 min · Goal 1 5 min · Goal 2 4 min · Check & Make 4 min). -->

---

## Today

- I can group several objects into an Object Group so one event handles all of them.
- I can change an event to ANY of these when any one of its conditions should trigger the actions.

<!-- Speaker note: Before class: A natural follow-on once students have seen Functions and All screens in App Builder apps › Tidy up (Level 4, no videos). Core Digital Technologies skill (T23): cutting repetition with object groups and combining conditions with AND vs OR. Teacher: Highlight the Make step: adding a fourth button to VoteButtons requires zero new events. -->

---

## Why it matters

> Copy-pasting the same event onto three buttons means fixing every bug three times. Object Groups let one event handle the whole set, and an OR event runs when any one of its conditions is true.

<!-- Speaker note: **No videos this time.** Build in **Blocks** or **Text** view — each goal ticks as soon as your app has it. Assumes [App Builder apps](../../apps/). -->

---

## Try the finished feature

This is the finished **Quick poll** app. Click **Dodgeball**, **Relay**, and **Trivia**. Notice that all three buttons run one shared event, and the *"Popular choice!"* message appears either when **votes ≥ 5** OR when **lastPick = "Trivia"**.

To see full apps using Object Groups and OR events, open **Flashcards & Quiz Trainer** or **Maker Lab & Gear Loan Tracker** in App Builder's **Create › Templates** gallery.

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps-features/groups-or/?full=step-2#step-2](https://tutorials.learningwaypoints.com/code/apps-features/groups-or/?full=step-2#step-2)

<!-- Speaker note: Instead of writing three near-identical click events for `PizzaButton`, `TriviaButton`, and `RelayButton`: 1. Create an **Object Group** in the sidebar called `VoteButtons` and add `PizzaButton`, `TriviaButton`, and `RelayButton` to it. 2. Write **one** event: when `VoteButtons` is clicked, add `1` to `votes`, set `lastPick` to `VoteButtons.text`, and update `StatusText` to `"Votes: {votes} (last: {lastPick})"`. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps-features/groups-or/?full=step-3#step-3](https://tutorials.learningwaypoints.com/code/apps-features/groups-or/?full=step-3#step-3)

<!-- Speaker note: 1. Make `ResetButton` reset `votes` to `0`, `lastPick` to `""`, and `StatusText` to `"Votes: 0"`. 2. Add an **OR** event: when `votes ≥ 5` **OR** `lastPick = "Trivia"`, set `StatusText` to `"Popular choice! Votes: {votes}"`. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Check: why doesn't an AND event work for Goal 2?

**You forget to change the Goal 2 event to **ANY of these**, so it still says **ALL of these**. The user clicks Trivia once (votes is 1). What happens?**

- It shows Popular choice right away because lastPick = "Trivia" is true on the first click
- It resets votes back to 0 because one of the conditions failed the check
- Nothing changes, because votes ≥ 5 is still false and an AND event needs every condition true
- App Builder changes the event to ANY of these by itself when two variables are compared

* Answer: Nothing changes, because votes ≥ 5 is still false and an AND event needs every condition true

<!-- Speaker note: With ALL of these, conditions are joined with AND, so every condition must be true at the same time. With ANY of these, the event runs when either votes ≥ 5 or lastPick = "Trivia" is true. What this step is for: Distinguishing AND (all conditions true) from OR (at least one condition true) is a classic logic slip. -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 20px; }</style>

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Make it yours: add a fourth option with zero new events

Add a fourth button on the Design tab (for example *"Board games"*), add it to the `VoteButtons` group, and run the app — it works immediately with **zero** new events!

<!-- Speaker note: What this step is for: Adding a fourth button to the group without writing any new event proves the payoff of Object Groups. For students who need more support: Point students to 💡 Hint and the Blocks guide. For early finishers: Use find(Table, "field", value) alongside an Object Group to look up details for whichever button was clicked. The hard part, on purpose: Students sometimes try to put a trigger (like 'is clicked') in with the conditions ANY of these covers. A trigger always has to happen; ALL or ANY is only about the conditions under it. When students get stuck: Event still requires both votes >= 5 and Trivia. Ask: Does the event heading say 'or' between the two conditions? Fix: Above the event's conditions, change ALL of these to ANY of these (or change 'and' to 'or' in Text view). / lastPick stays empty when a button is clicked. Ask: Which object's .text are you reading? Fix: Use VoteButtons.text so App Builder reads the specific button that was clicked. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Exit ticket

**If you have 10 category buttons that all do the same job, why use an Object Group instead of 10 click events?**

* You only write and fix the logic in one place, and adding an 11th button needs no new events.

<!-- Speaker note: Students answer on paper or a mini whiteboard before the reveal. Anyone who cannot answer needs the main idea again next lesson. Where this leads: Pairs well with Spawning copies and grids or any quiz/toolkit app with repeated buttons. -->
