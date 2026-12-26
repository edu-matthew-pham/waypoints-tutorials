---
title: "Code your own Embed"
subtitle: "App features · Text and custom code · Lesson 12"
---

# Code your own Embed

**Name:** {{field-24}} **Date:** {{field-15}} **Class:** {{field-15}}

> **Key question:** Use messages to connect App Builder events to small HTML and JavaScript widgets.


:::teacher-note

**In one sentence:** Use messages to connect App Builder events to small HTML and JavaScript widgets.

**Students should be able to say:** I can send a named value to an Embed and use its reply. I can edit one line of JavaScript and test the change.

**Width:** the unmarked parts are the floor every student does (predict, run, investigate and make). Typical adds the modify practice; wider adds the real-world contexts. They add contexts, not difficulty. Students work in the online tutorial alongside this sheet.

:::


## Try the finished feature

Move the slider and watch the gauge change. Type **one two three** and click **Count words**. The gauge has a visible box. The word counter runs inside a second Embed whose box is hidden.

## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Check the names on each side


:::keep-together

**What happens if the button sends a message named phrase but the page listens for sentence?**

☐ The page treats the message as an empty phrase.

☐ The page skips it and sends no new count.

☐ The page counts both names as words.

:::


:::teacher-note

**Answer:** The page skips it and sends no new count.

The listener runs the count only for the message name it expects. The sender and receiver have to agree on that name.

:::


## Make it yours with a character counter

Select `WordHelper` in Design and choose **Edit code**. Find the line that starts `const words =`. It trims the phrase, splits it at spaces and counts its pieces. Replace that line with `const words = String(e.data.value || '').length;` to count characters including spaces. Keep the message name `words` so the existing event still receives it. Change the output label from **Words:** to **Characters:** so it describes the new result. Save the page, then test `hi` (2) and `hi there` (8).

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

## Exit ticket

:::keep-together

**Where does the app get the number displayed by WordText?**

{{lines-3}}

:::


:::teacher-note

**Answer:** The Embed sends a value named words back. The app reads it as WordHelper.words.

:::

