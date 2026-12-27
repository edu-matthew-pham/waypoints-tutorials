---
order: 2
unit: layout
title: "Themes and dropdowns"
summary: "Style a whole app in one click with a Project Theme, and let users pick from fixed or data-driven choices with a Dropdown."
language: maths
shape: build
hook: "Typing into a text box invites typos. A Dropdown gives clean choices, and a Theme gives the whole app a consistent look in seconds."
---
**No videos this time.** Build in **Blocks** or **Text** view — each goal ticks as soon as your app has it. Assumes [App Builder apps](../../apps/).

## Try the finished feature

```step
stage: info
insight: "Trying a themed app with a Dropdown shows how one choice control replaces free-text parsing and manual dark-mode styling."
try: { playground: appbuilder, starter: "app.json#done", tab: run, level: 2, height: 520 }
check: { type: reflect, text: "I picked different clubs from the Dropdown and watched the status text update." }
```

This is the finished **Club sign-up** app in Dark theme. Pick a club from the **Dropdown** and watch the status text update immediately.

To see full apps using Themes and Dropdowns, open **Budget & Expense Tracker** or **Checklist & Habit Tracker** in App Builder's **Create › Templates** gallery.

## Goal 1: switch to Dark theme and add a Dropdown

```step
stage: run
insight: "Project themes style every control consistently, and a Dropdown restricts input to valid options."
try: { playground: appbuilder, starter: "app.json#start", keep: build, level: 2, height: 600 }
guide: open
check:
  type: code
  text: "App uses Dark theme and has a Dropdown called ClubPicker."
  rules: { contains: ["theme dark", "object ClubPicker (dropdown)"] }
hint:
  - "Themes live in Design › App settings (under the screen list in the sidebar), not on a single object."
  - "Add a Dropdown object from the Choices category, rename it ClubPicker, and set its Options to `Chess, Robotics, Choir`."
  - "In Design: set Theme to Dark, add a Dropdown, rename it `ClubPicker`, and put `Chess, Robotics, Choir` in Options."
```

1. In the **Design** sidebar under **App settings**, change the **Theme** to **Dark** (you can also try Warm or High contrast later).
2. Add a **Dropdown** (from **Choices**), rename it `ClubPicker`, and set its **Options** to `Chess, Robotics, Choir`.

## Goal 2: respond when the choice changes

```step
appPicture: [{ choose: [ClubPicker, Robotics] }]
stage: run
insight: "A Dropdown fires its own 'choice changes' trigger and exposes its current selection as ClubPicker.value."
try: { playground: appbuilder, starter: "app.json#sol-step-2", keep: build, level: 2, height: 600 }
guide: open
check:
  type: code
  text: "When ClubPicker choice changes, StatusText shows ClubPicker.value."
  rules: { event: [["when ClubPicker choice changes", "Set StatusText text to", "ClubPicker.value"]] }
hint:
  - "Add an event with the trigger on ClubPicker: `ClubPicker choice changes`."
  - "Use `Set StatusText text to` and put `{ClubPicker.value}` inside the quotes."
  - "Event: `ClubPicker choice changes` → `Set StatusText text to \"Selected: {ClubPicker.value}\"`."
```

When the user picks a club from `ClubPicker`, update `StatusText` to show their choice, such as `Selected: Robotics`.

```test
Test: Choosing a club shows it
- Choose "Robotics" in ClubPicker
Expect:
- contains(StatusText.text, "Robotics") == true

Test: Choosing again shows the new club
- Choose "Robotics" in ClubPicker
- Choose "Choir" in ClubPicker
Expect:
- contains(StatusText.text, "Choir") == true
```

## Check: why use a Dropdown instead of a Text input?

```step
stage: investigate
insight: "Restricting user input to a known set of options prevents spelling mismatches in conditions and filters."
check:
  type: question
  q: "Your app checks whether the user picked \"Robotics\". Why is a Dropdown more reliable than a Text input here?"
  options:
    - "The user can only pick from the exact options you listed, avoiding typos and extra spaces"
    - "A Text input cannot be read inside an event condition or compared with quotes"
    - "Dropdowns automatically save the user's pick between visits without turning on Remember"
    - "A Text input only accepts numbers and throws an error when the user types letters"
  answer: 0
  feedback: [null, "Text inputs can be compared, but 'robotics ' or 'Robotcs' will not match 'Robotics'.", "Dropdowns do not auto-save; use a remembered variable if you want to keep the choice.", "Text inputs accept any text — that is why typos happen."]
  explain: "A Dropdown guarantees the value matches one of your exact options, so later conditions and filters never break on a misspelling or stray space."
```

## Make it yours: wire up the Reset button

```step
stage: make
insight: "Set choice lets events reset or change a Dropdown programmatically, keeping UI and state aligned."
try: { playground: appbuilder, starter: "app.json#sol-step-3", keep: build, level: 2, height: 600 }
guide: open
check:
  type: code
  text: "Clicking ResetButton sets ClubPicker's choice back to \"Chess\" and updates StatusText."
  rules: { event: [["when ResetButton is clicked", "Set ClubPicker choice to \"Chess\"", "Set StatusText text to"]] }
hint:
  - "Add a `ResetButton is clicked` event."
  - "Use `Set ClubPicker choice to \"Chess\"` (under ClubPicker's actions) and also update `StatusText`."
  - "Note that setting a Dropdown's choice from an event does not fire `choice changes`, so update `StatusText` in the same event."
```

Make **Reset** set `ClubPicker` back to `"Chess"` and update `StatusText` to match.

*Tip for your own data apps:* At Level 3–4, a Dropdown's **Shows** setting can read its choices straight from a **List** or a **Table** column, so you don't have to keep the same list updated in two places.

```test
Test: Reset goes back to Chess
- Choose "Choir" in ClubPicker
- Click ResetButton
Expect:
- ClubPicker.value == "Chess"
- contains(StatusText.text, "Chess") == true
```

