---
order: 13
unit: ready
title: "On your own: team cards"
summary: "Build a set of team cards with no videos and less set up for you: three player cards that are copies of one image, each with its own values; a Details screen for the player you click, with a rating from a function that gives back a value; a My team list; and one Home event for every screen. Every move is one from the earlier lessons."
language: maths
shape: build
hook: "Last time the screen was made for you. This time you make the objects too: you've got every move it needs."
---
**You're ready: no video this time, and less is made for you.** Build it any way you like; the checks tick when it works.

This app uses the moves from the second half of the course: screens and a variable that carries between them from the values journal, copies with their own values from Creature stats, a function that gives back a value from Creature scores, and an All screens event from Tidy up the journal.

The three screens are there, and the Home screen has three copies of a *Player* picture. Everything else is yours to add, using the names on this page so the checks can find them.

Have a go first. Help's there if you need it: under each goal, the hints go from the idea, to where you did it before (with that lesson's video), to part of the answer.

## Try the finished app

```step
stage: info
insight: "Using the finished app first gives the target for each goal, including the flow between the three screens."
try: { playground: appbuilder, starter: "app.json#done", tab: run, level: 4, height: 640 }
check: { type: reflect, text: "I clicked each player, saw their stats and rating, added two of them to my team, and used Home on each screen." }
```

This is the app you'll build. Click a player, read their card, add them to your team, then go **Home** and try another.

## Before you build: pick something to test

```step
stage: run
insight: "Choosing one thing the app should get right, and saying it in their own words before building, gives students their own target beside the lesson's goals."
try: { playground: appbuilder, starter: "app.json#start", keep: build, tab: tests, level: 4, height: 640 }
guide: open
check:
  type: code
  text: "A sketch on the Tests tab, with a name of your own: what you'd do, and what you'd expect to see."
  rules: { contains: ["test:"], lacks: ["test: What the user does (planned)"] }
hint:
  - "Need an idea? You look at Ari, go Home, then click Cy. Whose card should you see now?"
  - "Another one: you add the same player to your team twice. Should your app let you? You decide, and you might need to change your app to match."
  - "Not sure how to write it? Start with *I click…* or *I type…*, then finish with *It should…*."
```

Choose one thing you want your app to get right.

1. On the **Tests** tab, press **+ Sketch**.
2. Give it a name, then write what you'd do and what you'd expect to see.

*Like this: I click Bea. It should open Bea's card.*

It doesn't have to be neat. You'll run it once your app's built.

## Goal 1: each player's own values

```step
stage: run
insight: "Object variables give each copy its own values: the first move from Creature stats, used without a lead."
try: { playground: appbuilder, starter: "app.json#sol-step-2", keep: build, level: 4, height: 640 }
guide: open
check:
  type: code
  text: "Player has object variables name, goals and assists, and each copy has its own values."
  rules: { contains: ["object variable Player.name", "object variable Player.goals", "object variable Player.assists"] }
hint:
  - "One Player object, three copies. Each copy needs its own name, goals and assists, so they belong to the object, not the whole app."
  - "You did this in [Creature stats, Build 1](../creature-stats/#step-2): name, power and the rest for each creature. There's a video there if you'd like to watch it again."
  - "Select Player and add three **object variables** in Properties: name (\"\"), goals (0) and assists (0). Then click each copy and type its own values."
```

Give **Player** three object variables: *name*, *goals* and *assists*. Then give each copy its own values:

| Copy | name | goals | assists |
|---|---|---|---|
| ⭐ first | Ari | 12 | 4 |
| ❤️ second | Bea | 5 | 11 |
| 🙂 third | Cy | 8 | 8 |

## Goal 2: a card for the player you click

