---
marp: true
theme: default
html: true
---

# Forms that check answers

Data apps · Good data in

<!-- Speaker note: Students build a club sign-up form in three short steps: say what's missing (Must be filled in and Checks form), save only when the form passed, then take only Years 7 to 12. After Build 1 the messages show but an unfinished row is still saved, and that surprise is the point of the lesson. The Check asks what a form can't catch. Make it yours: empty the boxes and write a better message. An extra step stops the same name twice. About 45 minutes (Try 5 min · Build 1–3 20 min · Check 5 min · Make it yours 10 min · Extra 5 to 10 min). -->

---

## Today

- I can make a form say what's missing or wrong, beside the box.
- I can save a row only when the form passed, and explain why the message alone isn't enough.
- I can set limits on a number and test them just inside and just outside.
- I can give an example of a wrong answer that a form can't catch.

<!-- Speaker note: Before class: Level 4, no videos. Students need a table, Add a row and conditions from the earlier Data apps lessons. **Must be filled in** and **Checks form** are behaviours: ready-made abilities added in Design. Students don't need the Behaviours lesson first. Everyone uses made-up names. The table isn't remembered between visits, so nothing typed is kept. If students go on to make a real form, talk about asking only for what you need. **Validation** here means three checks: is it there, is it the right type, and is it within the limits. In the curriculum, validating data also means judging whether it's correct, current and relevant. The last question in the Check opens that up. Teacher: After Build 1, stop and ask who has a row with gaps in the table. Ask why it's there before anyone moves on. Teacher: Build 3: ask for the four best numbers to test before students read them. 6, 7, 12 and 13 find more mistakes than 9 and 99. Teacher: Check: ask for other answers that would pass and still be wrong, such as the wrong year level or a friend's name. -->

---

## Why it matters

> Press Sign up with an empty box and a good form tells you what to fix. It also keeps that empty answer out of the table.

<!-- Speaker note: A table is only as good as what goes into it. If someone presses **Sign up** too early, you can end up with a row that has no name, or a student in Year 99. Today you'll build a sign-up form that checks the answers first. Checking data before you keep it is called **validation**. ![The Club sign-up app: boxes for a name, a year level and a club, with Fill this in under the empty name box, beside a table of sign-ups.](app.svg) **No videos this time.** The steps say where to click, and each build ticks when your form works. -->

---

<span style="background:#dbeafe; color:#1a1a1a; border:1.5px solid #3b82f6; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">💬 Discussion</span>

## Think, pair, share

**A club has 40 sign-ups on paper. Three have no name, one says Year 99 and two are the same person. What goes wrong next?**

- Who has to fix it, and when?
- Which of these could the form have caught?

<!-- Speaker note: Fixing it later is slow, and sometimes nobody can. A form can ask while the person is still there. Give 30 seconds alone, 2 minutes in pairs, then take answers from both sides. There is no single right answer: ask for a reason, and let students change their minds. -->

---

## Try the finished app

This is the finished form, open on the **Run** tab. Try to get a bad answer past it. Use made-up names.

1. Press **Sign up** with everything empty. What does each box say?
2. Type a name, put in Year `99`, and choose a club. Press **Sign up** again.
3. Fix the year. Does the table get a new row now?

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/data-apps/check-the-form/?full=step-2#step-2](https://tutorials.learningwaypoints.com/code/data-apps/check-the-form/?full=step-2#step-2)

<!-- Speaker note: This form saves whatever is in the boxes, even nothing. Start by telling people what they've missed. 1. In **Design**, click *NameInput*. Under **Behaviours**, press **+ Add behaviour** and choose **Must be filled in**. 2. Do the same for *YearInput* and *ClubPicker*. 3. Click *SignUpButton* and add the **Checks form** behaviour. It looks at the boxes when someone presses the button. 4. Run it. Type a made-up name, leave the other two empty, and press **Sign up**. The empty boxes say what to fix. Now look at the **Sign-ups** table. The unfinished sign-up got in anyway! -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/data-apps/check-the-form/?full=step-3#step-3](https://tutorials.learningwaypoints.com/code/data-apps/check-the-form/?full=step-3#step-3)

<!-- Speaker note: The messages help people, but they don't stop the save. The event says *SignUpButton is clicked*, and the button **was** clicked. 1. In **Events**, find **SignUpButton is clicked**. Press **+ Condition** on that same event, choose *SignUpButton*, then **SignUpButton's form …**, and leave it on **passed**. Now both have to be true. 2. Add a new event with two conditions: **SignUpButton is clicked**, and **SignUpButton's form …** set to **didn't pass**. Its action sets *MessageText*'s text to `"Not saved yet"`. 3. Run it. Press **Sign up** with empty boxes, then fill them in and press it again. Look at the table each time. Only the good sign-up should be there. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/data-apps/check-the-form/?full=step-4#step-4](https://tutorials.learningwaypoints.com/code/data-apps/check-the-form/?full=step-4#step-4)

<!-- Speaker note: Try signing up someone in Year `99`. The box is filled in, so the form says yes. 1. In **Design**, click *YearInput*. **What people type** is already set to *A number*. 2. Set **Smallest** to `7` and **Biggest** to `12`. 3. Run it, and try Years `6`, `7`, `12` and `13`. Those four numbers are the ones to test because they sit on each side of your limits. That's where a slip shows up. *YearInput* takes a number, so `YearInput.value` is ready to go into the table's number field. You don't need `int(...)` here. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Find Nib's mistake

