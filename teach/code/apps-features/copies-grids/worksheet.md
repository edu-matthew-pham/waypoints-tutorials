---
title: "Spawning copies and grids"
subtitle: "App features · Interactive and games · Lesson 7"
---

# Spawning copies and grids

**Name:** {{field-24}} **Date:** {{field-15}} **Class:** {{field-15}}

> **Key question:** You don't have to place every target or board square by hand. Spawn copies on the fly for arcade games, or bind a Grid to a 2D list to build a board in one object.


:::teacher-note

**In one sentence:** A short, self-contained build (no videos) on creating and removing copies while an app runs, and turning a 2D list into a clickable Grid.

**Students should be able to say:** I can spawn new copies of an object while an app runs and destroy only the picked copy. I can display a 2D list as a clickable Grid and update a cell using clickedRow and clickedCol.

**Width:** the unmarked parts are the floor every student does (predict, run, investigate and make). Typical adds the modify practice; wider adds the real-world contexts. They add contexts, not difficulty. Students work in the online tutorial alongside this sheet.

:::


## Try the finished feature

This is the finished **Tile studio** app. Click **Spawn star** a few times, then click any star to pop just that one. Below it, click cells on the 3×3 **Grid** to toggle them on and off.

To see full apps built with these features, open **Reflex Target Arcade**, **2D Grid Studio**, or **Jam Pad** in App Builder's **Create › Templates** gallery.

## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Check: why does Destroy Star only remove one star?


:::keep-together

**There are 5 stars on screen and you click one of them. Why does 'Destroy Star' remove only the star you clicked instead of all 5?**

☐ Only newly spawned copies can be destroyed; the original star stays on screen

☐ Random positions give each star a separate object name behind the scenes

☐ Destroy can only ever delete one copy per click, starting from the oldest star

☐ The 'Star is clicked' trigger picks only that one copy for the actions in that event

:::


:::teacher-note

**Answer:** The 'Star is clicked' trigger picks only that one copy for the actions in that event

In App Builder, 'Star is clicked' narrows the picked set to the single copy you clicked, so Destroy Star only removes that one. Running Destroy Star inside a different event (like a Reset button) destroys every copy.

:::


## Make it yours: add a Clear stars button or a 4×4 board

Pick one:
- Add a **Clear stars** button whose click event calls `Destroy Star` (notice that because no single star was picked, it clears **every** star at once!), **or**
- Edit `board` in the sidebar to add a 4th row and 4th column and watch `PadGrid` become a 4×4 board automatically.

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

## Exit ticket

:::keep-together

**What is the difference between running Destroy Star inside 'Star is clicked' vs inside 'ResetButton is clicked'?**

{{lines-3}}

:::


:::teacher-note

**Answer:** 'Star is clicked' picks only the clicked star, so only that one is destroyed; 'ResetButton is clicked' picks no specific star, so every star on screen is destroyed.

:::

