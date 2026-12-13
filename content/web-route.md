---
title: "A fast web route: from a page to a synth (Years 9–10)"
summary: "One semester for a class that hasn't done HTML: the core of Structure and style a page and Layout and components, the DOM course with its JavaScript warm-up, then Sound in the browser and a synth project. Short-view links for every lesson."
---
For a Years 9–10 class, some new to coding on the web, some not. It runs as **one connected project**: students build the page for an instrument (who it's for, how to play it), then make it play. Show a finished example on the first day ([the synth project's example](../code/dom/projects/)) so the HTML has a purpose.

It assumes only the Years 7–8 core: variables, decisions and lists in some language (App Builder, MakeCode, Scratch or Python). Nobody needs HTML, p5.js or JavaScript first.

## Short-view links

Every lesson link below opens a **short view**: only the steps listed show, the lesson's idea folds behind "Read the idea", and a bar at the top offers "Show the full lesson". The browser remembers it for that lesson, so a student who comes back later sees the same short version. Only the shown steps count towards "Lesson done" and the course page.

- `?route=modify,make` keeps Modify and Make (4–5 checks instead of 9–12). Students read the idea and watch the **? Explain** clip first.
- `?route=make` is for a **quick lesson**: an idea the route needs but doesn't dwell on.
- A student who is stuck presses **Show the full lesson** and works from Predict. That's the safety net; tell the class it's there.
- `?route=full` on any lesson clears the short view in that browser.

You can make your own: add `?route=` to any lesson's address with stage names (predict, run, investigate, modify, make), step numbers (`?route=4,6`) or a word from a step's title.

## The route

**1. Structure and style a page** (about 9 lessons)

| Lesson | Link | |
|---|---|---|
| 1 Tags label text | [short](../code/html/first-page/?route=modify,make) | |
| 2 Tags inside tags | [short](../code/html/html-nesting/?route=modify,make) | |
| 3 Rules and selectors | [short](../code/html/selectors/?route=modify,make) | |
| 4 Lists | [quick](../code/html/lists/?route=make) | links need it |
| 5 Attributes and links | [short](../code/html/links/?route=modify,make) | |
| 6 Pictures | [quick](../code/html/images/?route=make) | classes need it |
| 7 Pick some with a class | [short](../code/html/classes/?route=modify,make) | |
| 10 Name the parts of a page | [short](../code/html/sections/?route=modify,make) | |
| 12 Forms | [quick](../code/html/forms/?route=make) | buttons and labels for the synth |

Skipped: the newsletter review, tables, jump links and the club page challenge.

**Milestone: the instrument's page** (about 2 lessons). Who the instrument is for, what it does, how to play it, a sketch. Students apply each lesson's move here straight after the lesson's own task. A good checkpoint to assess.

**2. Layout and components** (about 5 lessons)

| Lesson | Link | |
|---|---|---|
| 1 Which rule wins | [short](../code/css/css-combine/?route=modify,make) | |
| 3 Block and inline boxes | [quick](../code/css/div-span/?route=make) | boxes need it |
| 4 Every element is a box | [short](../code/css/boxes/?route=modify,make) | |
| 6 A row with Flexbox | [short](../code/css/flexbox/?route=modify,make) | |
| 9 A hero and a row of cards | [short](../code/css/components/?route=modify,make) | |

Skipped: style the links in the menu (Flexbox's Mix it up step uses `nav a`: say it in one line), space out a row (A hero and a row of cards uses `gap` and `justify-content`: point to the Reference), fit any width, the newsletter and the challenge.

**3. The DOM and the browser console** (about 10 lessons)

| Lesson | Link | |
|---|---|---|
| 1–3 Warm-up | [values](../code/dom/js-values/), [if](../code/dom/js-decide/), [lists](../code/dom/js-lists/) | already short; skip if the class did p5.js |
| 4 Find and change | [short](../code/dom/dom-change/?route=modify,make) | |
| 5 Click events | [short](../code/dom/dom-click/?route=modify,make) | |
| 6 Classes and themes | [short](../code/dom/dom-style/?route=modify,make) | |
| 7 Inputs | [short](../code/dom/dom-input/?route=modify,make) | |
| 8 Building a list | [short](../code/dom/dom-list/?route=modify,make) | the synth's keys and saved sounds are made this way |
| 9 A page that keeps score | [short](../code/dom/dom-state/?route=modify,make) | |
| 12 Saving between visits | [short](../code/dom/dom-save/?route=modify,make) | the synth's saved sounds need it |

Also worth one lesson: [Pages for everyone](../code/site/site-everyone/) (labels, contrast, keyboard use), before the synth's controls go on.

**4. Sound in the browser** (3 lessons, then the project)

| Lesson | Link |
|---|---|
| 14 Notes on a grid | [open](../code/dom/notes-grid/) (basic music theory on a grid like MakeCode's music editor: beats, tempo, scales, chords, drums; no code) |
| 15 A note from a number | [open](../code/dom/synth-note/) (already short) |
| 16 Shape the sound | [open](../code/dom/synth-shape/) (already short) |
| Project: A synth for your instrument | [projects](../code/dom/projects/) |

The project's milestones: keys from buttons and the laptop keyboard, controls that shape the sound, **saved sounds** (name, list, load and delete, kept between visits: the route's data app), the instrument's page, and a MIDI instrument playing it. The last needs the downloaded page in Chrome or Edge; in the preview a pretend keyboard stands in.

## Timing

About 37 lessons with the milestone and project: roughly one semester at three lessons a week.

If it runs long, cut in this order:
1. Set the quick lessons as homework.
2. Drop the DOM quiz challenge; the synth project replaces it. (Keep Building a list: the saved sounds are built the same way.)
3. Fold Shape the sound into the project.
4. Run Notes on a grid as a short demo instead of a lesson.

Keep Saving between visits and the saved-sounds milestone: they are the route's only data app (saving, listing, changing and deleting records).

Your site, for real (putting a page online) stays optional.

## Students who've done some of it

- **Did HTML and CSS before:** set the club page challenge (Structure and style a page) as a check. If they can do it, they start at the DOM course.
- **Did p5.js:** skip the JavaScript warm-up.
- **Did Python or App Builder:** they still do the warm-up, faster. The ideas are familiar; the way JavaScript writes them isn't.

## If you then build an instrument

The page becomes the sound for a physical instrument in [Build an instrument](../engineering/instrument/) (a Raspberry Pi Pico sending USB MIDI). Both courses share the refreshers [Notes are numbers](../refresh/notes-are-numbers/) and [Waveform and envelope](../refresh/waveform-envelope/), and the synth project's last milestone is the join.
