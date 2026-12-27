---
order: 3.5
unit: track
optional: true
title: A reaction timer
summary: "Build a reaction timer: wait for NOW!, press the space bar, and see how fast you were. An After event waits a random time, an Every event counts in tenths of a second, and a Key event reacts to the space bar. Timers belong to a screen: they start when their screen starts, so going to the screen again starts them again."
language: maths
shape: build
hook: "How fast are you? Apps that wait, count time or react to a key need timers and keys, and in App Builder a timer belongs to a screen."
pacing: { keyDelayMs: 40, cursorMs: 500, afterActionMs: 300, postRollMs: 1200 }
voice: { name: af_heart, speed: 1.1 }
app:
  command: node "$REPO_ROOT/tools/serve.mjs" "$REPO_ROOT/dist/_playground-appbuilder" 8770
  url: http://127.0.0.1:8770/index.html
  readySelector: "[data-ab='tab:design']"
  layout: full
---
So far your apps have waited for a click. This one waits for time to pass, counts it, and listens for a key.

App Builder has three blocks for that, all in the **System** and **Keyboard** groups: **After … seconds** runs once, **Every … seconds** runs again and again, and **Key … is pressed** runs when someone presses a key. The new idea is where timers live: an After or Every event starts counting when **its screen starts**.

## Try the finished app

```step
stage: info
insight: "Playing the finished timer, with its events beside it, gives a target and shows the Wait screen's timers starting each time the screen opens."
try: { playground: appbuilder, starter: "app.json#done", tab: run, level: 2, height: 600 }
check: { type: reflect, text: "I played three rounds: once I pressed too soon, and twice I waited for NOW! and got a time." }
```

This is the finished app, open on the **Run** tab. Click **Start**, wait for **NOW!**, then press the space bar. Try pressing too soon once, too. Each round waits a different time.

## Build 1: wait, then NOW!

```step
stage: run
app: true
query: { code: "@app.json#start", level: 2, id: reaction-1 }
caption: "After a random wait, NOW!"
clip:
  - click: { selector: "[data-ab='screen:Wait']" }
  - click: { selector: "[data-ab='tab:events']" }
  - caption: { text: "On the Wait screen, a new event: System, After … seconds.", say: "On the Wait screen, a new event. System, After seconds." }
  - click: { selector: ".view-events [data-ab='add-event']" }
  - click: { selector: ".view-events .ev.sel [data-ab='add-condition']" }
  - click: { selector: "[data-ab='group:System']" }
  - click: { selector: "[data-ab='entry:onAfter']" }
  - caption: { text: "2 + random(4): 2 to 5 seconds, so nobody can guess it.", say: "Two plus random four. Two to five seconds, so nobody can guess it." }
  - type: { selector: "dialog[open] [data-ab='param:seconds']", text: "2 + random(4)" }
  - click: { selector: "dialog[open] [data-ab='done']" }
  - caption: { text: "Then it shows NOW! and sets ready to true.", say: "Then it shows NOW, and sets ready to true." }
  - click: { selector: ".view-events .ev.sel [data-ab='add-action']" }
  - click: { selector: "[data-ab='group:object:Signal']" }
  - click: { selector: "[data-ab='entry:setText']" }
  - type: { selector: "dialog[open] [data-ab='param:value']", text: "\"NOW!\"" }
  - click: { selector: "dialog[open] [data-ab='done']" }
  - click: { selector: ".view-events .ev.sel [data-ab='add-action']" }
  - click: { selector: "[data-ab='group:Variables']" }
  - click: { selector: "[data-ab='entry:setVar']" }
  - type: { selector: "dialog[open] [data-ab='param:value']", text: "true" }
  - click: { selector: "dialog[open] [data-ab='done']" }
  - caption: { text: "The preview shows the Wait screen, so its timer starts again. Wait for it…", say: "The preview shows the Wait screen, so its timer starts again. Wait for it." }
  - expect: { selector: ".view-events .preview-col [data-ab='widget:Signal']", contains: "NOW!" }
insight: "An After event runs once, a set time after its screen starts; a random part makes the wait different each round."
try: { playground: appbuilder, starter: "app.json#start", keep: build, level: 2, height: 640 }
guide: locked
check:
  type: code
  text: "On the Wait screen, an After 2 + random(4) seconds event that sets Signal to NOW! and ready to true."
  rules: { event: [["when After 2 + random(4) seconds", "Set Signal text to \"NOW!\"", "Set variable ready to true"]] }
```

Why on the Wait screen? An After event starts counting when its screen starts. The Start button goes to the Wait screen, so every round starts a fresh wait.

The screens are made for you: Start, with its button, and Wait, with a Signal text that says *Wait for it…*. The Wait screen's **On start of screen** event already sets ready to false and reactionTime to 0.

1. Click the **Wait** screen, then the **Events** tab.
2. Choose **+ Add event**, **+ Condition**, **System**, **After … seconds**: `2 + random(4)`. `random(4)` is a whole number from 0 to 3.
3. Add the actions **Set Signal text to** `"NOW!"` and **Set variable ready to** `true`.

