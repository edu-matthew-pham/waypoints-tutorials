---
marp: true
theme: default
html: true
---

# Live charts

App features · Extensions

<!-- Speaker note: Connect a chart to a table and watch it update when you add a reading. About 20 minutes. -->

---

## Today

- I can show table data as a chart.
- I can add a reading and check that the chart updates.

<!-- Speaker note: Before class: Students need table rows and fields. The readings are made up. The core skill is tracing data from input to storage to output. Teacher: Start by comparing two bars against their two rows. Teacher: The automatic check can see the chart type and source. Check the X and Y fields by running the app. -->

---

## Try the finished feature

Click **Add day** with **Fri** and **9** in the boxes. Find the new bar and compare it with Thursday’s bar. Try another day with more than 15 mm.

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps-features/charts/?full=step-2#step-2](https://tutorials.learningwaypoints.com/code/apps-features/charts/?full=step-2#step-2)

<!-- Speaker note: Open **Options › Extensions** and turn on **Charts**. Add a **Chart** from **Data**, name it `RainChart` and set **Shows** to `rainfall`. Choose a bar chart. Choose `day` for **Label field** and `mm` for **Value field** so each day gets a bar as tall as its rainfall. Run the app and look for Thursday’s 15 mm bar. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps-features/charts/?full=step-3#step-3](https://tutorials.learningwaypoints.com/code/apps-features/charts/?full=step-3#step-3)

<!-- Speaker note: When `AddButton` is clicked, add a row to `rainfall`. Set `day` to `DayInput.text` and `mm` to `float(MmInput.text)`. The rainfall box holds text even when it looks like a number. `float(...)` converts it and keeps decimals. Try **Fri** and **9.5** and check that the new bar sits between Wednesday and Tuesday. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Check the flow of data

**Where does the chart get the 9.5 for its new bar?**

- From the new row after the event adds it
- From the text box as soon as the user types
- From the old row when the chart starts

* Answer: From the new row after the event adds it

<!-- Speaker note: The event reads the boxes and adds a row. The chart draws its bars from the table. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Make it yours with a line chart

Change the chart type to **Line**. Keep the same data and field choices. Look at the change from Wednesday to Thursday. Which chart makes that rise easier to see?

[Open this step](https://tutorials.learningwaypoints.com/code/apps-features/charts/?full=step-5#step-5)

<!-- Speaker note: Hints, in order: Keep the rainfall table as your source. / Look for the chart type in RainChart’s properties. / Run it again with the same fields and compare the two displays. For students who need more support: Open the rainfall table and match Thursday’s row to its bar before adding a new row. For early finishers: Compare a bar and line chart after adding a new row. Discuss when joining the points helps. The hard part, on purpose: Students sometimes try to update the chart in the button event. Ask them to point to the one place that stores the readings. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Exit ticket

**What needs to change for another bar to appear?**

* The app needs to add another row to rainfall.

<!-- Speaker note: Students answer on paper or a mini whiteboard before the reveal. Anyone who cannot answer needs the main idea again next lesson. -->
