---
order: 7
unit: media
title: "Show it's done: photos"
summary: "Give the chores checklist a photo for each chore: tick a chore, then take a photo or choose one, and it appears beside that chore. A variable remembers which chore was ticked, and the photo event checks it."
language: maths
shape: build
hook: "Apps ask for proof all the time: a photo of the parcel at the door, the receipt, the finished job. The app has to know which job each photo belongs to."
pacing: { keyDelayMs: 40, cursorMs: 500, afterActionMs: 300, postRollMs: 1200 }
voice: { name: af_heart, speed: 1.1 }
app:
  command: node "$REPO_ROOT/tools/serve.mjs" "$REPO_ROOT/dist/_playground-appbuilder" 8767
  url: http://127.0.0.1:8767/index.html
  readySelector: "[data-ab='tab:design']"
  layout: full
---
The chores checklist from earlier has a tick box for each chore. Today each chore also gets a **photo** to show it's done: the made bed, the dog's bowl, the finished homework.

- A **Photo** object takes a photo with the camera, or lets the user **Choose a photo** from the computer.
- When a photo is taken (or chosen), the event **A photo is taken with Camera** runs, and `Camera.picture` is the photo.
- The app has to know **which chore** the photo is for. A variable remembers the chore you ticked last.

Photos of things, not people. They stay in this browser: nothing is sent anywhere.

## Try the finished app

```step
stage: info
insight: "Ticking a chore and then adding a photo, in that order, shows the two moments the app has to join together before building it."
try: { playground: appbuilder, starter: "app.json#try", tab: run, level: 3, height: 680 }
check: { type: reflect, text: "I ticked a chore, added a photo, and saw it appear beside that chore. Then I did it for a second chore." }
```

1. Tick **Make my bed**.
2. Click **🖼 Choose a photo** and pick any photo on your computer, or tap the camera to start it and press the round button.
3. The photo appears beside *Make my bed*. Now tick another chore and add another photo.

No camera, or your school blocks it? **Choose a photo** works everywhere.

## Build 1: a Photo object

```step
stage: run
app: true
query: { code: "@app.json#start", level: 3, id: chores-photo-1 }
caption: "A Photo object"
clip:
  - caption: { text: "+ Add object, Photo. Rename it Camera.", say: "Add a Photo object, and rename it Camera." }
  - click: { selector: "[data-ab='add-object']" }
  - click: { selector: "[data-ab='kind:photo']" }
  - click: { selector: ".side [data-ab='object-menu']" }
  - click: { selector: "[data-ab='menu:rename']" }
  - type: { selector: ".side input.rename", text: "Camera" }
  - press: Enter
  - caption: { text: "Under the Dark button: x 229, y 372.", say: "Put it under the Dark button." }
  - type: { selector: "[data-ab='prop:x']", text: "229" }
  - press: Tab
  - type: { selector: "[data-ab='prop:y']", text: "372" }
  - press: Tab
  - caption: { text: "Allow camera: off unless you tick it. Choose a photo works either way.", say: "Allow camera is off unless you tick it. Choose a photo works either way." }
  - click: { selector: "[data-ab='allow-camera']" }
  - wait: 1500
insight: "A Photo is an object like any other, but the camera stays off unless the app allows it and the user agrees, because a camera is private."
try: { playground: appbuilder, starter: "app.json#start", keep: build, level: 3, height: 680 }
guide: locked
check:
  type: code
  text: "A Photo object called Camera."
  rules: { contains: ["object Camera (photo)"] }
```

1. **+ Add object**, **Photo**. Rename it *Camera* and put it under the 🌙 Dark button (x 229, y 372).
2. In its **Properties**, tick **Allow camera in this app**. The browser will ask too.
3. Run it: tap the Photo to start the camera, or click **Choose a photo**.

We've made room beside each chore for its photo: *BedPicture*, *FeedPicture* and *HomeworkPicture*. They're hidden until they have a photo.

## Build 2: remember which chore