## Build 2: count the time

```step
stage: run
app: true
query: { code: "@app.json#sol-step-2", level: 2, id: reaction-2 }
caption: "Every 0.1 seconds, while ready"
clip:
  - click: { selector: "[data-ab='screen:Wait']" }
  - click: { selector: "[data-ab='tab:events']" }
  - caption: { text: "Every … seconds repeats.", say: "Every seconds repeats." }
  - click: { selector: ".view-events [data-ab='add-event']" }
  - click: { selector: ".view-events .ev.sel [data-ab='add-condition']" }
  - click: { selector: "[data-ab='group:System']" }
  - click: { selector: "[data-ab='entry:onEvery']" }
  - type: { selector: "dialog[open] [data-ab='param:seconds']", text: "0.1" }
  - click: { selector: "dialog[open] [data-ab='done']" }
  - caption: { text: "Only after NOW!: a sub-event, ready = true.", say: "Only after NOW. ready is true." }
  - click: { selector: ".view-events .ev.sel [data-ab='event-menu']" }
  - click: { selector: "[data-ab='menu:add-a-sub-event']" }
  - click: { selector: ".view-events .ev.sel [data-ab='add-condition']" }
  - click: { selector: "[data-ab='group:Variables']" }
  - click: { selector: "[data-ab='entry:compareVar']" }
  - type: { selector: "dialog[open] [data-ab='param:value']", text: "true" }
  - click: { selector: "dialog[open] [data-ab='done']" }
  - caption: { text: "Add 0.1 to reactionTime.", say: "Add point one to reactionTime." }
  - click: { selector: ".view-events .ev.sel [data-ab='add-action']" }
  - click: { selector: "[data-ab='group:Variables']" }
  - click: { selector: "[data-ab='entry:addTo']" }
  - click: { selector: "dialog[open] [data-ab='param:var']" }
  - press: ArrowDown
  - press: Enter
  - type: { selector: "dialog[open] [data-ab='param:value']", text: "0.1" }
  - click: { selector: "dialog[open] [data-ab='done']" }
  - caption: { text: "reactionTime now counts in tenths.", say: "reactionTime now counts in tenths." }
  - wait: 800
insight: "An Every event repeats for as long as its screen is open; a sub-event decides when its actions count."
try: { playground: appbuilder, starter: "app.json#sol-step-2", keep: build, level: 2, height: 640 }
guide: guided
check:
  type: code
  text: "An Every 0.1 seconds event with a sub-event ready = true that adds 0.1 to reactionTime."
  rules: { event: [["when Every 0.1 seconds > when Variable ready = true", "Add 0.1 to variable reactionTime"]] }
```

Why Every and not After? After runs once. Every runs again and again, so ten times a second is a stopwatch that counts in tenths.

1. On the Wait screen, add an event **System**, **Every … seconds**: `0.1`
2. From the event's **⋯** menu choose **Add a sub-event**, with the condition **Variable ready = true**.
3. Give the sub-event the action **Add 0.1 to variable reactionTime** (choose *reactionTime* in the variable box).

## Build 3: press the space bar

```step
stage: run
app: true
query: { code: "@app.json#sol-step-3", level: 2, id: reaction-3 }
caption: "Space: too soon, or your time"
clip:
  - click: { selector: "[data-ab='screen:Wait']" }
  - click: { selector: "[data-ab='tab:events']" }
  - caption: { text: "Keyboard, Key … is pressed. Choose Space.", say: "Keyboard. Key is pressed. Choose Space." }
  - click: { selector: ".view-events [data-ab='add-event']" }
  - click: { selector: ".view-events .ev.sel [data-ab='add-condition']" }
  - click: { selector: "[data-ab='group:Keyboard']" }
  - click: { selector: "[data-ab='entry:onKey']" }
  - click: { selector: "dialog[open] [data-ab='param:key']" }
  - press: S
  - press: Enter
  - click: { selector: "dialog[open] [data-ab='done']" }
  - caption: { text: "If ready is true, go back to Start, which shows the time.", say: "If ready is true, go back to Start, which shows the time." }
  - click: { selector: ".view-events .ev.sel [data-ab='event-menu']" }
  - click: { selector: "[data-ab='menu:add-a-sub-event']" }
  - click: { selector: ".view-events .ev.sel [data-ab='add-condition']" }
  - click: { selector: "[data-ab='group:Variables']" }
  - click: { selector: "[data-ab='entry:compareVar']" }
  - type: { selector: "dialog[open] [data-ab='param:value']", text: "true" }
  - click: { selector: "dialog[open] [data-ab='done']" }
  - click: { selector: ".view-events .ev.sel [data-ab='add-action']" }
  - click: { selector: "[data-ab='group:Screen']" }
  - click: { selector: "[data-ab='entry:goToScreen']" }
  - click: { selector: "dialog[open] [data-ab='done']" }
  - wait: 900
insight: "A Key event reacts to the keyboard; checking ready inside it tells a fair press from one that came too soon."
try: { playground: appbuilder, starter: "app.json#sol-step-3", keep: build, level: 2, height: 640 }
guide: guided
check:
  type: code
  text: "A Key Space is pressed event with a sub-event ready = true that goes to the Start screen."
  rules: { event: [["when Key Space is pressed > when Variable ready = true", "Go to screen Start"]] }
```

