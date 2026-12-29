---
title: "Forms that check answers"
subtitle: "Data apps · Good data in · Lesson 6"
---

# Forms that check answers

**Name:** {{field-24}} **Date:** {{field-15}} **Class:** {{field-15}}

> **Key question:** Press Sign up with an empty box and a good form tells you what to fix. It also keeps that empty answer out of the table.


:::teacher-note

**In one sentence:** Students build a club sign-up form in three short steps: say what's missing (Must be filled in and Checks form), save only when the form passed, then take only Years 7 to 12. After Build 1 the messages show but an unfinished row is still saved, and that surprise is the point of the lesson. The Check asks what a form can't catch. Make it yours: empty the boxes and write a better message. An extra step stops the same name twice.

**Students should be able to say:** I can make a form say what's missing or wrong, beside the box. I can save a row only when the form passed, and explain why the message alone isn't enough. I can set limits on a number and test them just inside and just outside. I can give an example of a wrong answer that a form can't catch.

**Width:** the unmarked parts are the floor every student does (predict, run, investigate and make). Typical adds the modify practice; wider adds the real-world contexts. They add contexts, not difficulty. Students work in the online tutorial alongside this sheet.

:::


## Try the finished app

This is the finished form, open on the **Run** tab. Try to get a bad answer past it. Use made-up names.

1. Press **Sign up** with everything empty. What does each box say?
2. Type a name, put in Year `99`, and choose a club. Press **Sign up** again.
3. Fix the year. Does the table get a new row now?

## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Check: what does a form catch?


:::keep-together

### Find Nib's mistake

**Nib's form shows the right messages, but unfinished rows still get into the table. Click the line where Nib goes wrong.**

```
 1  Every box has Must be filled in, and SignUpButton has Checks form.
 2  SignUpButton is clicked: add a row to signUps.
 3  SignUpButton is clicked and its form passed: set MessageText to "Thanks, {NameInput.text}".
 4  Nib types a name and presses Sign up. The other boxes say what to fix, but signUps gets a row with gaps.
```

Line: {{field-15}}

Why is it wrong?

{{lines-2}}

:::


:::teacher-note

**Answer:** line 2

Line 2 only asks whether the button was clicked, so it saves every time. It needs the second condition too: its form passed. Nib put that condition on the thank-you message, not on the save.

:::


:::keep-together

### What still gets through?

**Your form is finished. Which of these sign-ups would still be saved?**

☐ Name: Kai, Year 13, Chess

☐ Name: Kai, Year 9, no club chosen

☐ Name: asdf, Year 9, Chess

☐ Name left empty, Year 9, Chess

:::


:::teacher-note

**Answer:** Name: asdf, Year 9, Chess

The name box isn't empty, so *asdf* passes. A form can check that an answer is there and that it fits. It can't tell whether it's true, so someone still has to read the list.

:::


:::typical

## Make it yours: ready for the next person


**Empty the boxes.** Sign someone up, then look at the boxes. Their answers are still there for the next person to see.

In the event that saves, set *NameInput*'s text, *YearInput*'s text and *ClubPicker*'s choice to `""`. Put these **after** the thank-you message, because the message still needs the name.

**Say it your way.** *Fill this in* is clear, but it doesn't say why. In **Design**, click *NameInput* and find **What to say if it's empty** under **Must be filled in**. Write a message that would help someone your age, such as *Type your name so we can find you.*

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

:::teacher-note

**One possible answer.** Other correct answers are fine; check that each one does what the task asks.

**Empty the boxes:**

