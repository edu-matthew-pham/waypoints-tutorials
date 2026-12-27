---
order: 6.5
unit: interactive
title: "Behaviours: ready-made abilities"
summary: "Build a speaking timer for taking turns in a pair or group, then use it. Behaviours let a text count down, let people choose one button at a time, and let them drag a button into a box. Your events decide what happens next."
language: maths
shape: build
hook: "A countdown takes several events to build. A behaviour gives any text a countdown in a few clicks, and you can still open it up to see how it works."
---
**No videos this time.** Build in **Blocks** or **Text** view. Each goal ticks as soon as your app has it. Assumes [App Builder apps](../../apps/).

## Try the finished app

```step
stage: info
insight: "Using the finished app shows three behaviours at work, each on one object, before any of them is named."
try: { playground: appbuilder, starter: "app.json#done", tab: run, level: 4, height: 660 }
check: { type: reflect, text: "I chose a speaker, started the timer, waited for it to reach 0, and dragged the speaker into the box." }
```

This is the finished **Speaking timer**, open on the **Run** tab. It helps a pair or a small group take turns to speak.

1. Choose a speaker, then press **Start**. The timer counts down from 10.
2. Choose someone else. What happens to the first name you chose?
3. When a speaker has finished, drag their name into the box at the bottom.

The buttons and the timer can do these things because they have **behaviours**. A behaviour is a ready-made ability that you add to an object.

## A countdown made with events

```step
stage: investigate
insight: "Seeing the events a countdown needs first means the behaviour in the next step is a shortcut students understand, not a mystery."
check:
  type: question
  q: "What would go wrong without the condition secondsLeft > 0?"
  options:
    - "The timer would keep going, to -1, -2, -3 and so on"
    - "The timer would never start"
    - "The timer would count up"
    - "Nothing. The timer would still stop at 0"
  answer: 0
  feedback: [null, "Every 1 seconds runs from the moment the screen opens, so the timer would still start.", "The action still takes 1 away each time.", "Every 1 seconds never stops by itself. Something has to tell it when to stop."]
  explain: "Every 1 seconds runs again and again while the screen is open. The condition stops the actions once the timer gets to 0."
```

You could build a countdown yourself. Make a variable called `secondsLeft` that starts at 10, then add this event:

> **Every 1 seconds**, if **secondsLeft > 0**:
>
> - Take 1 away from **secondsLeft**
> - Show **secondsLeft** in *TimerText*

That's only the counting. You'd need more events to start the timer and to say when the time is up.

Lots of apps need a countdown, so App Builder has one ready-made: the **Counts down** behaviour.

## Goal 1: make the timer count down

```step
stage: run
insight: "The behaviour does the counting. Events still decide when it starts and what happens when it ends."
try: { playground: appbuilder, starter: "app.json#start", keep: build, level: 4, height: 660 }
guide: open
check:
  type: code
  text: "TimerText has the Counts down behaviour. It waits for Start, counts down from 10, and MessageText changes when the time is up."
  rules:
    contains: ["object TimerText behaviour CountsDown"]
    event: [["when StartButton is clicked", "Set TimerText seconds remaining to 10", "Enable counting down TimerText"], ["when TimerText finishes counting down", "Set MessageText text to"]]
hint:
  - "Start in **Design**. Click *TimerText*, then look for **Behaviours** in its properties."
  - "If the timer starts before you press Start, untick **Start when the screen opens**."
  - "The two actions and the new condition, **TimerText finishes counting down**, are all in *TimerText*'s own group. If the timer doesn't move, check that the second action says **Enable**, not Disable."
```

**Add the behaviour**

1. In **Design**, click *TimerText*. Under **Behaviours**, press **+ Add behaviour** and choose **Counts down**.
2. Set **Seconds to count down from** to `10`.
3. Untick **Start when the screen opens**, because this timer should wait for the button.

**Add the events**

4. When **StartButton** is clicked, set *TimerText*'s seconds remaining to `10`. Then add **Enable or disable counting down** *TimerText* and choose **Enable**, which means switch on.
5. When **TimerText finishes counting down**, set *MessageText*'s text to `"Time's up!"`.

Run it and press **Start**.

Now go back to *TimerText* in **Design** and press **Show the events**. These events do the same job as the behaviour. Can you find the line that takes 1 away?

