---
order: 7
unit: interactive
title: "Spawning copies and grids"
summary: "Create and remove object copies while an app runs, and turn a 2D list into a clickable Grid for boards, seating plans, and beat pads."
language: maths
shape: build
hook: "You don't have to place every target or board square by hand. Spawn copies on the fly for arcade games, or bind a Grid to a 2D list to build a board in one object."
---
**No videos this time.** Build in **Blocks** or **Text** view — each goal ticks as soon as your app has it. Assumes lists from [App Builder apps](../../apps/).

## Try the finished feature

```step
stage: info
insight: "Trying both Create/Destroy copies and a 2D-list Grid in one tiny app contrasts free-positioned dynamic objects with structured row/column grids."
try: { playground: appbuilder, starter: "app.json#done", tab: run, level: 4, height: 520 }
check: { type: reflect, text: "I spawned several stars, clicked them to destroy only the clicked star, and clicked cells on the Grid to toggle them on and off." }
```

This is the finished **Tile studio** app. Click **Spawn star** a few times, then click any star to pop just that one. Below it, click cells on the 3×3 **Grid** to toggle them on and off.

To see full apps built with these features, open **Reflex Target Arcade**, **2D Grid Studio**, or **Jam Pad** in App Builder's **Create › Templates** gallery.

## Goal 1: spawn and destroy Star copies

```step
stage: run
insight: "Create copy spawns a new instance at runtime, and clicking an object picks only that instance so Destroy removes just the one clicked."
try: { playground: appbuilder, starter: "app.json#start", keep: build, level: 4, height: 640 }
guide: open
check:
  type: code
  text: "SpawnButton creates a copy of Star at a random position; clicking Star destroys the clicked copy, adds 1 to popped, and updates ScoreText."
  rules: { event: [["when SpawnButton is clicked", "Create copy of Star at"], ["when Star is clicked", "Destroy Star", "Add 1 to variable popped", "Set ScoreText text to"]] }
  how: { event: [["when SpawnButton is clicked", "Create copy of Star at"], ["when Star is clicked", "Destroy Star"]] }
hint:
  - "Under `SpawnButton is clicked`, look under Star's actions for **Create copy of Star at x, y** — use `random(80, 300)` for x and `random(100, 170)` for y."
  - "Add a `Star is clicked` event with **Destroy Star**, **Add 1 to variable popped**, and **Set ScoreText text to** `\"Popped: {popped}\"`."
  - "Because `Star is clicked` picks only the star you clicked, `Destroy Star` removes just that one copy."
```

1. When `SpawnButton` is clicked, **Create copy of Star** at `random(80, 300)`, `random(100, 170)`.
2. When `Star` is clicked, **Destroy Star**, add `1` to `popped`, and update `ScoreText` to `"Popped: {popped}"`.

```test
Test: Spawn star makes a new copy
- Click SpawnButton 2 times
Expect:
- Star has 3 copies

Test: Clicking a star destroys only that one and counts it
- Click SpawnButton 2 times
- Click Star copy 2
Expect:
- Star has 2 copies
- popped == 1
- The screen shows "1"
```

## Goal 2: show a 2D list as a clickable Grid

```step
stage: run
insight: "A Grid object renders a 2D list (list of lists) and reports clickedRow and clickedCol so one event toggles any cell."
try: { playground: appbuilder, starter: "app.json#sol-step-2", keep: build, level: 4, height: 640 }
guide: open
check:
  type: code
  text: "A Grid called PadGrid showing board, with an item-clicked event toggling board[PadGrid.clickedRow][PadGrid.clickedCol]."
  rules: { contains: ["object PadGrid (grid)", "shows board"], event: [["when An item in PadGrid is clicked", "Set cell PadGrid.clickedRow, PadGrid.clickedCol of list board to"]] }
hint:
  - "On the Design tab, add a **Grid** object (from Data), rename it `PadGrid`, set **Shows** to `board`, and set **Style** to `Toggle`."
  - "Add an event: `An item in PadGrid is clicked`."
  - "Action (under Lists): **Set cell `PadGrid.clickedRow`, `PadGrid.clickedCol` of list `board` to** `1 - board[PadGrid.clickedRow][PadGrid.clickedCol]` (flips 0 to 1 and 1 to 0)."
```

The 3×3 2D list `board` (`[[0,0,0], [0,0,0], [0,0,0]]`) is already in the sidebar.

1. Add a **Grid** object (from **Data**), rename it `PadGrid`, set **Shows** to `board`, and set its **Style** to **Toggle** (so `1` lights up and `0` stays off).
2. When **An item in `PadGrid` is clicked**, set cell `PadGrid.clickedRow`, `PadGrid.clickedCol` of `board` to `1 - board[PadGrid.clickedRow][PadGrid.clickedCol]`.

*Why `1 - value`?* When a cell is `0`, `1 - 0 = 1`; when it is `1`, `1 - 1 = 0`. One formula toggles both ways with no `If/Else` needed.

## Check: why does Destroy Star only remove one star?

```step
stage: investigate
insight: "Understanding instance picking on triggers explains why one Destroy action doesn't wipe every copy on screen."
check:
  type: question
  q: "There are 5 stars on screen and you click one of them. Why does 'Destroy Star' remove only the star you clicked instead of all 5?"
  options:
    - "The 'Star is clicked' trigger picks only that one copy for the actions in that event"
    - "Destroy can only ever delete one copy per click, starting from the oldest star"
    - "Only newly spawned copies can be destroyed; the original star stays on screen"
    - "Random positions give each star a separate object name behind the scenes"
  answer: 0
  feedback: [null, "If you ran Destroy Star inside a button click (without picking a star), it would destroy every star on screen.", "The original star is just another copy and can be destroyed too.", "All copies share the same object name Star; picking chooses which copy an event acts on."]
  explain: "In App Builder, 'Star is clicked' narrows the picked set to the single copy you clicked, so Destroy Star only removes that one. Running Destroy Star inside a different event (like a Reset button) destroys every copy."
```

## Make it yours: add a Clear stars button or a 4×4 board

```step
stage: make
insight: "Trying either a 'Clear all stars' button (unpicked Destroy) or resizing the 2D list reinforces both concepts."
check: { type: reflect, text: "I either added a Clear button that destroys all stars at once, or expanded board to 4×4 and saw PadGrid resize automatically." }
```

Pick one:
- Add a **Clear stars** button whose click event calls `Destroy Star` (notice that because no single star was picked, it clears **every** star at once!), **or**
- Edit `board` in the sidebar to add a 4th row and 4th column and watch `PadGrid` become a 4×4 board automatically.
