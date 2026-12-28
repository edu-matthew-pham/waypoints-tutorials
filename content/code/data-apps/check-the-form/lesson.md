---
order: 6
unit: forms
title: Forms that check answers
summary: "Build a club sign-up form that says what's missing, only saves when every answer is right, and only takes Years 7 to 12. Then make it yours: empty the form for the next person, write a message in your own words, and stop the same name signing up twice."
language: maths
shape: build
hook: "Press Sign up with an empty box and a good form tells you what to fix. It also keeps that empty answer out of the table."
---
A table is only as good as what goes into it. If someone presses **Sign up** too early, you can end up with a row that has no name, or a student in Year 99.

Today you'll build a sign-up form that checks the answers first. Checking data before you keep it is called **validation**.

![The Club sign-up app: boxes for a name, a year level and a club, with Fill this in under the empty name box, beside a table of sign-ups.](app.svg)

**No videos this time.** The steps say where to click, and each build ticks when your form works.

## Try the finished app

```step
stage: info
insight: "Trying to get bad answers past the finished form shows its two jobs, telling the person what to fix and keeping the row out, before either is built."
try: { playground: appbuilder, starter: "app.json#sol-step-4", tab: run, level: 4, height: 640 }
check: { type: reflect, text: "I pressed Sign up with empty boxes, tried Year 99, then signed up a made-up student and saw one new row." }
```

This is the finished form, open on the **Run** tab. Try to get a bad answer past it. Use made-up names.

1. Press **Sign up** with everything empty. What does each box say?
2. Type a name, put in Year `99`, and choose a club. Press **Sign up** again.
3. Fix the year. Does the table get a new row now?

## Build 1: say what's missing

```step
stage: run
insight: "Must be filled in marks the boxes and Checks form does the looking, so a form needs both. Neither one stops the save, which students see for themselves in the table."
try: { playground: appbuilder, starter: "app.json#start", keep: build, level: 4, height: 660 }
guide: open
check:
  type: code
  text: "NameInput, YearInput and ClubPicker have Must be filled in. SignUpButton has Checks form."
  rules: { contains: ["object NameInput behaviour MustBeFilledIn", "object YearInput behaviour MustBeFilledIn", "object ClubPicker behaviour MustBeFilledIn", "object SignUpButton behaviour ChecksForm"] }
hint:
  - "Behaviours are in **Design**. Click a box on the screen, then look for **Behaviours** in its properties."
  - "If nothing happens when you press Sign up, check the button. The boxes don't look at themselves: the button's **Checks form** does it."
  - "If only some boxes show a message, click the quiet one in Design. It needs **Must be filled in** too."
```

This form saves whatever is in the boxes, even nothing. Start by telling people what they've missed.

1. In **Design**, click *NameInput*. Under **Behaviours**, press **+ Add behaviour** and choose **Must be filled in**.
2. Do the same for *YearInput* and *ClubPicker*.
3. Click *SignUpButton* and add the **Checks form** behaviour. It looks at the boxes when someone presses the button.
4. Run it. Type a made-up name, leave the other two empty, and press **Sign up**.

The empty boxes say what to fix. Now look at the **Sign-ups** table. The unfinished sign-up got in anyway!

```test
Test: Every empty box says what to fix
- Click SignUpButton
Expect:
- NameInput shows "Fill this in."
- YearInput shows "Fill this in."
- ClubPicker shows "Choose one."

Test: A box that's filled in says nothing
- Type "Kai" in NameInput
- Click SignUpButton
Expect:
- NameInput doesn't show "Fill this in."
- YearInput shows "Fill this in."
```

## Build 2: only save a good form

```step
appPicture: [{ click: SignUpButton }]
stage: run
insight: "The button's clicked event runs whether or not the form is right, so the save needs its own condition: the form passed."
try: { playground: appbuilder, starter: "app.json#sol-step-2", keep: build, level: 4, height: 660 }
guide: open
check:
  type: code
  text: "A row is added only when SignUpButton's form passed. When it didn't pass, MessageText says so."
  rules: { event: [["when SignUpButton is clicked", "form passed", "Add a row to table signUps"], ["when SignUpButton is clicked", "form didn’t pass", "Set MessageText text to"]] }
smaller:
  check:
    type: question
    q: "Someone presses Sign up with an empty name box. Which event runs?"
    options: ["SignUpButton is clicked", "SignUpButton is clicked, and its form passed", "Neither: the form stops both of them", "NameInput text changes"]
    answer: 0
    feedback: [null, "The name is empty, so the form didn't pass. This event needs both conditions to be true.", "The form shows a message, but the button was still clicked. An event that only asks about the click runs.", "Nobody typed anything, so the text didn't change."]
    explain: "The click still happened, so an event that only asks about the click runs. Adding *its form passed* makes the event wait for a good form."
hint:
  - "The event only asks one question: was the button clicked? What else does it need to know before it saves?"
  - "Press **+ Condition** on the event you already have. The new condition is in *SignUpButton*'s own group."
  - "For the second event, use the same two conditions, and change **passed** to **didn't pass**."
```

