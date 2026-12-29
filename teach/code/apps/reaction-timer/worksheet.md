---
title: "A reaction timer"
subtitle: "App Builder apps · Keep track · Lesson 3.5"
---

# A reaction timer

**Name:** {{field-24}} **Date:** {{field-15}} **Class:** {{field-15}}

> **Key question:** How fast are you? Apps that wait, count time or react to a key need timers and keys, and in App Builder a timer belongs to a screen.


:::teacher-note

**In one sentence:** An optional lesson after the water tracker. Students build a reaction timer: a Wait screen whose After event shows NOW! after a random 2 to 5 seconds, an Every 0.1 seconds event that counts the time while ready is true, and a Key Space event that ends the round (or says it was too soon). The idea to take away: timers belong to a screen and start when it starts, so going to the screen again starts them again. Make it yours keeps a best time.

**Students should be able to say:** I can make something happen after a wait, or again and again, with After and Every. I can say when a timer starts. I can make an app react to a key.

**Width:** the unmarked parts are the floor every student does (predict, run, investigate and make). Typical adds the modify practice; wider adds the real-world contexts. They add contexts, not difficulty. Students work in the online tutorial alongside this sheet.

:::


## Try the finished app

This is the finished app, open on the **Run** tab. Click **Start**, wait for **NOW!**, then press the space bar. Try pressing too soon once, too. Each round waits a different time.

## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Check: After or Every?


:::keep-together

### Once or again?

**Your app has a Wait screen with an event After 3 seconds. The player clicks Start (which goes to Wait), and later Start again. How many times does the After event run?**

☐ Never, because nothing clicked it

☐ Twice: once each time the Wait screen starts

☐ Once, the first time only

☐ Every 3 seconds while the app is open

:::


:::teacher-note

**Answer:** Twice: once each time the Wait screen starts

An After event runs once, a set time after its screen starts. Going to the Wait screen again starts it again, so the timer runs again.

:::


:::keep-together

### Make a clock

**Which event would make a clock that shows the seconds going up, 1, 2, 3…?**

☐ Every 1 seconds: add 1 to Seconds

☐ On start of screen: add 1 to Seconds

☐ After 1 seconds: add 1 to Seconds

☐ Every tick: add 1 to Seconds

:::


:::teacher-note

**Answer:** Every 1 seconds: add 1 to Seconds

Every 1 seconds runs again and again, once a second, for as long as its screen is open.

:::


:::typical

## Make it yours: a best time

Keep the player's best (smallest) time and show it on the Start screen.

- Add a variable *best* starting at 99 (a time nobody will beat by accident), and a Text called *BestText* on the Start screen.
- In the Start screen's **On start of screen** event, add a sub-event with two conditions, **Variable reactionTime > 0** and **Variable reactionTime < best**, that sets best to reactionTime.
- Add another sub-event, **Variable best < 99**, that sets BestText to `"Best: {best} seconds"`.

Then play three rounds. Ask someone else to beat your best.

**Another idea:** a fairer start. Make the wait longer or shorter by changing `2 + random(4)`, or use a different key: click the Key event and choose another key in its box. A **Key … is released** event (also in Keyboard) could time how long someone holds a key down.

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

:::teacher-note

**One possible answer.** Other correct answers are fine; check that each one does what the task asks.