```test
Test: The timer waits for Start
- Wait 2 seconds
Expect:
- TimerText.CountsDown.secondsRemaining == 10

Test: Start makes it count down
- Click StartButton
- Wait 3.5 seconds
Expect:
- TimerText.CountsDown.secondsRemaining < 10
- TimerText.CountsDown.secondsRemaining > 0

Test: The message changes when the time is up
- Click StartButton
- Wait 12 seconds
Expect:
- TimerText.CountsDown.secondsRemaining == 0
- MessageText doesn't show "Who is talking first?"
```

## Check: whose job is it?

```step
stage: investigate
insight: "A behaviour does one job and tells the events when something happened. What that means for this app is always in the events."
check:
  type: question
  q: "You want the app to play a bell when the time is up. What should you do?"
  options:
    - "Add a play sound action to the event TimerText finishes counting down"
    - "Change a setting in the Counts down behaviour"
    - "Add a play sound action to the event StartButton is clicked"
    - "Take the behaviour off, because a timer with a behaviour can't play sounds"
  answer: 0
  feedback: [null, "Look at its settings. They're all about counting, and none of them is about sound.", "That would play the bell at the start of the turn.", "A behaviour works together with your events, so you can keep it."]
  explain: "The behaviour counts, and it lets your events know when it gets to 0. Your events decide what happens then."
```

## Goal 2: choose one speaker at a time

```step
appPicture: [{ click: [SpeakerButton, 1] }]
stage: run
insight: "One chosen keeps track of which copy is chosen, and the condition 'is chosen' picks that copy, so its text can be used."
try: { playground: appbuilder, starter: "app.json#sol-step-3", keep: build, level: 4, height: 660 }
guide: open
check:
  type: code
  text: "SpeakerButton has the One chosen behaviour, and pressing Start shows the name of the chosen speaker in MessageText."
  rules:
    contains: ["object SpeakerButton behaviour OneChosen"]
    event: [["when StartButton is clicked > when SpeakerButton is chosen", "Set MessageText text to", "SpeakerButton.text"]]
hint:
  - "Add the behaviour first, in **Design**. Then the condition **SpeakerButton is chosen** can find the right button."
  - "Open the **⋯** menu on the **StartButton is clicked** event and choose **Add a sub-event**. Give the sub-event the condition **SpeakerButton is chosen**."
  - "The text is `\"{SpeakerButton.text} is talking\"`. The `{ }` puts the words on the chosen button into the sentence."
```

*SpeakerButton* has four copies, one for each name. When you add a behaviour to an object, all its copies get it.

1. In **Design**, click a speaker's name and add the **One chosen** behaviour. Its settings are fine as they are.
2. In **Events**, add a sub-event to **StartButton is clicked**, with the condition **SpeakerButton is chosen**.
3. In the sub-event, set *MessageText*'s text to `"{SpeakerButton.text} is talking"`.

Run it, choose a speaker and press **Start**. The condition picks the button that's chosen, so the message shows the right name.

```test
Test: Start shows the chosen speaker
- Click SpeakerButton copy 1
- Click StartButton
Expect:
- MessageText shows "Ben"

Test: Only the last one you choose counts
- Click SpeakerButton copy 1
- Click SpeakerButton copy 2
- Click StartButton
Expect:
- MessageText shows "Chloe"
- MessageText doesn't show "Ben"

Test: Choosing someone else clears the first choice
- Click SpeakerButton copy 0
- Click SpeakerButton copy 1
Expect:
- SpeakerButton.OneChosen.chosen == false
```

## Goal 3: drag speakers who have finished

```step
appPicture: [{ click: [SpeakerButton, 1] }]
stage: run
insight: "An object can have several behaviours, and an event can switch one behaviour off for just the copy it picked."
try: { playground: appbuilder, starter: "app.json#sol-step-5", keep: build, level: 4, height: 660 }
guide: open
check:
  type: code
  text: "Speakers can be dragged into FinishedBox. Each one is counted once, then can't be dragged again."
  rules:
    contains: ["object SpeakerButton behaviour Draggable; dropOn: FinishedBox"]
    event: [["when SpeakerButton is dropped on FinishedBox", "Disable dragging SpeakerButton", "Add 1 to variable finished", "Set FinishedText text to"]]
smaller:
  check:
    type: question
    q: "Ava is dropped on the box, and the event runs Disable dragging SpeakerButton. Who can still be dragged?"
    options: ["Ben, Chloe and Dev", "Nobody", "Only Ava", "All four"]
    answer: 0
    feedback: [null, "The event picks only the button that was dropped, so the others don't change.", "Ava is the one who was dropped, so Ava is the one switched off.", "Ava's dragging is switched off, so Ava stays in the box."]
    explain: "The event is about the button that was dropped. Its actions change only that copy."
