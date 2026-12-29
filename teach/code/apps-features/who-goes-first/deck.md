---
marp: true
theme: default
html: true
---

# Who goes first?

App features · Feedback and cleaner logic

<!-- Speaker note: A short, self-contained build (no videos) on Shuffle, disabling and enabling a button, and not in a condition. About 15 minutes (Try 2 min · Goal 1 3 min · Check 1 min · Goal 2 3 min · Goal 3 3 min · Make 3 min). -->

---

## Today

- I can shuffle a list and show the item at the top.
- I can turn a button off in one event and on again in another.
- I can put not in front of a condition so an event runs when it isn't true.

<!-- Speaker note: Before class: Level 4 (so Text view is there too), no videos. Students need lists and `{ }` in text from App Builder apps. The task is kept small on purpose, so the time goes on the blocks. Core Digital Technologies skill (T23): putting steps in the right order, and writing a condition that is true when something is missing. Teacher: Ask students to watch the list, not only the message, when they press Pick. That shows Shuffle changes the list itself. Teacher: Shuffle is random, so the same name can come up twice in a row. -->

---

## Why it matters

> Need to pick who goes first? Shuffle the names and take the one at the top.

<!-- Speaker note: **No videos this time.** Build in **Blocks** or **Text** view. Each goal ticks as soon as your app has it. Assumes [App Builder apps](../../apps/). -->

---

## Try the finished feature

This is the finished **Who goes first** app, open on the **Run** tab.

1. Press **Pick**. Watch the list, the message and the button.
2. Press **Reset**, then **Pick** again.
3. Type *Ava* and press **Add**. That name is on the list already, so nothing is added. Then add a new name.

You'll add the three blocks that make this work: **Shuffle**, **Disable** and **not**.

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps-features/who-goes-first/?full=step-2#step-2](https://tutorials.learningwaypoints.com/code/apps-features/who-goes-first/?full=step-2#step-2)

<!-- Speaker note: **Shuffle** puts a list in a new random order. Every name is still there once. Make a new event for when **PickButton** is clicked, with two actions in this order: 1. **Shuffle list** *names*. 2. Set *ResultText*'s text to `"{names[0]} goes first!"`. `names[0]` is the name at the top of the list, and the `{ }` puts it into the sentence. Run it and press **Pick** a few times. You might get the same name twice in a row, because it's random. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Check: which action runs first?

**The list is Ava, Ben, Chloe, Dev. Someone puts the two actions the other way round: set the text first, then shuffle. They press Pick once. What does the message say?**

- Nothing, because the list has to be shuffled first
- Whoever is at the top of the list after the shuffle
- Ava goes first, because the shuffle doesn't happen
- Ava goes first, even if someone else is at the top now

* Answer: Ava goes first, even if someone else is at the top now

<!-- Speaker note: Actions run from top to bottom. The text is set while Ava is still at the top, then the list moves. The message keeps the name it was given. What this step is for: Actions run top to bottom, and a text keeps what it was given when the action ran. It doesn't follow the list afterwards. -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 25px; }</style>

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps-features/who-goes-first/?full=step-4#step-4](https://tutorials.learningwaypoints.com/code/apps-features/who-goes-first/?full=step-4#step-4)

<!-- Speaker note: A button that's **disabled** stays on the screen, but it's faded and can't be clicked. **Enable** turns it back on. 1. When **PickButton** is clicked, disable *PickButton*. 2. When **ResetButton** is clicked, enable *PickButton*. That event is there already, so add to it. In Text view, these are `PickButton.enabled = false` and `PickButton.enabled = true`. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps-features/who-goes-first/?full=step-5#step-5](https://tutorials.learningwaypoints.com/code/apps-features/who-goes-first/?full=step-5#step-5)

<!-- Speaker note: The **Add** button doesn't do anything yet. It should add the typed name, unless that name is on the list already. **List contains** is true when something is on the list. Put **not** in front and it's the other way round: - `names contains NameInput.text` is true when the typed name **is** on the list - `not names contains NameInput.text` is true when it **isn't** 1. Make a new event for when **AddButton** is clicked. 2. Give the same event a second condition: **not** *names* contains `NameInput.text`. Now it needs both, the click and a new name. 3. Add the action: add `NameInput.text` to the end of *names*. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Make it yours: show who's next

The shuffle put everyone in order, not only the first person. `names[1]` is the second name.

1. Change the message so it says who goes second as well.
2. Put your own names in the *names* list in the sidebar.

[Open this step](https://tutorials.learningwaypoints.com/code/apps-features/who-goes-first/?full=step-6#step-6)

<!-- Speaker note: What this step is for: After one shuffle the whole list is a random order, so second and third place are just the next positions. For students who need more support: Point students to 💡 Hint and the Blocks guide. For Goal 3, open the smaller question first. For early finishers: Use the shuffled list for something else, such as two teams: positions 0 and 1 against 2 and 3. The hard part, on purpose: The order of the two actions in Goal 1. If the text is set before the shuffle, the message and the top of the list don't match. When students get stuck: The message names someone who isn't at the top of the list. Ask: Which action runs first? Fix: Put Shuffle list names above Set ResultText. In Blocks, delete the text action and add it again after Shuffle. / Pick stays faded after Reset. Ask: Which event turns PickButton on again? Fix: Add Enable PickButton to the ResetButton is clicked event. / Only names that are on the list already can be added. Ask: Read the condition aloud. Is it true for a new name? Fix: Click the condition and tick Not. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Exit ticket

**An event has the condition: not names contains "Ben". When does it run?**

* When Ben isn't on the list.

<!-- Speaker note: Students answer on paper or a mini whiteboard before the reveal. Anyone who cannot answer needs the main idea again next lesson. Where this leads: Pairs well with Object groups and OR events, or Dialogs and toast (say why a name wasn't added). -->
