---
title: "Cards and live filters"
subtitle: "App features · Data views and filtering · Lesson 3"
---

# Cards and live filters

**Name:** {{field-24}} **Date:** {{field-15}} **Class:** {{field-15}}

> **Key question:** Tables are great for storing data, but users prefer browsing Cards — and filtering the view lets them search without losing a single row.


:::teacher-note

**In one sentence:** A short, self-contained build (no videos) showing how to display a Table as visual Cards with colour tags, total a column with sum(), and filter what is shown without deleting rows.

**Students should be able to say:** I can display a Table as visual Cards with title, body and colour fields. I can filter what a Cards view shows without changing the stored table. I can total a numeric table column with sum().

**Width:** the unmarked parts are the floor every student does (predict, run, investigate and make). Typical adds the modify practice; wider adds the real-world contexts. They add contexts, not difficulty. Students work in the online tutorial alongside this sheet.

:::


## Try the finished feature

This is the finished **Snack finder** app. Pick **Fruit**, **Savoury**, and **All** in the Dropdown. Notice that the cards narrow down, the colour stripe matches each snack's kind, and the **snacks** table in the sidebar still holds all 4 rows.

To see full apps using Cards and live filters, open **Kanban Task Board** or **Recipe Box & Catalogue** in App Builder's **Create › Templates** gallery.

## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Check: what happens to the snacks table when you filter?


:::keep-together

**The user picks "Fruit" in KindPicker so only 2 cards appear. How many rows are in the snacks table now?**

☐ 0 rows: Cards moves rows out of the table while it is drawing them

☐ 6 rows: Filter copies the matching rows onto the end of the same table

☐ 2 rows: Filter deletes the Savoury rows until the user restarts the app

☐ Still 4 rows: Filter only changes what SnackCards displays, not the stored table

:::


:::teacher-note

**Answer:** Still 4 rows: Filter only changes what SnackCards displays, not the stored table

Filter view only filters what that visual object shows. The underlying snacks table keeps all 4 rows, so switching to Savoury or All works straight away.

:::


## Make it yours: add a price-range filter button

Add a button (such as **Under $3**) that filters `SnackCards` to snacks with `"cost"` `≤` `2`. Try picking **Fruit** and then clicking your button to see both filters combine!

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

:::teacher-note

**One possible answer.** Other correct answers are fine; check that each one does what the task asks.

```maths
{
  "version": 2,
  "name": "Snack Finder",
  "device": "web",
  "features": {
    "level": 4
  },
  "variables": [
    {
      "name": "total",
      "value": 0
    },
    {
      "name": "snacks",
      "table": {
        "fields": [
          {
            "name": "name",
            "type": "text"
          },
          {
            "name": "kind",
            "type": "text"
          },
          {
            "name": "cost",
            "type": "number"
          },
          {
            "name": "colour",
            "type": "text"
          }
        ]
      },
      "value": [
        {
          "name": "Apple",
          "kind": "Fruit",
          "cost": 2,
          "colour": "#2e8b57"
        },
        {
          "name": "Pretzels",
          "kind": "Savoury",
          "cost": 3,
          "colour": "#d9822b"
        },
        {
          "name": "Banana",
          "kind": "Fruit",
          "cost": 1,
          "colour": "#2e8b57"
        },
        {
          "name": "Popcorn",
          "kind": "Savoury",
          "cost": 4,
          "colour": "#d9822b"
        }
      ]
    }
  ],
  "screens": [
    {
      "id": "sx361fo",
      "name": "Home",
      "objects": [
        {
          "name": "Title",
          "kind": "text",
          "instanceVars": [],
          "instances": [
            {
              "id": "ipi2se0",
              "text": "Snack finder",
              "visible": true,
              "vars": {},
              "color": "",
              "x": 20,
              "y": 14,
              "w": 300,
              "h": 34
            }
          ]
        },
        {
          "name": "KindPicker",
          "kind": "dropdown",
          "instanceVars": [],
          "instances": [
            {
              "id": "i8bm4u1",
              "text": "",
              "visible": true,
              "vars": {},
              "options": "All, Fruit, Savoury",
              "value": "Option 1",
              "source": "",
              "field": "",
              "x": 20,
              "y": 56,
              "w": 180,
              "h": 40
            }
          ]
        },
        {
          "name": "CheapButton",
          "kind": "button",
          "instanceVars": [],
          "instances": [
            {
              "id": "i2003cj",
              "text": "Under $3",
              "visible": true,
              "vars": {},
              "color": "",
              "x": 215,
              "y": 56,
              "w": 120,
              "h": 40
            }
          ]
        },
        {
          "name": "SummaryText",
          "kind": "text",
          "instanceVars": [],
          "instances": [
            {
              "id": "i9tctsr",
              "text": "Total menu cost: $0",
              "visible": true,
              "vars": {},
              "color": "",
              "x": 20,
              "y": 404,
              "w": 300,
              "h": 34
            }
          ]
        },
        {
          "name": "SnackCards",
          "kind": "repeater",
          "instanceVars": [],
          "instances": [
            {
              "id": "ihfyfjm",
              "text": "",
              "visible": true,
              "vars": {},
              "source": "snacks",
              "titleField": "name",
              "bodyField": "kind",
              "pictureField": "",
              "colourField": "colour",
              "layout": "grid",
              "cols": 2,
              "x": 20,
              "y": 112,
              "w": 440,
              "h": 280
            }
          ]
        }
      ],
      "events": [
        {
          "id": "eoe3euo",
          "else": false,
          "conds": [
            {
              "type": "onStart"
            }
          ],
          "actions": [
            {
              "type": "setVar",
              "var": "total",
              "value": "sum(snacks, \"cost\")"
            },
            {
              "type": "setText",
              "target": "SummaryText",
              "value": "\"Total menu cost: ${total}\""
            }
          ],
          "children": []
        },
        {
          "id": "e3pb07r",
          "else": false,
          "conds": [
            {
              "type": "onChosen",
              "target": "KindPicker"
            }
          ],
          "actions": [],
          "children": [
            {
              "id": "e8l0ute",
              "else": false,
              "conds": [
                {
                  "type": "compareValues",
                  "left": "KindPicker.value",
                  "op": "=",
                  "right": "\"All\""
                }
              ],
              "actions": [
                {
                  "type": "filterView",
                  "target": "SnackCards",
                  "field": "\"kind\"",
                  "op": "=",
                  "value": "\"\""
                }
              ],
              "children": []
            },
            {
              "id": "e7ujfeq",
              "else": true,
              "conds": [],
              "actions": [
                {
                  "type": "filterView",
                  "target": "SnackCards",
                  "field": "\"kind\"",
                  "op": "=",
                  "value": "KindPicker.value"
                }
              ],
              "children": []
            }
          ]
        },
        {
          "id": "eyt0srx",
          "else": false,
          "conds": [
            {
              "type": "onClicked",
              "target": "CheapButton"
            }
          ],
          "actions": [
            {
              "type": "filterView",
              "target": "SnackCards",
              "field": "\"cost\"",
              "op": "≤",
              "value": "2"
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
  "sounds": []
}
```

:::


## Exit ticket

:::keep-together

**Why does clearing a Filter view bring the hidden cards back immediately?**

{{lines-3}}

:::


:::teacher-note

**Answer:** Because Filter view only hides non-matching rows in the display; the underlying Table still holds every row.

:::

