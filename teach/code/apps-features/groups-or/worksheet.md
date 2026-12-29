---
title: "Object groups and OR events"
subtitle: "App features · Feedback and cleaner logic · Lesson 5"
---

# Object groups and OR events

**Name:** {{field-24}} **Date:** {{field-15}} **Class:** {{field-15}}

> **Key question:** Copy-pasting the same event onto three buttons means fixing every bug three times. Object Groups let one event handle the whole set, and an OR event runs when any one of its conditions is true.


:::teacher-note

**In one sentence:** A short, self-contained build (no videos) on replacing repeated button events with an Object Group and combining two conditions in one OR event.

**Students should be able to say:** I can group several objects into an Object Group so one event handles all of them. I can change an event to ANY of these when any one of its conditions should trigger the actions.

**Width:** the unmarked parts are the floor every student does (predict, run, investigate and make). Typical adds the modify practice; wider adds the real-world contexts. They add contexts, not difficulty. Students work in the online tutorial alongside this sheet.

:::


## Try the finished feature

This is the finished **Quick poll** app. Click **Dodgeball**, **Relay**, and **Trivia**. Notice that all three buttons run one shared event, and the *"Popular choice!"* message appears either when **votes ≥ 5** OR when **lastPick = "Trivia"**.

To see full apps using Object Groups and OR events, open **Flashcards & Quiz Trainer** or **Maker Lab & Gear Loan Tracker** in App Builder's **Create › Templates** gallery.

## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Check: why doesn't an AND event work for Goal 2?


:::keep-together

**You forget to change the Goal 2 event to **ANY of these**, so it still says **ALL of these**. The user clicks Trivia once (votes is 1). What happens?**

☐ It shows Popular choice right away because lastPick = "Trivia" is true on the first click

☐ It resets votes back to 0 because one of the conditions failed the check

☐ Nothing changes, because votes ≥ 5 is still false and an AND event needs every condition true

☐ App Builder changes the event to ANY of these by itself when two variables are compared

:::


:::teacher-note

**Answer:** Nothing changes, because votes ≥ 5 is still false and an AND event needs every condition true

With ALL of these, conditions are joined with AND, so every condition must be true at the same time. With ANY of these, the event runs when either votes ≥ 5 or lastPick = "Trivia" is true.

:::


## Make it yours: add a fourth option with zero new events

Add a fourth button on the Design tab (for example *"Board games"*), add it to the `VoteButtons` group, and run the app — it works immediately with **zero** new events!

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

## Exit ticket

:::keep-together

**If you have 10 category buttons that all do the same job, why use an Object Group instead of 10 click events?**

{{lines-3}}

:::


:::teacher-note

**Answer:** You only write and fix the logic in one place, and adding an 11th button needs no new events.

:::

