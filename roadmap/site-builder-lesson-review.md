# Site Builder lessons: review notes (started 23 Dec 2026)

Matthew is going through the Site Builder lessons as a learner would, starting with Lesson 1 and its guiding, and talking each point through with an assistant.
These notes are kept up to date so any assistant can take over.

## Where we're up to
- **Settled:** 3 decisions (below).
- **Next question:** in Lesson 2, does the guide mark places inside the code, such as the words between tags? A mock-up has been shown to Matthew. See Open 4.
- **Nothing has been built.** No lesson or tool file has changed because of this review.

**How to carry on**
- One question at a time, talked through with Matthew. Don't build yet.
- After each thing is settled, add it here: what, why, and what was turned down. Ideas not agreed stay under Open.
- Pull, then push this file straight to `main`. Nothing goes live without a publish. The repo is public, so keep private matters out.
- **When the review is finished:** add the decisions to `site-builder/plans/site-builder-guided-tutorials-plan.md` in waypoints-tools and to `roadmap/site-builder-lessons.md` here, split into changes to the tool and changes to the lessons. Then write a short summary for the orchestrator chat.

## Decided

### 1. A new first lesson, built from an empty page (23 Dec 2026)
**What:** the course opens with a new, separate lesson where learners build their own page from empty, with no HTML typing. The current Lesson 1, *Same page, two ways*, is reworked as Lesson 2, where seeing the page as code is the new idea.

**Why**
- Learners should make something before they meet code. Lesson 1 now opens on a panel of HTML.
- Its example is already about a plant, and the step says to make it about a plant, pet or hobby, so it feels like there's nothing to do.

**Turned down**
- *Leaving Lesson 1 first, as it is:* for the reasons above.
- *Keeping one lesson and swapping its order (build, then code):* it saves writing a new lesson, but it's already seven steps and about 50 minutes (a guess, not timed), and learners would still meet the tool and HTML together.

**This means:** the current lesson can't just move down a place. Its *Build your page* step would have learners building from parts all over again.

### 2. The new lesson: same four parts, own topic, then free choice (23 Dec 2026)
**What:** everyone starts empty and builds a main heading, a sentence, a picture and a short list, about something they like. Then they pick a look in **Style** and add or move anything. They finish with **Preview** and **Save**. The outline and code aren't explained until Lesson 2.

**Why**
- A blank page with no direction is hard for a beginner, and four parts already make a real page.
- Guiding and ticks know what to look for.
- Lesson 2 can count on every page having those parts. It needs the list for "what's inside what".

**Turned down:** *free choice from the start, with a list of ideas.* More personal, but much less could be guided or ticked, and Lesson 2 couldn't rely on what's on the page.

### 3. Lesson 2 edits the page they built in Lesson 1, as HTML (23 Dec 2026)
**What:** Matthew's idea: build from scratch, then edit your own work. Lesson 2 opens with their Lesson 1 page. They see it as code, then edit the HTML: change words, add a list item, lose a closing tag and fix it. Editing means the HTML "at this stage", so it can be looked at again later.

**Why**
- The page is already theirs, so there's no example to replace.
- They don't build the same page twice.

**Turned down:** *the plant page as the starting point,* and *the "Build your page" step,* which the new lesson replaces.

**The tool would need** (not built; how each one works is the assistant's suggestion)
- **Bring the page across.** Each lesson keeps its own site now. Lesson 2 would pick up the Lesson 1 page from the same browser.
- **Make a typed copy.** A built page's code can only be read. The original stays, so the two can be compared.
- **If their page isn't there** (another computer, or a missed lesson): open their saved file, or start from an example page.

## Open: not agreed

1. **Ticks that accept too little** (see What we found). *Suggested by the assistant:* a tick waits until the tool's own starting words have been replaced. It never judges what was written instead. It's a change to the tool, and the lessons then ask for it. Matthew's reply moved on to guiding without objecting, so this is probably a yes: confirm it.
2. **Lesson 2's steps in detail,** including whether *Behind the outline* and *Move the list* stay.
3. **Names.** The orchestrator suggested "Your first page" for the new lesson. That's close to "Your page", now Lesson 3.
4. **Guiding inside the code, for Lesson 2.** *Matthew's idea:* the guide can't do everything the lessons need yet. Highlight which tags to edit between, and where an `<li>` might be added. It would highlight as App Builder does, but not lock.
   - *Suggested by the assistant:* two kinds of mark in the code box: a highlight on the words or tag to change, and a line between rows for where something new could go. The same **Guide** button turns them off, and they go once that part is done.
   - *What helps:* the code box already draws marks beside lines, for where a missing closing tag could go (`drawSpots` in `site-builder/src/ui/write.js`). Now the ring can only go round fixed places on the screen, listed in `src/core/lesson-guide.js`.
   - Guiding for the new first lesson hasn't been discussed yet.
5. **Lessons 3 and 4** haven't been reviewed yet.

## What we found
Tried in the live tool (0.31.0, Chrome, 1366 × 650) on 23 Dec 2026. *Make it yours*, *Build your page* and *Move the list* were done; the other three steps in the panel were only read.
- **Make it yours** ticked "My page has my own words" after one word changed in the main heading and one list item was added. The sentence about the old plant was still there.
- **Build your page** ticked with "New heading" and "Write something here." never changed.
- **From the code, not tried:** a `changed` check compares with the words the lesson started with. In a lesson that starts empty there are none, so "New heading" would count as changed (`met` in `site-builder/src/core/lesson-checks.js`, waypoints-tools). This matters for the new lesson.
- **App Builder's first lesson isn't quite the model.** Learners try a finished app, then everyone builds that same app from an empty screen. Choosing your own topic would be new here.
