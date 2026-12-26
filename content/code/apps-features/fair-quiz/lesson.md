---
order: 6
unit: logic
title: "A quiz that plays fair"
summary: "Fix three problems in a working quiz: Shuffle the questions for each new game, turn the Check button off once an answer is right, and use not to keep repeats out of a list."
language: maths
shape: build
hook: "This quiz works, but you can cheat it. Find out how, then fix it with three small changes: Shuffle, a button that turns off, and the word not."
---
**No videos this time.** Build in **Blocks** or **Text** view. Each goal ticks as soon as your app does it. You'll need events and functions from [App Builder apps](../../apps/), and tables from [One table instead](../../data-apps/one-table/).

## Find three problems

```step
stage: info
insight: "Students meet each problem as a player first, so every new block in the lesson answers something they have seen go wrong."
try: { playground: appbuilder, starter: "app.json#start", tab: run, level: 4, height: 660 }
check: { type: reflect, text: "I started a new game, pressed Check again after a right answer, and got one place wrong twice. I saw what went wrong each time." }
```

This quiz asks for the capital cities of five Australian states. Play it on the **Run** tab, and try these:

1. Answer two questions, then press **New game**. What do you notice about the order?
2. Type a right answer (*Melbourne* is the first one), then press **Check** five times. What happens to your score?
3. Get one question wrong twice. Look at **Places to practise**.

Each goal below fixes one of these.

## Goal 1: a new order every game

```step
stage: run
insight: "Shuffle changes the table itself, so it has to run before the first row is shown. Putting it in StartGame covers both the first game and New game."
try: { playground: appbuilder, starter: "app.json#start", keep: build, level: 4, height: 660 }
guide: open
check:
  type: code
  text: "StartGame shuffles the Questions table before it calls ShowQuestion."
  rules: { event: [["Shuffle table Questions", "Call ShowQuestion"]], lacks: ["Call ShowQuestion; Shuffle table Questions"] }
hint:
  - "The first question and **New game** both run the same function, *StartGame*. A change there works for every game."
  - "Under **Functions** in the sidebar, open *StartGame*. The action is in the **Tables** group. A new action goes to the bottom, so look at what runs before it."
  - "In Blocks, click **Call ShowQuestion** and choose **Delete**. Add **Shuffle table** Questions, then add **Call** ShowQuestion again (it's under **Functions**). In Text view, you can type a line above `- ShowQuestion()`."
```

A quiz that always asks in the same order is easy to learn by heart: *Melbourne, Brisbane, Hobart…*

**Shuffle** puts the rows of a table in a new random order. Each place keeps its own capital, because the whole row moves, and every question is still there once.

The game starts in a function called *StartGame*. Open it from the sidebar and add **Shuffle table Questions**, so it runs **before** *ShowQuestion*. Then press **New game** a few times. The first question should change. Sometimes you'll get the same one twice in a row, because it's random.

## Check: why does Shuffle go first?

```step
stage: investigate
insight: "ShowQuestion copies text from the table once. Shuffling afterwards changes which row Questions[0] is, but not the words already on the screen."
check:
  type: question
  q: "The table starts with Victoria. In StartGame, someone puts Shuffle after ShowQuestion. The screen asks about Victoria, and the player types Melbourne. What will probably happen?"
  options:
    - "It's marked wrong, because a different place is probably in the first row now"
    - "It's marked right, because the question on the screen moves with its row"
    - "It's marked right, because Shuffle does nothing after a question is showing"
    - "It's marked wrong, because Shuffle mixes up which capital goes with each place"
  answer: 0
  feedback: [null, "The rows moved, but the words on the screen were copied before that. They don't change by themselves.", "Shuffle still moves the rows. The app looks at the table again when you press Check.", "Whole rows move, so Victoria and Melbourne stay together."]
  explain: "ShowQuestion copies the first place onto the screen. If Shuffle runs next, the screen still says Victoria, but the first row has probably changed to another place. Check marks the answer against that row, so Melbourne is wrong."
```

## Goal 2: one point for each question

```step
stage: run
insight: "Turning a button off is half the job: something has to turn it on again. ShowQuestion runs for every question, so it is the one place that covers Next question and New game."
try: { playground: appbuilder, starter: "app.json#sol-step-2", keep: build, level: 4, height: 660 }
guide: open
check:
  type: code
  text: "After a right answer CheckBtn is off, so more clicks add nothing. It's on again for the next question and for a new game."
  rules: { contains: ["Disable CheckBtn", "Enable CheckBtn"] }
hint:
  - "There are two moments to think about: when should nobody be able to press **Check**, and when should they be able to again?"
  - "Turn it off beside the action that adds the point. For turning it on, look for something that runs every time a new question shows."
  - "The action is **Disable** or **Enable**, in *CheckBtn*'s own group. Disable goes under the condition for a right answer. Enable goes in the *ShowQuestion* function."
```

