---
marp: true
theme: default
html: true
---

# Dialogs and toast

App features · Feedback and cleaner logic

<!-- Speaker note: A short, self-contained build (no videos) on using Prompt (Ask input), Confirm (Ask confirm), matching dialog tags, and brief Toast messages. About 15 minutes (Try 2 min · Goal 1 5 min · Goal 2 4 min · Check & Make 4 min). -->

---

## Today

- I can open Prompt and Confirm dialogs and run actions when the user clicks OK.
- I can flash brief Toast messages without interrupting what the user is doing.

<!-- Speaker note: Before class: Useful for any app with Reset, Delete, or quick-add actions (Level 3, no videos). Core Digital Technologies skill (T23): waiting for user confirmation before carrying out actions that erase data. Teacher: Have students test clicking Cancel on Clear all to prove the destructive action only lives inside the confirmed event. -->

---

## Why it matters

> One accidental click on Clear all shouldn't wipe a student's work. Confirm dialogs ask first, Prompt dialogs grab quick input without extra text boxes, and Toasts confirm what happened.

<!-- Speaker note: **No videos this time.** Build in **Blocks** or **Text** view — each goal ticks as soon as your app has it. Assumes [App Builder apps](../../apps/). -->

---

## Try the finished feature

This is the finished **Quick notes** app. Click **Add note** to type into a Prompt dialog, then click **Clear all** — try **Cancel** first (your notes stay safe), then **OK** (notes clear and a Toast banner flashes at the bottom).

To see full apps using Dialogs and Toasts, open **Maker Lab & Gear Loan Tracker** or **Checklist & Habit Tracker** in App Builder's **Create › Templates** gallery.

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps-features/dialogs-toast/?full=step-2#step-2](https://tutorials.learningwaypoints.com/code/apps-features/dialogs-toast/?full=step-2#step-2)

<!-- Speaker note: Instead of putting a Text input permanently on the screen, use a **Prompt** dialog when **Add note** is clicked: 1. When `AddButton` is clicked, **Ask input** `"New note:"` as `"add"`. 2. Add a second event: when **Dialog `"add"` is confirmed**, add `Dialog.value` to the end of `notes` and **Show toast** `"Note added"`. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps-features/dialogs-toast/?full=step-3#step-3](https://tutorials.learningwaypoints.com/code/apps-features/dialogs-toast/?full=step-3#step-3)

<!-- Speaker note: Make **Clear all** ask for confirmation first: 1. When `ClearButton` is clicked, **Ask confirm** `"Delete every note?"` as `"clear"`. 2. When **Dialog `"clear"` is confirmed**, **Clear list** `notes` and **Show toast** `"All notes cleared"`. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Check: why do dialogs need a tag?

**Your app opens a confirm dialog tagged "clear", but the confirmed event listens for "delete". What happens when the user clicks OK?**

- The app clears the list anyway because ClearButton was the last button clicked
- Nothing runs, because the confirmed event only fires when its tag matches "clear"
- App Builder renames the dialog tag automatically to match the first event
- Both "add" and "delete" events run at the same time as soon as OK is clicked

* Answer: Nothing runs, because the confirmed event only fires when its tag matches "clear"

<!-- Speaker note: An app can have many dialogs. The tag (like "add" or "clear") connects each Ask action to its matching Dialog confirmed event, so both must use the exact same spelling. What this step is for: Tags route the single Dialog-confirmed trigger to the right action when an app has more than one dialog. -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 21px; }</style>

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Make it yours: ignore blank notes

In your `Dialog "add" is confirmed` event, add a sub-event checking `Dialog.value ≠ ""` before adding to `notes`, with an **Else** that shows a toast like `"Nothing typed"`.

Then try adding a **Confirm** dialog to any delete or reset button in one of your own apps.

<!-- Speaker note: What this step is for: Guarding Dialog.value != "" prevents empty items from cluttering the list when the user presses OK without typing. For students who need more support: Point students to 💡 Hint and the Blocks guide for Dialog.value and tag syntax. For early finishers: Use a Prompt dialog to let the user rename the app's title or add a tag to a note. The hard part, on purpose: Students sometimes put Clear list right after Ask confirm in the same button-click event. Ask what happens before the user even clicks Cancel. When students get stuck: Notes disappear even when clicking Cancel. Ask: Which event is Clear list inside? Fix: Move Clear list out of ClearButton is clicked and into Dialog "clear" is confirmed. / Clicking OK does nothing. Ask: Do the tag in Ask confirm and the tag in Dialog ... is confirmed match letter for letter? Fix: Match both tags exactly (including quotes), e.g. "clear". -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Exit ticket

**Why shouldn't Clear list go straight after Ask confirm in the ClearButton clicked event?**

* Actions in the click event run immediately without waiting for the user, so the list would clear even if they clicked Cancel.

<!-- Speaker note: Students answer on paper or a mini whiteboard before the reveal. Anyone who cannot answer needs the main idea again next lesson. Where this leads: Pairs well with Cards and live filters or any Data apps project. -->
