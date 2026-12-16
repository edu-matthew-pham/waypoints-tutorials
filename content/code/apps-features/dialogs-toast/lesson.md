---
order: 4
unit: logic
title: "Dialogs and toast"
summary: "Ask for a quick input with a Prompt dialog, guard destructive buttons with a Confirm dialog, and flash brief status messages with Toast."
language: maths
shape: build
hook: "One accidental click on Clear all shouldn't wipe a student's work. Confirm dialogs ask first, Prompt dialogs grab quick input without extra text boxes, and Toasts confirm what happened."
---
**Pick-and-choose feature module (no videos).** Work in **Blocks** or **Text** view — each goal ticks when your app has it. Assumes [App Builder apps](../../apps/).

## Try the finished feature

```step
stage: info
insight: "Testing Prompt, Confirm (both OK and Cancel) and Toast shows the asynchronous request-then-confirmed pattern."
try: { playground: appbuilder, starter: "app.json#done", tab: run, level: 3, height: 520 }
check: { type: reflect, text: "I added a note with the Prompt dialog, clicked Clear all then Cancel to see nothing erased, then clicked OK to clear and see the Toast." }
```

This is the finished **Quick notes** app. Click **Add note** to type into a Prompt dialog, then click **Clear all** — try **Cancel** first (your notes stay safe), then **OK** (notes clear and a Toast banner flashes at the bottom).

To see full apps using Dialogs and Toasts, open **Maker Lab & Gear Loan Tracker** or **Checklist & Habit Tracker** in App Builder's **Templates** gallery.

## Goal 1: add a note with a Prompt dialog and Toast

```step
stage: run
insight: "Dialogs split an interaction into two events: opening the dialog with a tag, and handling 'Dialog <tag> is confirmed' with Dialog.value."
try: { playground: appbuilder, starter: "app.json#start", keep: build, level: 3, height: 620 }
guide: open
check:
  type: code
  text: "Clicking AddBtn opens an input dialog tagged \"add\"; confirming \"add\" appends Dialog.value to Notes and shows a toast."
  rules: { event: [["when AddBtn is clicked", "Ask input", "as \"add\""], ["when Dialog \"add\" is confirmed", "Add Dialog.value to the end of list Notes", "Show toast"]] }
hint:
  - "This takes two events: one when `AddBtn` is clicked (opening the dialog), and one when the user clicks OK."
  - "Under System actions, choose **Ask input … as …** with tag `\"add\"`. Then add a new event with the System trigger **Dialog … is confirmed** matching `\"add\"`."
  - "Inside `Dialog \"add\" is confirmed`: add `Dialog.value` to `Notes`, and **Show toast** `\"Note added\"`."
```

Instead of putting a Text input permanently on the screen, use a **Prompt** dialog when **Add note** is clicked:

1. When `AddBtn` is clicked, **Ask input** `"New note:"` as `"add"`.
2. Add a second event: when **Dialog `"add"` is confirmed**, add `Dialog.value` to the end of `Notes` and **Show toast** `"Note added"`.

## Goal 2: guard Clear all with a Confirm dialog

```step
stage: run
insight: "A second dialog uses its own tag (\"clear\") so the same trigger type can tell which dialog the user confirmed."
try: { playground: appbuilder, starter: "app.json#sol-step-2", keep: build, level: 3, height: 620 }
guide: open
check:
  type: code
  text: "Clicking ClearBtn opens a confirm dialog tagged \"clear\"; confirming \"clear\" clears Notes and shows a toast."
  rules: { event: [["when ClearBtn is clicked", "Ask confirm", "as \"clear\""], ["when Dialog \"clear\" is confirmed", "Clear list Notes", "Show toast"]] }
hint:
  - "When `ClearBtn` is clicked, do NOT clear `Notes` right away — open **Ask confirm** with tag `\"clear\"`."
  - "Add a `Dialog \"clear\" is confirmed` event that clears `Notes` and shows a toast (e.g. `\"All notes cleared\"`)."
  - "Test both Cancel (notes stay) and OK (notes clear and toast appears)."
```

Make **Clear all** ask for confirmation first:

1. When `ClearBtn` is clicked, **Ask confirm** `"Delete every note?"` as `"clear"`.
2. When **Dialog `"clear"` is confirmed**, **Clear list** `Notes` and **Show toast** `"All notes cleared"`.

## Check: why do dialogs need a tag?

```step
stage: investigate
insight: "Tags route the single Dialog-confirmed trigger to the right action when an app has more than one dialog."
check:
  type: question
  q: "Your app opens a confirm dialog tagged \"clear\", but the confirmed event listens for \"delete\". What happens when the user clicks OK?"
  options:
    - "Nothing runs, because the confirmed event only fires when its tag matches \"clear\""
    - "Both \"add\" and \"delete\" events run at the same time as soon as OK is clicked"
    - "The app clears the list anyway because ClearBtn was the last button clicked"
    - "App Builder renames the dialog tag automatically to match the first event"
  answer: 0
  feedback: [null, "Only events whose tag matches the dialog's tag will fire.", "The button click event already finished when it opened the dialog.", "Tags must be spelt the same in both events."]
  explain: "An app can have many dialogs. The tag (like \"add\" or \"clear\") connects each Ask action to its matching Dialog confirmed event, so both must use the exact same spelling."
```

## Make it yours: ignore blank notes

```step
stage: make
insight: "Guarding Dialog.value != \"\" prevents empty items from cluttering the list when the user presses OK without typing."
check: { type: reflect, text: "I added a check so pressing OK on an empty Prompt dialog doesn't add a blank line to Notes (and shows a Toast instead)." }
```

In your `Dialog "add" is confirmed` event, add a sub-event checking `Dialog.value ≠ ""` before adding to `Notes`, with an **Else** that shows a toast like `"Nothing typed"`.

Then try adding a **Confirm** dialog to any delete or reset button in one of your own apps.
