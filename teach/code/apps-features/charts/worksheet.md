---
title: "Live charts"
subtitle: "App features · Extensions · Lesson 8"
---

# Live charts

**Name:** {{field-24}} **Date:** {{field-15}} **Class:** {{field-15}}

> **Key question:** Connect a chart to a table and watch it update when you add a reading.


:::teacher-note

**In one sentence:** Connect a chart to a table and watch it update when you add a reading.

**Students should be able to say:** I can show table data as a chart. I can add a reading and check that the chart updates.

**Width:** the unmarked parts are the floor every student does (predict, run, investigate and make). Typical adds the modify practice; wider adds the real-world contexts. They add contexts, not difficulty. Students work in the online tutorial alongside this sheet.

:::


## Try the finished feature

Click **Add day** with **Fri** and **9** in the boxes. Find the new bar and compare it with Thursday’s bar. Try another day with more than 15 mm.

## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Check the flow of data


:::keep-together

**Where does the chart get the 9.5 for its new bar?**

☐ From the new row after the event adds it

☐ From the text box as soon as the user types

☐ From the old row when the chart starts

:::


:::teacher-note

**Answer:** From the new row after the event adds it

The event reads the boxes and adds a row. The chart draws its bars from the table.

:::


## Make it yours with a line chart

Change the chart type to **Line**. Keep the same data and field choices. Look at the change from Wednesday to Thursday. Which chart makes that rise easier to see?

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

:::teacher-note

**One possible answer.** Other correct answers are fine; check that each one does what the task asks.

```maths
{
  "version": 2,
  "name": "Rainfall Tracker",
  "device": "web",
  "features": {
    "level": 4
  },
  "variables": [
    {
      "name": "rainfall",
      "table": {
        "fields": [
          {
            "name": "day",
            "type": "text"
          },
          {
            "name": "mm",
            "type": "number"
          }
        ]
      },
      "value": [
        {
          "day": "Mon",
          "mm": 4
        },
        {
          "day": "Tue",
          "mm": 12
        },
        {
          "day": "Wed",
          "mm": 7
        },
        {
          "day": "Thu",
          "mm": 15
        }
      ]
    }
  ],
  "screens": [
    {
      "id": "sd2y0em",
      "name": "Home",
      "objects": [
        {
          "name": "Title",
          "kind": "text",
          "instanceVars": [],
          "instances": [
            {
              "id": "irrk8u2",
              "text": "Rainfall tracker",
              "visible": true,
              "vars": {},
              "color": "",
              "x": 20,
              "y": 14,
              "w": 320,
              "h": 34
            }
          ]
        },
        {
          "name": "DayInput",
          "kind": "input",
          "instanceVars": [],
          "instances": [
            {
              "id": "im5a7td",
              "text": "Fri",
              "visible": true,
              "vars": {},
              "x": 20,
              "y": 58,
              "w": 120,
              "h": 40
            }
          ]
        },
        {
          "name": "MmInput",
          "kind": "input",
          "instanceVars": [],
          "instances": [
            {
              "id": "id9l43u",
              "text": "9",
              "visible": true,
              "vars": {},
              "x": 150,
              "y": 58,
              "w": 100,
              "h": 40
            }
          ]
        },
        {
          "name": "AddButton",
          "kind": "button",
          "instanceVars": [],
          "instances": [
            {
              "id": "i9u4eja",
              "text": "Add day",
              "visible": true,
              "vars": {},
              "color": "",
              "x": 260,
              "y": 58,
              "w": 120,
              "h": 40
            }
          ]
        },
        {
          "name": "RainChart",
          "kind": "chart",
          "instanceVars": [],
          "instances": [
            {
              "id": "ibnejb8",
              "text": "",
              "visible": true,
              "vars": {},
              "source": "rainfall",
              "chartType": "line",
              "xField": "day",
              "yField": "mm",
              "x": 20,
              "y": 114,
              "w": 420,
              "h": 260
            }
          ]
        }
      ],
      "events": [
        {
          "id": "eby5umt",
          "else": false,
          "conds": [
            {
              "type": "onClicked",
              "target": "AddButton"
            }
          ],
          "actions": [
            {
              "type": "tableAdd",
              "table": "rainfall",
              "values": {
                "day": "DayInput.text",
                "mm": "float(MmInput.text)"
              }
            }
          ],
          "children": []
        }
      ]
    }
  ],
  "allScreens": {
    "events": []
  },
  "functions": [],
  "assets": [],
  "sounds": [],
  "extensions": [
    "charts"
  ]
}
```

:::


## Exit ticket

:::keep-together

**What needs to change for another bar to appear?**

{{lines-3}}

:::


:::teacher-note

**Answer:** The app needs to add another row to rainfall.

:::

