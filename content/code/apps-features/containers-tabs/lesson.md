---
order: 1
unit: layout
title: "Containers and tabs"
summary: "Arrange buttons automatically in a row Container, and put separate views inside Tabs so switching never wipes what the user typed."
language: maths
shape: build
hook: "Dragging buttons pixel by pixel breaks as soon as you add one more. Containers line them up for you, and Tabs keep several views on one screen without losing state."
---
**No videos this time.** Build in **Blocks** or **Text** view — each goal ticks as soon as your app has it. Assumes [App Builder apps](../../apps/).

## Try the finished feature

```step
stage: info
insight: "Seeing a Container row and state-preserving Tabs in action shows why layout objects save time over manual positioning and separate screens."
try: { playground: appbuilder, starter: "app.json#done", tab: run, level: 3, height: 560 }
check: { type: reflect, text: "I typed a note on the Notes tab, switched to Progress, clicked +15 min, and switched back to see my note still there." }
```

This is the finished **Quick study** app. Type something in the box on the **Notes** tab, switch to **Progress**, click **+15 min**, then switch back to **Notes** — your note is still there. Going to another screen resets objects; **Tabs** keep their state.

To see full apps built with Containers and Tabs, open the **Calculator & Converter Toolkit** or **Recipe Box & Catalogue** in App Builder's **Create › Templates** gallery.

## Goal 1: line up the buttons in a row Container

```step
appPicture: [{ click: Add5Button }, { click: Add15Button }]
stage: run
insight: "Nesting buttons inside a Row container replaces manual x/y placement and keeps spacing even when buttons resize or wrap."
try: { playground: appbuilder, starter: "app.json#start", keep: build, level: 3, height: 640 }
guide: open
check:
  type: code
  text: "A Row Container called ActionBar holding Add5Button, Add15Button and ResetButton."
  rules: { contains: ["object ActionBar (container)", "layout row", "object Add5Button (button) text \"+5 min\" in ActionBar", "object Add15Button (button) text \"+15 min\" in ActionBar", "object ResetButton (button) text \"Reset\" in ActionBar"] }
hint:
  - "Add a Container object from the Layout category, name it ActionBar, and set its Layout to Row."
  - "Dragging a button over a Container won't put it inside. Select each button on the Design tab and choose ActionBar under Properties › Inside."
  - "In Design: add a Container, rename it ActionBar, and set Layout to Row. Then select Add5Button, Add15Button, and ResetButton one by one and set Inside to ActionBar (tick Fill if you want them to share the width evenly)."
```

The three buttons (`Add5Button`, `Add15Button`, `ResetButton`) are currently placed by hand.

1. On the **Design** tab, add a **Container** object and rename it `ActionBar`.
2. In its Properties, set **Layout** to **Row** (with a small gap such as `10`).
3. Select each of the three buttons (`Add5Button`, `Add15Button`, `ResetButton`) and set **Inside** to `ActionBar`.

## Goal 2: put Notes and Progress inside Tabs

```step
stage: run
insight: "Assigning each child to a named tab lets one screen hold multiple panels without hiding/showing groups in events."
try: { playground: appbuilder, starter: "app.json#sol-step-2", keep: build, level: 3, height: 640 }
guide: open
check:
  type: code
  text: "A Tabs object called StudyTabs with tabs \"Notes, Progress\", holding NoteInput on Notes and TotalText on Progress."
  rules: { contains: ["object StudyTabs (tabs)", "tabs \"Notes, Progress\"", "object NoteInput (text input) text \"\" in StudyTabs tab \"Notes\"", "object TotalText (text) text \"Total: 0 min\" in StudyTabs tab \"Progress\""] }
hint:
  - "Add a Tabs object from Layout, rename it StudyTabs, and set its Tabs list to `Notes, Progress`."
  - "Select NoteInput and set Inside to StudyTabs and Tab to Notes. Do the same for TotalText on Progress."
  - "Check the sidebar tree: NoteInput should sit under StudyTabs (Notes) and TotalText under StudyTabs (Progress). Run the app and test switching tabs."
```

Right now `NoteInput` and `TotalText` both sit on the open screen.

1. Add a **Tabs** object (from **Layout**), rename it `StudyTabs`, and type `Notes, Progress` into **Tabs**. Make it tall enough (around height `220`) to hold what goes inside it.
2. Put `NoteInput` **Inside** `StudyTabs` on tab **Notes**.
3. Put `TotalText` **Inside** `StudyTabs` on tab **Progress**.

Run the app: type a note, switch to **Progress**, click **+15 min**, and switch back to **Notes**.

## Check: why didn't dragging put the button inside?

```step
stage: investigate
insight: "Explicit nesting via Properties › Inside prevents clipped containers from swallowing or losing dragged objects."
check:
  type: question
  q: "You drag a button on top of a Row Container on the canvas, but it still does not line up with the other buttons inside. Why?"
  options:
    - "Canvas dragging only moves objects inside their current parent; you must set Inside to the Container"
    - "Row Containers only hold text labels and cannot accept buttons as child objects"
    - "The Container must be locked in the sidebar before dragged objects can snap into it"
    - "You need to write an On start of screen event to attach each button to the Container"
  answer: 0
  feedback: [null, "Containers can hold buttons, inputs, text, images and even other Containers.", "There is no lock-to-snap step; nesting is chosen in Properties.", "Layout nesting is set on the Design tab, not in events."]
  explain: "In App Builder, dragging on the canvas always stays inside the object's current parent so nothing vanishes inside a clipped box. Use Properties › Inside (or + Add object inside) to move an object into or out of a Container or Tabs panel."
```

## Make it yours: add a third tab

```step
stage: make
insight: "Extending a Tabs object by one tab and one child tests the pattern without any scaffolding."
try: { playground: appbuilder, starter: "app.json#sol-step-3", keep: build, level: 3, height: 600 }
guide: open
check:
  type: code
  text: "StudyTabs includes a third tab \"Goal\" with a Text object inside it."
  rules: { contains: ["tabs \"Notes, Progress, Goal\"", "in StudyTabs tab \"Goal\""] }
hint:
  - "Add `, Goal` to StudyTabs's Tabs property."
  - "Add a Text object (or use + Add object inside on StudyTabs) and set its Tab to Goal."
  - "Run the app and switch across all three tabs to check each panel shows only its own objects."
```

Add a third tab called **Goal** to `StudyTabs` (so its Tabs list reads `Notes, Progress, Goal`), and place a Text object inside the **Goal** tab (for example *"Aim for 30 minutes today."*).

Then try adding a **Container** or **Tabs** panel to one of your own apps.