**Nib's form shows the right messages, but unfinished rows still get into the table. Click the line where Nib goes wrong.**

```
 1  Every box has Must be filled in, and SignUpButton has Checks form.
 2  SignUpButton is clicked: add a row to signUps.
 3  SignUpButton is clicked and its form passed: set MessageText to "Thanks, {NameInput.text}".
 4  Nib types a name and presses Sign up. The other boxes say what to fix, but signUps gets a row with gaps.
```

* Answer: line 2

<!-- Speaker note: Line 2 only asks whether the button was clicked, so it saves every time. It needs the second condition too: its form passed. Nib put that condition on the thank-you message, not on the save. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## What still gets through?

**Your form is finished. Which of these sign-ups would still be saved?**

- Name: Kai, Year 13, Chess
- Name: Kai, Year 9, no club chosen
- Name: asdf, Year 9, Chess
- Name left empty, Year 9, Chess

* Answer: Name: asdf, Year 9, Chess

<!-- Speaker note: The name box isn't empty, so *asdf* passes. A form can check that an answer is there and that it fits. It can't tell whether it's true, so someone still has to read the list. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Get past the form <span style="font-size:.6em;color:#64748b">(5 min)</span>

Swap screens with a partner. Try to get a wrong answer into their table. If one gets in, tell them what you typed.

<!-- Speaker note: Made-up names only. Some wrong answers will always get in, such as asdf or the wrong year. Ask which ones a form could catch, and which need a person. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Make it yours: ready for the next person



- **Empty the boxes:** Sign someone up, then look at the boxes. Their answers are still there for the next person to see. In the event that saves, set *NameInput*'s text, *YearInput*'
- **Say it your way:** *Fill this in* is clear, but it doesn't say why. In **Design**, click *NameInput* and find **What to say if it's empty** under **Must be filled in**. Write a me

[Open this step](https://tutorials.learningwaypoints.com/code/data-apps/check-the-form/?full=step-6#step-6)

<!-- Speaker note: What this step is for: Emptying the boxes after a save and wording a message for the person reading it are what turn a form that works into one people can use. For students who need more support: Do Build 1 together on the board. For Build 2, open the smaller question first. For early finishers: Do the extra step, then decide what the form could ask for so that two students called Ava can both sign up. The hard part, on purpose: Seeing that a message doesn't stop the save. The button was still clicked, so its event still runs. Let students find the unfinished row in the table for themselves after Build 1. When students get stuck: Pressing Sign up shows no messages. Ask: Which object does the looking? Fix: Add Checks form to SignUpButton. The boxes' own behaviour does nothing until a button checks them. / Messages show, but rows are still added. Ask: What does the event that saves ask about? Fix: Add the condition SignUpButton's form passed to that same event. / Nothing is ever saved. Ask: Is any box still showing a message? Does the condition say passed or didn't pass? Fix: Fix the boxes, or change the condition on the saving event to passed. / The thank-you message has no name in it. Ask: Which action runs first? Fix: Move the actions that empty the boxes below the one that sets MessageText. / A new name is told it's already signed up. Ask: Which of the two events ran first, and what did it change? Fix: Use ⋯, Move up on the already signed up event, so it looks in the table before the new row goes in. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Extra: no one signs up twice

*Ava* is already in the table. Your form would let Ava sign up again, because nothing checks for that. This rule is about your own table, so you write it yourself.

1. Add an event with three conditions: **SignUpButton is clicked**, **SignUpButton's form …** set to **passed**, and **Compare** `count(filter(signUps, "name", NameInput.text))` **>** `0`. Its action sets *MessageText* to `"{NameInput.text} is already signed up"`.
2. Use **⋯** and **Move up** to put it above the event that saves.
3. Add a third condition to the event that saves: the same count **=** `0`.
4. Run it. Try *Ava*, then a new name.

**Think about it:** two students can both be called Ava. What could the form ask for instead of just a name?

[Open this step](https://tutorials.learningwaypoints.com/code/data-apps/check-the-form/?full=step-7#step-7)

<!-- Speaker note: What this step is for: A rule the behaviours don't have can be an ordinary condition that looks in the table, and the order of the events matters because saving changes that table. Hints, in order: `count(filter(signUps, "name", NameInput.text))` is how many rows already have that name. What should it be before you save? / The event that saves needs a third condition: **Compare** that count **=** `0`. The *already signed up* event is for when it's **>** `0`. / Does a brand new name get told it's already signed up? The saving event ran first and put it in the table. Open the **⋯** menu on the *already signed up* event and choose **Move up**. -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 18px; }</style>

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Exit ticket

**A form shows 'Fill this in' under an empty box, but the row still gets into the table. What is missing?**

* The event that saves needs to check that the form passed. The message only tells the person what to fix.

<!-- Speaker note: Students answer on paper or a mini whiteboard before the reveal. Anyone who cannot answer needs the main idea again next lesson. Where this leads: The challenge: any data app with boxes to fill in can use the same two behaviours and one condition. -->
