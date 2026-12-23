---
order: 4
unit: structure
moveId: plan-for-a-visitor
title: Your page
summary: Plan a page's outline from what a visitor needs, build it in Site Builder, and test it with a friend.
language: html
hook: "Builders make it easy to add parts. The harder job is deciding what a visitor needs first, and putting it where they'll actually look."
---
A good page helps someone do something. You'll fix an example page, then plan and build your own.

## Where would you look?

```step
stage: predict
insight: "Everyone has looked for information on a website. Guessing where a visitor looks first makes the Bush Club layout problem obvious straight away."
check:
  type: predict
  q: "You're new at school and want to know when and where Bush Club meets. Where on their page would you look first?"
  options: ["The banner at the top", "The cards in the middle", "The footer at the bottom"]
  fault: logic
  misconception: any-order
  actual: "Most visitors look at the banner at the top first. On Bush Club's page, the time is in the banner, but the place is buried in the footer at the very bottom."
```

You're new at school. You want to know **when and where** Bush Club meets. Where on their page would you look first?

Answer the question below first. Then open <a href="https://tools.learningwaypoints.com/site-builder/?lesson=code/site-builder/your-page" target="_blank" rel="noopener">Site Builder</a> (it opens in a new tab).

## Try it

```step
tool: site-builder
stage: run
insight: "Reading the example page as a real visitor shows that having information on the page isn't enough if it's hidden at the bottom."
hint: "Press **File** at the top left, then **New**. Then click **Start with an example** in the middle of the page."
check: { type: reflect, text: "I found when and where Bush Club meets on the example page." }
```

Check the Bush Club page as a visitor. Was the information where you expected?

1. Press **File**, then **New**, then **Start with an example**.
2. Read the page to find **when** and **where** Bush Club meets.

## Fix it

```step
tool: site-builder
stage: modify
insight: "Moving the key detail into the hero banner fixes the page for a first-time visitor without rebuilding anything."
hint: "Double-click the sentence inside the top banner to edit it. Add where the club meets, then click outside the banner when you're done."
check: { type: reflect, text: "The banner now says both when and where Bush Club meets." }
```

Change the top banner so a new student finds both **when** and **where** right away. Double-click the banner's words to type.

## Three questions

```step
stage: investigate
insight: "Three plain questions give students a repeatable way to decide what belongs on a page and in what order before touching colours."
check: { type: reflect, text: "I know the three questions to answer before building a page." }
```

Before you build a page, answer these three questions:

| Question | For Bush Club |
|---|---|
| Who is it for? | Students who might join |
| What do they need to know? | What we do, when and where |
| What should they do next? | Come along on Thursday |

The most important answer goes near the top. Colours come last.

## Plan yours

```step
stage: investigate
insight: "Sketching the outline on paper stops students from piling up random parts and makes them check whether a visitor can follow the page."
hint: "If you're stuck on what to write, go back to question 2: what does your visitor need to know first?"
check: { type: reflect, text: "A friend looked at my sketch and could tell who the page is for." }
```

Choose a hobby, a club, or something you know about. On paper:

1. Answer the three questions.
2. Sketch your outline, with the most important things first.

These parts in Site Builder can help:

| If you need to | Use |
|---|---|
| Say what the page is about | Hero |
| Show a few things of the same kind | Card row |
| Put two things side by side | 2 columns |
| Give steps or a list | List |
| Finish the page | Footer |

## Build yours

```step
tool: site-builder
stage: make
insight: "Building from an outline keeps focus on the visitor's needs first and leaves styling until the words are in place."
hint:
  - "To fill a column, click **Column** in the **Outline** tab, then add the part."
  - "Finish your words first. Press **Style** when you're ready to choose colours and fonts."
check: { type: reflect, text: "My page answers my three questions." }
```

Build your page for a real visitor, words first and colours last.

1. Answer three questions before you start: **Who is it for?**, **What do they need to know?**, and **What should they do next?** Put the most important answer near the top.
2. Press **File**, then **New** and add the parts from your sketch.
3. To fill a column, click it in **Outline**, then add a part.
4. Once the words are done, press **Style** to choose how your page looks.

## Read a friend's page

```step
stage: investigate
insight: "Testing a page on someone who didn't make it shows immediately what's clear and what's hidden, and naming a component's elements reinforces the lesson on components."
hint: "To see what a component is made of, click it on the page and open its small arrow in the **Outline** tab."
check: { type: reflect, text: "I checked a friend's page, used their feedback to improve mine, and saved." }
```

Swap screens with a friend.

1. What is their page for? Find the answer without asking them.
2. Click a component on their page. Which ordinary elements is it made of?
3. Tell them one thing that was easy to find, and one that wasn't.

Swap back, change one thing on your page, and press **Save** to keep it.
