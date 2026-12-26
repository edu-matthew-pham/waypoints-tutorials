---
title: "One change, whole site"
subtitle: "Websites with Site Builder · Pages and their structure · Lesson 6"
---

# One change, whole site

**Name:** {{field-24}} **Date:** {{field-15}} **Class:** {{field-15}}

> **Key question:** A website isn't one big file. Each page holds its own HTML, and one shared style.css controls how every page looks.


:::teacher-note

**In one sentence:** Students change a two-page site's look in one place, watch style.css update live, sort HTML vs CSS edits, and optionally edit the exported CSS file by hand.

**Students should be able to say:** I can say what the HTML files and `style.css` are each for. I can choose the right file for a change. I can change a colour in a real CSS file (when step 6 is included).

**Width:** the unmarked parts are the floor every student does (predict, run, investigate and make). Typical adds the modify practice; wider adds the real-world contexts. They add contexts, not difficulty. Students work in the online tutorial alongside this sheet.

:::


## Predict

A site has two pages, `index.html` and `about.html`, and one `style.css`. You choose new colours. Which files change?

Answer the question below first. Then open <a href="https://tools.learningwaypoints.com/site-builder/?lesson=code/site-builder/one-change-whole-site" target="_blank" rel="noopener">this lesson in Site Builder</a> (it opens in a new tab). It has Bush Club's site ready for you. Your own site stays as you left it.

:::keep-together

**A site has two pages, index.html and about.html, and one style.css. You choose new colours. Which files change?**

☐ index.html only

☐ style.css only

☐ index.html and about.html

☐ All three files

My prediction, and why:

{{lines-3}}

:::


:::teacher-note

**What happens:** style.css only. The look lives in one shared file, and both HTML pages link to it.

:::


## Run

Run the program in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Find where the colours are

The colours aren't in either page. They're in a file of their own, called `style.css`.

1. Open **Code**, then click **css/style.css**.
2. Near the top, find the line that starts with `--primary:`. That's the main colour. Watch it while you choose different **Colours** on the right. Which part changes?

:::keep-together

**Which part of that line changes?**

☐ The code after --primary:

☐ The word --primary

☐ Nothing in this file changes

:::


:::teacher-note

**Answer:** The code after --primary:

That code is the main colour. It's kept once, in style.css, and every page uses it.

:::


:::typical

## Add one more card

The cards on **Home** all look the same, because they share a class, `card`. Does one more card need anything new in `style.css`?

1. On **Home**, open **Outline**. Click one **Card**, then press **Copy**.
2. Read the message at the bottom of the screen. What changed in `style.css`?

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

:::


## Which file?

Each file in a website has its own job:

| File | Its job |
|---|---|
| `index.html`, `about.html` | What's on each page, and in what order |
| `css/style.css` | How everything looks |
| `images/` | The pictures |

For each change below, choose the file it belongs in.

:::keep-together

**For each change, is it the page's HTML or style.css?**

Groups: The page's HTML, style.css

- Fix a spelling mistake in a heading: {{field-15}}
- Make all the corners rounder: {{field-15}}
- Move the footer's words into the hero: {{field-15}}
- Make every button orange: {{field-15}}

:::


:::teacher-note

**Answer:** Fix a spelling mistake in a heading → The page's HTML; Make all the corners rounder → style.css; Move the footer's words into the hero → The page's HTML; Make every button orange → style.css

Content and order belong in the page's HTML. Colours, corners and look belong in style.css.

:::


:::typical

## Change it by hand

See the same colour change work outside Site Builder, in the real files.

1. In Site Builder, press **Share**, then **Export website**. Unzip the folder.
2. Open `index.html` in your browser.
3. Open `css/style.css` in a text editor.
4. Find `--primary:` near the top, change its colour to `purple` (keeping the `;` at the end), and save.
5. Go back to your browser and refresh `index.html`, then open `about.html`. Both have purple buttons now.

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

:::


## The page with no look

Every page has a line that says where to find its look. Sam's home page (`index.html`) looks right, with colours and styled cards. The About page (`about.html`) shows plain black words on a white page, with no style at all.

Here is the top of `about.html`:

Which file does Sam need to fix, and why?

:::keep-together

**Which file does Sam need to fix, and why?**

☐ style.css: the colours for about.html are missing

☐ index.html: it needs to pass its look to about.html

☐ about.html: the link to style.css is spelt wrong

:::


:::teacher-note

**Answer:** about.html: the link to style.css is spelt wrong

The home page looks right, so style.css is fine. The link in about.html says styles.css with an extra s, so the browser can't find css/style.css.

:::


## Exit ticket

:::keep-together

**If a ten-page website needs its main colour changed, how many files need to be edited? Why?**

{{lines-3}}

:::


:::teacher-note

**Answer:** One: `css/style.css`, because all ten HTML pages link to that same stylesheet.

:::

