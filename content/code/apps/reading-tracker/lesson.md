---
order: 12
unit: ready
title: "On your own: a reading tracker"
summary: "Build a reading tracker with no videos: add the pages you read, show the total, a progress bar and a message at a goal of 100 pages, a cheer that plays once, and a dark mode button. Every move is one from the earlier lessons; the checks tick when the app works, however it's built."
language: maths
shape: build
hook: "Every lesson so far showed each new move in a video. This one has no videos: you've already got every move it needs."
---
**You're ready: no video this time.** Build it any way you like; the checks tick when it works.

Every goal uses something you've already built in an earlier lesson: a variable and a button from the practice tracker, Every tick and a progress bar from the water tracker, a cheer from *Goal reached*, and a button that switches from the chores checklist.

Have a go first. Help's there if you need it: under each goal, the hints go from the idea, to where you did it before (with that lesson's video), to part of the answer. Using them is fine. Try one more step on your own before the next one.

## Try the finished app

```step
stage: info
insight: "Using the finished app first gives a clear target for every goal, so students can judge their own build against it."
try: { playground: appbuilder, starter: "app.json#done", tab: run, level: 2, height: 600 }
check: { type: reflect, text: "I added pages until I passed 100, heard the cheer once, pressed Reset, and switched to dark and back." }
```

This is the app you'll build, open on the **Run** tab. Type a number of pages and click **Add pages** a few times. Watch what happens when you pass 100, then press **Reset** and try the 🌙 button.

The screen is ready for you: every object is there and named. There are no variables and no events yet. That part is yours.

## Before you build: pick something to test

```step
stage: run
insight: "Choosing one thing the app should get right, and saying it in their own words before building, gives students their own target beside the lesson's goals."
try: { playground: appbuilder, starter: "app.json#start", keep: build, tab: tests, level: 2, height: 640 }
guide: open
check:
  type: code
  text: "A sketch on the Tests tab, with a name of your own: what you'd do, and what you'd expect to see."
  rules: { contains: ["test:"], lacks: ["test: What the user does (planned)"] }
hint:
  - "Need an idea? You're on 90 pages and you read 25 more. What should the app tell you?"
  - "Another one: you've hit your goal, then you press Reset. Should it still say *Goal reached!*?"
  - "Not sure how to write it? Start with *I click…* or *I type…*, then finish with *It should…*."
```

Choose one thing you want your app to get right.

1. On the **Tests** tab, press **+ Sketch**.
2. Give it a name, then write what you'd do and what you'd expect to see.

*Like this: I read some pages, then press Reset. It should go back to 0.*

It doesn't have to be neat. You'll run it once your app's built.

## Goal 1: add the pages

```step
stage: run
insight: "Adding a typed number to a variable on a click is the first move of the course, used again with no lead."
try: { playground: appbuilder, starter: "app.json#sol-step-2", keep: build, level: 2, height: 640 }
guide: open
check:
  type: code
  text: "Variables Pages (starting at 0) and Goal (100); clicking AddButton adds the number typed in PagesInput to Pages."
  rules: { contains: ["variable Pages = 0", "variable Goal = 100"], event: [["when AddButton is clicked", "int(PagesInput.text)", "variable Pages"]] }
hint:
  - "The app has to remember the total, and clicking **Add pages** should add the typed number to it."
  - "You did this in [the practice tracker, Build 4](../practice-tracker/#step-5): Save added the typed minutes to a total. There's a video there if you'd like to watch it again."
  - "The event is **AddButton is clicked**, and its action starts **Add … to variable** Pages. What's typed is text, so the value needs `int(...)` round it."
```

Make two variables: *Pages*, starting at 0, and *Goal*, starting at 100. Then make **Add pages** add the number typed in the box to *Pages*.

You can't see it working yet: watch *Pages* in the sidebar while you run it.

```test
Test: Adding pages adds them up
- Type "30" in PagesInput
- Click AddButton
- Type "15" in PagesInput
- Click AddButton
Expect:
- Pages == 45
- Goal == 100
```

## Goal 2: always show the total