```maths
{"version":2,"name":"Club sign-up","device":"web","features":{"level":4},"variables":[{"name":"signUps","table":{"fields":[{"name":"name","type":"text"},{"name":"year","type":"number"},{"name":"club","type":"text"}]},"value":[{"name":"Ava","year":7,"club":"Chess"},{"name":"Ben","year":9,"club":"Art"}]}],"screens":[{"id":"swemg05","name":"Home","objects":[{"name":"Title","kind":"text","instanceVars":[],"instances":[{"id":"iazdrb3","text":"Club sign-up","visible":true,"vars":{},"color":"","x":24,"y":16,"w":300,"h":40}]},{"name":"NameInput","kind":"input","instanceVars":[],"instances":[{"id":"iya9sfw","text":"","visible":true,"vars":{},"label":"Your name","h":66,"x":24,"y":66,"w":300}],"behaviours":[{"id":"mustBeFilledIn","message":""}]},{"name":"YearInput","kind":"input","instanceVars":[],"instances":[{"id":"izqhjy5","text":"","visible":true,"vars":{},"label":"Year level","takes":"number","from":7,"to":12,"h":66,"x":24,"y":162,"w":300}],"behaviours":[{"id":"mustBeFilledIn","message":""}]},{"name":"ClubLabel","kind":"text","instanceVars":[],"instances":[{"id":"il9lzfo","text":"Club","visible":true,"vars":{},"color":"","x":24,"y":258,"w":300,"h":28}]},{"name":"ClubPicker","kind":"dropdown","instanceVars":[],"instances":[{"id":"i8vhr2v","text":"","visible":true,"vars":{},"options":"Chess, Art, Drama, Coding","value":"Option 1","source":"","field":"","x":24,"y":288,"w":300,"h":42}],"behaviours":[{"id":"mustBeFilledIn","message":""}]},{"name":"SignUpButton","kind":"button","instanceVars":[],"instances":[{"id":"idk1l57","text":"Sign up","visible":true,"vars":{},"color":"","x":24,"y":362,"w":140,"h":46}],"behaviours":[{"id":"checksForm","within":""}]},{"name":"MessageText","kind":"text","instanceVars":[],"instances":[{"id":"i8vbwg7","text":"","visible":true,"vars":{},"color":"","x":24,"y":420,"w":300,"h":36}]},{"name":"SignUpsLabel","kind":"text","instanceVars":[],"instances":[{"id":"iqhr63v","text":"Sign-ups","visible":true,"vars":{},"color":"","x":360,"y":24,"w":300,"h":32}]},{"name":"SignUpsTable","kind":"table","instanceVars":[],"instances":[{"id":"iuneac5","text":"","visible":true,"vars":{},"source":"signUps","columns":"","colourField":"","x":360,"y":66,"w":410,"h":342}]}],"events":[{"id":"exv9dqs","else":false,"conds":[{"type":"onClicked","target":"SignUpButton"},{"type":"formPassed","target":"SignUpButton","state":"on"}],"actions":[{"type":"tableAdd","table":"signUps","values":{"name":"NameInput.text","year":"YearInput.value","club":"ClubPicker.value"}},{"type":"setText","target":"MessageText","value":"\"Thanks, {NameInput.text}\""},{"type":"setText","target":"NameInput","value":"\"\""},{"type":"setText","target":"YearInput","value":"\"\""},{"type":"setChoice","target":"ClubPicker","value":"\"\""}],"children":[]},{"id":"eim8ln4","else":false,"conds":[{"type":"onClicked","target":"SignUpButton"},{"type":"formPassed","target":"SignUpButton","state":"off"}],"actions":[{"type":"setText","target":"MessageText","value":"\"Not saved yet\""}],"children":[]}]}],"allScreens":{"events":[]},"functions":[],"assets":[],"sounds":[]}
```

**Say it your way:**

