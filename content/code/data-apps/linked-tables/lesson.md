---
order: 10
unit: extension
optional: true
title: Two tables that link
summary: "Keep playlists and songs in two tables joined by a shared value: each song names the playlist it belongs to. Clicking a playlist shows its songs, found with the same For each and condition as a filter. This is how databases keep data: flat tables, linked by a value they share."
language: maths
shape: build
hook: "A music app has playlists, and every playlist has songs. Behind the screen, the playlists and the songs are usually kept in two separate tables."
pacing: { keyDelayMs: 40, cursorMs: 500, afterActionMs: 300, postRollMs: 1200 }
voice: { name: af_heart, speed: 1.1 }
app:
  command: node "$REPO_ROOT/tools/serve.mjs" "$REPO_ROOT/dist/_playground-appbuilder" 8761
  url: http://127.0.0.1:8761/index.html
  readySelector: "[data-ab='tab:design']"
  layout: full
---
Some apps need two kinds of record: **playlists** and **songs**. Instead of putting a list of songs inside each playlist, keep two flat tables and **link** them:

- **playlists** has one row per playlist: its *name*.
- **songs** has one row per song, and a field *playlist* that names the playlist it belongs to. In the tables on the left it says **→ playlists**: it's a **linked field**, so you choose its value from a dropdown of playlist names.

To show a playlist, go through songs and keep the rows whose *playlist* matches. That's a filter, which you already know. Databases work the same way, and the SQL course shows how they search linked tables.