```maths
{"version":2,"name":"Reaction timer","device":"web","features":{"level":2},"variables":[{"name":"ready","value":false},{"name":"reactionTime","value":0},{"name":"best","value":99}],"screens":[{"id":"sr6x2ef","name":"Start","objects":[{"name":"Title","kind":"text","instanceVars":[],"instances":[{"id":"imy6m8o","text":"Reaction timer","visible":true,"vars":{},"color":"","x":229,"y":40,"w":342,"h":36}]},{"name":"Info","kind":"text","instanceVars":[],"instances":[{"id":"id3jwj5","text":"Click Start. When you see NOW!, press the space bar as fast as you can.","visible":true,"vars":{},"color":"","x":229,"y":86,"w":342,"h":64}]},{"name":"StartButton","kind":"button","instanceVars":[],"instances":[{"id":"i7xd3vo","text":"Start","visible":true,"vars":{},"color":"","x":229,"y":170,"w":342,"h":52}]},{"name":"TimeText","kind":"text","instanceVars":[],"instances":[{"id":"igx7fx1","text":"","visible":true,"vars":{},"color":"","x":229,"y":244,"w":342,"h":32}]},{"name":"BestText","kind":"text","instanceVars":[],"instances":[{"id":"isggh6q","text":"","visible":true,"vars":{},"color":"","x":229,"y":284,"w":342,"h":32}]}],"events":[{"id":"egpnsgz","else":false,"conds":[{"type":"onStart"}],"actions":[],"children":[{"id":"et45rwz","else":false,"conds":[{"type":"compareVar","var":"reactionTime","op":">","value":"0"}],"actions":[{"type":"setText","target":"TimeText","value":"\"Your time: {reactionTime} seconds\""}],"children":[]},{"id":"ew4f78y","else":false,"conds":[{"type":"compareVar","var":"reactionTime","op":">","value":"0"},{"type":"compareVar","var":"reactionTime","op":"<","value":"best"}],"actions":[{"type":"setVar","var":"best","value":"reactionTime"}],"children":[]},{"id":"erqqo9v","else":false,"conds":[{"type":"compareVar","var":"best","op":"<","value":"99"}],"actions":[{"type":"setText","target":"BestText","value":"\"Best: {best} seconds\""}],"children":[]}]},{"id":"emjzrex","else":false,"conds":[{"type":"onClicked","target":"StartButton"}],"actions":[{"type":"goToScreen","screen":"snstk9e"}],"children":[]}]},{"id":"snstk9e","name":"Wait","objects":[{"name":"Signal","kind":"text","instanceVars":[],"instances":[{"id":"i7h184e","text":"Wait for it…","visible":true,"vars":{},"color":"","x":229,"y":150,"w":342,"h":60}]},{"name":"Hint","kind":"text","instanceVars":[],"instances":[{"id":"iah1gp5","text":"Don't press anything yet!","visible":true,"vars":{},"color":"","x":229,"y":230,"w":342,"h":32}]}],"events":[{"id":"egudmdi","else":false,"conds":[{"type":"onStart"}],"actions":[{"type":"setVar","var":"ready","value":"false"},{"type":"setVar","var":"reactionTime","value":"0"}],"children":[]},{"id":"e1ml37i","else":false,"conds":[{"type":"onAfter","seconds":"2 + random(4)"}],"actions":[{"type":"setText","target":"Signal","value":"\"NOW!\""},{"type":"setVar","var":"ready","value":"true"}],"children":[]},{"id":"ee01jzy","else":false,"conds":[{"type":"onEvery","seconds":"0.1"}],"actions":[],"children":[{"id":"eio59vp","else":false,"conds":[{"type":"compareVar","var":"ready","op":"=","value":"true"}],"actions":[{"type":"addTo","value":"0.1","var":"reactionTime"}],"children":[]}]},{"id":"e44wa1i","else":false,"conds":[{"type":"onKey","key":"Space"}],"actions":[],"children":[{"id":"emk5v08","else":false,"conds":[{"type":"compareVar","var":"ready","op":"=","value":"true"}],"actions":[{"type":"goToScreen","screen":"sr6x2ef"}],"children":[]},{"id":"ezobzzw","else":true,"conds":[],"actions":[{"type":"setText","target":"Signal","value":"\"Too soon! Wait for NOW!\""}],"children":[]}]}]}],"allScreens":{"events":[]},"functions":[],"assets":[],"sounds":[]}
```

:::

:::


## Exit ticket

:::keep-together

**A game shows "Go!" 3 seconds after its Play screen opens. Which event, and on which screen?**

{{lines-3}}

:::


:::teacher-note

**Answer:** After 3 seconds, on the Play screen. It starts counting when the Play screen starts, and runs once.

:::

