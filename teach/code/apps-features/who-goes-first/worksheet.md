---
title: "Who goes first?"
subtitle: "App features · Feedback and cleaner logic · Lesson 6"
---

# Who goes first?

**Name:** {{field-24}} **Date:** {{field-15}} **Class:** {{field-15}}

> **Key question:** Need to pick who goes first? Shuffle the names and take the one at the top.


:::teacher-note

**In one sentence:** A short, self-contained build (no videos) on Shuffle, disabling and enabling a button, and not in a condition.

**Students should be able to say:** I can shuffle a list and show the item at the top. I can turn a button off in one event and on again in another. I can put not in front of a condition so an event runs when it isn't true.

**Width:** the unmarked parts are the floor every student does (predict, run, investigate and make). Typical adds the modify practice; wider adds the real-world contexts. They add contexts, not difficulty. Students work in the online tutorial alongside this sheet.

:::


## Try the finished feature

This is the finished **Who goes first** app, open on the **Run** tab.

1. Press **Pick**. Watch the list, the message and the button.
2. Press **Reset**, then **Pick** again.
3. Type *Ava* and press **Add**. That name is on the list already, so nothing is added. Then add a new name.

You'll add the three blocks that make this work: **Shuffle**, **Disable** and **not**.

## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Check: which action runs first?


:::keep-together

**The list is Ava, Ben, Chloe, Dev. Someone puts the two actions the other way round: set the text first, then shuffle. They press Pick once. What does the message say?**

☐ Nothing, because the list has to be shuffled first

☐ Whoever is at the top of the list after the shuffle

☐ Ava goes first, because the shuffle doesn't happen

☐ Ava goes first, even if someone else is at the top now

:::


:::teacher-note

**Answer:** Ava goes first, even if someone else is at the top now

Actions run from top to bottom. The text is set while Ava is still at the top, then the list moves. The message keeps the name it was given.

:::


## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Make it yours: show who's next

The shuffle put everyone in order, not only the first person. `names[1]` is the second name.

1. Change the message so it says who goes second as well.
2. Put your own names in the *names* list in the sidebar.

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

## Exit ticket

:::keep-together

**An event has the condition: not names contains "Ben". When does it run?**

{{lines-3}}

:::


:::teacher-note

**Answer:** When Ben isn't on the list.

:::