```step
appPicture: [{ click: Player }]
stage: run
insight: "The Details screen can't see which copy was clicked, so the click event copies its values into variables first: picking from Creature stats plus carrying between screens from the values journal."
try: { playground: appbuilder, starter: "app.json#sol-step-3", keep: build, level: 4, height: 640 }
guide: open
check:
  type: code
  text: "Clicking a Player keeps that player's name (and stats) and goes to Details, where NameText and StatsText show them when the screen starts."
  rules: { event: [["when Player is clicked", "Player.name", "Go to screen Details"], ["when On start of screen", "Set NameText text to"], ["when On start of screen", "Set StatsText text to"]] }
smaller:
  check:
    type: question
    q: "You click Bea, and the app goes to the Details screen. Which of these can Details still read?"
    options: ["A variable set in the click event", "Player.name", "The copy that was clicked", "Whatever was on Home"]
    answer: 0
    feedback: [null, "Player lives on Home. Details doesn't have a Player.", "Picking only lasts for the event that picked it.", "Each screen has only its own objects."]
    explain: "A variable belongs to the whole app, so it keeps its value when the screen changes. Set it from Player.name in the click event, then read it on Details."
hint:
  - "Details has no Player on it, so it can't read Player.name. Something that belongs to the whole app has to carry the values across."
  - "Clicking one copy picks it, as in [Creature stats, Build 2](../creature-stats/#step-3). A variable carries a choice to the next screen, as in [the values journal, Build 2](../values-journal/#step-3)."
  - "Variables playerName, playerGoals and playerAssists. The click event sets them from `Player.name`, `Player.goals` and `Player.assists`, then goes to Details. On Details, **On start of screen** sets the text."
```

On **Details**, add two Texts: *NameText* and *StatsText*. When you click a player on Home, the app should go to Details and show that player's name, and their goals and assists (such as *Goals: 5   Assists: 11*).

```test
Test: Clicking the second player shows her card
- Click Player copy 1
Expect:
- The screen is Details
- The screen shows "Bea"
- The screen shows "5"
- The screen shows "11"

Test: Clicking the first player shows his card
- Click Player copy 0
Expect:
- The screen is Details
- The screen shows "Ari"
- The screen shows "12"
```

## Goal 3: a rating that's worked out once

```step
appPicture: [{ click: Player }]
stage: run
insight: "A function that gives back a value keeps the rating's sum in one place: the move from Creature scores, now chosen and named by the student."
try: { playground: appbuilder, starter: "app.json#sol-step-4", keep: build, level: 4, height: 640 }
guide: open
check:
  type: code
  text: "A function Rating gives back goals × 2 + assists, and RatingText on Details shows it for the player you clicked."
  rules: { contains: ["function Rating(", "Set return value to"], event: [["Set RatingText text to", "Rating("]] }
  how: { contains: ["function Rating("], event: [["Set RatingText text to", "Rating("]] }
smaller:
  check:
    type: number
    q: "A player's rating is goals × 2 + assists. Bea has 5 goals and 11 assists. What does Rating give back for her?"
    answer: 21
    explain: "5 × 2 = 10, then add 11 assists: 21. Inside the function, goals is 5 and assists is 11 for this call."
hint:
  - "A player's rating is goals × 2 + assists. Write it once, as a function that gives the number back, and use it in the text."
  - "You did this in [Creature scores, Build 1](../creature-scores/#step-3): BarWidth(stat) gave back a width."
  - "Make a function *Rating* with two parameters, goals and assists, and the action **Set return value to** `goals * 2 + assists`. On Details: `\"Rating: {Rating(playerGoals, playerAssists)}\"`."
```

On Details, add a Text called *RatingText*. Make a function **Rating** that takes a player's goals and assists and gives back their rating: goals × 2 + assists. Use it so RatingText shows the rating of the player you clicked. Ari's is 28.

```test
Test: Ari's rating is 28
- Click Player copy 0
Expect:
- The screen shows "28"

Test: Bea's rating is 21
- Click Player copy 1
Expect:
- The screen shows "21"
```

## Goal 4: my team

```step
appPicture: [{ click: Player }, { click: AddButton }]
stage: run
insight: "Adding to a list and showing it on another screen is the values journal's move; here the student decides where each event goes."
try: { playground: appbuilder, starter: "app.json#sol-step-5", keep: build, level: 4, height: 640 }
guide: open
check:
  type: code
  text: "A list team; Add to my team (on Details) adds the player's name to it; the Team screen's List shows it; and My team on Home goes there."
  rules: { contains: ["list team", "shows team", "object AddButton (button) text \"Add to my team\""], event: [["when AddButton is clicked", "to the end of list team"], ["when TeamButton is clicked", "Go to screen Team"]] }
  how: { contains: ["shows team"] }
