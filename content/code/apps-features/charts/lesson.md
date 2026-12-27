---
order: 8
unit: extensions
title: "Live charts"
summary: "Connect a chart to a table and watch it update when you add a reading."
language: maths
shape: build
---
How could you see which day had the most rain without reading every number in a table? You'll turn four made-up rainfall readings into a chart. You'll need to know how a table stores rows and fields.

## Try the finished feature

```step
stage: info
try: { playground: appbuilder, starter: "app.json#done", tab: run, level: 4, height: 560 }
check: { type: reflect, text: "I added Friday and saw its bar appear." }
```

Click **Add day** with **Fri** and **9** in the boxes. Find the new bar and compare it with Thursday’s bar. Try another day with more than 15 mm.

## Show the rainfall as bars

```step
stage: run
try: { playground: appbuilder, starter: "app.json#start", keep: build, level: 4, height: 640 }
guide: open
check:
  type: code
  text: "RainChart shows the rainfall table as a bar chart."
  rules: {"contains": ["extension charts", "object RainChart (chart) text \"\" shows rainfall chart bar"]}
hint:
  - "Which column names the bars? Which column tells you their height?"
  - "Turn on Charts under Options › Extensions, then look for Chart in the Data category."
  - "In RainChart’s properties, start with Shows. The two field pickers use columns from the selected table."
```

Open **Options › Extensions** and turn on **Charts**. Add a **Chart** from **Data**, name it `RainChart` and set **Shows** to `rainfall`. Choose a bar chart. Choose `day` for **Label field** and `mm` for **Value field** so each day gets a bar as tall as its rainfall. Run the app and look for Thursday’s 15 mm bar.

## Add a reading from the text boxes

```step
appPicture: [{ type: [DayInput, Sat] }, { type: [MmInput, "12"] }, { click: AddButton }]
stage: run
try: { playground: appbuilder, starter: "app.json#sol-step-2", keep: build, level: 4, height: 640 }
guide: open
check:
  type: code
  text: "AddButton adds the typed day and a numeric rainfall reading to rainfall."
  rules: {"event": [["when AddButton is clicked", "Add a row to table rainfall", "day = DayInput.text", "mm = float(MmInput.text)"]]}
hint:
  - "The chart already reads the table. Which action adds a new reading to that table?"
  - "Use Add a row to table rainfall when AddButton is clicked. Read each box through its .text property."
  - "Use float(…) around the rainfall input to keep decimal readings. Leave the day as text."
```

When `AddButton` is clicked, add a row to `rainfall`. Set `day` to `DayInput.text` and `mm` to `float(MmInput.text)`. The rainfall box holds text even when it looks like a number. `float(...)` converts it and keeps decimals. Try **Fri** and **9.5** and check that the new bar sits between Wednesday and Tuesday.

```test
Test: Add puts the day and a number in rainfall
- Type "Sat" in DayInput
- Type "12" in MmInput
- Click AddButton
Expect:
- count(rainfall) == 5
- rainfall[4].day == "Sat"
- rainfall[4].mm == 12
```

## Check the flow of data

```step
stage: investigate
check:
  type: question
  q: "Where does the chart get the 9.5 for its new bar?"
  options:
    - "From the text box as soon as the user types"
    - "From the new row after the event adds it"
    - "From the old row when the chart starts"
  answer: 1
  feedback: ["Typing alone leaves the rainfall table unchanged.", null, "The chart reads the current rows, including the one just added."]
  explain: "The event reads the boxes and adds a row. The chart draws its bars from the table."
```

## Make it yours with a line chart

```step
stage: make
try: { playground: appbuilder, starter: "app.json#sol-step-3", keep: build, level: 4, height: 640 }
guide: open
check:
  type: code
  text: "RainChart shows rainfall as a line chart."
  rules: {"contains": ["object RainChart (chart) text \"\" shows rainfall chart line"]}
hint:
  - "Keep the rainfall table as your source."
  - "Look for the chart type in RainChart’s properties."
  - "Run it again with the same fields and compare the two displays."
```

Change the chart type to **Line**. Keep the same data and field choices. Look at the change from Wednesday to Thursday. Which chart makes that rise easier to see?
