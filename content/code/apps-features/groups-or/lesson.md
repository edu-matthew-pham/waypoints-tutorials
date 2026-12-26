---
order: 5
unit: logic
title: "Object groups and OR blocks"
summary: "Put several buttons into one Object Group so a single event handles all of them, and use an OR block when either of two conditions should trigger the same action."
language: maths
shape: build
hook: "Copy-pasting the same event onto three buttons means fixing every bug three times. Object Groups let one event handle the whole set, and OR blocks combine alternative checks cleanly."
---
**No videos this time.** Build in **Blocks** or **Text** view — each goal ticks as soon as your app has it. Assumes [App Builder apps](../../apps/).

## Try the finished feature

```step
stage: info
insight: "Seeing three different vote buttons drive one shared event — and an OR event highlight popular picks — motivates both abstractions."
try: { playground: appbuilder, starter: "app.json#done", tab: run, level: 4, height: 500 }
check: { type: reflect, text: "I clicked Dodgeball, Relay and Trivia, saw Votes count up from one shared event, and saw the Popular choice message trigger on Trivia or at 5 votes." }
```

This is the finished **Quick poll** app. Click **Dodgeball**, **Relay**, and **Trivia**. Notice that all three buttons run one shared event, and the *"Popular choice!"* message appears either when **Votes ≥ 5** OR when **LastPick = "Trivia"**.

To see full apps using Object Groups and OR blocks, open **Flashcards & Quiz Trainer** or **Maker Lab & Gear Loan Tracker** in App Builder's **Create › Templates** gallery.

## Goal 1: handle all three vote buttons with one Object Group

```step
appPicture: [{ click: PizzaBtn }]
stage: run
insight: "An Object Group (Family) lets one event pick whichever member was clicked, reading VoteBtns.text without duplicating events."
try: { playground: appbuilder, starter: "app.json#start", keep: build, level: 4, height: 620 }
guide: open
check:
  type: code
  text: "An Object Group called VoteBtns containing PizzaBtn, TriviaBtn and RelayBtn, with one VoteBtns clicked event updating Votes, LastPick and StatusText."
  rules: { contains: ["group VoteBtns = [PizzaBtn, TriviaBtn, RelayBtn]"], event: [["when VoteBtns is clicked", "Add 1 to variable Votes", "VoteBtns.text", "Set StatusText text to"]] }
  how: { contains: ["group VoteBtns = [PizzaBtn, TriviaBtn, RelayBtn]"], event: [["when VoteBtns is clicked"]] }  # one group event is the point
hint:
  - "In the sidebar, look for **Groups** and create a group named `VoteBtns` containing `PizzaBtn`, `TriviaBtn`, and `RelayBtn`."
  - "Add one event: `VoteBtns is clicked`. Inside it, `VoteBtns.text` automatically reads the text of whichever button was clicked."
  - "Actions in `VoteBtns is clicked`: Add `1` to `Votes`, Set `LastPick` to `VoteBtns.text`, and Set `StatusText` text to `\"Votes: {Votes} (last: {LastPick})\"`."
```

Instead of writing three near-identical click events for `PizzaBtn`, `TriviaBtn`, and `RelayBtn`:

1. Create an **Object Group** in the sidebar called `VoteBtns` and add `PizzaBtn`, `TriviaBtn`, and `RelayBtn` to it.
2. Write **one** event: when `VoteBtns` is clicked, add `1` to `Votes`, set `LastPick` to `VoteBtns.text`, and update `StatusText` to `"Votes: {Votes} (last: {LastPick})"`.

```test
Test: Any vote button counts a vote
- Click PizzaBtn
- Click RelayBtn
Expect:
- Votes == 2
- LastPick == "Relay"
- The screen shows "Relay"

Test: The first button counts too
- Click PizzaBtn
Expect:
- Votes == 1
- LastPick == "Dodgeball"
```

## Goal 2: wire Reset and add an OR event

```step
appPicture: [{ click: TriviaBtn }]
stage: run
insight: "A whole-event OR block runs whenever any one of its conditions is true, replacing two duplicated events."
try: { playground: appbuilder, starter: "app.json#sol-step-2", keep: build, level: 4, height: 620 }
guide: open
check:
  type: code
  text: "ResetBtn resets Votes and LastPick; an OR event shows \"Popular choice!\" when Votes >= 5 OR LastPick = \"Trivia\"."
  rules: { event: [["when ResetBtn is clicked", "Set variable Votes to 0"], ["when Variable Votes ≥ 5 or when Variable LastPick = \"Trivia\"", "Set StatusText text to"]] }
  how: { event: [["when Variable Votes ≥ 5 or when Variable LastPick = \"Trivia\""]] }  # the OR event is the point
hint:
  - "First add a `ResetBtn is clicked` event that sets `Votes` to `0`, `LastPick` to `\"\"`, and `StatusText` to `\"Votes: 0\"`."
  - "Add a new event with two conditions: `Variable Votes ≥ 5` and `Variable LastPick = \"Trivia\"`."
  - "Click the event's `⋯` menu and switch it to **OR block** (so it reads `or` instead of `and`), then set `StatusText` to `\"Popular choice! Votes: {Votes}\"`."
```

1. Make `ResetBtn` reset `Votes` to `0`, `LastPick` to `""`, and `StatusText` to `"Votes: 0"`.
2. Add an **OR** event: when `Votes ≥ 5` **OR** `LastPick = "Trivia"`, set `StatusText` to `"Popular choice! Votes: {Votes}"`.

```test
Test: Trivia is popular straight away
- Click TriviaBtn
Expect:
- The screen shows "Popular choice!"

Test: Five votes are popular
- Click RelayBtn 5 times
Expect:
- The screen shows "Popular choice!"

Test: Reset starts again
- Click RelayBtn 2 times
- Click ResetBtn
Expect:
- Votes == 0
- LastPick == ""
```

## Check: why doesn't an AND event work for Goal 2?

```step
stage: investigate
insight: "Distinguishing AND (all conditions true) from OR (at least one condition true) is a classic logic slip."
check:
  type: question
  q: "You forget to switch the Goal 2 event to an OR block, leaving it as a normal AND event. The user clicks Trivia once (Votes is 1). What happens?"
  options:
    - "Nothing changes, because Votes ≥ 5 is still false and an AND event needs every condition true"
    - "It shows Popular choice right away because LastPick = \"Trivia\" is true on the first click"
    - "App Builder turns the event into an OR block automatically when two variables are compared"
    - "It resets Votes back to 0 because one of the conditions failed the check"
  answer: 0
  feedback: [null, "That only happens in an OR block; a normal event requires BOTH conditions to be true.", "Normal events always default to AND unless you switch them to OR.", "A false condition simply skips the event's actions."]
  explain: "In a normal event, conditions are joined with AND — every condition must be true at the same time. Switching the event to an OR block lets it run when either Votes ≥ 5 or LastPick = \"Trivia\" is true."
```

## Make it yours: add a fourth option with zero new events

```step
stage: make
insight: "Adding a fourth button to the group without writing any new event proves the payoff of Object Groups."
check: { type: reflect, text: "I added a fourth vote button on Design, added it to VoteBtns, and confirmed it counts votes with zero new events." }
```

Add a fourth button on the Design tab (for example *"Board games"*), add it to the `VoteBtns` group, and run the app — it works immediately with **zero** new events!