hint:
  - "The app has to remember every name you add, and the Team screen shows them all."
  - "You did this in [the values journal, Build 3](../values-journal/#step-4): each entry was added to the end of a list, and a List object showed it."
  - "A list variable *team*. On Details, a button *AddButton* that adds `playerName` to the end of list team. On the Team screen, a **List** object called TeamList that shows team."
```

Add a button *AddButton* to Details, labelled *Add to my team*. Clicking it adds the player's name to a list called **team**. On the **Team** screen, show the list with a List object called *TeamList*. The **My team** button on Home should open the Team screen.

```test
Test: Add to my team puts the player in team
- Click Player copy 1
- Click AddButton
Expect:
- count(team) == 1
- team[0] == "Bea"

Test: My team opens the Team screen
- Click TeamButton
Expect:
- The screen is Team
```

## Goal 5: one Home for every screen

```step
appPicture: [{ click: Player }]
stage: run
insight: "One All screens event, matched by object name, replaces a copy on each screen: the tidy-up move, built straight in rather than refactored."
try: { playground: appbuilder, starter: "app.json#sol-step-6", keep: build, level: 4, height: 640 }
guide: open
check:
  type: code
  text: "A button called HomeButton on Details and on Team, and one All screens event that goes Home when it's clicked."
  rules: { contains: ["all screens"], event: [["when HomeButton is clicked", "Go to screen Home"]] }
  how: { contains: ["all screens"], event: [["when HomeButton is clicked", "Go to screen Home"]] }
hint:
  - "Two screens need the same button doing the same thing. You can write that event once."
  - "You did this in [Tidy up the journal, Tidy 2](../tidy-up-journal/#step-5): one Home event for every screen."
  - "Add a button named *HomeButton* on Details and on Team. Under **All screens** in the sidebar, one event: **HomeButton is clicked**, **Go to screen** Home."
```

Add a **Home** button to Details and to Team, both called *HomeButton*. Write one event that sends either of them back to Home, not one event on each screen.

```test
Test: Home from a player's card
- Click Player copy 0
- Click HomeButton
Expect:
- The screen is Home

Test: Home from my team
- Click TeamButton
- Click HomeButton
Expect:
- The screen is Home
```

## Now test your app

```step
stage: run
insight: "Making their own sketch runnable, and deciding whether the app or the test is wrong when it fails, puts the student in charge of what correct means."
try: { playground: appbuilder, starter: "app.json#sol-step-7", keep: build, tab: tests, level: 4, height: 640 }
guide: open
check:
  type: code
  text: "At least one test of your own runs and passes, and none of your tests fail."
  rules: { contains: ["(passes)"], lacks: ["(fails)"] }
hint:
  - "Read your sketch again. What do you do first? What should you see at the end?"
  - "You've done this before, in [Test your water tracker](../test-water-tracker/#step-2). Have a look back at how you recorded that one."
  - "Press **● Record a test** and use your app the way your sketch says. Press **■ Stop**, pick your sketch, tick what should be true, then press **Add this test**."
```

Your app's ready for the test you sketched.

1. Record it or type it.
2. Tick what *should* happen.

Did it fail? Good, your test found something! Check your app first, then your test.

## Hand it in, and look back

```step
stage: make
insight: "Sharing the working app gives the teacher something to run; naming the help used makes the release visible as progress."
try: { playground: appbuilder, starter: "app.json#done", keep: build, level: 4, height: 640 }
tasks:
  - check: { type: reflect, text: "I sent my teacher a link to my team cards (or a saved file, if that's what my teacher asked for)." }
  - check: { type: reflect, text: "I can name the goals I did on my own, and for any I used help on, which hint was enough." }
```

### Share it

Click **Share** at the top of App Builder, copy the link, and send it to your teacher the way your class hands work in. If your teacher would rather have a file, use **Save**.

### Look back

Across these two lessons you built two apps with no videos.

- Which goals did you do with no hints at all?
- Which hint was enough when you did use one? Next time, try without it.

You've got the tools for the challenge: an app of your own.
