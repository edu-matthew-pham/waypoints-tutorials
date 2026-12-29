---
marp: true
theme: default
html: true
---

# Spawning copies and grids

App features · Interactive and games

<!-- Speaker note: A short, self-contained build (no videos) on creating and removing copies while an app runs, and turning a 2D list into a clickable Grid. About 20 minutes (Try 3 min · Goal 1 6 min · Goal 2 6 min · Check & Make 5 min). -->

---

## Today

- I can spawn new copies of an object while an app runs and destroy only the picked copy.
- I can display a 2D list as a clickable Grid and update a cell using clickedRow and clickedCol.

<!-- Speaker note: Before class: Connects picking (from Creature stats) and counting from 0 (from Data apps) to games, seating plans, and beat pads (Level 4, no videos). Core Digital Technologies skill (T23): storing a 2D board in a list of lists and managing object copies while an app runs. Teacher: Watch the board 2D list in the sidebar while clicking cells on PadGrid so students see the 0s and 1s flip live. Teacher: Contrast 'Star is clicked → Destroy Star' (one copy) with 'ClearButton is clicked → Destroy Star' (all copies). -->

---

## Why it matters

> You don't have to place every target or board square by hand. Spawn copies on the fly for arcade games, or bind a Grid to a 2D list to build a board in one object.

<!-- Speaker note: **No videos this time.** Build in **Blocks** or **Text** view — each goal ticks as soon as your app has it. Assumes lists from [App Builder apps](../../apps/). -->

---

## Try the finished feature

This is the finished **Tile studio** app. Click **Spawn star** a few times, then click any star to pop just that one. Below it, click cells on the 3×3 **Grid** to toggle them on and off.

To see full apps built with these features, open **Reflex Target Arcade**, **2D Grid Studio**, or **Jam Pad** in App Builder's **Create › Templates** gallery.

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps-features/copies-grids/?full=step-2#step-2](https://tutorials.learningwaypoints.com/code/apps-features/copies-grids/?full=step-2#step-2)

<!-- Speaker note: 1. When `SpawnButton` is clicked, **Create copy of Star** at `random(80, 300)`, `random(100, 170)`. 2. When `Star` is clicked, **Destroy Star**, add `1` to `popped`, and update `ScoreText` to `"Popped: {popped}"`. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps-features/copies-grids/?full=step-3#step-3](https://tutorials.learningwaypoints.com/code/apps-features/copies-grids/?full=step-3#step-3)

<!-- Speaker note: The 3×3 2D list `board` (`[[0,0,0], [0,0,0], [0,0,0]]`) is already in the sidebar. 1. Add a **Grid** object (from **Data**), rename it `PadGrid`, set **Shows** to `board`, and set its **Style** to **Toggle** (so `1` lights up and `0` stays off). 2. When **An item in `PadGrid` is clicked**, set cell `PadGrid.clickedRow`, `PadGrid.clickedCol` of `board` to `1 - board[PadGrid.clickedRow][PadGrid.clickedCol]`. *Why `1 - value`?* When a cell is `0`, `1 - 0 = 1`; when it is `1`, `1 - 1 = 0`. One formula toggles both ways with no `If/Else` needed. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Check: why does Destroy Star only remove one star?

**There are 5 stars on screen and you click one of them. Why does 'Destroy Star' remove only the star you clicked instead of all 5?**

- Only newly spawned copies can be destroyed; the original star stays on screen
- Random positions give each star a separate object name behind the scenes
- Destroy can only ever delete one copy per click, starting from the oldest star
- The 'Star is clicked' trigger picks only that one copy for the actions in that event

* Answer: The 'Star is clicked' trigger picks only that one copy for the actions in that event

<!-- Speaker note: In App Builder, 'Star is clicked' narrows the picked set to the single copy you clicked, so Destroy Star only removes that one. Running Destroy Star inside a different event (like a Reset button) destroys every copy. What this step is for: Understanding instance picking on triggers explains why one Destroy action doesn't wipe every copy on screen. -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 21px; }</style>

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Make it yours: add a Clear stars button or a 4×4 board

Pick one:
- Add a **Clear stars** button whose click event calls `Destroy Star` (notice that because no single star was picked, it clears **every** star at once!), **or**
- Edit `board` in the sidebar to add a 4th row and 4th column and watch `PadGrid` become a 4×4 board automatically.

<!-- Speaker note: What this step is for: Trying either a 'Clear all stars' button (unpicked Destroy) or resizing the 2D list reinforces both concepts. For students who need more support: Point students to 💡 Hint and the Blocks guide for Create copy and Set cell syntax. For early finishers: Add a Clear board button that sets board back to all zeros, or count how many cells are turned on. The hard part, on purpose: Students may confuse row/col order (row is vertical, col is horizontal, both counting from 0) or wonder why 1 - board[r][c] toggles 0 and 1. When students get stuck: Clicking a Grid cell throws an error or changes the wrong cell. Ask: Which index comes first: clickedRow or clickedCol? Fix: Row first, then column: board[PadGrid.clickedRow][PadGrid.clickedCol]. / Spawned stars appear off the screen. Ask: What x and y range fits inside your screen? Fix: Keep x inside 40–300 and y inside 100–170 (above PadGrid). -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Exit ticket

**What is the difference between running Destroy Star inside 'Star is clicked' vs inside 'ResetButton is clicked'?**

* 'Star is clicked' picks only the clicked star, so only that one is destroyed; 'ResetButton is clicked' picks no specific star, so every star on screen is destroyed.

<!-- Speaker note: Students answer on paper or a mini whiteboard before the reveal. Anyone who cannot answer needs the main idea again next lesson. Where this leads: Leads straight into Synth, drums and MIDI (a beat sequencer is a Grid + Synth) or 2D board games. -->
