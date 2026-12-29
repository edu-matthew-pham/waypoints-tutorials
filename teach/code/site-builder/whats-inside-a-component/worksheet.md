---
title: "What's inside a component?"
subtitle: "Websites with Site Builder · Pages and their structure · Lesson 3"
---

# What's inside a component?

**Name:** {{field-24}} **Date:** {{field-15}} **Class:** {{field-15}}

> **Key question:** Site builders give you ready-made banners and cards. Open one up and you'll find the exact same HTML tags you already know.


:::teacher-note

**In one sentence:** Students add a hero to their own site, find ordinary HTML elements inside, and make one by hand to see how a class connects it to its look.

**Students should be able to say:** I can say what a section is for. I can name what's inside a hero. I can explain what a class does.

**Width:** the unmarked parts are the floor every student does (predict, run, investigate and make). Typical adds the modify practice; wider adds the real-world contexts. They add contexts, not difficulty. Students work in the online tutorial alongside this sheet.

:::


## Predict

A **hero** is the big banner at the top of a page. What do you think it's made of?

Answer the question below first. Then open <a href="https://tools.learningwaypoints.com/site-builder/?lesson=code/site-builder/whats-inside-a-component" target="_blank" rel="noopener">this lesson in Site Builder</a> (it opens in a new tab). Your site from the last lesson comes with you.

:::keep-together

**A hero is the big banner at the top of a page. What do you think it's made of?**

☐ A picture with words on it

☐ A special &lt;hero&gt; tag

☐ Ordinary parts in one box

My prediction, and why:

{{lines-3}}

:::


:::teacher-note

**What happens:** Ordinary parts in one box: a heading, a paragraph and a button inside a &lt;section&gt;. Its class is a name that connects it to its look, in a file called style.css.

:::


## Run

Run the program in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Open it up

Your banner looks like one thing. The outline shows what it's made of.

1. On your new page, open **Outline** and find **Hero**. What's inside it?

:::keep-together

**What's inside the hero?**

☐ A heading, a paragraph and a button

☐ One big picture with words on it

☐ Another hero

:::


:::teacher-note

**Answer:** A heading, a paragraph and a button

Three parts you already know. A component is ordinary elements inside one box.

:::


## Find its class

The hero is held together by a `<section>`. That's a box that groups things, like `<ul>` groups the things in your list.

1. On your new page, click **Hero** in **Outline**. Then open **Code**.
2. Find the line that starts with `<section`. What else is in that tag?

:::keep-together

**What does this section tag have, besides its name?**

☐ class="hero"

☐ src="hero.svg"

☐ Nothing else

:::


:::teacher-note

**Answer:** class="hero"

A class is a name you give a tag. This one is named hero. You'll soon see what the name is for.

:::


:::typical

## Put yours in a box

Now make one yourself. Start with only the box, on the page you typed.

1. Click **Home**. On a new line **above** your heading, type:

   

2. On a new line **under** your sentence, end the box:

   

3. Your page looks the same, because a box has no look of its own. Open **Outline**. Where is your heading now?

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

:::


:::typical

## Give it a class

Your box has no look yet. Give it the same class as the hero.

1. On **Home**, open **Code** and change `<section>` to:

   

2. Look at your page. What happened to your heading and sentence?

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

:::


## Spell it wrong

The look comes from `style.css`. For example, `.hero` could set a background colour and add space around the words:

Your style may look different. What if the class name doesn’t match?

1. On **Home**, in **Code**, change `hero` to `heroo`.
2. Look at your page. What changed?
3. Change it back to `hero`.

Press **Save** when you're done, so you can keep going with your site.

:::keep-together

**What changed on your page?**

☐ Nothing changed on the page

☐ The words disappeared too

☐ The words stayed, the look went

:::


:::teacher-note

**Answer:** The words stayed, the look went

style.css has a look for hero but none for heroo, so the box loses its look. The HTML still works, so your words stay and there's no message.

:::


## Exit ticket

:::keep-together

**Two boxes have the same words inside. One looks like a banner and one doesn't. What could be different?**

{{lines-3}}

:::


:::teacher-note

**Answer:** The class. The one with class="hero" gets the banner look from style.css.

:::

