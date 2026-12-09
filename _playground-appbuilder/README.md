# App Builder (vendored)

The event-sheet app builder from [edu-matthew-pham/waypoints-tools](https://github.com/edu-matthew-pham/waypoints-tools/tree/main/app-builder)
(also live at https://tools.learningwaypoints.com/app-builder/), copied here so lessons serve it from this site's own origin:
the lesson page and App Builder can then talk (project reports for code checks), its saved work sits in this site's storage,
and clips can be recorded with no network.

- `index.html`: App Builder built into one file (`npm install && npm run build` in app-builder: esbuild bundles `src/` into `index.html`).
- `sheet-text.mjs`: `src/core/sheet-text.js` bundled for Node (`npx esbuild src/core/sheet-text.js --bundle --format=esm`),
  used by `tools/check-appbuilder.mjs` to turn a solution project into the same plain text the page checks read.
- `sounds/`: the Sound object's built-in sounds (App Builder's own, CC0) and `extra.json`, copied from `app-builder/sounds/`.
- `auth.html` and `privacy.html` (from 1.6): where Microsoft sends a student back after signing in to save to OneDrive, and the privacy page. Saving to a drive from this copy only works once this site's address is registered: Microsoft (SPA redirect URI `https://tutorials.learningwaypoints.com/_playground-appbuilder/auth.html`) and Google (JavaScript origin `https://tutorials.learningwaypoints.com`); until then a drive sign-in fails and saving to the computer still works.
- Current build: **12547a3**, App Builder 1.24.0 (9 Dec 2026): 1.23's Another action…, Guided on/off, the 💡 Hint panel and Check my work; samples and help teach `{}`; hint pictures for steps with no video from `_pictures/appbuilder/` (render-pictures, section appbuilder). The sheet-text source, sounds, auth and privacy files are unchanged.
- Before that: **88ec7f3**, App Builder 1.22.0 (8 Dec 2026): `{…}` inside quoted text (`"You've practised {Minutes} minutes"`, used by the practice tracker), guide: open checklists with hints, the Finish card, recovery (Put it back, Start this step again), Put this in, Tick box labels, the ⋯ More top bar and looking around in locked steps (1.20–1.21). The sheet-text source, sounds, auth and privacy files are unchanged.
- Before that: **9e40e7a**, App Builder 1.19.3 (3 Dec 2026). Includes the 1.17–1.19 guided tutorial modes and fixes, and always-visible event controls with direct event targeting. The sheet-text source, sounds, auth and privacy files are unchanged from the previous bundled baseline.
- Previous bundled baseline was commit **2fa4361**, App Builder 1.16.0 (29 Nov 2026, tag `app-builder-v1.16.0`): v1 (tag `app-builder-v1`: tables, Sound and Video, All screens, Functions, the Map, Drawing, Photo, Recorder, `.zip` Save/Open, Recent apps, Share by link), 1.6.0 (tag `app-builder-v1.6.0`: Choose a photo `photo-choose`, the Sound "Show a player" tick `prop:player`, guided tutorials `?lesson=`, Continue on another device, OneDrive and Google Drive saving, Save ▾ / Open ▾), plus 1.6.1–1.6.3 (guided-tutorial fixes, arrow-key drop-downs, a failed drive sign-in explains itself), 1.7.0 (Choose a sound on the Recorder), 1.8–1.9.2 (a Tutorials list read from this site's `appbuilder-tutorials.json`; Samples use the lessons' input names; guided tutorials guide an object's text when the check names it), 1.10.0 (a Toggle's Look: Switch or Tick box, `(tick box)` in sheet text) 1.11.0 (Set colour of a Box, Text or Button, and Set screen background, from Level 2), 1.12.0 (the Embed object: a web page of the app's own, pasted or uploaded, sandboxed, or a link to PhET, Desmos, GeoGebra or Wikimedia Commons; Level 4) and 1.13.0 (the Embed's messages: Sends and Listens for in Properties, the trigger Sim sends period with Sim.period, the action Send gravity = … to Sim, Copy a prompt for an AI chat, and the Pendulum lab sample; tag `app-builder-v1.13.0`) and 1.14.0 ("Did you mean …?" for misspelt names in value boxes and errors, and guided tutorials that send the student back to a value that doesn't match what the lesson typed) and 1.14.1 (two guided-tutorial fixes: clip selectors with `:has-text()`, and Enter plus change counted once, so no guided step is stuck), 1.15.0 (auto-save to the file or drive the app was saved to, a line beside Save saying where it is saved, a reminder after 10 minutes for an app only in this browser), 1.15.1 (guided tutorials recover from Undo, a click on another tab, a closed box and a misspelt field name) and 1.16.0 (while an app runs, a condition that stopped an event is marked on the sheet, and a note says so in words; a button no event listens for gets a note). Projects saved in any version keep opening in later ones. Take a newer version only when it matters to a lesson, since every re-vendor re-records every App Builder clip. To update: build both files from a newer tagged commit, copy them, `auth.html`, `privacy.html` and `sounds/` here, change the commit above and in the first line of `sheet-text.mjs`, then `npm run check-appbuilder` and record the clips again.

Licence: PolyForm Noncommercial 1.0.0 (free for education; commercial use by permission), Matthew Pham.

How the playground talks to the page (App Builder's `src/embed.js`): the try box opens
`_playground-appbuilder/index.html?id=<lesson>/<step>&code=<starter project JSON>`; App Builder keeps that step's work under its
id, loads the starter only when there is none, and posts `{ wp: 'run', kind: 'appbuilder', id, status: 'done', quiet, code }`
after each change, where `code` is the project as plain text, one line per event:

    variable Minutes = 0
    screen Tracker
    object SaveButton (button) text "Save"
    event: when SaveButton is clicked | do: Add int(TextInput.text) to variable Minutes; Set TotalText text to "..." & Minutes
    event: when BedBox is clicked > when BedBox text = "⬜" | do: Set BedBox text to "✅"

Stable `data-ab` labels on its controls (`add-event`, `add-condition`, `group:object:SaveButton`, `entry:onClicked`,
`param:value`, `done`, `tab:run` ...) are what clips click (`click: { selector: "[data-ab='add-event']" }`).
