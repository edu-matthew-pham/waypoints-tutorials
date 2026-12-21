---
order: 7
unit: ready
title: "On your own: the playlist, your way"
summary: "Add five things to the playlist from Search, filter and sort, with no videos: count the songs over 4 minutes, filter by a typed artist, total and find the longest of the songs found, and remember the last artist between visits. Every algorithm is one from the earlier lessons; the checks tick when it works, however it's built."
language: maths
shape: build
hook: "It's the same playlist you've built all course. This time there are no videos: you've got every algorithm it needs."
---
**You're ready: no video this time.** Build it any way you like; the checks tick when it works.

This is your playlist from *Search, filter and sort*, with a few new buttons and texts placed and named for you. Each goal uses an algorithm you've already built: a running total, a best so far, a filter that copies matching rows into a second table, and a value remembered between visits.

Have a go first. Help's there if you need it: under each goal, the hints go from the idea, to where you did it before (with that lesson's video), to part of the answer.

## Try the finished app

```step
stage: info
insight: "Using the finished app first gives a clear target for each goal before any building."
try: { playground: appbuilder, starter: "app.json#done", tab: run, level: 4, height: 640 }
check: { type: reflect, text: "I counted the songs over 4 minutes, typed Mo and clicked By artist, read the summary, then restarted and saw it remember Mo." }
```

Click **Songs over 4 min**. Type *Mo* in the search box and click **By artist**, then read the line under the tables. Press **↻ Restart**: the app should remember who you looked for.

## Before you build: pick something to test

```step
stage: run
insight: "Choosing one thing the app should get right, and saying it in their own words before building, gives students their own target beside the lesson's goals."
try: { playground: appbuilder, starter: "app.json#start", keep: build, tab: tests, level: 4, height: 660 }
guide: open
check:
  type: code
  text: "A sketch on the Tests tab, with a name of your own: what you'd do, and what you'd expect to see."
  rules: { contains: ["test:"], lacks: ["test: What the user does (planned)"] }
hint:
  - "Need an idea? You search for an artist who isn't in your playlist. What should the app say?"
  - "Another one: you close the app and come back. What should it remember? You'll need to type this one, as it can't be recorded."
  - "Not sure how to write it? Start with *I click…* or *I type…*, then finish with *It should…*."
```

Choose one thing you want your app to get right.

1. On the **Tests** tab, press **+ Sketch**.
2. Give it a name, then write what you'd do and what you'd expect to see.

*Like this: I search for Mo, then Kai. It should only show Kai's songs.*

It doesn't have to be neat. You'll run it once your app's built.

New to tests? [Test your water tracker](../../apps/test-water-tracker/) shows you how.

## Goal 1: songs over 4 minutes

```step
appPicture: [{ click: CountButton }]
stage: run
insight: "Counting the rows that pass a test is a running total that adds 1 instead of a field: two earlier moves joined."
try: { playground: appbuilder, starter: "app.json#sol-step-2", keep: build, level: 4, height: 660 }
guide: open
check:
  type: code
  text: "Songs over 4 min goes through every song, counts the ones longer than 4 minutes, and shows the count in CountText."
  rules: { event: [["when CountButton is clicked", "For each row in table Songs", "row.length", "Add 1 to variable"], ["when CountButton is clicked", "Set CountText text to"]] }
  how: { event: [["when CountButton is clicked", "For each row in table Songs"]] }
hint:
  - "Start a count at 0, go through every song, and add 1 for each one that's longer than 4 minutes. Show the count when the loop's done."
  - "You added up lengths with For each in [Records and fields, Build 2](../records-and-fields/#step-3) (there's a video there), and tested each row in [Search, filter and sort, Build 3](../search-filter-sort/#step-4)."
  - "A variable *over*. On click: **Set variable over to 0**, a sub-event **For each row in table** Songs with **Compare** `row.length` **>** 4 that adds 1 to over, then a sub-event with no condition that sets CountText."
```

Make **Songs over 4 min** count the songs longer than 4 minutes and show it in **CountText**, such as *Over 4 min: 2*. Click it twice: the count should stay the same.

```test
Test: Counts the songs over 4 minutes
- Click CountButton
Expect:
- contains(CountText.text, "2") == true

Test: Clicking twice gives the same count
- Click CountButton 2 times
Expect:
- contains(CountText.text, "2") == true

Test: Counts a new long song too
- Do: Add row to Songs: title = "Zed", artist = "Ola", length = 9
- Click CountButton
Expect:
- contains(CountText.text, "3") == true
```

## Goal 2: songs by one artist