```maths
{"version":2,"name":"Club sign-up","device":"web","features":{"level":4},"variables":[{"name":"signUps","table":{"fields":[{"name":"name","type":"text"},{"name":"year","type":"number"},{"name":"club","type":"text"}]},"value":[{"name":"Ava","year":7,"club":"Chess"},{"name":"Ben","year":9,"club":"Art"}]}],"screens":[{"id":"s8hxxnt","name":"Home","objects":[{"name":"Title","kind":"text","instanceVars":[],"instances":[{"id":"i20ir5c","text":"Club sign-up","visible":true,"vars":{},"color":"","x":24,"y":16,"w":300,"h":40}]},{"name":"NameInput","kind":"input","instanceVars":[],"instances":[{"id":"ivnirmv","text":"","visible":true,"vars":{},"label":"Your name","h":66,"x":24,"y":66,"w":300}],"behaviours":[{"id":"mustBeFilledIn","message":"Type your name so we can find you."}]},{"name":"YearInput","kind":"input","instanceVars":[],"instances":[{"id":"ilsx1ts","text":"","visible":true,"vars":{},"label":"Year level","takes":"number","from":7,"to":12,"h":66,"x":24,"y":162,"w":300}],"behaviours":[{"id":"mustBeFilledIn","message":""}]},{"name":"ClubLabel","kind":"text","instanceVars":[],"instances":[{"id":"igalmnp","text":"Club","visible":true,"vars":{},"color":"","x":24,"y":258,"w":300,"h":28}]},{"name":"ClubPicker","kind":"dropdown","instanceVars":[],"instances":[{"id":"i8blz44","text":"","visible":true,"vars":{},"options":"Chess, Art, Drama, Coding","value":"Option 1","source":"","field":"","x":24,"y":288,"w":300,"h":42}],"behaviours":[{"id":"mustBeFilledIn","message":""}]},{"name":"SignUpButton","kind":"button","instanceVars":[],"instances":[{"id":"ir6tpsx","text":"Sign up","visible":true,"vars":{},"color":"","x":24,"y":362,"w":140,"h":46}],"behaviours":[{"id":"checksForm","within":""}]},{"name":"MessageText","kind":"text","instanceVars":[],"instances":[{"id":"ixj5sgt","text":"","visible":true,"vars":{},"color":"","x":24,"y":420,"w":300,"h":36}]},{"name":"SignUpsLabel","kind":"text","instanceVars":[],"instances":[{"id":"iyas3hi","text":"Sign-ups","visible":true,"vars":{},"color":"","x":360,"y":24,"w":300,"h":32}]},{"name":"SignUpsTable","kind":"table","instanceVars":[],"instances":[{"id":"ie9hu32","text":"","visible":true,"vars":{},"source":"signUps","columns":"","colourField":"","x":360,"y":66,"w":410,"h":342}]}],"events":[{"id":"e0qbddr","else":false,"conds":[{"type":"onClicked","target":"SignUpButton"},{"type":"formPassed","target":"SignUpButton","state":"on"}],"actions":[{"type":"tableAdd","table":"signUps","values":{"name":"NameInput.text","year":"YearInput.value","club":"ClubPicker.value"}},{"type":"setText","target":"MessageText","value":"\"Thanks, {NameInput.text}\""},{"type":"setText","target":"NameInput","value":"\"\""},{"type":"setText","target":"YearInput","value":"\"\""},{"type":"setChoice","target":"ClubPicker","value":"\"\""}],"children":[]},{"id":"embas06","else":false,"conds":[{"type":"onClicked","target":"SignUpButton"},{"type":"formPassed","target":"SignUpButton","state":"off"}],"actions":[{"type":"setText","target":"MessageText","value":"\"Not saved yet\""}],"children":[]}]}],"allScreens":{"events":[]},"functions":[],"assets":[],"sounds":[]}
```

:::

:::


:::typical

## Extra: no one signs up twice

*Ava* is already in the table. Your form would let Ava sign up again, because nothing checks for that. This rule is about your own table, so you write it yourself.

1. Add an event with three conditions: **SignUpButton is clicked**, **SignUpButton's form …** set to **passed**, and **Compare** `count(filter(signUps, "name", NameInput.text))` **>** `0`. Its action sets *MessageText* to `"{NameInput.text} is already signed up"`.
2. Use **⋯** and **Move up** to put it above the event that saves.
3. Add a third condition to the event that saves: the same count **=** `0`.
4. Run it. Try *Ava*, then a new name.

**Think about it:** two students can both be called Ava. What could the form ask for instead of just a name?

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

:::teacher-note

**One possible answer.** Other correct answers are fine; check that each one does what the task asks.

