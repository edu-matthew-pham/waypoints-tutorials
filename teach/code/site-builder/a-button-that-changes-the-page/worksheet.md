---
title: "A button that changes the page"
subtitle: "Websites with Site Builder · Pages that respond · Lesson 7"
---

# A button that changes the page

**Name:** {{field-24}} **Date:** {{field-15}} **Class:** {{field-15}}

> **Key question:** You click a button on a website, and a menu opens or an answer lights up. What did your click do?


:::teacher-note

**In one sentence:** Students press a button that highlights part of a page, find that the event only adds a class, change the CSS behind it, then make buttons of their own.

**Students should be able to say:** I can explain what changes on a page when someone clicks a button. I can use CSS to change how a class looks. I can make a button that adds a class.

**Width:** the unmarked parts are the floor every student does (predict, run, investigate and make). Typical adds the modify practice; wider adds the real-world contexts. They add contexts, not difficulty. Students work in the online tutorial alongside this sheet.

:::


## Predict

A page about a bushwalk has this heading:

The page's CSS says that anything with the class `highlight` gets a gold background. Nothing on the page has that class yet.

The page also has a button called **Highlight what to bring**. When you click it, the heading turns gold.

Answer the question below first. Then open <a href="https://tools.learningwaypoints.com/site-builder/?lesson=code/site-builder/a-button-that-changes-the-page" target="_blank" rel="noopener">this lesson in Site Builder</a> (it opens in a new tab). You'll work on Bush Club's page, so your own site won't change.

:::keep-together

**You click the button, and the heading turns gold. What did the click change?**

☐ It gave the heading a class

☐ It wrote some new CSS

☐ It swapped the heading for a gold one

My prediction, and why:

{{lines-3}}

:::


:::teacher-note

**What happens:** It gave the heading a class. The CSS was already there, ready for anything with that class.

:::


## Run

Run the program in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Find where the gold comes from

The event didn't say anything about gold. So where does the gold come from?

1. In **Events**, press **highlight**, beside **Classes**. The CSS for that class shows underneath.
2. Press **Restart** to undo your click. Then press **Highlight what to bring** again, and watch the lines under **highlight**. What changes?

:::keep-together

**What changes under highlight when you press the button?**

☐ The CSS beside Looks like

☐ How many parts have the class

☐ Nothing changes

:::


:::teacher-note

**Answer:** How many parts have the class

The CSS stays the same. Before the click, no part has the class. After the click, the heading has it, so the heading turns gold.

:::


:::typical

## Change the colour

The gold comes from the CSS. So you can change the colour there and leave the event alone.

1. Under **highlight**, press **Your CSS · line 1**. Change `gold` to another colour, such as `lightgreen`.
2. Look at the heading on the page. It isn't your new colour yet. Why not?
3. Open **Events** and press **Highlight what to bring** to see your colour.

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

:::


:::typical

## Make your own button

New walkers also need to know where to meet. Make a button that highlights it for them.

1. In **Events**, press **+ Add event**. Under **Words on the button**, type `Highlight where to meet`.
2. Press the box under **What to change**, then pick **Where to meet**.
3. Under **Action**, choose **Add class**. Under **Class**, type `highlight`. Press **Add**.
4. Press your new button on the page.
5. Now there are two buttons, and each one lights up a heading. Did you need any new CSS?

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

:::


## Make your own class

Now make a third button, with less help. This one shows walkers when the walk finishes.

1. Add a button that lights up **When we finish**. Choose words for the button that tell people what it does.
2. Don't use `highlight` this time. Make up your own class name, such as `finish`.
3. In the same window, choose how your class looks. Some people can't see the colour change, so add an outline or bold too.
4. Press **Add**, then try all three buttons.

Press **Save** if you want to keep your page.

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

## Event or CSS?

The event and the CSS have different jobs. If you wanted to make each change below, where would you go?

:::keep-together

**Which would you change: the event or the CSS?**

Groups: The event, The CSS

- Make the highlight blue: {{field-15}}
- Highlight a different heading: {{field-15}}
- Give the highlight a thicker outline: {{field-15}}
- Make a different button do it: {{field-15}}

:::


:::teacher-note

**Answer:** Make the highlight blue → The CSS; Highlight a different heading → The event; Give the highlight a thicker outline → The CSS; Make a different button do it → The event

The event says when to add a class, and what to add it to. The CSS says how anything with that class looks.

:::


## The button that does nothing

Sam made a button to highlight a heading. When Sam clicks it, Site Builder says the event ran, but the heading looks the same.

Sam's event says:

Sam's CSS says:

:::keep-together

**Why does the heading look the same?**

☐ The colour gold needs an event of its own

☐ The click didn't start the event

☐ The class in the CSS is spelt differently

:::


:::teacher-note

**Answer:** The class in the CSS is spelt differently

The event adds highlight, but the CSS says higlight, with an h missing. The heading gets the class, but there's no CSS for it.

:::


## Exit ticket

:::keep-together

**A button makes a paragraph turn blue. What did the click change, and where does the blue come from?**

{{lines-3}}

:::


:::teacher-note

**Answer:** The click gave the paragraph a class. The blue comes from the CSS rule for that class.

:::