```step
stage: run
insight: "The tick and the photo are two separate events, so a variable carries the chore from the first to the second, as chosen carried the value between screens in the journal."
try: { playground: appbuilder, starter: "app.json#sol-step-2", keep: build, level: 3, height: 680 }
guide: open
check:
  type: code
  text: "A variable forChore, set to \"Bed\", \"Feed\" or \"Homework\" when that chore is ticked."
  rules: { contains: ["variable forChore ="], event: [["BedJob is switched", "BedJob is on", "Set variable forChore to \"Bed\""], ["FeedJob is switched", "FeedJob is on", "Set variable forChore to \"Feed\""], ["HomeworkJob is switched", "HomeworkJob is on", "Set variable forChore to \"Homework\""]] }
```

1. Add a variable *forChore*. Leave it empty.
2. Add an event: **BedJob**, **BedJob is switched**. It runs when the tick box is ticked *or* unticked.
3. From its **⋯** menu, **Add a sub-event**: **BedJob**, **BedJob is on** (it's just been ticked), with the action **Set variable** forChore to `"Bed"`.
4. Do the same for FeedJob (`"Feed"`) and HomeworkJob (`"Homework"`).
5. Run it and tick a chore. Watch *forChore* on the left.

Why only when ticking, not unticking? A photo shows a chore is *done*.

```test
Test: Ticking a chore remembers which one
- Switch FeedJob on
Expect:
- forChore == "Feed"

Test: The last chore ticked is the one remembered
- Switch BedJob on
- Switch HomeworkJob on
Expect:
- forChore == "Homework"
```

## Build 3: put the photo beside its chore

```step
stage: run
app: true
query: { code: "@app.json#sol-step-3", level: 3, id: chores-photo-3 }
caption: "A photo event that checks which chore"
clip:
  - caption: { text: "A new event: A photo is taken with Camera.", say: "A new event. A photo is taken with Camera." }
  - click: { selector: "[data-ab='tab:events']" }
  - click: { selector: ".view-events [data-ab='add-event']" }
  - click: { selector: ".view-events .ev.sel [data-ab='add-condition']" }
  - click: { selector: "[data-ab='group:object:Camera']" }
  - click: { selector: "[data-ab='entry:onPhotoTaken']" }
  - click: { selector: "dialog[open] [data-ab='done']" }
  - caption: { text: "A sub-event for each chore. First: forChore = \"Bed\".", say: "A sub-event for each chore. First, forChore equals Bed." }
  - click: { selector: ".view-events .ev.sel [data-ab='event-menu']" }
  - click: { selector: "[data-ab='menu:add-a-sub-event']" }
  - click: { selector: ".view-events .ev.sel [data-ab='add-condition']" }
  - click: { selector: "[data-ab='group:Variables']" }
  - click: { selector: "[data-ab='entry:compareVar']" }
  - type: { selector: "dialog[open] [data-ab='param:value']", text: "\"Bed\"" }
  - click: { selector: "dialog[open] [data-ab='done']" }
  - caption: { text: "Then BedPicture shows the photo: Set picture to the one in Camera.picture, and Show.", say: "Then BedPicture shows the photo, and appears." }
  - click: { selector: ".view-events .ev.sel [data-ab='add-action']" }
  - click: { selector: "[data-ab='group:object:BedPicture']" }
  - click: { selector: "[data-ab='entry:setImageFrom']" }
  - type: { selector: "dialog[open] [data-ab='param:value']", text: "Camera.picture" }
  - click: { selector: "dialog[open] [data-ab='done']" }
  - click: { selector: ".view-events .ev.sel [data-ab='add-action']" }
  - click: { selector: "[data-ab='group:object:BedPicture']" }
  - click: { selector: "[data-ab='entry:setVisible']" }
  - click: { selector: "dialog[open] [data-ab='done']" }
  - expect: { selector: ".view-events event-sheet", contains: "Camera.picture" }
  - caption: { text: "Then the same for Feed and Homework.", say: "Then the same for Feed and Homework." }
  - wait: 1200
insight: "One photo event serves all three chores; its sub-events check forChore, so only the matching chore's picture changes."
try: { playground: appbuilder, starter: "app.json#sol-step-3", keep: build, level: 3, height: 680 }
guide: open
reveal: "Show me how"
hint:
  - "One photo event, and inside it, one sub-event for each chore that checks forChore. Only the matching sub-event's actions run."
  - "You checked a variable in a sub-event in [the chores checklist, Build 4](../chores-checklist/#step-5), and in [the water tracker](../water-tracker/#step-3)."
  - "The event is **A photo is taken with Camera**. Its first sub-event: **Variable** forChore **=** `\"Bed\"`, with **Set BedPicture picture to the one in** `Camera.picture` and **Show BedPicture**."
check:
  type: code
  text: "When a photo is taken, the chore forChore names shows it: BedPicture for \"Bed\", FeedPicture for \"Feed\", HomeworkPicture for \"Homework\"."
  rules: { event: [["A photo is taken with Camera", "forChore = \"Bed\"", "Set BedPicture picture to the one in Camera.picture", "Show BedPicture"], ["A photo is taken with Camera", "forChore = \"Feed\"", "Set FeedPicture picture to the one in Camera.picture", "Show FeedPicture"], ["A photo is taken with Camera", "forChore = \"Homework\"", "Set HomeworkPicture picture to the one in Camera.picture", "Show HomeworkPicture"]] }
```

**No video first this time:** you've built an event with a sub-event for each case before. Have a go; the hints and a video are there if you need them.

When a photo is taken, it should appear beside the chore *forChore* names, and only that one: *BedPicture* for `"Bed"`, *FeedPicture* for `"Feed"`, *HomeworkPicture* for `"Homework"`. Each picture starts hidden, so show it too.

Run it: tick a chore, add a photo, then another chore and another photo.

## Check: which chore gets it?

```step
stage: investigate
insight: "Tracing forChore through a tick, an untick and a photo shows that a variable keeps its value until something sets it again."
tasks:
  - check:
      type: question
      q: "You tick Do my homework, then untick it, then choose a photo. Where does the photo go?"
      options: ["Beside Do my homework", "Nowhere: nothing is ticked", "Beside Make my bed", "Beside every chore"]
      answer: 0
      feedback: [null, "Unticking doesn't change forChore. What does it still say?", "Bed is the first sub-event, but does forChore = \"Bed\"?", "Only the sub-event that matches forChore runs its actions."]
      explain: "Unticking doesn't change forChore, so it still says \"Homework\" and the photo goes there. (Make it yours fixes that.)"
  - check:
      type: bug
      code: "working.txt#nib"
      text: "Every photo Nib adds appears beside Make my bed, whichever chore was ticked. Click the line where Nib goes wrong."
      answer: 3
      fault: logic
      misconception: missing-which-check
      explain: "Line 3: Nib's photo event sets BedPicture every time, without checking forChore. The sub-events with forChore = \"Bed\", \"Feed\" and \"Homework\" are what send each photo to its own chore."
```

### Tick, untick, photo

Watch *forChore* on the left as you try it.

### Nib's photos

Nib set forChore when ticking, just like you.

## Make it yours: untick hides the photo

```step
stage: modify
insight: "Hiding the photo in the untick branch keeps what the app shows true to what's done."
try: { playground: appbuilder, starter: "app.json#done", keep: build, level: 3, height: 680 }
guide: open
check:
  type: code
  text: "Unticking a chore hides its photo."
  rules: { event: [["BedJob is switched > else", "Hide BedPicture"], ["FeedJob is switched > else", "Hide FeedPicture"], ["HomeworkJob is switched > else", "Hide HomeworkPicture"]] }
```

When a chore is unticked, its photo should go too. Select each *is on* sub-event, choose **⋯**, **Add an Else below** (it runs when the chore is unticked), and give it **Hide BedPicture** (or FeedPicture, HomeworkPicture). A new photo shows it again.

More ideas: a **Take a photo** button of your own (untick *Show a take-photo button* on the Photo, then **Take a photo with Camera** in your button's event, with what comes next in that same event), or set forChore back to `""` when unticking, so a photo with nothing ticked goes nowhere.

```test
Test: Unticking a chore hides its photo
- Switch BedJob on
- Do: Show BedPicture
- Switch BedJob off
Expect:
- BedPicture.visible == false
```