```step
appPicture: [{ type: [SearchInput, Kai] }, { click: ArtistButton }]
stage: run
insight: "Filtering by an exact field value is the same copy-the-matching-rows algorithm as the search, with a different test."
try: { playground: appbuilder, starter: "app.json#sol-step-3", keep: build, level: 4, height: 660 }
guide: open
check:
  type: code
  text: "By artist empties Results, then copies every song whose artist is what's typed in SearchInput into Results."
  rules: { event: [["when ArtistButton is clicked", "Clear table Results"], ["when ArtistButton is clicked", "For each row in table Songs", "row.artist", "Add a row to table Results"]] }
hint:
  - "Go through every song and copy the ones whose artist matches what's typed into Results. Empty Results first, so old finds don't stay."
  - "You did this in [Search, filter and sort, Build 2](../search-filter-sort/#step-3): the search copied every matching song into Results. There's a video there."
  - "The same shape as the Search event, with the test **Compare** `row.artist` **=** `SearchInput.text`. `lower(...)` on both sides means *mo* finds *Mo*."
```

Type an artist's name in the search box and click **By artist**. Results should show only that artist's songs, and the songs table stays as it is.

```test
Test: Shows only that artist's songs
- Type "Mo" in SearchInput
- Click ArtistButton
Expect:
- count(Results) == 2
- count(filter(Results, "artist", "Mo")) == 2
- count(Songs) == 6

Test: A new search replaces the old results
- Type "Mo" in SearchInput
- Click ArtistButton
- Type "Kai" in SearchInput
- Click ArtistButton
Expect:
- count(Results) == 2
- count(filter(Results, "artist", "Kai")) == 2

Test: Finds a new song by that artist too
- Do: Add row to Songs: title = "Echo", artist = "Mo", length = 6
- Type "Mo" in SearchInput
- Click ArtistButton
Expect:
- count(Results) == 3
- count(filter(Results, "artist", "Mo")) == 3
```

## Goal 3: how many minutes?

```step
appPicture: [{ type: [SearchInput, Kai] }, { click: ArtistButton }]
stage: run
insight: "A running total over the second table, or inside the filter loop, is the same algorithm; either route passes."
try: { playground: appbuilder, starter: "app.json#sol-step-4", keep: build, level: 4, height: 660 }
guide: open
check:
  type: code
  text: "After By artist fills Results, SummaryText says how many songs were found and their total minutes."
  rules: { event: [["when ArtistButton is clicked", "Add row.length to variable"], ["when ArtistButton is clicked", "Set SummaryText text to"]] }
hint:
  - "Add up the lengths of the songs that were found, then show it with how many there are."
  - "You did this in [Records and fields, Build 2](../records-and-fields/#step-3): a total that starts at 0 and adds each row's length."
  - "In the By artist event: **Set variable minutes to 0**, then add `row.length` for each song found. `count(Results)` is how many. SummaryText: `\"{count(Results)} songs, {minutes} min\"`."
```

When **By artist** has filled Results, make **SummaryText** say how many songs were found and how long they are altogether, such as *2 songs, 8 min* for Mo.

```test
Test: Says how many songs and how many minutes
- Type "Mo" in SearchInput
- Click ArtistButton
Expect:
- contains(SummaryText.text, "2") == true
- contains(SummaryText.text, "8") == true

Test: A second search counts again from 0
- Type "Mo" in SearchInput
- Click ArtistButton
- Type "Kai" in SearchInput
- Click ArtistButton
Expect:
- contains(SummaryText.text, "5") == true
- contains(SummaryText.text, "13") == false

Test: Adds up a new song too
- Do: Add row to Songs: title = "Echo", artist = "Mo", length = 6
- Type "Mo" in SearchInput
- Click ArtistButton
Expect:
- contains(SummaryText.text, "3") == true
- contains(SummaryText.text, "14") == true
```

## Goal 4: the longest one found

```step
appPicture: [{ type: [SearchInput, Kai] }, { click: ArtistButton }]
stage: run
insight: "Best so far over the found songs: the running maximum from Records and fields, with a starting value that works even when nothing is found."
try: { playground: appbuilder, starter: "app.json#sol-step-5", keep: build, level: 4, height: 660 }
guide: open
check:
  type: code
  text: "By artist also keeps the longest song found so far, swapping in any longer one, and SummaryText ends with Longest: and its title."
  rules: { event: [["when ArtistButton is clicked", "row.length >", "Set variable"], ["when ArtistButton is clicked", "Set SummaryText text to", "Longest"]] }
smaller:
  check:
    type: question
    q: "You type an artist with no songs and click By artist. Results is empty. Which way of starting the best so far still works?"
    options: ["Start the length at 0 and the title at \"none\"", "Start with Results[0], the first song found", "Start with Songs[0], the first in the playlist", "Don't start it at all"]
    answer: 0
    feedback: [null, "Results has no row 0 when nothing was found, so App Builder stops with an error.", "That's the first song in the whole playlist, which might not be by this artist at all.", "Then it keeps whatever was left from the last click."]
    explain: "A length of 0 is beaten by any real song, and \"none\" is a sensible answer when nothing is found. Results[0] only works when there's at least one row."
