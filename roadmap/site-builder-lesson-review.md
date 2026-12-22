# Site Builder lessons: review notes (started 23 Dec 2026)

Matthew is going through the Site Builder lessons as a learner would, starting with Lesson 1 and its guiding, and talking each point through with an assistant.
These notes are kept up to date so any assistant can take over.

## Where we're up to
- **Settled:** 1 decision (below).
- **Next question:** in Lesson 2, do learners edit the page they built in the new lesson, working in its HTML? See Open 2. Open 1, the parts they build with, goes with it.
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

## Open: not agreed

1. **What learners make in the new lesson.** *Suggested by the assistant:* the same four parts for everyone (main heading, sentence, picture, short list) on a topic they choose; then pick a look in **Style** and add or move anything; then **Preview** and **Save**. The outline and code aren't mentioned until Lesson 2.
   - *For:* a blank page is hard for beginners, guiding and ticks know what to look for, and Lesson 2 can rely on those parts.
   - *Against:* pages have a similar shape until the free choice.
   - *Other option:* free choice from the start, with a list of ideas. More personal, but much less can be guided or ticked.
2. **What the current lesson becomes as Lesson 2.** *Matthew's idea:* link it to what they build in the new lesson, so it's build from scratch, then edit your own work. *Suggested by the assistant, to make that work:*
   - Lesson 2 opens with their own page. They find its parts in the outline and code, then edit a typed copy of it: change words, add a list item, lose a closing tag and fix it. The plant page and *Build your page* go, as they've already built it.
   - *Needs the tool (not built):* each lesson keeps its own site, so Lesson 2 would have to pick up the new lesson's page from the same browser. A built page's code can only be read, so it also needs a way to make a typed copy.
   - *If their page isn't there* (another computer, or they missed the lesson): open their saved file, or start from an example page.
3. **Ticks that accept too little** (see What we found). It could be a change to the tool, the lessons or both.
4. **Names.** The orchestrator suggested "Your first page" for the new lesson. That's close to "Your page", now Lesson 3.
5. **Guiding for the new lesson,** and for the current lesson's other steps. Only *Build your page* has it now.

## What we found
Tried in the live tool (0.31.0, Chrome, 1366 × 650) on 23 Dec 2026. *Make it yours*, *Build your page* and *Move the list* were done; the other three steps in the panel were only read.
- **Make it yours** ticked "My page has my own words" after one word changed in the main heading and one list item was added. The sentence about the old plant was still there.
- **Build your page** ticked with "New heading" and "Write something here." never changed.
- **From the code, not tried:** a `changed` check compares with the words the lesson started with. In a lesson that starts empty there are none, so "New heading" would count as changed (`met` in `site-builder/src/core/lesson-checks.js`, waypoints-tools). This matters for the new lesson.
- **App Builder's first lesson isn't quite the model.** Learners try a finished app, then everyone builds that same app from an empty screen. Choosing your own topic would be new here.
