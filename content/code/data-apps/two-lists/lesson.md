---
order: 1
unit: lists
title: Two lists that must agree
summary: "Build a playlist that keeps song titles in one list and artists in another, with each song's details at the same place in both lists. Adding and removing must change both lists together. Removing from just one shows why: every song after it gets the wrong artist."
language: maths
shape: build
hook: "A music app knows who sang every song. Underneath, something has to keep each title and its artist together."
pacing: { keyDelayMs: 40, cursorMs: 500, afterActionMs: 300, postRollMs: 1200 }
voice: { name: af_heart, speed: 1.1 }
app:
  command: node "$REPO_ROOT/tools/serve.mjs" "$REPO_ROOT/dist/_playground-appbuilder" 8756
  url: http://127.0.0.1:8756/index.html
  readySelector: "[data-ab='tab:design']"
  layout: full
---
Today's playlist keeps its songs in **two lists**: one for titles and one for artists. A song's title and its artist sit at the **same place** in each list: item 0 of *titles* goes with item 0 of *artists*, item 1 with item 1, and so on. Places count from 0, as in Python and JavaScript: a place is how far from the start, so the first item is 0 steps away. The place number is the only thing linking them.

![A playlist app: boxes for a title and an artist, an Add song button, and two lists side by side: Blue Sky, Arc, Cove and Kai, Mo, Lu.](app.svg)

## Try the finished app

```step
stage: info
insight: "Using the finished app first shows the two lists moving together before the build, so the later slip (changing one list) has something to break."
try: { playground: appbuilder, starter: "app.json#try", tab: run, level: 3, height: 600 }
check: { type: reflect, text: "I added a song and removed one, and watched titles and artists change on the left." }
```

This is the app you'll build, open on the **Run** tab. Add a song, then click a title to remove that song. On the left, beside *titles* and *artists*, you can see how many items each list has now.

## Build 1: add to both lists

```step
stage: run
app: true
query: { code: "@app.json#start", level: 3, id: build-1 }
caption: "Add to both lists"
clip:
  - click: { selector: "[data-ab='tab:events']" }
  - caption: { text: "When AddButton is clicked: two actions, one for each list.", say: "When AddButton is clicked, two actions. One for each list." }
  - click: { selector: ".view-events [data-ab='add-event']" }
  - click: { selector: ".view-events .ev.sel [data-ab='add-condition']" }
  - click: { selector: "[data-ab='group:object:AddButton']" }
  - click: { selector: "[data-ab='entry:onClicked']" }
  - click: { selector: "dialog[open] [data-ab='done']" }
  - click: { selector: ".view-events .ev.sel [data-ab='add-action']" }
  - click: { selector: "[data-ab='group:Lists']" }
  - click: { selector: "[data-ab='entry:listAdd']" }
  - type: { selector: "dialog[open] [data-ab='param:value']", text: "TitleInput.text" }
  - click: { selector: "dialog[open] [data-ab='done']" }
  - caption: { text: "The artist goes on the end of artists, at the same place.", say: "The artist goes on the end of artists, at the same place." }
  - click: { selector: ".view-events .ev.sel [data-ab='add-action']" }
  - click: { selector: "[data-ab='group:Lists']" }
  - click: { selector: "[data-ab='entry:listAdd']" }
  - type: { selector: "dialog[open] [data-ab='param:value']", text: "ArtistInput.text" }
  - click: { selector: "dialog[open] [data-ab='param:list']" }
  - press: a
  - press: Enter
  - click: { selector: "dialog[open] [data-ab='done']" }
  - expect: { selector: ".view-events event-sheet", contains: "artists Add ArtistInput.text to the end" }
  - wait: 900
insight: "Adding to both lists in one event is how the two stay in step: the new title and artist both land at the end, at the same place."
try: { playground: appbuilder, starter: "app.json#start", keep: build, level: 3, height: 600 }
guide: open
check:
  type: code
  text: "When AddButton is clicked, the title goes on the end of titles and the artist on the end of artists."
  rules: { event: [["when AddButton is clicked", "Add TitleInput.text to the end of list titles", "Add ArtistInput.text to the end of list artists"]] }
```

You've added to a list before, in the values journal: this time it's two lists at once. Have a go; Hint has the video if you need it.

The lists *titles* and *artists* are made for you (left side, under Lists), and each List object on the screen shows one of them.

1. On the **Events** tab, add an event: **AddButton is clicked**.
2. Add the action **Lists**, **Add … to the end of list**: value `TitleInput.text`, list *titles*.
3. Add a second action to the same event: `ArtistInput.text` to the end of *artists*.
4. Run it and add a song. Is the new title level with its artist?

```test
Test: Adding puts the song on the end of both lists
- Type "Lo-fi" in TitleInput
- Type "Sam" in ArtistInput
- Click AddButton
Expect:
- count(titles) == 4
- titles[3] == "Lo-fi"
- artists[3] == "Sam"

Test: Each click adds one more to each list
- Type "Lo-fi" in TitleInput
- Type "Sam" in ArtistInput
- Click AddButton 2 times
Expect:
- count(titles) == 5
- count(artists) == 5
```

