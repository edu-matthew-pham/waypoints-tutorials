---
order: 3
unit: views
title: "Cards and live filters"
summary: "Show a table as visual Cards with colour tags, filter what is shown without deleting rows, and total a column with sum()."
language: maths
shape: build
hook: "Tables are great for storing data, but users prefer browsing Cards — and filtering the view lets them search without losing a single row."
---
**No videos this time.** Build in **Blocks** or **Text** view — each goal ticks as soon as your app has it. Assumes tables from [Data apps](../../data-apps/).

## Try the finished feature

```step
stage: info
insight: "Seeing Cards update instantly when a Dropdown changes shows the separation between stored data (snacks table) and filtered display (SnackCards)."
try: { playground: appbuilder, starter: "app.json#done", tab: run, level: 4, height: 560 }
check: { type: reflect, text: "I switched the Dropdown between Fruit, Savoury and All, and saw the Cards filter while the snacks table kept all 4 rows." }
```

This is the finished **Snack finder** app. Pick **Fruit**, **Savoury**, and **All** in the Dropdown. Notice that the cards narrow down, the colour stripe matches each snack's kind, and the **snacks** table in the sidebar still holds all 4 rows.

To see full apps using Cards and live filters, open **Kanban Task Board** or **Recipe Box & Catalogue** in App Builder's **Create › Templates** gallery.

## Goal 1: show the snacks table as Cards

```step
stage: run
insight: "A Cards (Repeater) object binds directly to a table and stamps one card per row using chosen fields."
try: { playground: appbuilder, starter: "app.json#start", keep: build, level: 4, height: 640 }
guide: open
check:
  type: code
  text: "A Cards object called SnackCards showing the snacks table."
  rules: { contains: ["object SnackCards (cards)", "shows snacks"] }
hint:
  - "On the Design tab, add a **Cards** object (from the Data category) and rename it `SnackCards`."
  - "In Properties, set **Shows** to `snacks`, **Title field** to `name`, **Body field** to `kind`, and **Colour field** to `colour`."
  - "Resize `SnackCards` so all four snack cards have room to display cleanly."
```

The `snacks` table is already filled with 4 snacks (`name`, `kind`, `cost`, `colour`).

1. Add a **Cards** object (from **Data**) and rename it `SnackCards`.
2. Set its **Shows** property to `snacks`.
3. Set **Title field** to `name`, **Body field** to `kind`, and **Colour field** to `colour` so each card gets its green or orange accent automatically.

## Goal 2: total the menu and filter the view

```step
appPicture: [{ choose: [KindPicker, Fruit] }]
stage: run
insight: "Filter view narrows what a Cards/Table/List displays without mutating the underlying table; sum() replaces a manual For-each total."
try: { playground: appbuilder, starter: "app.json#sol-step-2", keep: build, level: 4, height: 640 }
guide: open
check:
  type: code
  text: "On start of screen totals snacks cost with sum(); changing KindPicker filters SnackCards by kind (or clears the filter for \"All\")."
  rules: { event: [["when On start of screen", "sum(snacks", "Set SummaryText text to"], ["when KindPicker choice changes", "Filter SnackCards where", "\"kind\""]] }
hint:
  - "For the total: `On start of screen` → set `total` to `sum(snacks, \"cost\")` and set `SummaryText` to `\"Total menu cost: ${total}\"`."
  - "For the filter: `KindPicker choice changes`, with a sub-event checking `KindPicker.value = \"All\"` (filter where `\"kind\"` `=` `\"\"` to clear) and an `Else` filtering where `\"kind\"` `=` `KindPicker.value`."
  - "Look for **Filter SnackCards where …** under `SnackCards`'s actions. Passing `\"\"` as the value clears that field's filter."
```

1. **On start of screen:** set `total` to `sum(snacks, "cost")` and show it in `SummaryText` (e.g. `Total menu cost: $10`).
2. **When `KindPicker` choice changes:**
   - If `KindPicker.value` equals `"All"`, clear the filter on `SnackCards` (`Filter SnackCards where "kind" = ""`).
   - Otherwise (**Else**), filter `SnackCards` where `"kind"` `=` `KindPicker.value`.

## Check: what happens to the snacks table when you filter?

```step
stage: investigate
insight: "Distinguishing a view filter from mutating stored data is a core data-app misconception (see filter-the-store in Data apps)."
check:
  type: question
  q: "The user picks \"Fruit\" in KindPicker so only 2 cards appear. How many rows are in the snacks table now?"
  options:
    - "Still 4 rows: Filter only changes what SnackCards displays, not the stored table"
    - "2 rows: Filter deletes the Savoury rows until the user restarts the app"
    - "0 rows: Cards moves rows out of the table while it is drawing them"
    - "6 rows: Filter copies the matching rows onto the end of the same table"
  answer: 0
  feedback: [null, "If it deleted rows, switching back to All could never bring Savoury snacks back.", "Cards only reads from the table; it never empties it.", "Filter view does not duplicate rows into the table."]
  explain: "Filter view only filters what that visual object shows. The underlying snacks table keeps all 4 rows, so switching to Savoury or All works straight away."
```

## Make it yours: add a price-range filter button

```step
appPicture: [{ click: CheapButton }]
stage: make
insight: "Range operators (<=, >=) on Filter view let students stack numeric filters alongside category filters."
try: { playground: appbuilder, starter: "app.json#sol-step-3", keep: build, level: 4, height: 600 }
guide: open
check:
  type: code
  text: "A button that filters SnackCards to snacks costing 2 or less."
  rules: { event: [["is clicked", "Filter SnackCards where \"cost\" ≤ 2"]] }
hint:
  - "Add a Button on the Design tab (for example `CheapButton`, text \"Under $3\")."
  - "When it is clicked, use `Filter SnackCards where \"cost\" ≤ 2`."
  - "Because each filter is kept separately, clicking Under $3 while Fruit is picked shows only Fruit snacks costing $2 or less."
```

Add a button (such as **Under $3**) that filters `SnackCards` to snacks with `"cost"` `≤` `2`. Try picking **Fruit** and then clicking your button to see both filters combine!