![Two tables side by side: playlists with Study, Gym and Chill; and the Study playlist's songs, each with a playlist field saying Study.](app.svg)

## Try the finished app

```step
stage: info
insight: "Clicking each playlist first shows the join working before it's built: the songs come from one table, chosen by a value from the other."
try: { playground: appbuilder, starter: "app.json#try", tab: run, level: 4, height: 640 }
check: { type: reflect, text: "I clicked each playlist and saw its songs, and found the playlist field in the songs table on the left." }
```

This is the app you'll build, open on the **Run** tab. Click each playlist. On the left, open the **{ } JSON** view of songs: two flat lists of records, linked only by the playlist's name. In the songs table, click a playlist cell: it's a dropdown of the names in playlists.

## Build 1: show a playlist's songs

```step
stage: run
app: true
query: { code: "@app.json#start", level: 4, id: build-1 }
caption: "Join two tables"
clip:
  - click: { selector: "[data-ab='tab:events']" }
  - caption: { text: "When a playlist is clicked: remember its name in chosen.", say: "When a playlist is clicked, remember its name in chosen." }
  - click: { selector: ".view-events [data-ab='add-event']" }
  - click: { selector: ".view-events .ev.sel [data-ab='add-condition']" }
  - click: { selector: "[data-ab='group:object:PlaylistTable']" }
  - click: { selector: "[data-ab='entry:onItemClicked']" }
  - click: { selector: "dialog[open] [data-ab='done']" }
  - click: { selector: ".view-events .ev.sel [data-ab='add-action']" }
  - click: { selector: "[data-ab='group:Variables']" }
  - click: { selector: "[data-ab='entry:setVar']" }
  - type: { selector: "dialog[open] [data-ab='param:value']", text: "PlaylistTable.clickedItem.name" }
  - click: { selector: "dialog[open] [data-ab='done']" }
  - click: { selector: ".view-events .ev.sel [data-ab='add-action']" }
  - click: { selector: "[data-ab='group:Tables']" }
  - click: { selector: "[data-ab='entry:tableClear']" }
  - click: { selector: "dialog[open] [data-ab='param:table']" }
  - press: s
  - press: h
  - press: Enter
  - click: { selector: "dialog[open] [data-ab='done']" }
  - caption: { text: "For each song whose playlist is chosen, copy it into shown.", say: "For each song whose playlist is chosen, copy it into shown." }
  - click: { selector: ".view-events .ev.sel [data-ab='event-menu']" }
  - click: { selector: "[data-ab='menu:add-a-sub-event']" }
  - click: { selector: ".view-events .ev.sel [data-ab='add-condition']" }
  - click: { selector: "[data-ab='group:Tables']" }
  - click: { selector: "[data-ab='entry:forEachRow']" }
  - click: { selector: "dialog[open] [data-ab='param:table']" }
  - press: s
  - press: o
  - press: Enter
  - click: { selector: "dialog[open] [data-ab='done']" }
  - click: { selector: ".view-events .ev.sel [data-ab='add-condition']" }
  - click: { selector: "[data-ab='group:Variables']" }
  - click: { selector: "[data-ab='entry:compareValues']" }
  - type: { selector: "dialog[open] [data-ab='param:left']", text: "row.playlist" }
  - type: { selector: "dialog[open] [data-ab='param:right']", text: "chosen" }
  - click: { selector: "dialog[open] [data-ab='done']" }
  - click: { selector: ".view-events .ev.sel [data-ab='add-action']" }
  - click: { selector: "[data-ab='group:Tables']" }
  - click: { selector: "[data-ab='entry:tableAdd']" }
  - click: { selector: "dialog[open] [data-ab='param:table']" }
  - press: s
  - press: h
  - press: Enter
  - type: { selector: "dialog[open] [data-ab='value:title']", text: "row.title" }
  - type: { selector: "dialog[open] [data-ab='value:artist']", text: "row.artist" }
  - type: { selector: "dialog[open] [data-ab='value:playlist']", text: "row.playlist" }
  - click: { selector: "dialog[open] [data-ab='done']" }
  - expect: { selector: ".view-events event-sheet", contains: "row.playlist = chosen" }
  - wait: 900
insight: "Remembering the clicked name, then copying the songs whose playlist field matches it, joins the two tables with the filter pattern."
try: { playground: appbuilder, starter: "app.json#start", keep: build, level: 4, height: 640 }
guide: guided
check:
  type: code
  text: "Clicking a playlist sets chosen to its name, clears shown, and copies every song whose playlist is chosen into shown."
  rules: { event: [["when An item in PlaylistTable is clicked", "Set variable chosen to PlaylistTable.clickedItem.name", "Clear table shown"], ["when An item in PlaylistTable is clicked > when For each row in table songs", "row.playlist = chosen", "Add a row to table shown"]] }
```

Why clear *shown* first? It should hold only the clicked playlist's songs, so the last playlist's songs have to go before the new ones are copied in.

1. Add an event: **An item in PlaylistTable is clicked** → **Set variable chosen to** `PlaylistTable.clickedItem.name`, then **Clear table** *shown*.
2. Give it a sub-event: **For each row in table** *songs*, and **Compare** `row.playlist` **=** `chosen`.
3. Its action: **Add a row to table** *shown*, with each field from `row`.
4. Run it and click each playlist.

## Build 2: a heading with a count

```step
appPicture: [{ row: [PlaylistTable, 0] }]
stage: run
insight: "Counting the copied rows after the loop reuses count() on the result, so the heading always matches what's shown."
try: { playground: appbuilder, starter: "app.json#sol-step-2", keep: build, level: 4, height: 640 }
guide: open
check:
  type: code
  text: "After the loop, Heading shows the playlist's name and how many songs it has."
  rules: { event: [["when An item in PlaylistTable is clicked > always", "Set Heading text to", "chosen", "count(shown)"]] }
```

Add a sub-event with no condition, below the loop: **Set Heading text to** `"{chosen} ({count(shown)} songs)"`

```test
Test: The heading names the playlist and counts its songs
- Click PlaylistTable row 0
Expect:
- The screen shows "Study"
- contains(Heading.text, "3") == true

Test: The count follows the songs
- Do: Add row to songs: title = "Zed", artist = "Ola", playlist = "Study"
- Click PlaylistTable row 0
Expect:
- contains(Heading.text, "4") == true
```

## Check: what links them?

```step
stage: investigate
insight: "Renaming a playlist in one table only breaks the link, which shows the shared value is the only thing joining them."
check:
  type: question
  q: "In playlists, Gym is renamed Workout. The songs table isn't changed. What happens when Workout is clicked?"
  options: ["No songs show: the songs still say Gym", "Gym's songs show, under the new name", "Every song shows", "The app shows an error"]
  answer: 0
  feedback: [null, "The loop compares each song's playlist field with the clicked name, and no song says Workout.", "Only songs whose playlist matches are copied.", "Nothing is wrong with either table on its own: they just don't match any more."]
  explain: "The only link between the tables is the name they share. Change it in one table and the songs no longer match. When you rename a playlist in the tables on the left, App Builder changes the songs' playlist field for you, because it's a linked field; an event in your app changing a name doesn't. Real databases give each playlist a number that never changes, and link by that."
```

## Look at it nested

```step
stage: info
insight: "Seeing the same data nested, built from the flat tables, shows that nesting is a way to send or show data, while flat tables are the way to keep it."
try: { playground: appbuilder, starter: "app.json#sol-step-3", keep: build, level: 4, height: 640 }
check: { type: reflect, text: "I saw playlists nested, with each playlist's songs inside it, and can say why the app keeps the two tables flat." }
```

On the left, open **{ } JSON** under **playlists**, and choose **songs grouped by playlist**. Now each playlist has its songs *inside* it, the way an app often sends data to another app.

You can't edit this view: App Builder builds it from the two flat tables each time. The app keeps the tables flat because then each song is stored once, in one place. Change a song's artist and every view of it changes too.

## Make it yours: add to a playlist

```step
stage: modify
insight: "Adding a song with chosen in its playlist field writes the link, so the new song appears in the playlist that's open."
try: { playground: appbuilder, starter: "app.json#built", keep: build, level: 4, height: 640 }
guide: open
tasks:
  - appPicture: [{ row: [PlaylistTable, 0] }, { type: [TitleInput, Ocean] }, { type: [ArtistInput, Rae] }, { click: AddButton }]
    check:
      type: code
      text: "Add to playlist adds a song to songs, with chosen as its playlist."
      rules: { event: [["when AddButton is clicked", "Add a row to table songs", "playlist = chosen"]] }
  - check: { type: reflect, text: "I added a song to one playlist, clicked another playlist and back, and saw it stay in the right one." }
```

### Add a song

There are boxes for a title and an artist, and an **Add to playlist** button. Make it add a row to *songs*, with `chosen` as the playlist. Then click the playlist again: is the new song there?

```test
Test: Add puts a song in the chosen playlist
- Click PlaylistTable row 1
- Type "Lo-fi" in TitleInput
- Type "Sam" in ArtistInput
- Click AddButton
Expect:
- count(songs) == 7
- songs[6].playlist == "Gym"
- songs[6].title == "Lo-fi"
```

### Check it stays put

Add a song to one playlist, click another playlist, then click back. Is the song still in the right one?
