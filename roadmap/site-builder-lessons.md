# Site Builder: lessons 2 to 4 (22 Dec 2026)

**Live check (23 Dec 2026, about 4:50 pm Sydney): passed.** After *Publish changed lessons* (run 51258390911, from `4233f234`):
- The course page lists all six lessons in order, with *Type your first page* first.
- All six open in the live tool (0.39.1) with their steps showing and no message that they couldn't be opened.
- The old *Your page* address goes to *Improve a page*. *One change, whole site* says **Share**, then **Export website**.
- **Not checked:** working through every step on the live site, Safari, iPads. The live browser hides the text of console messages.
- **Publishing:** `git push origin main:publish-lessons` was refused, as that branch has older history of its own. Start the workflow by hand on `main` instead. Don't force-push.

**Being reviewed (23 Dec 2026).** Matthew is going through the lessons as a learner. What's decided, why, what's open and what's next are in [`site-builder-lesson-review.md`](site-builder-lesson-review.md). The rules below are up to date with it. **All six lessons are live** (23 Dec 2026).

**Written a lesson? Check it** with [*Before Matthew sees a lesson*](site-builder-lesson-review.md#before-matthew-sees-a-lesson).

**Before using these drafts:**
- They were written for Site Builder 0.8.1, so check every step in the live tool.
- Keep one prediction at most in each lesson (Matthew: too much predicting gets stale). Turn the others into things to do, look at or fix.
- Steps done in the tool must make sense on their own, as guided tutorials use the same words.
- When a lesson becomes real, replace its draft here with a link to it.

## Lesson 7: A button that changes the page (27 Dec 2026)
Built in [`content/code/site-builder/a-button-that-changes-the-page/`](../content/code/site-builder/a-button-that-changes-the-page/). **It needs Site Builder 0.66.0 live before it's published,** as an older one can't read its checks.
- **The one idea:** a click changes which parts have a class; the CSS says how that class looks.
- **Shape:** press a working button, find its class and CSS, change the CSS, then make two buttons. Reusing `highlight` comes before a class of their own.
- **Why headings are the targets:** an event can only pick a part that can have an id. A card or a column can't, and a section shares its name with its first heading.
- **New words for lessons:** `events: true`, `event: add` with `class`, `to` and `count`, `changed: css` with `class`, and `did: events`, `class card` or `event run`. They're explained at the top of `lesson-checks.js`.
- **Left for later:** Toggle is the stretch task. Two events can't add and remove the same class on the same part, so "only one lit at a time" isn't in this lesson.

## How a step should read (Matthew, 23 Dec 2026)
**The intent: be concise and show what to do visually, with some context around it. Students shouldn't have to read a lot to unpack a series of steps.** Judge each step by that. There's no word limit.

The lesson panel in Site Builder shows the website lesson's own words, so write once and make it read well in both.

**What usually helps**
- A line or two of context first: what they're doing and why.
- Then the actions as short numbered parts, so students can do one, look back and find their place.
- Tips that only some students need go in `hint:`. Leave out what the tool already shows.
- When they're guided, say exactly what to do. When the thinking is the point, leave the guide off and say where to look, not the answer.
- Say where a setting is, not only what to set. "Set the first heading to **Level 1**" was read as "type Level 1".

### Guiding, ticks and free choice (Matthew, 23 Dec 2026)
Defaults with reasons, not fixed rules. The numbers are decisions in the review notes.
- **Start from their own work:** an empty page and their own topic, then carry that page on. They type HTML first, then use the tool, like learning maths before using a calculator (14). An example that's already finished leaves them nothing to do (1 to 3).
- **Guide the first time they meet something; leave it open after that** (10, 13). In between, reduce the help bit by bit as things become familiar, and bring it back for something new. **Hint** has the full answer for anyone who still needs it (15).
- **Guided means explicit:** one thing at a time, with a few words saying what to do. Never ring a whole group of buttons. A step that needs less help has no ring, not a vaguer one (10).
- **Keep guided and free parts in separate steps.** If the ring stops halfway through one, it looks broken (13).
- **Let a step check itself where it can,** one numbered part at a time. Ticking by hand suits free choices and looking (7, 8).
- **Never judge their writing.** Only the tool's own starting words, such as "New heading", don't count (6).
- **Check exact typing only where something else depends on it,** such as an id, a class, a file name or a link (9).
- **Steps work in any order** (20). Check only what the step is about, not something from another step.
- **If a step needs earlier work, say so, with a way back** (20). Give it `uses`. Never lock **Next**.
- **Hold a message only while its question is showing** (20). The tool does this for `ask`.
- **Done means correct** (20). Check that end tags are there with `closed: true`, even where a browser forgives it.
- **An example first for a new idea, then their own** (28). Practising something they know can start from their own work.
- **One question at a time, with somewhere to answer it** (27).
- **Lessons in the tool are for building** (29, and T27 in `rules.md`). Introduce planning with a finished example, then leave it for paper or class.
- **One idea in each lesson** (26). If a part brings in several new things at once, move it to where it's needed (23).
- **Show an example picture where words aren't enough** (25). In the step for something new, in the hint for "what happened?" or for making it their own. Use another topic, and show the page, not the code.

### Example 1: several actions hidden in a paragraph
**Before**

> Look at the **Outline** tab on your **Home** page. Now press **+ Page** and name it `Built`. This time, don't type any code. Build the same outline with the **Add** buttons, from top to bottom.
>
> - After you add a heading or paragraph, type its words straight away.
> - Set the first heading to **Level 1**, on the right.
> - Pick the same picture as before, and check its description.
> - Double-click a list item to change it. Press **Enter** after the last one to add another.

**After**

> Now make your **Home** page again from ready-made parts, without typing any code. Will the two match?
>
> 1. Press **+ Page** and name it `Built`.
> 2. Look at Home's **Outline**. Make the same one on Built with the **Add** buttons, starting with **Heading**.
> 3. Set the first heading to **Level 1**.

**Since then:** part 3 confused Matthew, who typed "Level 1" as the heading. Say where it is: click the heading, then choose **1 (main heading)** under **Level** on the right.

**Why it's better:** the first line says what it's for and gives them something to find out. There are three things to do, in order. The list item tip moved to a hint, and a new heading already opens ready to type in. It names the first part only, so students still work out the rest from Home's outline.

### Example 2: describing a place in the code instead of showing it
**Before**

> On your **Home** page, open the **Code** tab and find the `<h2>` line. What happens to the list if you delete `</h2>`?
>
> Try deleting `</h2>`, then scroll down the page to look. Open the **Outline** tab to see what the browser put inside the heading. Then put `</h2>` back.

**After**

~~~markdown
One missing tag can change a whole page. Break yours to see how, then fix it.

1. On **Home**, open **Code** and find the `<h2>` line. Delete the `</h2>` at its end:

   ```html find="</h2>"
   <h2>Your words</h2>
   ```

2. Scroll down the page to see the list, then open **Outline**. Where has the list gone?
3. Put `</h2>` back.
~~~

**Why it's better:** students see the piece to delete. The old words told them the answer ("what the browser put inside the heading"); now they find it.

### What the panel draws for you
- **Buttons.** Bold words that are exactly what a button says, such as `**+ Page**`, `**Outline**` or `**Heading**`, look like the real button, icon included. The website shows them bold.
- **Where to look in code.** `find="…"` after `html` marks that piece, as above. The website shows the code without the mark, so say it in words too. Indent code three spaces to keep it in its numbered part.
- **The tick's words.** They come from the step's `reflect` check. If the check is a question, add them: `tool: { name: site-builder, done: "I broke the heading, then fixed it." }`. For a task, put that line in its entry under `tasks:`.
- **Ticks by itself** (Site Builder 0.28.0). Give the step's `tool` a `check`, as Lesson 1 does; the words it can use are at the top of `site-builder/src/core/lesson-checks.js` in waypoints-tools. `needs` is for things that must be there. `in-order` is for something done and then put back. Without a check, students tick the step themselves, which suits looking and comparing.
- **`say` is what the panel shows while something isn't done.** In the live tool that's after they press **Check my work**. Once the review's tool changes merge, it always shows, as "what's left". Write it to work both ways. In a step with no ring, say where to look, not the answer: "Compare the two outlines", not "Add an image".
- **New in 0.33.0** (live 23 Dec 2026):
  - `part: 2` on a check gives that numbered part its own ✓. `{count}` in `say` is how many there are so far.
  - `own: true` leaves out the words a new thing comes with. `closed: true` needs every one of them to have its end tag. `open: h1` is the opposite, for a step that takes an end tag away (0.36.2).
  - `described: true`, with `has: img`, needs words in `alt`. `end-tags: typed`, beside `check`, has learners type their own end tags in that step; otherwise the tool adds them (0.36.2).
  - `class: hero`, with `has: section`, needs that class exactly; `not-class` is the opposite. `made: new page` is one more page than the lesson started with (0.39.0).
  - `with: { has: section, class: hero }`, beside `page`, looks only at a page with that on it. `ask` with no `check` makes a step that's just its question. `example: example.html#hero` draws that part of the file as a small page in the hint, and `shows` puts it in the step (0.39.0).
  - `plan`, on the first step, is a finished plan to work from: a row for each `{ ask, answer, goes }`. `from-plan: [2, 3]` shows those rows in a step, with the rest there to open. There's nothing to fill in (0.39.0).
  - `starter: bush-club` opens the example site. `stand-in: Bush Club`, beside `from`, is whose page the starter is, for when theirs isn't there (0.39.0).
  - `with: new page` looks only at pages added since the lesson began, and `with: last page` at the one at the end of the tabs. `finished: page` needs nothing to still have the words it came with. `linked: true`, with `has: a`, needs a button that goes somewhere (0.39.0).
  - `uses`, beside `check`, is what the step works on from an earlier one: `- { has: p, step: Add a sentence, say: "This step needs a sentence under your heading." }`. While it isn't there, the panel says so, with a button to that step (0.36.2).
  - `did: preview` notices what the site can't show: `preview`, `back`, `save`, `code`, `outline` and `style`, while that step is open.
  - `ask: 2` puts the step's own question in part 2, once the parts before it are done.
  - `starter: typed` opens an empty page to type on. `from:` names the lesson before, to open with their page from it.
  - While a step on a typed page isn't done, a mistake in the code takes the place of `say`, and the ring moves to it. `in-order` steps and steps with `ask` are left alone, so use one of those to have learners break something.
  - In a `guide`, `label` is the words beside the mark, `until: done` lasts until that part's check is met, and places can be in the code (`Under the heading in the code`). The list is in `src/core/lesson-guide.js`.

---

Follows Lesson 1 in `claude/site-builder-first-lesson.md`, using the plan there that Matthew agreed to. These are full drafts for Years 7–8, not assessed and with no set length. Nothing has been added to the tutorials repo. The details are Claude's suggestions, and no class has tried them.

| | Lesson | The one idea | Needs |
|---|---|---|---|
| 2 | What's inside a component? | A component is ordinary elements in one box with a class | Lesson 1, or some HTML |
| 3 | Your page | Start from what a visitor needs, plan the outline, then build | Lesson 2 helps |
| 4 | One change, whole site | HTML says what's there; `style.css` says how it looks | A site with something on it |

**Which can stand alone?** Lesson 3 works by itself for a class that only wants to make a page. Lessons 2 and 4 are more about how websites work.

---

# Lesson 2: What's inside a component?

Built in [`content/code/site-builder/whats-inside-a-component/`](../content/code/site-builder/whats-inside-a-component/) (checked in Site Builder 0.21.0).

---

# Lesson 3: Your page

Built as `your-page` (checked in Site Builder 0.21.0). *Improve a page* replaces it (decision 29 in the review notes).

---

# Lesson 4: One change, whole site

Built in [`content/code/site-builder/one-change-whole-site/`](../content/code/site-builder/one-change-whole-site/) (checked in Site Builder 0.21.0).

---

# Trying them in the tool
**How:** a script did the tool steps in Chrome with 0.8.1 from the repo, at 1366 × 650. These were checked:
- **Lesson 2:** what's inside each component, the "No new CSS" message, `style.css` staying the same length after Copy, and `heroo` losing its look but keeping its words.
- **Lesson 3:** where the example keeps its time and place, and adding a hero, 2 columns and a footer in order.
- **Lesson 4:** exporting before and after a colour change. Only `style.css` was different. Changing `--primary` in the unzipped file turned the buttons purple on both pages.

**Not tried:** students, tablets, trackpads, Safari or Firefox, a real text editor, and the paper and partner steps. In Lesson 3, a whole student page wasn't built from start to finish.

**The planned Nesting rules** will change where new things land. "Click Page first" can probably come out of Lessons 2 and 3 then.

## Where the tool got in the way
| What | Lesson | How much it matters |
|---|---|---|
| New things can land inside the last one, so students must click Page first | 2, 3 | **High.** The Nesting rules should fix it |
| No warning for a misspelt class (`heroo`) | 2, 4 | **Low** here, as it's the point of the step. It would help in students' own work |
| Only four pictures, and no uploads | 3 | **Medium.** It limits which topics work |
| A built page can't show its class being changed, so step 6 needs a typed page | 2 | **Low** |
| `style.css` can only be read, not tried out, in the tool | 4 | **Medium.** Step 5 needs unzipping and a text editor |

## For the main chat
In order of value, all suggestions:
1. **Build the Nesting rules** before a class tries Lesson 3.
2. **Add a tip for class names that nearly match,** like "There's no style called `heroo`. Did you mean `hero`?" Lessons 2 and 4 would then need a different bug, or could use the tip.
3. **Offer the six starters** in Lesson 3, as extra support for students who don't know where to begin.
4. **For guided tutorials:** Lessons 2 and 4 suit ticks. In Lesson 3, only building the page does; the planning and partner steps are for students to tick.

**Idea for a Lesson 5:** joining pages with links, now that sites can have several. Students could follow a "visitor task", such as finding out when the club meets, from page to page. It may be worth waiting for the navbar.

---

# Handoff notes (23 Dec 2026)

## What's done
- **Lessons 1 to 4 are all built, validated, and on `main`** (nothing unfinished left on a branch):
  - Lesson 1: `content/code/site-builder/same-page-two-ways/`
  - Lesson 2: `content/code/site-builder/whats-inside-a-component/` (tool steps marked `tool: site-builder` with `done:` lines on steps 4–6, `?lesson=` link, tested in live Site Builder's lesson panel)
  - Lesson 3: `content/code/site-builder/your-page/` (tool steps 2, 3, 6 marked `tool: site-builder`, three planning questions included inside *Build yours*, `?lesson=` link, tested in the lesson panel)
  - Lesson 4: `content/code/site-builder/one-change-whole-site/` (tool steps 2 and 3 marked `tool: site-builder`, Step 5 kept website-only and skippable, Step 6 uses a misspelt `css/styles.css` link instead of `heroo`, `?lesson=` link, tested in the lesson panel)
- Course index (`content/code/site-builder/index.md`) has no remaining `planned:` items, and all new misconceptions are in `misconceptions.json`.

## What's left
- **Publish Lesson 4** (merged to `main` after the Lessons 1–3 publish was queued; nothing was published from this chat).
- **Classroom & device testing:** none of Lessons 1–4 have been tried with real students, tablets/trackpads, Safari, Firefox, or a real text editor for Lesson 4 Step 5.
- **Lesson 5 (later):** multi-page navigation / linking pages together (the Navbar component is already live in Site Builder).

## What caught us out
- **Windows CRLF line endings on `playground-board/shared/*`:** Git's system `core.autocrlf=true` converted the 11 pinned files in `playground-board/shared/` to CRLF, failing `tools/check-shared-components.mjs` SHA-256 verification and blocking `npm run build`. Fixed in this local clone only (uncommitted) by adding `playground-board/shared/* -text` to `.git/info/attributes` and converting those 11 files to LF.
- **Untracked maths drafts in the working tree:** `content/maths/*` and `snippets/maths*.json` are Matthew's unfinished local drafts — leave them untouched. They cause repo-wide `npm run validate` to exit 1, so run `node tools/validate-lesson.mjs <lesson-dir>` directly and filter `npm run validate` output for the lessons you changed.
- **Windows / PowerShell quirks:** run `npm.cmd` (PowerShell blocks `npm.ps1`). Playwright uses installed Chrome (`channel: 'chrome'`) via `waypoints-tools/site-builder/node_modules/playwright`.
- **Site Builder lesson panel gotchas:**
  - `code:` blocks on a step aren't shown in the lesson panel — put short snippets inline in the step body so they show once on both the website and the panel.
  - Steps with `question` or `number` checks need their own `tool: { name: site-builder, done: "..." }` line for the panel's tick box.
  - The lesson panel starts each lesson with its own empty site (so start from **Start with an example**, not *"the site you made"*).
  - In **Style**, **Colours** sits below the three styles and out of view on a laptop screen — tell students to scroll down to **Colours**.
  - In **Preview**, the button to return is **Back to editing**.
  - In `tools/concepts-core.mjs`, `css-variable` is not a concept id; `<section>` is `semantic`, `<a href>` is `link`, and `<head>` is `page-wrapper`.
