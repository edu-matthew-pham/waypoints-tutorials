---
title: "Dialogs and toast"
subtitle: "App features · Feedback and cleaner logic · Lesson 4"
---

# Dialogs and toast

**Name:** {{field-24}} **Date:** {{field-15}} **Class:** {{field-15}}

> **Key question:** One accidental click on Clear all shouldn't wipe a student's work. Confirm dialogs ask first, Prompt dialogs grab quick input without extra text boxes, and Toasts confirm what happened.


:::teacher-note

**In one sentence:** A short, self-contained build (no videos) on using Prompt (Ask input), Confirm (Ask confirm), matching dialog tags, and brief Toast messages.

**Students should be able to say:** I can open Prompt and Confirm dialogs and run actions when the user clicks OK. I can flash brief Toast messages without interrupting what the user is doing.

**Width:** the unmarked parts are the floor every student does (predict, run, investigate and make). Typical adds the modify practice; wider adds the real-world contexts. They add contexts, not difficulty. Students work in the online tutorial alongside this sheet.

:::


## Try the finished feature

This is the finished **Quick notes** app. Click **Add note** to type into a Prompt dialog, then click **Clear all** — try **Cancel** first (your notes stay safe), then **OK** (notes clear and a Toast banner flashes at the bottom).

To see full apps using Dialogs and Toasts, open **Maker Lab & Gear Loan Tracker** or **Checklist & Habit Tracker** in App Builder's **Create › Templates** gallery.

## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Check: why do dialogs need a tag?


:::keep-together

**Your app opens a confirm dialog tagged "clear", but the confirmed event listens for "delete". What happens when the user clicks OK?**

☐ The app clears the list anyway because ClearButton was the last button clicked

☐ Nothing runs, because the confirmed event only fires when its tag matches "clear"

☐ App Builder renames the dialog tag automatically to match the first event

☐ Both "add" and "delete" events run at the same time as soon as OK is clicked

:::


:::teacher-note

**Answer:** Nothing runs, because the confirmed event only fires when its tag matches "clear"

An app can have many dialogs. The tag (like "add" or "clear") connects each Ask action to its matching Dialog confirmed event, so both must use the exact same spelling.

:::


## Make it yours: ignore blank notes

In your `Dialog "add" is confirmed` event, add a sub-event checking `Dialog.value ≠ ""` before adding to `notes`, with an **Else** that shows a toast like `"Nothing typed"`.

Then try adding a **Confirm** dialog to any delete or reset button in one of your own apps.

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

## Exit ticket

:::keep-together

**Why shouldn't Clear list go straight after Ask confirm in the ClearButton clicked event?**

{{lines-3}}

:::


:::teacher-note

**Answer:** Actions in the click event run immediately without waiting for the user, so the list would clear even if they clicked Cancel.

:::

