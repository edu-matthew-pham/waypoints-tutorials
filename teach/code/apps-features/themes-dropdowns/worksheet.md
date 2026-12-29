---
title: "Themes and dropdowns"
subtitle: "App features · Layout and polish · Lesson 2"
---

# Themes and dropdowns

**Name:** {{field-24}} **Date:** {{field-15}} **Class:** {{field-15}}

> **Key question:** Typing into a text box invites typos. A Dropdown gives clean choices, and a Theme gives the whole app a consistent look in seconds.


:::teacher-note

**In one sentence:** A short, self-contained build (no videos) on giving an app a consistent look with a Project Theme and collecting clean choices with a Dropdown.

**Students should be able to say:** I can style an app consistently with a Project Theme. I can use a Dropdown to collect clean choices and respond when the choice changes.

**Width:** the unmarked parts are the floor every student does (predict, run, investigate and make). Typical adds the modify practice; wider adds the real-world contexts. They add contexts, not difficulty. Students work in the online tutorial alongside this sheet.

:::


## Try the finished feature

This is the finished **Club sign-up** app in Dark theme. Pick a club from the **Dropdown** and watch the status text update immediately.

To see full apps using Themes and Dropdowns, open **Budget & Expense Tracker** or **Checklist & Habit Tracker** in App Builder's **Create › Templates** gallery.

## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Check: why use a Dropdown instead of a Text input?


:::keep-together

**Your app checks whether the user picked "Robotics". Why is a Dropdown more reliable than a Text input here?**

☐ Dropdowns automatically save the user's pick between visits without turning on Remember

☐ A Text input only accepts numbers and throws an error when the user types letters

☐ The user can only pick from the exact options you listed, avoiding typos and extra spaces

☐ A Text input cannot be read inside an event condition or compared with quotes

:::


:::teacher-note

**Answer:** The user can only pick from the exact options you listed, avoiding typos and extra spaces

A Dropdown guarantees the value matches one of your exact options, so later conditions and filters never break on a misspelling or stray space.

:::


## Make it yours: wire up the Reset button

Make **Reset** set `ClubPicker` back to `"Chess"` and update `StatusText` to match.

*Tip for your own data apps:* At Level 3–4, a Dropdown's **Shows** setting can read its choices straight from a **List** or a **Table** column, so you don't have to keep the same list updated in two places.

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

:::teacher-note

**One possible answer.** Other correct answers are fine; check that each one does what the task asks.

```maths
{
  "version": 2,
  "name": "Club Sign-Up",
  "device": "web",
  "features": {
    "level": 2
  },
  "variables": [],
  "screens": [
    {
      "id": "s3jlfdf",
      "name": "Home",
      "objects": [
        {
          "name": "Title",
          "kind": "text",
          "instanceVars": [],
          "instances": [
            {
              "id": "iz6sbiw",
              "text": "Club sign-up",
              "visible": true,
              "vars": {},
              "color": "",
              "x": 20,
              "y": 16,
              "w": 320,
              "h": 36
            }
          ]
        },
        {
          "name": "ClubPicker",
          "kind": "dropdown",
          "instanceVars": [],
          "instances": [
            {
              "id": "ilkt26d",
              "text": "",
              "visible": true,
              "vars": {},
              "options": "Chess, Robotics, Choir",
              "value": "Option 1",
              "source": "",
              "field": "",
              "x": 20,
              "y": 72,
              "w": 260,
              "h": 42
            }
          ]
        },
        {
          "name": "StatusText",
          "kind": "text",
          "instanceVars": [],
          "instances": [
            {
              "id": "i6yqxlu",
              "text": "Pick a club to see when it meets.",
              "visible": true,
              "vars": {},
              "color": "",
              "x": 20,
              "y": 140,
              "w": 340,
              "h": 60
            }
          ]
        },
        {
          "name": "ResetButton",
          "kind": "button",
          "instanceVars": [],
          "instances": [
            {
              "id": "i48fsvp",
              "text": "Reset",
              "visible": true,
              "vars": {},
              "color": "",
              "x": 20,
              "y": 220,
              "w": 120,
              "h": 42
            }
          ]
        }
      ],
      "events": [
        {
          "id": "ept04o4",
          "else": false,
          "conds": [
            {
              "type": "onChosen",
              "target": "ClubPicker"
            }
          ],
          "actions": [
            {
              "type": "setText",
              "target": "StatusText",
              "value": "\"Selected: {ClubPicker.value}\""
            }
          ],
          "children": []
        },
        {
          "id": "efisqd8",
          "else": false,
          "conds": [
            {
              "type": "onClicked",
              "target": "ResetButton"
            }
          ],
          "actions": [
            {
              "type": "setChoice",
              "target": "ClubPicker",
              "value": "\"Chess\""
            },
            {
              "type": "setText",
              "target": "StatusText",
              "value": "\"Selected: Chess\""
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
  "theme": "dark"
}
```

:::


## Exit ticket

:::keep-together

**Why does setting a Dropdown's choice from an event not update StatusText automatically?**

{{lines-3}}

:::


:::teacher-note

**Answer:** Set choice changes the control's value without firing the user 'choice changes' trigger, so the Reset event updates StatusText itself.

:::

