---
marp: true
theme: default
html: true
---

# What's inside a component?

Websites with Site Builder · Pages and their structure

<!-- Speaker note: Students add a hero to their own site, find ordinary HTML elements inside, and make one by hand to see how a class connects it to its look. About 35 minutes (A rough guide for all seven steps; it hasn't been timed with a class. Up to *Give it a class* is the main idea; *Spell it wrong* shows why the name matters.). The Run, Modify and Make slides have the live playground in them; the tutorial link under it is the backup. -->

---

## Today

- I can say what a section is for.
- I can name what's inside a hero.
- I can explain what a class does.

<!-- Speaker note: Before class: **Not yet tried with students (23 Dec 2026).** The steps were checked by a script in Chrome on a laptop-sized screen. Tablets, trackpads, Safari and Firefox haven't been tried, and the timing is a guess. Site Builder itself is a prototype. Do the lesson once yourself. Students need a computer that can open [Site Builder](https://tools.learningwaypoints.com/site-builder/?lesson=code/site-builder/whats-inside-a-component). There's no sign-in, and their work stays in their own browser unless they save it. **Their site comes with them.** In the same browser, the lesson opens with the site from *Same page, two ways*. On another computer, they press **File**, then **Open**, and choose the file they saved. If there's neither, they practise on Bush Club's page, and the panel says so on every step. **The idea:** most site builders and many websites are made from components. Knowing they're ordinary parts in a box with a class makes them easier to change and easier to fix. **What they see.** New things are guided with an orange mark: adding a hero, finding its class, and the box and class they type. *Spell it wrong* has a mark too, as changing something inside a tag is still new. *Open it up* has only a hint, as they read the outline in the last lesson. Some hints have a small picture of an example. Steps tick themselves, and can be done in any order. **Make it fit your class.** The steps in order: 1 Guess what's inside, 2 Add a hero, 3 Open it up, 4 Find its class, 5 Put yours in a box, 6 Give it a class, 7 Spell it wrong. **CSS comes later.** Students only need this here: a class is a name, and `style.css` says how things with that name look. The few lines of CSS they see are to notice, not to learn. They change the file in *One change, whole site*. | If you want | Try | |---|---| | A short version | Steps 1 to 6 | | More challenge | Type a card by hand with `<article class="card">`, then compare it with a built one | | No typing | Show steps 5 to 7 on the board | Teacher: Guess what's inside: take a quick vote before anyone opens Site Builder. Many students expect a special `<hero>` tag. Teacher: Find its class: students only notice the class here. If someone asks what it does, say they'll find out in two steps. Teacher: Put yours in a box: `<section>` is new here, so expect 'nothing happened'. That's the point: a section groups things and has no look of its own. The outline shows it worked. Teacher: Give it a class: this is the moment to stop and look. The page they typed in Lesson 1 gets a banner. The class itself has no look: it's a name, and `style.css` has the look for it. Ask what the tool did for them when they pressed **Hero**. Teacher: Spell it wrong: nothing warns students about `heroo`. Ask how they'd spot a mistake like this when there is no error message. Teacher: Extra question: delete the hero's button. Is it still a hero? Yes: it still has its `<section>` box and `class="hero"`. -->

---

## Why it matters

> Site builders give you ready-made banners and cards. Open one up and you'll find the exact same HTML tags you already know.

<!-- Speaker note: Site Builder has ready-made parts called components. What are they really made of? You'll add one to your own site to find out. -->

---

<span style="background:#dbeafe; color:#1a1a1a; border:1.5px solid #3b82f6; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">💬 Discussion</span>

## Predict

**A hero is the big banner at the top of a page. What do you think it's made of?**

- A picture with words on it
- A special &lt;hero&gt; tag
- Ordinary parts in one box

<!-- Speaker note: What happens: Ordinary parts in one box: a heading, a paragraph and a button inside a &lt;section&gt;. Its class is a name that connects it to its look, in a file called style.css. Take two or three predictions before anyone runs it. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## What happened?

* Ordinary parts in one box: a heading, a paragraph and a button inside a &lt;section&gt;. Its class is a name that connects it to its look, in a file called style.css.

<!-- Speaker note: Reveal after running. Ask who predicted it, and what made them think so. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Run it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/site-builder/whats-inside-a-component/?full=step-2#step-2](https://tutorials.learningwaypoints.com/code/site-builder/whats-inside-a-component/?full=step-2#step-2)

<!-- Speaker note: Most sites have more than one page. Yours could have a page with more about **one** of the things in your list. Choose one your reader would like. 1. Press **+ Page**. Name it after the thing you chose. 2. Press **Hero**, for a big banner at the top. 3. Change its heading to say what this page is about. 4. Change the sentence under it to something your reader would want to know. Leave the button for now. Students should be able to say: My new page has a hero with my own words. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Open it up

**What's inside the hero?**

- A heading, a paragraph and a button
- One big picture with words on it
- Another hero

* Answer: A heading, a paragraph and a button

<!-- Speaker note: Three parts you already know. A component is ordinary elements inside one box. What this step is for: The outline shows three ordinary elements inside the hero. Reading it is the skill from the last lesson, so it isn't guided here. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Find its class

**What does this section tag have, besides its name?**

- class="hero"
- src="hero.svg"
- Nothing else

* Answer: class="hero"

<!-- Speaker note: A class is a name you give a tag. This one is named hero. You'll soon see what the name is for. What this step is for: The class is the new idea. Here students only notice it. What it does comes when they add one themselves. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Put yours in a box

Now make one yourself. Start with only the box, on the page you typed.

1. Click **Home**. On a new line **above** your heading, type:

   

2. On a new line **under** your sentence, end the box:

   

3. Your page looks the same, because a box has no look of its own. Open **Outline**. Where is your heading now?

<!-- Speaker note: What this step is for: A section on its own changes nothing you can see. Meeting it without a class keeps its job, grouping things, apart from the look. Hints, in order: Put `<section>` on its own line, just above `<h1>`. / In **Outline**, look for **Section**. The rows set in under it are inside it. For students who need more support: Do steps 5 and 6 together on the board, then let students try them on their own page. For early finishers: Type a card by hand on Home using `<article class="card">` with a heading and paragraph inside, then compare it with a built card. The hard part, on purpose: Students often think a component is a special block that can't be taken apart, or that the tag makes the look. Typing the box first, with no class, separates the two. The class doesn't make the look either: it's the name that `style.css` looks for. When students get stuck: The Code tab shows the new page, and they can't type in it. Ask: Which page did you type yourself? Fix: Click **Home**, above the page. The code of a page made from parts can only be read. / The whole page turned into the banner. Ask: Where does your box end? Fix: Type `</section>` on a new line under the sentence. **Where could it go?** shows a spot. / The banner look won't come back in Spell it wrong. Ask: Check the spelling and quote marks on the class. Fix: It should read `class="hero"`, with both quote marks and one `o`. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Give it a class

Your box has no look yet. Give it the same class as the hero.

1. On **Home**, open **Code** and change `<section>` to:

   

2. Look at your page. What happened to your heading and sentence?

<!-- Speaker note: What this step is for: The class is only a name. The look comes from style.css, which has rules for anything named hero. That's why the name has to be exact. Hints, in order: The class goes inside the first tag, before the `>`: `<section class="hero">`. Check both quote marks. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Spell it wrong

**What changed on your page?**

- Nothing changed on the page
- The words disappeared too
- The words stayed, the look went

* Answer: The words stayed, the look went

<!-- Speaker note: style.css has a look for hero but none for heroo, so the box loses its look. The HTML still works, so your words stay and there's no message. What this step is for: A class connects an element to its rules in style.css. Spelt wrong, the HTML still works but the look goes, and no message says so. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Exit ticket

**Two boxes have the same words inside. One looks like a banner and one doesn't. What could be different?**

* The class. The one with class="hero" gets the banner look from style.css.

<!-- Speaker note: Students answer on paper or a mini whiteboard before the reveal. Anyone who cannot answer needs the main idea again next lesson. Where this leads: Next: improving a club's page so a visitor finds what they need ([Improve a page](/code/site-builder/improve-a-page/)). -->
