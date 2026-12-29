---
title: "Containers and tabs"
subtitle: "App features · Layout and polish · Lesson 1"
---

# Containers and tabs

**Name:** {{field-24}} **Date:** {{field-15}} **Class:** {{field-15}}

> **Key question:** Dragging buttons pixel by pixel breaks as soon as you add one more. Containers line them up for you, and Tabs keep several views on one screen without losing state.


:::teacher-note

**In one sentence:** A short, self-contained build (no videos) for students who need automatic layout or tabs in their own app: lining up buttons in a Row Container, and keeping two views on one screen with Tabs so switching doesn't wipe what the user typed.

**Students should be able to say:** I can group objects inside a Row or Column Container so layout adjusts automatically. I can organise views inside a Tabs object without losing user input when switching tabs.

**Width:** the unmarked parts are the floor every student does (predict, run, investigate and make). Typical adds the modify practice; wider adds the real-world contexts. They add contexts, not difficulty. Students work in the online tutorial alongside this sheet.

:::


## Try the finished feature

This is the finished **Quick study** app. Type something in the box on the **Notes** tab, switch to **Progress**, click **+15 min**, then switch back to **Notes** — your note is still there. Going to another screen resets objects; **Tabs** keep their state.

To see full apps built with Containers and Tabs, open the **Calculator & Converter Toolkit** or **Recipe Box & Catalogue** in App Builder's **Create › Templates** gallery.

## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Check: why didn't dragging put the button inside?


:::keep-together

**You drag a button on top of a Row Container on the canvas, but it still does not line up with the other buttons inside. Why?**

☐ The Container must be locked in the sidebar before dragged objects can snap into it

☐ You need to write an On start of screen event to attach each button to the Container

☐ Canvas dragging only moves objects inside their current parent; you must set Inside to the Container

☐ Row Containers only hold text labels and cannot accept buttons as child objects

:::


:::teacher-note

**Answer:** Canvas dragging only moves objects inside their current parent; you must set Inside to the Container

In App Builder, dragging on the canvas always stays inside the object's current parent so nothing vanishes inside a clipped box. Use Properties › Inside (or + Add object inside) to move an object into or out of a Container or Tabs panel.

:::


## Make it yours: add a third tab

Add a third tab called **Goal** to `StudyTabs` (so its Tabs list reads `Notes, Progress, Goal`), and place a Text object inside the **Goal** tab (for example *"Aim for 30 minutes today."*).

Then try adding a **Container** or **Tabs** panel to one of your own apps.

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

:::teacher-note

**One possible answer.** Other correct answers are fine; check that each one does what the task asks.