hint:
  - "Keep the best so far: go through the songs found, and whenever one is longer than the best, it becomes the best."
  - "You did this in [Records and fields, Build 3](../records-and-fields/#step-4): the longest song. Here, think about what happens when nothing is found."
  - "Variables *best* (0) and *bestTitle*. For each row in Results with **Compare** `row.length` **>** best: set best to `row.length` and bestTitle to `row.title`. Add ` Longest: {bestTitle}` inside the quotes at the end of SummaryText."
```

Make the summary end with the longest song found: *2 songs, 8 min. Longest: Arc*. Then try an artist with no songs at all: the app shouldn't stop with an error.

```test
Test: Names the longest song found
- Type "Mo" in SearchInput
- Click ArtistButton
Expect:
- contains(SummaryText.text, "Longest: Arc") == true

Test: Each search finds its own longest
- Type "Mo" in SearchInput
- Click ArtistButton
- Type "Kai" in SearchInput
- Click ArtistButton
Expect:
- contains(SummaryText.text, "Longest: Blue Sky") == true

Test: An artist with no songs doesn't stop the app
- Type "Zed" in SearchInput
- Click ArtistButton
Expect:
- count(Results) == 0

Test: A new longer song becomes the longest
- Do: Add row to Songs: title = "Echo", artist = "Mo", length = 6
- Type "Mo" in SearchInput
- Click ArtistButton
Expect:
- contains(SummaryText.text, "Longest: Echo") == true
```

## Goal 5: remember who you looked for

```step
appPicture: [{ type: [SearchInput, Kai] }, { click: ArtistButton }]
stage: run
insight: "Remembering one value between visits and telling a first visit from a return visit, the Saving lesson's two moves, used on a new value."
try: { playground: appbuilder, starter: "app.json#sol-step-6", keep: build, level: 4, height: 660 }
guide: open
check:
  type: code
  text: "By artist keeps what was typed in a variable that's remembered between visits, and when the screen starts WelcomeText greets a first visit and names the last artist on a return visit."
  rules: { contains: ["(remembered)"], event: [["when ArtistButton is clicked", "to SearchInput.text"], ["when On start of screen", "Set WelcomeText text to"]] }
hint:
  - "Keep the artist typed in a variable that's still there after the app closes. When the screen starts, the app can tell whether it's empty."
  - "You did this in [Saving between visits](../saving/#step-2): one tick remembered the table (there's a video there), and Build 2 told a first visit from a return visit."
  - "A variable *LastArtist* (\"\") with its 💾 on. In By artist: **Set variable LastArtist to** `SearchInput.text`. **On start of screen**: a sub-event Compare LastArtist = \"\" for *Welcome!*, and an Else for `\"Last time: {LastArtist}\"`."
```

Make the app remember the last artist you looked for, even after it's closed. **WelcomeText** at the top says *Welcome!* the first time, and *Last time: Mo* when you come back. Test it with **↻ Restart**, then **Forget saved data**.

```test
Test: A first visit says Welcome
Expect:
- contains(WelcomeText.text, "Welcome") == true

Test: Coming back names the last artist
- Type "Mo" in SearchInput
- Click ArtistButton
- Close and reopen the app
Expect:
- contains(WelcomeText.text, "Mo") == true
```

## Now test your app

```step
stage: run
insight: "Making their own sketch runnable, and deciding whether the app or the test is wrong when it fails, puts the student in charge of what correct means."
try: { playground: appbuilder, starter: "app.json#sol-step-7", keep: build, tab: tests, level: 4, height: 660 }
guide: open
check:
  type: code
  text: "At least one test of your own runs and passes, and none of your tests fail."
  rules: { contains: ["(passes)"], lacks: ["(fails)"] }
hint:
  - "Read your sketch again. What do you do first? What should you see at the end?"
  - "You've done this before, in [Test your water tracker](../../apps/test-water-tracker/#step-2). Have a look back at how you recorded that one."
  - "Press **● Record a test** and use your app the way your sketch says. Press **■ Stop**, pick your sketch, tick what should be true, then press **Add this test**. Closing the app is a step you type: `- Close and reopen the app`."
```

Your app's ready for the test you sketched.

1. Record it or type it.
2. Tick what *should* happen.

Did it fail? Good, your test found something! Check your app first, then your test.

## Look back

```step
stage: make
insight: "Naming the goals done unaided, and the help used, makes the release visible as progress before the open challenge."
check: { type: reflect, text: "I can name the goals I did on my own, and for any I used help on, which hint was enough." }
```

Every goal used an algorithm you'd built before: a count, a filter, a total, a best so far and a remembered value.

- Which goals did you do with no hints?
- For any you used help on, which hint was enough? That's the one to try without next time.

You've got the tools for the challenge: a data app of your own.
