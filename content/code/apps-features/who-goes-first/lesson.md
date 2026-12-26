---
order: 6
unit: logic
title: "Who goes first?"
summary: "Shuffle a list to pick someone at random, turn a button off and on, and use not in a condition to keep the same name from being added twice."
language: maths
shape: build
hook: "Need to pick who goes first? Shuffle the names and take the one at the top."
---
**No videos this time.** Build in **Blocks** or **Text** view. Each goal ticks as soon as your app has it. Assumes [App Builder apps](../../apps/).

## Try the finished feature

```step
stage: info
insight: "Using the finished app shows what each new block does on screen: the list moves, the button fades, and a repeated name isn't added."
try: { playground: appbuilder, starter: "app.json#done", tab: run, level: 4, height: 620 }
check: { type: reflect, text: "I pressed Pick and saw the list move and the button fade, pressed Reset, and tried to add Ava again." }
```

This is the finished **Who goes first** app, open on the **Run** tab.

1. Press **Pick**. Watch the list, the message and the button.
2. Press **Reset**, then **Pick** again.
3. Type *Ava* and press **Add**. That name is on the list already, so nothing is added. Then add a new name.

You'll add the three blocks that make this work: **Shuffle**, **Disable** and **not**.

## Goal 1: shuffle the names

```step
stage: run
insight: "Shuffle changes the order of the list itself. Position 0 is then a random name, so no separate random number is needed."
try: { playground: appbuilder, starter: "app.json#start", keep: build, level: 4, height: 620 }
guide: open
check:
  type: code
  text: "Clicking PickBtn shuffles Names, then ResultText shows the name at the top, Names[0]."
  rules: { event: [["when PickBtn is clicked", "Shuffle list Names; Set ResultText text to", "Names[0]"]] }
hint:
  - "This is one event with two actions. Actions run from top to bottom, so which one has to come first?"
  - "The event is **PickBtn is clicked**. **Shuffle list** is in the **Lists** group, and **Set ResultText text to** is in *ResultText*'s own group."
  - "The text is `\"{Names[0]} goes first!\"`. Positions count from 0, so `Names[0]` is the name at the top."
```

**Shuffle** puts a list in a new random order. Every name is still there once.

Make a new event for when **PickBtn** is clicked, with two actions in this order:

1. **Shuffle list** *Names*.
2. Set *ResultText*'s text to `"{Names[0]} goes first!"`. `Names[0]` is the name at the top of the list, and the `{ }` puts it into the sentence.

Run it and press **Pick** a few times. You might get the same name twice in a row, because it's random.

## Check: which action runs first?

```step
stage: investigate
insight: "Actions run top to bottom, and a text keeps what it was given when the action ran. It doesn't follow the list afterwards."
check:
  type: question
  q: "The list is Ava, Ben, Chloe, Dev. Someone puts the two actions the other way round: set the text first, then shuffle. They press Pick once. What does the message say?"
  options:
    - "Ava goes first, even if someone else is at the top now"
    - "Whoever is at the top of the list after the shuffle"
    - "Nothing, because the list has to be shuffled first"
    - "Ava goes first, because the shuffle doesn't happen"
  answer: 0
  feedback: [null, "The text was set before the shuffle ran. It doesn't change by itself when the list does.", "The list already has names in it, so Names[0] works before the shuffle.", "The shuffle does run, just second. You'd see the names move."]
  explain: "Actions run from top to bottom. The text is set while Ava is still at the top, then the list moves. The message keeps the name it was given."
```

## Goal 2: turn the button off and on

```step
appPicture: [{ click: PickBtn }]
stage: run
insight: "Disable and Enable are a pair: a control that one event turns off needs another event to turn it on."
try: { playground: appbuilder, starter: "app.json#sol-step-2", keep: build, level: 4, height: 620 }
guide: open
check:
  type: code
  text: "Clicking PickBtn turns PickBtn off, and clicking ResetBtn turns it on again."
  rules: { event: [["when PickBtn is clicked", "Disable PickBtn"], ["when ResetBtn is clicked", "Enable PickBtn"]] }
