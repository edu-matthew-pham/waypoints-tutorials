---
order: 3
unit: tables
title: Records and fields
summary: "Use the songs in a table: show the clicked song as Now playing, add up every song's length with For each row, and find the longest song by keeping the best one so far. Each row is a record, and row.length or SongTable.clickedItem.title reads one field of it."
language: maths
shape: build
hook: "A music app tells you the playlist's total time and its longest track. Somewhere, a loop goes through every song and keeps a running total."
pacing: { keyDelayMs: 40, cursorMs: 500, afterActionMs: 300, postRollMs: 1200 }
voice: { name: af_heart, speed: 1.1 }
app:
  command: node "$REPO_ROOT/tools/serve.mjs" "$REPO_ROOT/dist/_playground-appbuilder" 8758
  url: http://127.0.0.1:8758/index.html
  readySelector: "[data-ab='tab:design']"
  layout: full
---
A table is a list of **records**. Today you'll read the fields of one record:

- `SongTable.clickedItem.title` is the title of the row that was clicked.
- `Songs[1].artist` is the artist of row 1, the second song (rows count from 0, like list items).
- Inside **For each row in table**, `row` is the row this time round, so `row.length` is that song's length.

Then you'll use two common patterns: a **running total** (add each song's length) and a **best so far** (keep the longest song seen).

![The playlist app with a table of four songs, a Now playing line, and buttons Total length and Longest song with their answers beside them.](app.svg)

## Try the finished app

```step
stage: info
insight: "Using the finished app first gives the targets: a clicked row's fields, a total of a column, and one row picked out of all of them."
try: { playground: appbuilder, starter: "app.json#try", tab: run, level: 4, height: 640 }
check: { type: reflect, text: "I clicked a song, then Total length and Longest song, and watched total and longest change on the left." }
```

This is the app you'll build, open on the **Run** tab. Click a song, then the two buttons. On the left, *total* and *longest* show their values now.

## Build 1: now playing

```step
appPicture: [{ row: [SongTable, 1] }]
stage: run
insight: "SongTable.clickedItem is the whole clicked row, so a dot and a field name pick out the one detail the screen needs."
try: { playground: appbuilder, starter: "app.json#start", keep: build, level: 4, height: 640 }
guide: open
check:
  type: code
  text: "Clicking a song sets NowText to its title and artist."
  rules: { event: [["when An item in SongTable is clicked", "Set NowText text to", "SongTable.clickedItem.title", "SongTable.clickedItem.artist"]] }
```

1. Add an event: **An item in SongTable is clicked**.
2. Add the action **NowText**, **Set NowText text to** `"Now playing: {SongTable.clickedItem.title} by {SongTable.clickedItem.artist}"`
3. Run it and click a few songs.

```test
Test: Clicking a song shows its title and artist
- Click SongTable row 1
Expect:
- The screen shows "Arc"
- The screen shows "Mo"

Test: A new song shows too
- Do: Add row to Songs: title = "Zed", artist = "Ola", length = 9
- Click SongTable row 4
Expect:
- The screen shows "Zed"
- The screen shows "Ola"
```

## Build 2: a running total

```step
stage: run
app: true
query: { code: "@app.json#sol-step-2", level: 4, id: build-2 }
caption: "A running total"
clip:
  - click: { selector: "[data-ab='tab:events']" }
  - caption: { text: "Total length: first, set total to 0.", say: "Total length. First, set total to zero." }
  - click: { selector: ".view-events [data-ab='add-event']" }
  - click: { selector: ".view-events .ev.sel [data-ab='add-condition']" }
  - click: { selector: "[data-ab='group:object:TotalButton']" }
  - click: { selector: "[data-ab='entry:onClicked']" }
  - click: { selector: "dialog[open] [data-ab='done']" }
  - click: { selector: ".view-events .ev.sel [data-ab='add-action']" }
  - click: { selector: "[data-ab='group:Variables']" }
  - click: { selector: "[data-ab='entry:setVar']" }
  - type: { selector: "dialog[open] [data-ab='param:value']", text: "0" }
  - click: { selector: "dialog[open] [data-ab='done']" }
  - caption: { text: "A sub-event: For each row in table Songs.", say: "A sub-event. For each row in table Songs." }
  - click: { selector: ".view-events .ev.sel [data-ab='event-menu']" }
  - click: { selector: "[data-ab='menu:add-a-sub-event']" }
  - click: { selector: ".view-events .ev.sel [data-ab='add-condition']" }
  - click: { selector: "[data-ab='group:Tables']" }
  - click: { selector: "[data-ab='entry:forEachRow']" }
  - click: { selector: "dialog[open] [data-ab='done']" }
  - caption: { text: "Each time round, add this row's length to total.", say: "Each time round, add this row's length to total." }
  - click: { selector: ".view-events .ev.sel [data-ab='add-action']" }
  - click: { selector: "[data-ab='group:Variables']" }
  - click: { selector: "[data-ab='entry:addTo']" }
  - type: { selector: "dialog[open] [data-ab='param:value']", text: "row.length" }
  - click: { selector: "dialog[open] [data-ab='done']" }
  - expect: { selector: ".view-events event-sheet", contains: "row.length" }
  - wait: 900
insight: "Starting the total at 0, adding one length per row, then showing it after the loop is the accumulator pattern; For each row makes the event run once per song."
try: { playground: appbuilder, starter: "app.json#sol-step-2", keep: build, level: 4, height: 640 }
guide: guided
check:
  type: code
  text: "Total length sets total to 0, adds row.length for each row, then shows the total."
  rules: { event: [["when TotalButton is clicked", "Set variable total to 0"], ["when TotalButton is clicked > when For each row in table Songs", "Add row.length to variable total"], ["when TotalButton is clicked > always", "Set TotalText text to", "total"]] }
```