```step
appPicture: [{ type: [PagesInput, "30"] }, { click: AddButton }]
stage: run
insight: "Keeping the display in step whatever changed the number, including Reset, is the reason for Every tick; either route passes, and the hints point to the simpler one."
try: { playground: appbuilder, starter: "app.json#sol-step-3", keep: build, level: 2, height: 640 }
guide: open
check:
  type: code
  text: "TotalText shows the pages read (Pages: 30 of 100), and Reset sets Pages back to 0 so the screen shows 0 again."
  rules: { event: [["Set TotalText text to", "{Pages}"], ["when ResetButton is clicked", "Set variable Pages to 0"]] }
hint:
  - "TotalText should say something like *Pages: 30 of 100*, and still be right after you press **Reset**."
  - "You did this in [the water tracker, Build 1](../water-tracker/#step-2): one Every tick event kept the text right, whichever button changed the number. There's a video there too."
  - "In an **Every tick** event: **Set TotalText text to** `\"Pages: {Pages} of {Goal}\"`. Reset only needs **Set variable Pages to 0**."
```

TotalText should always show how many pages you've read, such as *Pages: 30 of 100*. Make **Reset** set *Pages* back to 0, and check the screen says 0 again after you press it.

```test
Test: The screen shows the pages read
- Type "30" in PagesInput
- Click AddButton
Expect:
- The screen shows "30 of 100"

Test: Reset goes back to 0, on the screen too
- Type "30" in PagesInput
- Click AddButton
- Click ResetButton
Expect:
- Pages == 0
- The screen shows "0 of 100"
- The screen doesn't show "30"
```

## Goal 3: a bar and a message

```step
appPicture: [{ type: [PagesInput, "100"] }, { click: AddButton }]
stage: run
insight: "The goal check uses ≥ rather than =, because pages arrive in jumps and can pass 100 without ever equalling it: a reason to choose the comparison, not just copy it."
try: { playground: appbuilder, starter: "app.json#sol-step-4", keep: build, level: 2, height: 640 }
guide: open
check:
  type: code
  text: "BarFill's width follows Pages, and Message says \"Goal reached!\" once Pages is 100 or more (\"Keep going\" before that)."
  rules: { event: [["Set BarFill width to", "Pages"], ["Pages ≥", "Set Message text to \"Goal reached!\""], ["else", "Set Message text to \"Keep going\""]] }
smaller:
  check:
    type: question
    q: "You've read 90 pages, then you add 25. Which condition is true now?"
    options: ["Pages ≥ Goal", "Pages = Goal", "Both of them", "Neither of them"]
    answer: 0
    feedback: [null, "115 isn't 100, so = is false. The pages jumped straight past it.", "115 is more than 100, but it isn't equal to it.", "115 is at least 100, so one of them is true."]
    explain: "115 is more than 100, so Pages ≥ Goal is true, but Pages = Goal never was: the count went from 90 to 115. In the water tracker you added one glass at a time, so = worked there."
hint:
  - "The bar is a box that gets wider as *Pages* grows. The message changes once you've reached the goal, even if you go past it."
  - "You did both in [the water tracker, Make it yours](../water-tracker/#step-7): a bar from `Glasses / Goal * 300`, and a message with an Else. Here pages come in jumps, so think about which comparison to use."
  - "Add `Set BarFill width to Pages / Goal * 300` to Every tick. The message event's condition is **Variable** Pages **≥** Goal, with an Else below it for *Keep going*."
```

**BarBack** is grey and 300 wide; **BarFill** sits on top of it with no width yet. Make BarFill's width follow *Pages*, so it's full at 100.

Then make **Message** say *Goal reached!* once you've read 100 pages or more, and *Keep going* before that. Test it by adding 90, then 25.

If the bar runs off the end past 100, `min(…, 300)` keeps it at 300 at most.

```test
Test: The bar follows the pages
- Type "50" in PagesInput
- Click AddButton
Expect:
- BarFill.width == 150
- The screen shows "Keep going"

Test: 100 pages or more says Goal reached
- Type "90" in PagesInput
- Click AddButton
- Type "25" in PagesInput
- Click AddButton
Expect:
- The screen shows "Goal reached!"
- The screen doesn't show "Keep going"

