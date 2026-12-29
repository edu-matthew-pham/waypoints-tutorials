---
marp: true
theme: default
html: true
---

# Containers and tabs

App features · Layout and polish

<!-- Speaker note: A short, self-contained build (no videos) for students who need automatic layout or tabs in their own app: lining up buttons in a Row Container, and keeping two views on one screen with Tabs so switching doesn't wipe what the user typed. About 20 minutes (Try 3 min · Goal 1 6 min · Goal 2 6 min · Check & Make 5 min). -->

---

## Today

- I can group objects inside a Row or Column Container so layout adjusts automatically.
- I can organise views inside a Tabs object without losing user input when switching tabs.

<!-- Speaker note: Before class: Students can dip into this whenever their own app has cluttered toolbars or too many separate screens. Core Digital Technologies skill (T23): designing clear, reusable screen layouts separated from event logic. Teacher: Point out the sidebar tree once objects are nested inside ActionBar and StudyTabs. Teacher: Have students test typing in NoteInput, switching to Progress, and switching back to prove Tabs preserve state. -->

---

## Why it matters

> Dragging buttons pixel by pixel breaks as soon as you add one more. Containers line them up for you, and Tabs keep several views on one screen without losing state.

<!-- Speaker note: **No videos this time.** Build in **Blocks** or **Text** view — each goal ticks as soon as your app has it. Assumes [App Builder apps](../../apps/). -->

---

## Try the finished feature

This is the finished **Quick study** app. Type something in the box on the **Notes** tab, switch to **Progress**, click **+15 min**, then switch back to **Notes** — your note is still there. Going to another screen resets objects; **Tabs** keep their state.

To see full apps built with Containers and Tabs, open the **Calculator & Converter Toolkit** or **Recipe Box & Catalogue** in App Builder's **Create › Templates** gallery.

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps-features/containers-tabs/?full=step-2#step-2](https://tutorials.learningwaypoints.com/code/apps-features/containers-tabs/?full=step-2#step-2)

<!-- Speaker note: The three buttons (`Add5Button`, `Add15Button`, `ResetButton`) are currently placed by hand. 1. On the **Design** tab, add a **Container** object and rename it `ActionBar`. 2. In its Properties, set **Layout** to **Row** (with a small gap such as `10`). 3. Select each of the three buttons (`Add5Button`, `Add15Button`, `ResetButton`) and set **Inside** to `ActionBar`. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps-features/containers-tabs/?full=step-3#step-3](https://tutorials.learningwaypoints.com/code/apps-features/containers-tabs/?full=step-3#step-3)

<!-- Speaker note: Right now `NoteInput` and `TotalText` both sit on the open screen. 1. Add a **Tabs** object (from **Layout**), rename it `StudyTabs`, and type `Notes, Progress` into **Tabs**. Make it tall enough (around height `220`) to hold what goes inside it. 2. Put `NoteInput` **Inside** `StudyTabs` on tab **Notes**. 3. Put `TotalText` **Inside** `StudyTabs` on tab **Progress**. Run the app: type a note, switch to **Progress**, click **+15 min**, and switch back to **Notes**. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Check: why didn't dragging put the button inside?

**You drag a button on top of a Row Container on the canvas, but it still does not line up with the other buttons inside. Why?**

- The Container must be locked in the sidebar before dragged objects can snap into it
- You need to write an On start of screen event to attach each button to the Container
- Canvas dragging only moves objects inside their current parent; you must set Inside to the Container
- Row Containers only hold text labels and cannot accept buttons as child objects

* Answer: Canvas dragging only moves objects inside their current parent; you must set Inside to the Container

<!-- Speaker note: In App Builder, dragging on the canvas always stays inside the object's current parent so nothing vanishes inside a clipped box. Use Properties › Inside (or + Add object inside) to move an object into or out of a Container or Tabs panel. What this step is for: Explicit nesting via Properties › Inside prevents clipped containers from swallowing or losing dragged objects. -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 21px; }</style>

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Make it yours: add a third tab

Add a third tab called **Goal** to `StudyTabs` (so its Tabs list reads `Notes, Progress, Goal`), and place a Text object inside the **Goal** tab (for example *"Aim for 30 minutes today."*).

Then try adding a **Container** or **Tabs** panel to one of your own apps.

[Open this step](https://tutorials.learningwaypoints.com/code/apps-features/containers-tabs/?full=step-5#step-5)

<!-- Speaker note: What this step is for: Extending a Tabs object by one tab and one child tests the pattern without any scaffolding. Hints, in order: Add `, Goal` to StudyTabs's Tabs property. / Add a Text object (or use + Add object inside on StudyTabs) and set its Tab to Goal. / Run the app and switch across all three tabs to check each panel shows only its own objects. For students who need more support: Remind students that 💡 Hint has the exact property names and a direct link to the Blocks guide. For early finishers: Add a Column Container inside the Progress tab holding TotalText and a progress bar Box. The hard part, on purpose: Students expect dragging a button over a Container to nest it. Point out that Properties › Inside (or + Add object inside) is deliberate so dragged objects never get lost inside clipped boxes. When students get stuck: Button sits on top of ActionBar but doesn't line up. Ask: In Properties, what does Inside say for that button? Fix: Set Inside to ActionBar (dragging stays in the current parent). / NoteInput shows on both tabs. Ask: Is NoteInput inside StudyTabs, and which Tab is picked? Fix: Set Inside to StudyTabs and Tab to Notes. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Exit ticket

**When is a Tabs object better than adding a second screen?**

* When you want users to switch views without resetting what they have typed or chosen on the first view.

<!-- Speaker note: Students answer on paper or a mini whiteboard before the reveal. Anyone who cannot answer needs the main idea again next lesson. Where this leads: Pick any other feature module your app needs, such as Themes and dropdowns or Dialogs and toast. -->
