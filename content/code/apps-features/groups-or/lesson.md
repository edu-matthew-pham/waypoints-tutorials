---
order: 5
unit: logic
title: "Object groups and OR events"
summary: "Put several buttons into one Object Group so a single event handles all of them, and use an OR event when either of two conditions should run the same action."
language: maths
shape: build
hook: "Copy-pasting the same event onto three buttons means fixing every bug three times. Object Groups let one event handle the whole set, and an OR event runs when any one of its conditions is true."
---
**No videos this time.** Build in **Blocks** or **Text** view — each goal ticks as soon as your app has it. Assumes [App Builder apps](../../apps/).

## Try the finished feature

```step
stage: info
insight: "Seeing three different vote buttons drive one shared event — and an OR event highlight popular picks — motivates both abstractions."
try: { playground: appbuilder, starter: "app.json#done", tab: run, level: 4, height: 500 }
check: { type: reflect, text: "I clicked Dodgeball, Relay and Trivia, saw votes count up from one shared event, and saw the Popular choice message trigger on Trivia or at 5 votes." }
```

This is the finished **Quick poll** app. Click **Dodgeball**, **Relay**, and **Trivia**. Notice that all three buttons run one shared event, and the *"Popular choice!"* message appears either when **votes ≥ 5** OR when **lastPick = "Trivia"**.

To see full apps using Object Groups and OR events, open **Flashcards & Quiz Trainer** or **Maker Lab & Gear Loan Tracker** in App Builder's **Create › Templates** gallery.

## Goal 1: handle all three vote buttons with one Object Group

```step
appPicture: [{ click: PizzaButton }]
stage: run
insight: "An Object Group (Family) lets one event pick whichever member was clicked, reading VoteButtons.text without duplicating events."
try: { playground: appbuilder, starter: "app.json#start", keep: build, level: 4, height: 620 }
guide: open
check:
  type: code
  text: "An Object Group called VoteButtons containing PizzaButton, TriviaButton and RelayButton, with one VoteButtons clicked event updating votes, lastPick and StatusText."
  rules: { contains: ["group VoteButtons = [PizzaButton, TriviaButton, RelayButton]"], event: [["when VoteButtons is clicked", "Add 1 to variable votes", "VoteButtons.text", "Set StatusText text to"]] }
  how: { contains: ["group VoteButtons = [PizzaButton, TriviaButton, RelayButton]"], event: [["when VoteButtons is clicked"]] }  # one group event is the point
hint:
  - "In the sidebar, look for **Groups** and create a group named `VoteButtons` containing `PizzaButton`, `TriviaButton`, and `RelayButton`."
  - "Add one event: `VoteButtons is clicked`. Inside it, `VoteButtons.text` automatically reads the text of whichever button was clicked."
  - "Actions in `VoteButtons is clicked`: Add `1` to `votes`, Set `lastPick` to `VoteButtons.text`, and Set `StatusText` text to `\"Votes: {votes} (last: {lastPick})\"`."
```

Instead of writing three near-identical click events for `PizzaButton`, `TriviaButton`, and `RelayButton`:

1. Create an **Object Group** in the sidebar called `VoteButtons` and add `PizzaButton`, `TriviaButton`, and `RelayButton` to it.
2. Write **one** event: when `VoteButtons` is clicked, add `1` to `votes`, set `lastPick` to `VoteButtons.text`, and update `StatusText` to `"Votes: {votes} (last: {lastPick})"`.

```test
Test: Any vote button counts a vote
- Click PizzaButton
- Click RelayButton
Expect:
- votes == 2
- lastPick == "Relay"
- The screen shows "Relay"

Test: The first button counts too
- Click PizzaButton
Expect:
- votes == 1
- lastPick == "Dodgeball"
```

## Goal 2: wire Reset and add an OR event

```step
appPicture: [{ click: TriviaButton }]
stage: run
insight: "An OR event runs whenever any one of its conditions is true, replacing two duplicated events."
try: { playground: appbuilder, starter: "app.json#sol-step-2", keep: build, level: 4, height: 620 }
guide: open
check:
  type: code
  text: "ResetButton resets votes and lastPick; an OR event shows \"Popular choice!\" when votes >= 5 OR lastPick = \"Trivia\"."
  rules: { event: [["when ResetButton is clicked", "Set variable votes to 0"], ["when Variable votes ≥ 5 or when Variable lastPick = \"Trivia\"", "Set StatusText text to"]] }
  how: { event: [["when Variable votes ≥ 5 or when Variable lastPick = \"Trivia\""]] }  # the OR event is the point
hint:
  - "First add a `ResetButton is clicked` event that sets `votes` to `0`, `lastPick` to `\"\"`, and `StatusText` to `\"Votes: 0\"`."
  - "Add a new event with two conditions: `Variable votes ≥ 5` and `Variable lastPick = \"Trivia\"`."
  - "Above the two conditions is a menu that says **ALL of these**. Change it to **ANY of these**, so `or` shows beside the second condition instead of `and`. Then set `StatusText` to `\"Popular choice! Votes: {votes}\"`."
```

1. Make `ResetButton` reset `votes` to `0`, `lastPick` to `""`, and `StatusText` to `"Votes: 0"`.
2. Add an **OR** event: when `votes ≥ 5` **OR** `lastPick = "Trivia"`, set `StatusText` to `"Popular choice! Votes: {votes}"`.

```test
Test: Trivia is popular straight away
- Click TriviaButton
Expect:
- The screen shows "Popular choice!"

Test: Five votes are popular
- Click RelayButton 5 times
Expect:
- The screen shows "Popular choice!"

Test: Reset starts again
- Click RelayButton 2 times
- Click ResetButton
Expect:
- votes == 0
- lastPick == ""
```

## Check: why doesn't an AND event work for Goal 2?

```step
stage: investigate
insight: "Distinguishing AND (all conditions true) from OR (at least one condition true) is a classic logic slip."
check:
  type: question
  q: "You forget to change the Goal 2 event to **ANY of these**, so it still says **ALL of these**. The user clicks Trivia once (votes is 1). What happens?"
  options:
    - "Nothing changes, because votes ≥ 5 is still false and an AND event needs every condition true"
    - "It shows Popular choice right away because lastPick = \"Trivia\" is true on the first click"
    - "App Builder changes the event to ANY of these by itself when two variables are compared"
    - "It resets votes back to 0 because one of the conditions failed the check"
  answer: 0
  feedback: [null, "That only happens with ANY of these. With ALL of these, both conditions have to be true.", "An event stays on ALL of these until you change it.", "A false condition simply skips the event's actions."]
  explain: "With ALL of these, conditions are joined with AND, so every condition must be true at the same time. With ANY of these, the event runs when either votes ≥ 5 or lastPick = \"Trivia\" is true."
```

## Make it yours: add a fourth option with zero new events

```step
stage: make
insight: "Adding a fourth button to the group without writing any new event proves the payoff of Object Groups."
check: { type: reflect, text: "I added a fourth vote button on Design, added it to VoteButtons, and confirmed it counts votes with zero new events." }
```

Add a fourth button on the Design tab (for example *"Board games"*), add it to the `VoteButtons` group, and run the app — it works immediately with **zero** new events!