The messages help people, but they don't stop the save. The event says *SignUpButton is clicked*, and the button **was** clicked.

1. In **Events**, find **SignUpButton is clicked**. Press **+ Condition** on that same event, choose *SignUpButton*, then **SignUpButton's form …**, and leave it on **passed**. Now both have to be true.
2. Add a new event with two conditions: **SignUpButton is clicked**, and **SignUpButton's form …** set to **didn't pass**. Its action sets *MessageText*'s text to `"Not saved yet"`.
3. Run it. Press **Sign up** with empty boxes, then fill them in and press it again.

Look at the table each time. Only the good sign-up should be there.

```test
Test: An empty form isn't saved
- Click SignUpButton
Expect:
- count(signUps) == 2
- MessageText doesn't show "Thanks"

Test: The app says when it hasn't saved
- Click SignUpButton
Expect:
- MessageText.text != ""

Test: One empty box is enough to stop it
- Type "Kai" in NameInput
- Type "8" in YearInput
- Click SignUpButton
Expect:
- count(signUps) == 2

Test: A good sign-up is saved
- Type "Kai" in NameInput
- Type "8" in YearInput
- Choose "Art" in ClubPicker
- Click SignUpButton
Expect:
- count(signUps) == 3
- signUps[2].name == "Kai"
- signUps[2].year == 8
- MessageText shows "Kai"
```

## Build 3: only Years 7 to 12

```step
appPicture: [{ type: [YearInput, "99"] }, { click: SignUpButton }]
stage: run
insight: "A box can be filled in and still be wrong. A smallest and biggest number set the limits, and testing on each side of both limits shows they're right."
try: { playground: appbuilder, starter: "app.json#sol-step-3", keep: build, level: 4, height: 660 }
guide: open
check:
  type: code
  text: "YearInput takes 7 to 12. Year 6 and Year 13 aren't saved, and Year 7 and Year 12 are."
  rules: { contains: ["from 7 to 12"] }
hint:
  - "The limits belong to the box, so look in *YearInput*'s properties in **Design**. You don't need a new event."
  - "Look under **What people type**. It says *A number*, and the two limits are just below it."
  - "**Smallest** is 7 and **Biggest** is 12. If Year 7 is refused, check you haven't typed 8."
```

Try signing up someone in Year `99`. The box is filled in, so the form says yes.

1. In **Design**, click *YearInput*. **What people type** is already set to *A number*.
2. Set **Smallest** to `7` and **Biggest** to `12`.
3. Run it, and try Years `6`, `7`, `12` and `13`.

Those four numbers are the ones to test because they sit on each side of your limits. That's where a slip shows up.

*YearInput* takes a number, so `YearInput.value` is ready to go into the table's number field. You don't need `int(...)` here.

```test
Test: Only Years 7 to 12 are saved
- Type "Kai" in NameInput
- Type "{year}" in YearInput
- Choose "Art" in ClubPicker
- Click SignUpButton
Expect:
- count(signUps) == {rows}
Test data:
| year | rows | kind         |
| 6    | 2    | just too low |
| 7    | 3    | smallest     |
| 12   | 3    | biggest      |
| 13   | 2    | just too high |
```

## Check: what does a form catch?

```step
stage: investigate
insight: "A message and a save are separate jobs, and an answer that passes every check can still be untrue."
tasks:
  - check:
      type: bug
      code: "working.txt#nib"
      text: "Nib's form shows the right messages, but unfinished rows still get into the table. Click the line where Nib goes wrong."
      answer: 2
      fault: logic
      misconception: message-stops-save
      explain: "Line 2 only asks whether the button was clicked, so it saves every time. It needs the second condition too: its form passed. Nib put that condition on the thank-you message, not on the save."
  - check:
      type: question
      q: "Your form is finished. Which of these sign-ups would still be saved?"
      options: ["Name: asdf, Year 9, Chess", "Name: Kai, Year 13, Chess", "Name left empty, Year 9, Chess", "Name: Kai, Year 9, no club chosen"]
      answer: 0
      feedback: [null, "The biggest year is 12, so the box would ask for a number from 7 to 12.", "NameInput must be filled in, so the box would ask for a name.", "ClubPicker must be filled in, so it would ask them to choose one."]
      explain: "The name box isn't empty, so *asdf* passes. A form can check that an answer is there and that it fits. It can't tell whether it's true, so someone still has to read the list."
      fault: design
      misconception: valid-means-true
```

