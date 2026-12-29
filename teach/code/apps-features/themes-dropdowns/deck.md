---
marp: true
theme: default
html: true
---

# Themes and dropdowns

App features · Layout and polish

<!-- Speaker note: A short, self-contained build (no videos) on giving an app a consistent look with a Project Theme and collecting clean choices with a Dropdown. About 15 minutes (Try 2 min · Goal 1 4 min · Goal 2 4 min · Check & Make 5 min). -->

---

## Today

- I can style an app consistently with a Project Theme.
- I can use a Dropdown to collect clean choices and respond when the choice changes.

<!-- Speaker note: Before class: Works straight after the first two lessons of App Builder apps (Level 2, no videos). Core Digital Technologies skill (T23): designing user inputs that prevent errors before they happen. Teacher: Compare this Dark theme switch with the manual dark-mode events in the chores checklist — Project Themes style every control at once. -->

---

## Why it matters

> Typing into a text box invites typos. A Dropdown gives clean choices, and a Theme gives the whole app a consistent look in seconds.

<!-- Speaker note: **No videos this time.** Build in **Blocks** or **Text** view — each goal ticks as soon as your app has it. Assumes [App Builder apps](../../apps/). -->

---

## Try the finished feature

This is the finished **Club sign-up** app in Dark theme. Pick a club from the **Dropdown** and watch the status text update immediately.

To see full apps using Themes and Dropdowns, open **Budget & Expense Tracker** or **Checklist & Habit Tracker** in App Builder's **Create › Templates** gallery.

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps-features/themes-dropdowns/?full=step-2#step-2](https://tutorials.learningwaypoints.com/code/apps-features/themes-dropdowns/?full=step-2#step-2)

<!-- Speaker note: 1. In the **Design** sidebar under **App settings**, change the **Theme** to **Dark** (you can also try Warm or High contrast later). 2. Add a **Dropdown** (from **Choices**), rename it `ClubPicker`, and set its **Options** to `Chess, Robotics, Choir`. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps-features/themes-dropdowns/?full=step-3#step-3](https://tutorials.learningwaypoints.com/code/apps-features/themes-dropdowns/?full=step-3#step-3)

<!-- Speaker note: When the user picks a club from `ClubPicker`, update `StatusText` to show their choice, such as `Selected: Robotics`. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Check: why use a Dropdown instead of a Text input?

**Your app checks whether the user picked "Robotics". Why is a Dropdown more reliable than a Text input here?**

- Dropdowns automatically save the user's pick between visits without turning on Remember
- A Text input only accepts numbers and throws an error when the user types letters
- The user can only pick from the exact options you listed, avoiding typos and extra spaces
- A Text input cannot be read inside an event condition or compared with quotes

* Answer: The user can only pick from the exact options you listed, avoiding typos and extra spaces

<!-- Speaker note: A Dropdown guarantees the value matches one of your exact options, so later conditions and filters never break on a misspelling or stray space. What this step is for: Restricting user input to a known set of options prevents spelling mismatches in conditions and filters. -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 21px; }</style>

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Make it yours: wire up the Reset button

Make **Reset** set `ClubPicker` back to `"Chess"` and update `StatusText` to match.

*Tip for your own data apps:* At Level 3–4, a Dropdown's **Shows** setting can read its choices straight from a **List** or a **Table** column, so you don't have to keep the same list updated in two places.

[Open this step](https://tutorials.learningwaypoints.com/code/apps-features/themes-dropdowns/?full=step-5#step-5)

<!-- Speaker note: What this step is for: Set choice lets events reset or change a Dropdown programmatically, keeping UI and state aligned. Hints, in order: Add a `ResetButton is clicked` event. / Use `Set ClubPicker choice to "Chess"` (under ClubPicker's actions) and also update `StatusText`. / Note that setting a Dropdown's choice from an event does not fire `choice changes`, so update `StatusText` in the same event. For students who need more support: Point students to 💡 Hint for exact action names and the Blocks guide link. For early finishers: Bind ClubPicker to a List variable of clubs at Level 3 so a new club added to the list appears in the Dropdown automatically. The hard part, on purpose: Students sometimes look for Theme on the screen background instead of App settings, or expect Set choice to trigger 'choice changes' automatically. When students get stuck: StatusText shows the literal words ClubPicker.value. Ask: What brackets tell App Builder to plug in a value inside quotes? Fix: Wrap it in curly brackets: "Selected: {ClubPicker.value}". / Reset changes the dropdown but StatusText stays on the old club. Ask: Does changing a dropdown from an event fire 'choice changes'? Fix: No — set StatusText in the ResetButton event too. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Exit ticket

**Why does setting a Dropdown's choice from an event not update StatusText automatically?**

* Set choice changes the control's value without firing the user 'choice changes' trigger, so the Reset event updates StatusText itself.

<!-- Speaker note: Students answer on paper or a mini whiteboard before the reveal. Anyone who cannot answer needs the main idea again next lesson. Where this leads: Pairs well with Cards and live filters (using a Dropdown to filter a Table). -->
