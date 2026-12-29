---
title: "AI image classifier"
subtitle: "App features · Extensions · Lesson 10"
---

# AI image classifier

**Name:** {{field-24}} **Date:** {{field-15}} **Class:** {{field-15}}

> **Key question:** Send a sketch to a Pattern Trainer model and display its prediction.


:::teacher-note

**In one sentence:** Send a sketch to a Pattern Trainer model and display its prediction.

**Students should be able to say:** I can send a drawing to a classifier and show its reply. I can test a guess and explain what its confidence score tells me.

**Width:** the unmarked parts are the floor every student does (predict, run, investigate and make). Typical adds the modify practice; wider adds the real-world contexts. They add contexts, not difficulty. Students work in the online tutorial alongside this sheet.

:::


## Try the finished feature

Save the [practice shapes model](https://tools.learningwaypoints.com/app-builder/templates/shapes-model.json) to your computer. If it opens as text, save the page as a `.json` file. In the app’s sidebar, choose **Load model (.json)** and open that file. If the app has returned to Design, choose **Run**. Then draw a large circle and click **Guess**. Wait for a label and score. Clear it and try a triangle. The first prediction may take a moment while the image tools load. Use drawings of shapes.

## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Check when the result is ready


:::keep-together

**Why does the display event wait until the model finishes predicting?**

☐ The button event could read the previous guess.

☐ The Drawing object deletes its picture after a click.

☐ The result can only be displayed after Clear is clicked.

:::


:::teacher-note

**Answer:** The button event could read the previous guess.

Starting a prediction and receiving its result are two different events. Wait for the result event to show the new guess.

:::


## Make it yours by testing an unfamiliar drawing

Draw a clear triangle and record the label and score. Then try a five-pointed star. Which of its three labels does the model choose? Explain why a high score on the star could still be misleading.

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

## Exit ticket

:::keep-together

**Can the model confidently label a star as a triangle?**

{{lines-3}}

:::


:::teacher-note

**Answer:** Yes. It chooses among its learned classes, and a high confidence score can accompany a wrong guess.

:::