Test: Exactly 100 counts as reached
- Type "100" in PagesInput
- Click AddButton
Expect:
- The screen shows "Goal reached!"
```

## Goal 4: cheer once

```step
appPicture: [{ type: [PagesInput, "100"] }, { click: AddButton }]
stage: run
insight: "A condition checked every tick plays a sound every tick; Trigger once while true is the move from the sound lesson, applied without a lead."
try: { playground: appbuilder, starter: "app.json#sol-step-5", keep: build, level: 2, height: 640 }
guide: open
check:
  type: code
  text: "Cheer plays once when Pages reaches the goal, and again after Reset and reaching it a second time."
  rules: { event: [["Pages ≥", "Trigger once while true", "Play Cheer"]] }
hint:
  - "The goal condition stays true every tick after you reach it. Playing the cheer from it plays it over and over."
  - "You did this in [Goal reached: sound and video, Build 2](../water-sound/#step-5): one more condition made the cheer play once."
  - "An event with the condition Pages **≥** Goal, then **System**, **Trigger once while true**, and the action **Play Cheer**."
```

**Cheer** is a sound object, already on the screen. Make it play once when you reach the goal: not again on every tick, and not again when you add more pages. After **Reset**, reaching 100 again should cheer again.

```test
Test: The cheer plays once at the goal
- Type "60" in PagesInput
- Click AddButton 2 times
- Wait 1 second
Expect:
- Cheer played 1 time

Test: Adding more pages doesn't cheer again
- Type "100" in PagesInput
- Click AddButton 3 times
- Wait 1 second
Expect:
- Cheer played 1 time

Test: After Reset, reaching the goal cheers again
- Type "100" in PagesInput
- Click AddButton
- Click ResetButton
- Click AddButton
Expect:
- Cheer played 2 times
```

## Goal 5: a dark mode button

```step
appPicture: [{ click: ThemeButton }]
stage: run
insight: "One click event with two branches, a sub-event and an Else, is the chores checklist's switch, now built from the goal alone."
try: { playground: appbuilder, starter: "app.json#sol-step-6", keep: build, level: 2, height: 640 }
guide: open
check:
  type: code
  text: "One click on ThemeButton switches the screen dark (and the button to ☀️ Light); the next click switches it back."
  rules: { event: [["when ThemeButton is clicked >", "Set screen background to"], ["when ThemeButton is clicked > else", "Set screen background to"]] }
smaller:
  check:
    type: question
    q: "Two separate events both say ThemeButton is clicked. One goes dark, one goes light. What do you see when you click?"
    options: ["It stays the same", "It goes dark", "It goes light, then dark", "It flickers on and off"]
    answer: 0
    feedback: [null, "Both events run on the same click, and the second one undoes the first.", "Both run in the same moment, so you'd never see the light one.", "Both run in one go, before the screen is drawn."]
    explain: "Both events run on every click, one straight after the other, so the second undoes the first. One event with a sub-event and an Else runs only one branch."
hint:
  - "The same click has to do one thing when the screen is light and the other when it's dark, so the app needs to remember which it is now."
  - "You built this in [the chores checklist, Builds 3 to 5](../chores-checklist/#step-4): two events cancelled out, then a sub-event and an Else fixed it."
  - "A variable *Dark* (false). One event, **ThemeButton is clicked**, with a sub-event **Variable** Dark = false that goes dark and sets Dark to true, and an Else below it that does the opposite."
```

Make **🌙 Dark** switch the screen to a dark background and change the button to *☀️ Light*. The next click switches it back. Changing the Title's colour to white (and back) keeps it readable.

```test
Test: One click makes it dark
- Click ThemeButton
Expect:
- The background is dark
- The screen shows "Light"

Test: The next click makes it light again
- Click ThemeButton 2 times
Expect:
- The background is light
- The screen shows "Dark"
```

## Now test your app

```step
stage: run
insight: "Making their own sketch runnable, and deciding whether the app or the test is wrong when it fails, puts the student in charge of what correct means."
try: { playground: appbuilder, starter: "app.json#sol-step-7", keep: build, tab: tests, level: 2, height: 640 }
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

## Look back

```step
stage: make
insight: "Naming which goals were done unaided, and which help was used, makes the release visible to the student as progress."
check: { type: reflect, text: "I can name the goals I did on my own, and for any I used help on, which hint was enough." }
```

Every goal used a move you'd built before, and nothing on this page showed you the clicks.

- Which goals did you do on your own, with no hints?
- For any you used help on, which hint was enough? That's the one to try without next time.

Tell a partner one goal that was all you.