### Find Nib's mistake

### What still gets through?

## Make it yours: ready for the next person

```step
stage: modify
insight: "Emptying the boxes after a save and wording a message for the person reading it are what turn a form that works into one people can use."
try: { playground: appbuilder, starter: "app.json#sol-step-4", keep: build, level: 4, height: 660 }
guide: open
tasks:
  - appPicture: [{ type: [NameInput, Kai] }, { type: [YearInput, "8"] }, { choose: [ClubPicker, Art] }, { click: SignUpButton }]
    check:
      type: code
      text: "After a good sign-up is saved, all three boxes are empty again."
      rules: { event: [["when SignUpButton is clicked", "form passed", "Set NameInput text to", "Set YearInput text to", "Set ClubPicker choice to"]] }
  - appPicture: [{ click: SignUpButton }]
    check:
      type: code
      text: "NameInput's Must be filled in has a message of your own."
      rules: { contains: ["object NameInput behaviour MustBeFilledIn; message:"] }
```

### Empty the boxes

Sign someone up, then look at the boxes. Their answers are still there for the next person to see.

In the event that saves, set *NameInput*'s text, *YearInput*'s text and *ClubPicker*'s choice to `""`. Put these **after** the thank-you message, because the message still needs the name.

```test
Test: The boxes are empty after a good sign-up
- Type "Kai" in NameInput
- Type "8" in YearInput
- Choose "Art" in ClubPicker
- Click SignUpButton
Expect:
- count(signUps) == 3
- NameInput.text == ""
- YearInput.text == ""
- ClubPicker.value == ""
- MessageText shows "Kai"

Test: The answers stay when something needs fixing
- Type "Kai" in NameInput
- Click SignUpButton
Expect:
- NameInput.text == "Kai"
```

### Say it your way

*Fill this in* is clear, but it doesn't say why. In **Design**, click *NameInput* and find **What to say if it's empty** under **Must be filled in**. Write a message that would help someone your age, such as *Type your name so we can find you.*

## Extra: no one signs up twice

```step
appPicture: [{ type: [NameInput, Ava] }, { type: [YearInput, "7"] }, { choose: [ClubPicker, Chess] }, { click: SignUpButton }]
stage: modify
tier: typical
insight: "A rule the behaviours don't have can be an ordinary condition that looks in the table, and the order of the events matters because saving changes that table."
try: { playground: appbuilder, starter: "app.json#sol-words", keep: build, level: 4, height: 660 }
guide: open
check:
  type: code
  text: "A name that's already in signUps isn't added again, and MessageText says why. A new name is still saved and thanked."
  rules: { event: [["when SignUpButton is clicked", "count(filter(signUps", "Set MessageText text to"]] }
hint:
  - "`count(filter(signUps, \"name\", NameInput.text))` is how many rows already have that name. What should it be before you save?"
  - "The event that saves needs a third condition: **Compare** that count **=** `0`. The *already signed up* event is for when it's **>** `0`."
  - "Does a brand new name get told it's already signed up? The saving event ran first and put it in the table. Open the **⋯** menu on the *already signed up* event and choose **Move up**."
```

*Ava* is already in the table. Your form would let Ava sign up again, because nothing checks for that. This rule is about your own table, so you write it yourself.

1. Add an event with three conditions: **SignUpButton is clicked**, **SignUpButton's form …** set to **passed**, and **Compare** `count(filter(signUps, "name", NameInput.text))` **>** `0`. Its action sets *MessageText* to `"{NameInput.text} is already signed up"`.
2. Use **⋯** and **Move up** to put it above the event that saves.
3. Add a third condition to the event that saves: the same count **=** `0`.
4. Run it. Try *Ava*, then a new name.

**Think about it:** two students can both be called Ava. What could the form ask for instead of just a name?

```test
Test: The same name isn't added twice
- Type "Ava" in NameInput
- Type "8" in YearInput
- Choose "Art" in ClubPicker
- Click SignUpButton
Expect:
- count(signUps) == 2
- MessageText shows "Ava"
- MessageText doesn't show "Thanks"

Test: A new name is saved and thanked
- Type "Zed" in NameInput
- Type "8" in YearInput
- Choose "Art" in ClubPicker
- Click SignUpButton
Expect:
- count(signUps) == 3
- MessageText shows "Thanks"
```