hint:
  - "You need one new action in each of two events that are there already. Which event should turn the button off, and which should turn it on?"
  - "In *PickBtn*'s own group, choose **Enable or disable PickBtn**."
  - "Add **Disable PickBtn** to the **PickBtn is clicked** event, and **Enable PickBtn** to the **ResetBtn is clicked** event."
```

A button that's **disabled** stays on the screen, but it's faded and can't be clicked. **Enable** turns it back on.

1. When **PickBtn** is clicked, disable *PickBtn*.
2. When **ResetBtn** is clicked, enable *PickBtn*. That event is there already, so add to it.

In Text view, these are `PickBtn.enabled = false` and `PickBtn.enabled = true`.

```test
Test: Pick turns itself off
- Click PickBtn
Expect:
- PickBtn.enabled == false

Test: Reset turns Pick on again
- Click PickBtn
- Click ResetBtn
Expect:
- PickBtn.enabled == true

Test: Pick is on when the app opens
Expect:
- PickBtn.enabled == true
```

## Goal 3: use not in a condition

```step
appPicture: [{ type: [NameInput, "Ava"] }, { click: AddBtn }]
stage: run
insight: "not turns one condition round, so the event runs when the list doesn't have the name. It saves an Else with an empty branch above it."
try: { playground: appbuilder, starter: "app.json#sol-step-4", keep: build, level: 4, height: 620 }
guide: open
check:
  type: code
  text: "AddBtn adds a new name, but not one that's in Names already, using not."
  rules: { event: [["when AddBtn is clicked", "not List Names contains NameInput.text", "to the end of list Names"]] }
  how: { contains: ["not List Names contains"] }  # using not is the point
smaller:
  check:
    type: question
    q: "Ben is on the list. Which condition is true?"
    options: ["Names contains \"Ben\"", "not Names contains \"Ben\"", "Both of them", "Neither of them"]
    answer: 0
    feedback: [null, "not turns the condition round. The list does contain Ben, so this one is false.", "They're opposites, so only one can be true at a time.", "They're opposites, so one of them is always true."]
    explain: "Ben is on the list, so the first is true. With not in front, it's true only when Ben isn't there."
hint:
  - "The event should run when the button is clicked **and** the name isn't on the list. That's two conditions."
  - "**List … contains** is in the **Lists** group. The list is *Names*, the value is `NameInput.text`, and you tick **Not**."
  - "The action is in the **Lists** group too: add `NameInput.text` to the end of *Names*."
```

The **Add** button doesn't do anything yet. It should add the typed name, unless that name is on the list already.

**List contains** is true when something is on the list. Put **not** in front and it's the other way round:

- `Names contains NameInput.text` is true when the typed name **is** on the list
- `not Names contains NameInput.text` is true when it **isn't**

1. Make a new event for when **AddBtn** is clicked.
2. Give the same event a second condition: **not** *Names* contains `NameInput.text`. Now it needs both, the click and a new name.
3. Add the action: add `NameInput.text` to the end of *Names*.

```test
Test: A name that's there already isn't added
- Type "Ava" in NameInput
- Click AddBtn
Expect:
- count(Names) == 4

Test: A new name is added
- Type "Ella" in NameInput
- Click AddBtn
Expect:
- count(Names) == 5
```

## Make it yours: show who's next

```step
stage: make
insight: "After one shuffle the whole list is a random order, so second and third place are just the next positions."
try: { playground: appbuilder, starter: "app.json#sol-step-5", keep: build, level: 4, height: 620 }
check: { type: reflect, text: "I made the message show who goes second too, and put my own names in the list." }
```

The shuffle put everyone in order, not only the first person. `Names[1]` is the second name.

1. Change the message so it says who goes second as well.
2. Put your own names in the *Names* list in the sidebar.