One right answer should be worth one point, however many times you press **Check**.

You can turn a button off. It stays on the screen, but it's faded and clicking it does nothing. In Text view, off is `CheckBtn.enabled = false` and on is `CheckBtn.enabled = true`.

1. When the answer is right, turn **CheckBtn** off.
2. When a question shows, turn it on again. If you leave this out, you can only answer one question!

Press **Next question** and **New game** to test that Check comes back both times.

```test
Test: A right answer scores one point and turns Check off
- Do: AnswerInput.text = Questions[Current].capital
- Click CheckBtn
Expect:
- Score == 1
- CheckBtn.enabled == false

Test: Check works again on the next question
- Do: AnswerInput.text = Questions[Current].capital
- Click CheckBtn
- Click NextBtn
- Do: AnswerInput.text = Questions[Current].capital
- Click CheckBtn
Expect:
- Score == 2

Test: Check works again in a new game
- Do: AnswerInput.text = Questions[Current].capital
- Click CheckBtn
- Click NewBtn
Expect:
- CheckBtn.enabled == true
- Score == 0

Test: A wrong answer can be tried again
- Type "Sydney" in AnswerInput
- Click CheckBtn
Expect:
- CheckBtn.enabled == true
- Score == 0
```

## Goal 3: no repeats on the practice list

```step
appPicture: [{ type: [AnswerInput, "Sydney"] }, { click: CheckBtn }, { click: CheckBtn }]
stage: run
insight: "not turns a condition round, so the action runs only when the list doesn't have the place yet. The list itself is the memory; no extra variable is needed."
try: { playground: appbuilder, starter: "app.json#sol-step-4", keep: build, level: 4, height: 660 }
guide: open
check:
  type: code
  text: "A place you get wrong is added to Practise only when it's not there already."
  rules: { event: [["not List Practise contains", "to the end of list Practise"]] }
  how: { contains: ["not List Practise contains"] }  # using not is the point
smaller:
  check:
    type: question
    q: "Tasmania is already on the Practise list. Which of these is true?"
    options: ["Practise contains \"Tasmania\"", "not Practise contains \"Tasmania\"", "Both of them", "Neither of them"]
    answer: 0
    feedback: [null, "not turns the condition round. The list does contain Tasmania, so this one is false.", "They're opposites, so only one can be true at a time.", "They're opposites, so one of them is always true."]
    explain: "The list has Tasmania in it, so the first is true. With not in front it's the other way round: true only when Tasmania isn't there."
hint:
  - "Say the rule out loud first: add this place **if** the list doesn't have it yet. Which part of that is a condition?"
  - "Add a sub-event to the **Else** (in its ⋯ menu). The condition is **List … contains**, in the **Lists** group. Tick **Not** before you add it."
  - "The list is *Practise* and the value is `Questions[Current].place`. Delete the old **Add … to the end of list Practise** from the Else, and make it again inside the sub-event. Leave the message in the Else."
```

*Places to practise* should tell you what to revise. Seeing *Tasmania* there three times doesn't help.

Before adding a place, the app can look at the list. **List contains** is true when something is on the list. You want the opposite, so put **not** in front:

- `Practise contains Questions[Current].place` means *this place is on the list*
- `not Practise contains Questions[Current].place` means *this place isn't on the list yet*

`Questions[Current].place` is the place the app is asking about now.

In the **Else** for a wrong answer, make a sub-event with the **not** condition, and add the place there. Keep the message outside the sub-event, so it shows every time.

```test
Test: The same place is only listed once
- Type "Sydney" in AnswerInput
- Click CheckBtn 3 times
Expect:
- count(Practise) == 1
- The screen shows "Not yet"

Test: A different place is still added
- Type "Sydney" in AnswerInput
- Click CheckBtn
- Click NextBtn
- Type "Sydney" in AnswerInput
- Click CheckBtn
Expect:
- count(Practise) == 2

Test: A right answer isn't added
- Do: AnswerInput.text = Questions[Current].capital
- Click CheckBtn
Expect:
- count(Practise) == 0
```

## Make it yours: your own questions

```step
stage: make
insight: "Because every event reads the table, new questions need new rows and one changed sentence, not new events."
try: { playground: appbuilder, starter: "app.json#sol-step-5", keep: build, level: 4, height: 660 }
check: { type: reflect, text: "I changed the quiz to my own topic, then played it twice and tried to cheat." }
```

Turn this into a quiz about something you know: chemical symbols, words in another language, or characters and the books they're from.

1. Change the rows in the *Questions* table. You can add as many as you like. The first column is what you ask about, and the second is the answer.
2. In *ShowQuestion*, change the words `What is the capital of` to suit your topic. Keep `{Questions[Current].place}`, which puts in the thing you're asking about.

Then give it to someone else and ask them to cheat. If they find a way, what would fix it?