```maths
{
  "version": 2,
  "name": "Quick Study",
  "device": "web",
  "features": {
    "level": 3
  },
  "variables": [
    {
      "name": "minutes",
      "value": 0
    }
  ],
  "screens": [
    {
      "id": "srhkeo1",
      "name": "Home",
      "objects": [
        {
          "name": "Title",
          "kind": "text",
          "instanceVars": [],
          "instances": [
            {
              "id": "ide7wa0",
              "text": "Quick study",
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
          "name": "ActionBar",
          "kind": "container",
          "instanceVars": [],
          "instances": [
            {
              "id": "i2138ya",
              "text": "",
              "visible": true,
              "vars": {},
              "layout": "row",
              "gap": 10,
              "padding": 10,
              "align": "stretch",
              "justify": "start",
              "wrap": false,
              "scroll": false,
              "color": "",
              "border": true,
              "x": 20,
              "y": 60,
              "w": 340,
              "h": 64
            }
          ]
        },
        {
          "name": "Add5Button",
          "kind": "button",
          "instanceVars": [],
          "instances": [
            {
              "id": "ispcm77",
              "text": "+5 min",
              "visible": true,
              "vars": {},
              "color": "",
              "w": 100,
              "h": 42,
              "fill": true,
              "parent": "i2138ya",
              "x": 0,
              "y": 0
            }
          ]
        },
        {
          "name": "Add15Button",
          "kind": "button",
          "instanceVars": [],
          "instances": [
            {
              "id": "ivijhf1",
              "text": "+15 min",
              "visible": true,
              "vars": {},
              "color": "",
              "w": 110,
              "h": 42,
              "fill": true,
              "parent": "i2138ya",
              "x": 0,
              "y": 0
            }
          ]
        },
        {
          "name": "ResetButton",
          "kind": "button",
          "instanceVars": [],
          "instances": [
            {
              "id": "i0ucwlw",
              "text": "Reset",
              "visible": true,
              "vars": {},
              "color": "",
              "w": 90,
              "h": 42,
              "fill": true,
              "parent": "i2138ya",
              "x": 0,
              "y": 0
            }
          ]
        },
        {
          "name": "StudyTabs",
          "kind": "tabs",
          "instanceVars": [],
          "instances": [
            {
              "id": "ilp8vvc",
              "text": "",
              "visible": true,
              "vars": {},
              "tabs": "Notes, Progress, Goal",
              "value": "Notes",
              "index": 0,
              "layout": "free",
              "gap": 10,
              "padding": 12,
              "align": "stretch",
              "scroll": false,
              "x": 20,
              "y": 140,
              "w": 340,
              "h": 220
            }
          ]
        },
        {
          "name": "NoteInput",
          "kind": "input",
          "instanceVars": [],
          "instances": [
            {
              "id": "i26s49o",
              "text": "",
              "visible": true,
              "vars": {},
              "x": 16,
              "y": 16,
              "w": 300,
              "h": 42,
              "tab": "Notes",
              "parent": "ilp8vvc"
            }
          ]
        },
        {
          "name": "TotalText",
          "kind": "text",
          "instanceVars": [],
          "instances": [
            {
              "id": "isq1cya",
              "text": "Total: 0 min",
              "visible": true,
              "vars": {},
              "color": "",
              "x": 16,
              "y": 16,
              "w": 300,
              "h": 36,
              "tab": "Progress",
              "parent": "ilp8vvc"
            }
          ]
        },
        {
          "name": "GoalText",
          "kind": "text",
          "instanceVars": [],
          "instances": [
            {
              "id": "i2pifar",
              "text": "Aim for 30 minutes today.",
              "visible": true,
              "vars": {},
              "color": "",
              "x": 16,
              "y": 16,
              "w": 300,
              "h": 36,
              "tab": "Goal",
              "parent": "ilp8vvc"
            }
          ]
        }
      ],
      "events": [
        {
          "id": "e8c6ydn",
          "else": false,
          "conds": [
            {
              "type": "onClicked",
              "target": "Add5Button"
            }
          ],
          "actions": [
            {
              "type": "addTo",
              "value": "5",
              "var": "minutes"
            },
            {
              "type": "setText",
              "target": "TotalText",
              "value": "\"Total: {minutes} min\""
            }
          ],
          "children": []
        },
        {
          "id": "ehtprvr",
          "else": false,
          "conds": [
            {
              "type": "onClicked",
              "target": "Add15Button"
            }
          ],
          "actions": [
            {
              "type": "addTo",
              "value": "15",
              "var": "minutes"
            },
            {
              "type": "setText",
              "target": "TotalText",
              "value": "\"Total: {minutes} min\""
            }
          ],
          "children": []
        },
        {
          "id": "eayv6e5",
          "else": false,
          "conds": [
            {
              "type": "onClicked",
              "target": "ResetButton"
            }
          ],
          "actions": [
            {
              "type": "setVar",
              "var": "minutes",
              "value": "0"
            },
            {
              "type": "setText",
              "target": "TotalText",
              "value": "\"Total: {minutes} min\""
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

**When is a Tabs object better than adding a second screen?**

{{lines-3}}

:::


:::teacher-note

**Answer:** When you want users to switch views without resetting what they have typed or chosen on the first view.

:::