Why check ready? The space bar works whenever the Wait screen is open. ready is only true once NOW! shows, so it tells a fair press from a guess.

1. On the Wait screen, add an event **Keyboard**, **Key … is pressed**, and choose **Space** in the key box.
2. Add a sub-event **Variable ready = true** with the action **Go to screen Start**. The Start screen already shows *Your time* when it starts.
3. On the **Run** tab, click Start, wait for NOW! and press the space bar. Keys go to the app once you've clicked in it.

## Build 4: too soon!

```step
stage: run
insight: "An Else from the chores checklist, used in a new place: the press that comes before NOW! gets its own message."
try: { playground: appbuilder, starter: "app.json#sol-step-4", keep: build, level: 2, height: 640 }
guide: open
check:
  type: code
  text: "The ready = true sub-event has an Else that sets Signal to a too-soon message."
  rules: { event: [["when Key Space is pressed > else", "Set Signal text to"]] }
  how: { event: [["when Key Space is pressed > else", "Set Signal text to"]] }  # the point of the step is the Else
```

Press Space before NOW! and nothing happens. Tell the player instead: from the ready sub-event's **⋯** menu choose **Add an Else below**, with **Set Signal text to** `"Too soon! Wait for NOW!"`. Then try pressing too soon on the Run tab.

```test
Test: Pressing too soon says so
- Click StartButton
- Press Space
Expect:
- The screen is Wait
- Signal.text != "Wait for it…"
```

## Check: After or Every?

```step
stage: investigate
insight: "Choosing between the two timers, and placing them on the right screen, tests the move rather than the clicks."
tasks:
  - check:
      type: question
      q: "Your app has a Wait screen with an event After 3 seconds. The player clicks Start (which goes to Wait), and later Start again. How many times does the After event run?"
      options: ["Twice: once each time the Wait screen starts", "Once, the first time only", "Every 3 seconds while the app is open", "Never, because nothing clicked it"]
      answer: 0
      feedback: [null, "Going to a screen starts it again, and its timers start again with it.", "That's what Every does. After runs once each time its screen starts.", "Timers don't need a click: they start with their screen."]
      explain: "An After event runs once, a set time after its screen starts. Going to the Wait screen again starts it again, so the timer runs again."
  - check:
      type: question
      q: "Which event would make a clock that shows the seconds going up, 1, 2, 3…?"
      options: ["Every 1 seconds: add 1 to Seconds", "After 1 seconds: add 1 to Seconds", "Every tick: add 1 to Seconds", "On start of screen: add 1 to Seconds"]
      answer: 0
      feedback: [null, "After runs once, so it would stop at 1.", "Every tick is about 60 times a second, so it would count far too fast.", "That runs once, when the screen starts."]
      explain: "Every 1 seconds runs again and again, once a second, for as long as its screen is open."
```

### Once or again?

### Make a clock

## Make it yours: a best time

```step
appPicture: [{ click: StartButton }, { wait: 5600 }, { wait: 400 }, { key: Space }, { wait: 300 }, { click: StartButton }, { wait: 5600 }, { wait: 700 }, { key: Space }]
stage: modify
insight: "Keeping a best time reuses variables, a condition with two parts and the Start screen's own start event, so the move is used again in a new place."
try: { playground: appbuilder, starter: "app.json#sol-step-5", keep: build, level: 2, height: 640 }
guide: open
check:
  type: code
  text: "A variable best, and on the Start screen a BestText that shows the best time, kept when a new time is smaller."
  rules: { contains: ["variable best"], event: [["when Variable reactionTime > 0", "Variable reactionTime < best", "Set variable best to reactionTime"], ["Set BestText text to", "best"]] }
```

Keep the player's best (smallest) time and show it on the Start screen.

- Add a variable *best* starting at 99 (a time nobody will beat by accident), and a Text called *BestText* on the Start screen.
- In the Start screen's **On start of screen** event, add a sub-event with two conditions, **Variable reactionTime > 0** and **Variable reactionTime < best**, that sets best to reactionTime.
- Add another sub-event, **Variable best < 99**, that sets BestText to `"Best: {best} seconds"`.

Then play three rounds. Ask someone else to beat your best.

**Another idea:** a fairer start. Make the wait longer or shorter by changing `2 + random(4)`, or use a different key: click the Key event and choose another key in its box. A **Key … is released** event (also in Keyboard) could time how long someone holds a key down.

```test
Test: A round sets a best time
- Click StartButton
- Wait 7 seconds
- Press Space
Expect:
- The screen is Start
- best < 99
- The screen shows "Best"

Test: The best time is the smaller one
- Click StartButton
- Wait 7 seconds
- Press Space
- Click StartButton
- Wait 7 seconds
- Press Space
Expect:
- best <= reactionTime
- best < 99
```