```maths
{"version":2,"name":"Club sign-up","device":"web","features":{"level":4},"variables":[{"name":"signUps","table":{"fields":[{"name":"name","type":"text"},{"name":"year","type":"number"},{"name":"club","type":"text"}]},"value":[{"name":"Ava","year":7,"club":"Chess"},{"name":"Ben","year":9,"club":"Art"}]}],"screens":[{"id":"scxrms5","name":"Home","objects":[{"name":"Title","kind":"text","instanceVars":[],"instances":[{"id":"id7zfok","text":"Club sign-up","visible":true,"vars":{},"color":"","x":24,"y":16,"w":300,"h":40}]},{"name":"NameInput","kind":"input","instanceVars":[],"instances":[{"id":"ikaravu","text":"","visible":true,"vars":{},"label":"Your name","h":66,"x":24,"y":66,"w":300}],"behaviours":[{"id":"mustBeFilledIn","message":"Type your name so we can find you."}]},{"name":"YearInput","kind":"input","instanceVars":[],"instances":[{"id":"id9zt7l","text":"","visible":true,"vars":{},"label":"Year level","takes":"number","from":7,"to":12,"h":66,"x":24,"y":162,"w":300}],"behaviours":[{"id":"mustBeFilledIn","message":""}]},{"name":"ClubLabel","kind":"text","instanceVars":[],"instances":[{"id":"ibq4gr4","text":"Club","visible":true,"vars":{},"color":"","x":24,"y":258,"w":300,"h":28}]},{"name":"ClubPicker","kind":"dropdown","instanceVars":[],"instances":[{"id":"iyrfu26","text":"","visible":true,"vars":{},"options":"Chess, Art, Drama, Coding","value":"Option 1","source":"","field":"","x":24,"y":288,"w":300,"h":42}],"behaviours":[{"id":"mustBeFilledIn","message":""}]},{"name":"SignUpButton","kind":"button","instanceVars":[],"instances":[{"id":"irjb8wr","text":"Sign up","visible":true,"vars":{},"color":"","x":24,"y":362,"w":140,"h":46}],"behaviours":[{"id":"checksForm","within":""}]},{"name":"MessageText","kind":"text","instanceVars":[],"instances":[{"id":"i0bwh1g","text":"","visible":true,"vars":{},"color":"","x":24,"y":420,"w":300,"h":36}]},{"name":"SignUpsLabel","kind":"text","instanceVars":[],"instances":[{"id":"ihbhjij","text":"Sign-ups","visible":true,"vars":{},"color":"","x":360,"y":24,"w":300,"h":32}]},{"name":"SignUpsTable","kind":"table","instanceVars":[],"instances":[{"id":"igjky6t","text":"","visible":true,"vars":{},"source":"signUps","columns":"","colourField":"","x":360,"y":66,"w":410,"h":342}]}],"events":[{"id":"exa2i11","else":false,"conds":[{"type":"onClicked","target":"SignUpButton"},{"type":"formPassed","target":"SignUpButton","state":"on"},{"type":"compareValues","left":"count(filter(signUps, \"name\", NameInput.text))","op":">","right":"0"}],"actions":[{"type":"setText","target":"MessageText","value":"\"{NameInput.text} is already signed up\""}],"children":[]},{"id":"eagyrl4","else":false,"conds":[{"type":"onClicked","target":"SignUpButton"},{"type":"formPassed","target":"SignUpButton","state":"on"},{"type":"compareValues","left":"count(filter(signUps, \"name\", NameInput.text))","op":"=","right":"0"}],"actions":[{"type":"tableAdd","table":"signUps","values":{"name":"NameInput.text","year":"YearInput.value","club":"ClubPicker.value"}},{"type":"setText","target":"MessageText","value":"\"Thanks, {NameInput.text}\""},{"type":"setText","target":"NameInput","value":"\"\""},{"type":"setText","target":"YearInput","value":"\"\""},{"type":"setChoice","target":"ClubPicker","value":"\"\""}],"children":[]},{"id":"efufvea","else":false,"conds":[{"type":"onClicked","target":"SignUpButton"},{"type":"formPassed","target":"SignUpButton","state":"off"}],"actions":[{"type":"setText","target":"MessageText","value":"\"Not saved yet\""}],"children":[]}]}],"allScreens":{"events":[]},"functions":[],"assets":[],"sounds":[]}
```

:::

:::


## Exit ticket

:::keep-together

**A form shows 'Fill this in' under an empty box, but the row still gets into the table. What is missing?**

{{lines-3}}

:::


:::teacher-note

**Answer:** The event that saves needs to check that the form passed. The message only tells the person what to fix.

:::