hint:
  - "An object can have more than one behaviour. Add **Draggable** to *SpeakerButton* below **One chosen**."
  - "Set **Drop on** to *FinishedBox*. The condition is **SpeakerButton is dropped on FinishedBox**, in *SpeakerButton*'s own group."
  - "The event needs three actions: **Disable dragging SpeakerButton**, add `1` to *finished*, and set *FinishedText*'s text to `\"Finished: {finished} of 4\"`."
```

*SpeakerButton* can have a second behaviour as well as **One chosen**.

1. In **Design**, add the **Draggable** behaviour to *SpeakerButton*. Set **Drop on** to *FinishedBox*.
2. Make a new event for when **SpeakerButton is dropped on FinishedBox**, with three actions:
   - **Enable or disable dragging** *SpeakerButton*. Choose **Disable**, which means switch off.
   - Add `1` to *finished*.
   - Set *FinishedText*'s text to `"Finished: {finished} of 4"`.

Why switch dragging off? Without it, someone could pick up the same name, drop it again, and be counted twice. Only the name that was dropped is switched off. You can still drag the others.

Run it and drag a name into the box. You can also use the keyboard: press **Tab** until you get to a name, **Enter** to pick it up, then **Enter** again to drop it in the box.

```test
Test: A speaker in the box is counted
- Drag SpeakerButton copy 0 to FinishedBox
Expect:
- finished == 1
- FinishedText shows "1"

Test: Each speaker is counted
- Drag SpeakerButton copy 0 to FinishedBox
- Drag SpeakerButton copy 2 to FinishedBox
Expect:
- finished == 2

Test: A speaker in the box can't be dragged again
- Drag SpeakerButton copy 0 to FinishedBox
Expect:
- SpeakerButton.Draggable.enabled == false
```

## Check: which behaviour would you use?

```step
stage: investigate
insight: "Choosing a behaviour starts from what the person using the app needs to do."
check:
  type: match
  q: "Match each idea to the behaviour that does the job."
  pairs:
    - ["A quiz question gives you 30 seconds to answer", "Counts down"]
    - ["You pick small, medium or large for a T-shirt", "One chosen"]
    - ["You put each piece of rubbish in the right bin", "Draggable"]
    - ["The arrow keys move a desk on a classroom plan", "Moves with keys"]
    - ["A desk can't go past the walls of the room", "Stays inside"]
    - ["A task lines up with a day on a weekly planner", "Snaps to grid"]
  explain: "Moves with keys, Stays inside and Snaps to grid are new here. You add them the same way: click the object in Design, then press + Add behaviour."
```

You've used three behaviours. App Builder has three more, and their names say what they do.

## Make it yours: set it up for your group

```step
stage: make
insight: "Changing names, a setting and an action turns an example app into one a real group can use."
try: { playground: appbuilder, starter: "app.json#sol-step-6", keep: build, level: 4, height: 660 }
check: { type: reflect, text: "My timer has our names on it and gives each person 30 seconds." }
```

You'll use your timer in the next step, so get it ready for a pair or a small group.

1. In **Design**, put your names on the *SpeakerButton* copies. In a pair, you can use **A** and **B**. Delete any copies you don't need.
2. *FinishedText* says `of 4`. If there aren't four of you, change the number in its text and in the event.
3. Ten seconds is too short to share an idea. Make it `30` in the **Counts down** setting, and in the action that sets the seconds remaining.

Run it and try one turn.

## Use it: take turns to share

```step
stage: make
insight: "Explaining a behaviour to someone else shows whether you can tell its job apart from the job your events do."
try: { playground: appbuilder, starter: "app.json#sol-step-6", keep: build, tab: run, level: 4, height: 660 }
check: { type: reflect, text: "Everyone had a turn, and I can explain what a behaviour does and what my events do." }
```

Work with a partner, or in a group of three or four. Use one person's timer.

**What to talk about:** choose one behaviour in your app. What does it do by itself? What did your events have to do?

1. Partner A talks until the time is up. Partner B listens.
2. Partner B says one thing they heard.
3. Drag A into the box, then swap.

In a group, each person talks about a different behaviour if they can. The person on your left says one thing they heard.

**Then make the timer better.** What got in the way when you used it? Fix that, or try one of these:

- **No one chosen:** the timer starts even if nobody is chosen. Show `"Choose a speaker first"` instead.
- **All finished:** show a message when everyone's name is in the box.
