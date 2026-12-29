---
marp: true
theme: default
html: true
---

# A button that changes the page

Websites with Site Builder · Pages that respond

<!-- Speaker note: Students press a button that highlights part of a page, find that the event only adds a class, change the CSS behind it, then make buttons of their own. About 40 minutes (A rough guide for all eight steps; it hasn't been timed with a class. Steps 1 to 5 are the main idea.). The Run, Modify and Make slides have the live playground in them; the tutorial link under it is the backup. -->

---

## Today

- I can explain what changes on a page when someone clicks a button.
- I can use CSS to change how a class looks.
- I can make a button that adds a class.

<!-- Speaker note: Before class: **Not yet tried with students (27 Dec 2026).** The steps were checked by a script in Chrome on a laptop-sized screen. Tablets, trackpads, Safari and Firefox haven't been tried, and the timing is a guess. Site Builder itself is a prototype. Do the lesson once yourself. Students need a computer that can open [Site Builder](https://tools.learningwaypoints.com/site-builder/?lesson=code/site-builder/a-button-that-changes-the-page). Steps 2 to 6 are done there, on Bush Club's page, with a guide and ticks. The others stay on the website. Students' own sites aren't touched. There's no sign-in, and work stays in their browser unless they save it. **The idea:** a click changes *which* parts have a class. The CSS says how anything with that class *looks*. Menus, tabs and pop-ups on many websites work this way. **What they should know:** a class is a name that connects a part to its look, from [What's inside a component?](/code/site-builder/whats-inside-a-component/). They don't need to have written CSS before. **What they see.** The **Events** tab is on from the start here. The first steps are guided with an orange mark. In *Make your own button* the mark only shows where to begin, as the window covers the rest. *Make your own class* has no mark, and students tick it themselves. **Make it fit your class.** The steps in order: 1 What does the click change?, 2 Press the button, 3 Find where the gold comes from, 4 Change the colour, 5 Make your own button, 6 Make your own class, 7 Event or CSS?, 8 The button that does nothing. | If you want | Try | |---|---| | A short version | Steps 1 to 5, then step 7 as a stand-up, sit-down vote | | More support | Do step 5 together on the board, then let students do step 6 in pairs | | More challenge | The stretch task below | Teacher: What does the click change?: take a quick vote. Many students expect the click to make the colour. Teacher: Find where the gold comes from: this is the moment to stop and look. Press **Restart** and the button a few times on the board. The count goes from 0 to 1, and the CSS never changes. Teacher: Change the colour: the page doesn't change while they edit the CSS, as nothing has been clicked in **Design**. Let students puzzle over it before they answer. Teacher: Make your own class: Site Builder warns when only the colour changes. Ask who might miss a change like that. Teacher: On their own site: choose **Layout** beside **Parts**, then **Options**, then **Show Events**. -->

---

## Why it matters

> You click a button on a website, and a menu opens or an answer lights up. What did your click do?

<!-- Speaker note: You've seen that a class is a name that connects something on the page to its CSS. A button can add a class too, **when someone clicks it**. -->

---

<span style="background:#dbeafe; color:#1a1a1a; border:1.5px solid #3b82f6; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">💬 Discussion</span>

## Predict

**You click the button, and the heading turns gold. What did the click change?**

- It gave the heading a class
- It wrote some new CSS
- It swapped the heading for a gold one

<!-- Speaker note: What happens: It gave the heading a class. The CSS was already there, ready for anything with that class. Take two or three predictions before anyone runs it. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## What happened?

* It gave the heading a class. The CSS was already there, ready for anything with that class.

<!-- Speaker note: Reveal after running. Ask who predicted it, and what made them think so. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Run it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/site-builder/a-button-that-changes-the-page/?full=step-2#step-2](https://tutorials.learningwaypoints.com/code/site-builder/a-button-that-changes-the-page/?full=step-2#step-2)

<!-- Speaker note: Bush Club made this page for people going on their first walk. The button helps them find what to bring. 1. Open **Events**, at the top left. An **event** tells the page what to do, and when to do it. 2. On the page, press **Highlight what to bring**. 3. Read **Event 1**. What does it do when someone clicks the button? -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Find where the gold comes from

**What changes under highlight when you press the button?**

- The CSS beside Looks like
- How many parts have the class
- Nothing changes

* Answer: How many parts have the class

<!-- Speaker note: The CSS stays the same. Before the click, no part has the class. After the click, the heading has it, so the heading turns gold. What this step is for: Watching the count go from 0 to 1 while the CSS stays the same separates the two jobs: the event changes who has the class, the CSS says how the class looks. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Change the colour

The gold comes from the CSS. So you can change the colour there and leave the event alone.

