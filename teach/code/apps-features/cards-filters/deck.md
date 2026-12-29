---
marp: true
theme: default
html: true
---

# Cards and live filters

App features · Data views and filtering

<!-- Speaker note: A short, self-contained build (no videos) showing how to display a Table as visual Cards with colour tags, total a column with sum(), and filter what is shown without deleting rows. About 20 minutes (Try 3 min · Goal 1 5 min · Goal 2 7 min · Check & Make 5 min). -->

---

## Today

- I can display a Table as visual Cards with title, body and colour fields.
- I can filter what a Cards view shows without changing the stored table.
- I can total a numeric table column with sum().

<!-- Speaker note: Before class: Assumes students know what a Table is (from Data apps › One table instead). Core Digital Technologies skill (T23): keeping stored data separate from what is shown on screen. Teacher: Show the live snacks table in the sidebar while filtering to prove all 4 rows remain untouched. Teacher: Point out that setting a filter's value to "" clears that filter. -->

---

## Why it matters

> Tables are great for storing data, but users prefer browsing Cards — and filtering the view lets them search without losing a single row.

<!-- Speaker note: **No videos this time.** Build in **Blocks** or **Text** view — each goal ticks as soon as your app has it. Assumes tables from [Data apps](../../data-apps/). -->

---

## Try the finished feature

This is the finished **Snack finder** app. Pick **Fruit**, **Savoury**, and **All** in the Dropdown. Notice that the cards narrow down, the colour stripe matches each snack's kind, and the **snacks** table in the sidebar still holds all 4 rows.

To see full apps using Cards and live filters, open **Kanban Task Board** or **Recipe Box & Catalogue** in App Builder's **Create › Templates** gallery.

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps-features/cards-filters/?full=step-2#step-2](https://tutorials.learningwaypoints.com/code/apps-features/cards-filters/?full=step-2#step-2)

<!-- Speaker note: The `snacks` table is already filled with 4 snacks (`name`, `kind`, `cost`, `colour`). 1. Add a **Cards** object (from **Data**) and rename it `SnackCards`. 2. Set its **Shows** property to `snacks`. 3. Set **Title field** to `name`, **Body field** to `kind`, and **Colour field** to `colour` so each card gets its green or orange accent automatically. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps-features/cards-filters/?full=step-3#step-3](https://tutorials.learningwaypoints.com/code/apps-features/cards-filters/?full=step-3#step-3)

<!-- Speaker note: 1. **On start of screen:** set `total` to `sum(snacks, "cost")` and show it in `SummaryText` (e.g. `Total menu cost: $10`). 2. **When `KindPicker` choice changes:** - If `KindPicker.value` equals `"All"`, clear the filter on `SnackCards` (`Filter SnackCards where "kind" = ""`). - Otherwise (**Else**), filter `SnackCards` where `"kind"` `=` `KindPicker.value`. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Check: what happens to the snacks table when you filter?

**The user picks "Fruit" in KindPicker so only 2 cards appear. How many rows are in the snacks table now?**

- 0 rows: Cards moves rows out of the table while it is drawing them
- 6 rows: Filter copies the matching rows onto the end of the same table
- 2 rows: Filter deletes the Savoury rows until the user restarts the app
- Still 4 rows: Filter only changes what SnackCards displays, not the stored table

* Answer: Still 4 rows: Filter only changes what SnackCards displays, not the stored table

<!-- Speaker note: Filter view only filters what that visual object shows. The underlying snacks table keeps all 4 rows, so switching to Savoury or All works straight away. What this step is for: Distinguishing a view filter from mutating stored data is a core data-app misconception (see filter-the-store in Data apps). -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 21px; }</style>

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Make it yours: add a price-range filter button

Add a button (such as **Under $3**) that filters `SnackCards` to snacks with `"cost"` `≤` `2`. Try picking **Fruit** and then clicking your button to see both filters combine!

[Open this step](https://tutorials.learningwaypoints.com/code/apps-features/cards-filters/?full=step-5#step-5)

<!-- Speaker note: What this step is for: Range operators (<=, >=) on Filter view let students stack numeric filters alongside category filters. Hints, in order: Add a Button on the Design tab (for example `CheapButton`, text "Under $3"). / When it is clicked, use `Filter SnackCards where "cost" ≤ 2`. / Because each filter is kept separately, clicking Under $3 while Fruit is picked shows only Fruit snacks costing $2 or less. For students who need more support: Point students to 💡 Hint and the Blocks guide for Filter view syntax. For early finishers: Add a Show all button that clears both the kind and cost filters (Filter SnackCards where "" = ""), or show the clicked snack's price when a card is clicked using SnackCards.clickedItem.cost. The hard part, on purpose: Students who learnt manual For-each filtering in Data apps sometimes wonder why Filter view exists — explain that Data apps taught the algorithm underneath, and Filter view is the fast built-in tool for real projects. When students get stuck: Filter complains there is no variable called kind. Ask: Is kind a variable, or the name of a column in the table? Fix: Put field names in quotes: "kind". / Cards appear blank. Ask: Which fields did you set in Title field and Body field? Fix: Match the exact column names: name, kind, colour. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Exit ticket

**Why does clearing a Filter view bring the hidden cards back immediately?**

* Because Filter view only hides non-matching rows in the display; the underlying Table still holds every row.

<!-- Speaker note: Students answer on paper or a mini whiteboard before the reveal. Anyone who cannot answer needs the main idea again next lesson. Where this leads: Pairs with Live charts (Charts also respect Filter view) or Dialogs and toast. -->