Why start at 0? The loop adds every length on each click, so total has to be emptied first or it keeps growing.

The variable *total* is made for you.

1. Add an event: **TotalButton is clicked** → **Set variable total to** `0`.
2. Give it a **sub-event** (the event's ⋯ menu, **Add a sub-event**). Its condition: **Tables**, **For each row in table** *Songs*. Its action: **Add** `row.length` **to variable** *total*.
3. Add a second sub-event below it, with **no condition** and the action **Set TotalText text to** `"Total: {total} min"`. It runs after the loop has finished.
4. Run it. Check the answer by adding up the lengths yourself.

## Build 3: the longest song

```step
appPicture: [{ click: LongestButton }]
stage: run
insight: "Keeping the best row so far and swapping it when a longer one comes along is the running maximum; a variable can hold one whole row."
try: { playground: appbuilder, starter: "app.json#sol-step-3", keep: build, level: 4, height: 640 }
guide: open
check:
  type: code
  text: "Longest song starts with row 0 (the first), swaps in any longer row inside For each row, then shows its title."
  rules: { event: [["when LongestButton is clicked", "Set variable longest to Songs[0]"], ["when LongestButton is clicked > when For each row in table Songs", "row.length > longest.length", "Set variable longest to row"], ["when LongestButton is clicked > always", "longest.title"]] }
  how: { event: [["when LongestButton is clicked > when For each row in table Songs"]] }
```

A variable can hold a whole row. *longest* will hold the longest song found so far.

1. Add an event: **LongestButton is clicked** → **Set variable longest to** `Songs[0]` (the first song is the best so far, to begin with).
2. Add a sub-event: **For each row in table** *Songs*, and a second condition **Compare** `row.length` **>** `longest.length`. Its action: **Set variable longest to** `row`.
3. Add a sub-event with no condition: **Set LongestText text to** `"Longest: {longest.title}"`
4. Run it. Then add a song longer than all the others, and try again.

```test
Test: Finds the longest song
- Click LongestButton
Expect:
- The screen shows "Longest: Arc"

Test: A new longer song becomes the longest
- Do: Add row to Songs: title = "Zed", artist = "Ola", length = 9
- Click LongestButton
Expect:
- The screen shows "Longest: Zed"
```

## Check: trace the loop

```step
stage: investigate
insight: "Tracing total row by row, then finding Nib's reset inside the loop, check where each part of the accumulator has to sit."
tasks:
  - check:
      type: question
      q: "Songs has lengths 3, 5, 4, 2 in that order. Halfway through the Total length event, after the second row, what is total?"
      options: ["8", "5", "3", "14"]
      answer: 0
      feedback: [null, "That's the second song on its own. total keeps what was added before.", "That's after the first row only.", "That's after all four rows."]
      explain: "total starts at 0. Row 0 adds 3 (total 3), row 1 adds 5 (total 8). Rows 2 and 3 bring it to 14."
  - check:
      type: bug
      code: "working.txt#nib"
      text: "Nib's Total length always shows the last song's length. Click the line where Nib goes wrong."
      answer: 3
      fault: logic
      misconception: total-reset-each-row
      explain: "Line 3: Set total to 0 sits inside the For each row sub-event, so it runs once per row and wipes the total each time round. Starting the total belongs on the parent event, before the loop."
```

### Trace the total

### Find Nib's mistake

## Make it yours: average and shortest

```step
stage: modify
insight: "The average reuses the total with count(), and the shortest song flips one comparison in the running-maximum pattern, so both test the patterns rather than the steps."
try: { playground: appbuilder, starter: "app.json#built", keep: build, level: 4, height: 640 }
guide: open
tasks:
  - appPicture: [{ click: TotalButton }]
    check:
      type: code
      text: "TotalText also shows the average length: total divided by the number of songs."
      rules: { event: [["when TotalButton is clicked > always", "total / count(Songs)"]] }
  - appPicture: [{ click: ShortestButton }]
    check:
      type: code
      text: "Shortest song finds the row with the smallest length and shows its title."
      rules: { event: [["when ShortestButton is clicked > when For each row in table Songs", "row.length < shortest.length", "Set variable shortest to row"], ["when ShortestButton is clicked > always", "shortest.title"]] }
      how: { event: [["when ShortestButton is clicked > when For each row in table Songs"]] }
```

### The average

`count(Songs)` is how many rows there are. Change TotalText's text to also show `round(total / count(Songs))`, such as `"Total: {total} min, average {round(total / count(Songs))}"`.

```test
Test: The average is the total divided by the number of songs
- Do: Add row to Songs: title = "Zed", artist = "Ola", length = 6
- Click TotalButton
Expect:
- contains(TotalText.text, "4") == true

Test: The average follows the songs
- Do: Add row to Songs: title = "Zed", artist = "Ola", length = 10
- Do: Add row to Songs: title = "Yo", artist = "Ola", length = 6
- Click TotalButton
Expect:
- contains(TotalText.text, "5") == true
```

### The shortest song

There's a *Shortest song* button, a *ShortestText* and a variable *shortest*. Build it like the longest song. Which one thing changes?

```test
Test: Finds the shortest song
- Click ShortestButton
Expect:
- The screen shows "Nova"

Test: A new shorter song becomes the shortest
- Do: Add row to Songs: title = "Tiny", artist = "Ola", length = 1
- Click ShortestButton
Expect:
- The screen shows "Tiny"
```