## Build 2: remove from both lists

```step
appPicture: [{ row: [TitleList, 0] }]
stage: run
insight: "Removing the same place from both lists keeps every pair together; TitleList.clickedIndex is the place of the clicked title."
try: { playground: appbuilder, starter: "app.json#sol-step-2", keep: build, level: 3, height: 600 }
guide: open
check:
  type: code
  text: "When a title is clicked, item TitleList.clickedIndex is removed from titles and from artists."
  rules: { event: [["when An item in TitleList is clicked", "Remove item TitleList.clickedIndex from list titles", "Remove item TitleList.clickedIndex from list artists"]] }
```

1. Add an event: **TitleList**, **An item in TitleList is clicked**. Inside it, **TitleList.clickedIndex** is the place of the title that was clicked: 0 for the first, 1 for the second.
2. Add the action **Lists**, **Remove item … from list**: index `TitleList.clickedIndex`, list *titles*.
3. Add the same action for *artists*.
4. Run it and remove the middle song. Check every title still sits next to its own artist.

```test
Test: Clicking a title removes it from both lists
- Click TitleList row 1
Expect:
- count(titles) == 2
- count(artists) == 2
- titles[1] == "Cove"
- artists[1] == "Lu"

Test: The first title goes with its artist
- Click TitleList row 0
Expect:
- titles[0] == "Arc"
- artists[0] == "Mo"
```

## Check: when the lists disagree

```step
stage: investigate
insight: "Predicting what goes wrong when only one list changes, then finding Nib's slip, shows that the place number is the only link between the two lists."
tasks:
  - check:
      type: question
      q: "titles is Blue Sky, Arc, Cove. artists is Kai, Mo, Lu. An event removes item 1 (Arc) from titles only. Who does the app now say sang Cove?"
      options: ["Mo", "Lu", "Kai", "Nobody: the app shows an error"]
      answer: 0
      feedback: [null, "Lu was at place 2 in artists, and still is. Where is Cove in titles now?", "Kai is still at place 0, beside Blue Sky.", "Nothing stops it: each list is fine on its own. The mistake is only in how they line up."]
      explain: "Cove moves up to place 1 in titles, but artists didn't change, so place 1 there is still Mo. Every song after the removed one now has the wrong artist."
  - check:
      type: bug
      code: "working.txt#nib"
      text: "After Nib removes a song, the artists are wrong for every song below it. Click the line where Nib first goes wrong."
      answer: 2
      fault: logic
      misconception: parallel-lists-sync
      explain: "Line 2: Nib only removes the item from titles. artists keeps the old item, so every artist below it is now one place out. Both lists must lose the same place."
```

### What happens to Cove?

### Find Nib's mistake

## Make it yours: a third list

```step
stage: modify
insight: "Adding a third list makes the cost of keeping parallel lists in step visible: every change now has to touch three places."
try: { playground: appbuilder, starter: "app.json#built", keep: build, level: 3, height: 600 }
guide: open
tasks:
  - appPicture: [{ type: [TitleInput, Ocean] }, { type: [ArtistInput, Rae] }, { type: [LengthInput, "4"] }, { click: AddButton }]
    check:
      type: code
      text: "A list lengths, shown by LengthList; Add puts the minutes on the end of it, and clicking a title removes that place from it too."
      rules: { contains: ["list lengths =", "object LengthList (list) text \"\" shows lengths"], event: [["when AddButton is clicked", "to the end of list lengths"], ["when An item in TitleList is clicked", "Remove item TitleList.clickedIndex from list lengths"]] }
  - check: { type: reflect, text: "I wrote one sentence: what would go wrong if I sorted titles A to Z but didn't move the other two lists the same way?" }
```

### Add a lengths list

This screen now has a *Minutes* box and a third List object, *LengthList*.

1. Add a list called *lengths* (left side, under Lists), and set *LengthList* to show it (click it, then **Shows** in Properties).
2. In the AddButton event, add `int(LengthInput.text)` to the end of *lengths*. `int(...)` turns the typed text into a number.
3. In the title-clicked event, remove item `TitleList.clickedIndex` from *lengths* too.

```test
Test: Add puts the minutes on the end of lengths
- Type "Lo-fi" in TitleInput
- Type "Sam" in ArtistInput
- Type "6" in LengthInput
- Click AddButton
Expect:
- count(lengths) == 4
- lengths[3] == 6

Test: Clicking a title removes its minutes too
- Click TitleList row 0
Expect:
- count(lengths) == 2
- lengths[0] == 5
```

### What about sorting?

Imagine a button that sorts *titles* from A to Z. Write one sentence: what would happen to the artists and lengths? Keep it for the next lesson, which keeps each song's details together in one place.

**Another idea:** how many songs are longer than 4 minutes? Add a button, a Text and a variable *long*. In the button's event set long to 0, then add a sub-event **For each item in list lengths** with its own sub-event `item > 4` that adds 1 to long. Show the answer in a second event for the same button, below the first: events run from the top down, so it shows Long after the counting is done.