1. Under **highlight**, press **Your CSS · line 1**. Change `gold` to another colour, such as `lightgreen`.
2. Look at the heading on the page. It isn't your new colour yet. Why not?
3. Open **Events** and press **Highlight what to bring** to see your colour.

<!-- Speaker note: What this step is for: In Design no one has clicked, so nothing has the class and the new colour doesn't show. That's the idea of the lesson, seen from the other side. Hints, in order: Change only the word `gold`. Keep the `:` before it and the `;` after it. / `background: lightgreen;` works. So do `pink`, `orange` and `skyblue`. For students who need more support: Skip step 6. Do step 5 together on the board, one numbered part at a time. For early finishers: Change one event from **Add class** to **Toggle class**. Press its button twice. What does toggle do that add doesn't, and which is better for this page? The hard part, on purpose: Students often think the click itself makes the colour. Seeing the class count change while the CSS stays the same separates the two jobs. The new event window also has a lot in it, so take step 5 one numbered part at a time. When students get stuck: The new colour doesn't show in step 4. Ask: Has anyone clicked the button since you changed it? Fix: Open **Events** and press **Highlight what to bring**. If it still looks plain, check that `background:` ends with a `;`. / The window says to choose what to change. Ask: Which part should get the class? Fix: Press the box under **What to change**, then pick **Where to meet**. The actions show after that. / It says another event controls the same button or state. Ask: Does another button already add that class to that heading? Fix: Choose a different heading, or a different class. / Their button runs, but the heading looks the same. Ask: Is the class spelt the same way in the event and in the CSS? Fix: Press the action to edit it, and type `highlight` again. There's no dot in the event. -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 28px; }</style>

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Make your own button

New walkers also need to know where to meet. Make a button that highlights it for them.

1. In **Events**, press **+ Add event**. Under **Words on the button**, type `Highlight where to meet`.
2. Press the box under **What to change**, then pick **Where to meet**.
3. Under **Action**, choose **Add class**. Under **Class**, type `highlight`. Press **Add**.
4. Press your new button on the page.
5. Now there are two buttons, and each one lights up a heading. Did you need any new CSS?

<!-- Speaker note: What this step is for: Same class, new target. Reusing highlight shows that a second button needs a new event but no new CSS. Hints, in order: Can't find the heading? Press the box under **What to change**. Headings have an **H** and the word Heading. / Spell the class the same way as the CSS does: `highlight`. Leave out the dot. -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 23px; }</style>

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Make your own class

Now make a third button, with less help. This one shows walkers when the walk finishes.

1. Add a button that lights up **When we finish**. Choose words for the button that tell people what it does.
2. Don't use `highlight` this time. Make up your own class name, such as `finish`.
3. In the same window, choose how your class looks. Some people can't see the colour change, so add an outline or bold too.
4. Press **Add**, then try all three buttons.

Press **Save** if you want to keep your page.

<!-- Speaker note: What this step is for: A new class starts with no look at all, so students have to do both jobs: name it in the event and describe it in CSS. Hints, in order: It's the same as your last button: **+ Add event**, the words on the button, what to change, then **Add class**. / Once you've typed a new class, the window shows how it looks. Press **+ background** to start, then change the value. -->

<!-- Speaker note: Teacher: the lesson's words stay in view on the left while the window is open. It works like App Builder: choose what to change first, then the action, then its details. -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 23px; }</style>

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Event or CSS?

**Which would you change: the event or the CSS?**

Groups: The event · The CSS

Make the highlight blue · Highlight a different heading · Give the highlight a thicker outline · Make a different button do it

* Answer: Make the highlight blue → The CSS; Highlight a different heading → The event; Give the highlight a thicker outline → The CSS; Make a different button do it → The event

<!-- Speaker note: The event says when to add a class, and what to add it to. The CSS says how anything with that class looks. What this step is for: Sorting changes into event or CSS checks whether students can separate when and where a class is added from how it looks. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## The button that does nothing

**Why does the heading look the same?**

- The colour gold needs an event of its own
- The click didn't start the event
- The class in the CSS is spelt differently

* Answer: The class in the CSS is spelt differently

<!-- Speaker note: The event adds highlight, but the CSS says higlight, with an h missing. The heading gets the class, but there's no CSS for it. What this step is for: The event runs and the class is added, but no rule matches its name. Tracing the name from the event to the CSS is how people really find this bug. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Exit ticket

**A button makes a paragraph turn blue. What did the click change, and where does the blue come from?**

* The click gave the paragraph a class. The blue comes from the CSS rule for that class.

<!-- Speaker note: Students answer on paper or a mini whiteboard before the reveal. Anyone who cannot answer needs the main idea again next lesson. Where this leads: Going further: toggle a class to open and close things, or see how the same idea works in JavaScript in the DOM course. -->
