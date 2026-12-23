# Site Builder lessons: review notes (started 23 Dec 2026)

Matthew is going through the Site Builder lessons as a learner would, starting with Lesson 1 and its guiding, and talking each point through with an assistant.
These notes are kept up to date so any assistant can take over.

## Where we're up to
- **Settled:** 31 decisions (below). **14 changes parts of 1 to 3.** **Writing a lesson? Start with Guide for lessons, next.**
- **Live (23 Dec 2026):** all six lessons, up to decision 31, with the tool at 0.39.1. Published by run 51258390911 and checked; the result is at the top of [`site-builder-lessons.md`](site-builder-lessons.md).
  - 195 core and 187 browser tests passed in Chrome at 0.39.0. Not tried: Safari, an iPad, a screen reader, or learners. Matthew hasn't tried Lessons 5 and 6.
- **Reviewing now:** Matthew has had enough of checking each step (23 Dec 2026). Use the checklist below first, and bring him a finished set.
- **Next:** watch two or three learners do the lessons before changing much more.

**How to carry on**
- **Check a lesson against the checklist below before Matthew sees it,** and fix what it finds. Ask him only about real choices, one at a time.
- After each thing is settled, add it here: what, why, and what was turned down. Ideas not agreed stay under Open.
- Pull, then push this file straight to `main`. Nothing goes live without a publish. The repo is public, so keep private matters out.
- **When the review is finished:** add the decisions to `site-builder/plans/site-builder-guided-tutorials-plan.md` in waypoints-tools and to `roadmap/site-builder-lessons.md` here, split into changes to the tool and changes to the lessons. Then write a short summary for the orchestrator chat.

## Guide for lessons, so far
Also in `roadmap/site-builder-lessons.md`, with how to write a step. Update both when a rule changes.
A short version of the decisions below, for whoever writes the next lesson. These are defaults with reasons, not fixed rules. Numbers are the decisions they come from.
- **Start from their own work:** an empty page and their own topic, then carry that page on. Type it first, then use the tool (14). No example that does the job for them (1 to 3, 14).
- **Guide the first time they meet something; leave it open after that** (10, 13). In between, reduce the help bit by bit, and bring it back for something new. **Hint** has the full answer (15).
- **Guided means explicit:** one thing at a time, with a few words saying what to do. Otherwise no ring, and other help instead (10).
- **Keep guided and free parts in separate steps,** so the ring doesn't stop halfway through one (13).
- **Let steps check themselves where they can,** part by part. Tick by hand for free choices and for looking (7, 8).
- **Say where a setting is, not only what to set.** "Set the heading to Level 1" was read as "type Level 1" (11).
- **Never judge their writing.** Only the tool's own starting words don't count (6).
- **Check exact typing only where something else depends on it** (9).
- **Steps work in any order** (20). Check only what the step is about, not something from another step.
- **If a step needs earlier work, say so, with a way back** (20). Give it `uses`. Never lock **Next**.
- **Hold a message only while its question is showing** (20). The tool does this for `ask`.
- **Done means correct** (20). Check that end tags are there with `closed: true`, even where a browser forgives it.
- **Lessons in the tool are for building** (29). Introduce planning with a finished example, then leave it for paper or class.
- **One idea in each lesson** (26). Move anything dense to where it's needed (23).
- **Show an example picture where words aren't enough** (25), on another topic, and never the code.

## Before Matthew sees a lesson
What he keeps finding, as questions to ask of every step. Go through the lesson as a learner, in the tool, first.
The points that suit any tool are also in [`rules.md`](rules.md#check-a-lesson-inside-a-tool) (T28), with a reason for each. Update both when one changes.

1. **Can every question be answered there?** One question at a time, each with its answers. No "What happened?" with nowhere to say (27).
2. **Could they know the answer?** Ask about something they can see, or have been told (27).
3. **Is it true?** A class doesn't make the look. `style.css` does (27).
4. **Does it say which page, and where on it?** "On your new page", "On **Home**, in **Code**" (28).
5. **Does it say why, before what?** If a step seems pointless or vague, it probably is (28).
6. **Is it about building?** Planning and other thinking go on paper or in class (29).
7. **An example first for anything new, then their own** (28). With less help the second time.
8. **Does a finished step mean finished work?** No placeholder words left, nothing half done (22, 28).
9. **Is one thing pointed at, with words that match it?** (10)
10. **Can they see the instruction without scrolling,** at 1366 × 650? Cut words until they can.
11. **What if they skip, or their site isn't there?** (20, 28, 30)
12. **Do the button names match the live tool today?** Other chats move them.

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

**Changed by 14:** they do type HTML, from the start.

### 2. The new lesson: same four parts, own topic, then free choice (23 Dec 2026)
**What:** everyone starts empty and builds a main heading, a sentence, a picture and a short list, about something they like. Then they pick a look in **Style** and add or move anything. They finish with **Preview** and **Save**. The outline and code aren't explained until Lesson 2.

**Why**
- A blank page with no direction is hard for a beginner, and four parts already make a real page.
- Guiding and ticks know what to look for.
- Lesson 2 can count on every page having those parts. It needs the list for "what's inside what".

**Turned down:** *free choice from the start, with a list of ideas.* More personal, but much less could be guided or ticked, and Lesson 2 couldn't rely on what's on the page.

### 3. Lesson 2 edits the page they built in Lesson 1, as HTML (23 Dec 2026)
**Changed by 14:** Lesson 2 still carries on from their own page, but builds it with parts. They've already typed the HTML in Lesson 1.

**What:** Matthew's idea: build from scratch, then edit your own work. Lesson 2 opens with their Lesson 1 page. They see it as code, then edit the HTML: change words, add a list item, lose a closing tag and fix it. Editing means the HTML "at this stage", so it can be looked at again later.

**Why**
- The page is already theirs, so there's no example to replace.
- They don't build the same page twice.

**Turned down:** *the plant page as the starting point,* and *the "Build your page" step,* which the new lesson replaces.

**The tool would need** (not built; how each one works is the assistant's suggestion)
- **Bring the page across.** Each lesson keeps its own site now. Lesson 2 would pick up the Lesson 1 page from the same browser.
- **Make a typed copy.** A built page's code can only be read. The original stays, so the two can be compared.
- **If their page isn't there** (another computer, or a missed lesson): open their saved file, or start from an example page.

### 4. The guide marks places inside the code (23 Dec 2026)
**What:** in Lesson 2 the guide highlights the words between tags, or the tag to change, and shows where a new `<li>` could go. It highlights as App Builder does, but never locks. For "change some words", it highlights all the words between tags, not one place at a time.

**Why**
- Most of Lesson 2 happens in the code, and the ring can only go round fixed places on the screen (`src/core/lesson-guide.js`).
- Highlighting all the words shows the pattern, and learners choose what to change.

**Turned down:** *one place at a time.* It's easier to follow, but it turns into filling in blanks.

**Suggested details** (the assistant's, shown in a mock-up; not built)
- A dashed line between rows, saying "New item here", for where something could go. Learners still write the `<li>`.
- **Guide** turns the marks off. They move with the code, and go once that part is done.
- Places are found by what they are, such as the end of the list, so they work on anyone's page. If the code is half-typed and the place isn't certain, show nothing.
- The code box already draws marks beside lines for a missing closing tag (`drawSpots` in `site-builder/src/ui/write.js`), so there's something to build on.

### 5. Green with a ✓ means "this part does what the step asked" (23 Dec 2026)
**What**
- For "change some words", one change is enough. That part turns green with a small ✓, and the other highlights fade. They can still be changed. Undo turns it back.
- A later step may ask for something specific, such as putting `</h2>` back. It turns green only when that's there. The mark follows the same rule as the tick, so the two always agree.
- Not there yet stays orange, never red.

**Why**
- The page is already in their own words from Lesson 1, so changing every part is busywork.
- One green means one thing to learn. The ✓ means it doesn't rely on colour alone.

**Turned down:** *asking for every highlighted part to be changed,* and *a second colour for "this is right",* which could make plain green look half right.

### 6. Ticks wait until the tool's starting words are replaced (23 Dec 2026)
**What:** a page that still says "New heading" or "Write something here." doesn't earn its tick. **Check my work** says which part still has them. Any words of their own count, as it never judges writing. Any picture counts, even the first one. **Next** still works. The step's words ask for it too.

**Why:** otherwise someone could click four buttons, type nothing and be told they're done. Lesson 2 would then open on a page that isn't really theirs.

**Turned down:** *only asking for it in the step's words.* It needs no tool work, but the tick would still say "done" on an untouched page.

**This means:** a change to the tool's checks, which any later lesson can use.

### 7. Steps finish by themselves: green, "Done", then Next shows it's ready (23 Dec 2026)
**What:** Matthew's aim: where a step is checked, it turns green and says it's done without anyone pressing anything, and **Next** shows it's ready. **Next** still works before that.

**Why:** learners can see they've finished and where to go, without having to judge it or ask.

**What's there now:** steps with a check already turn green by themselves, and **Next** goes from an outline to solid blue. Steps without a check are ticked by hand: *Compare the outlines* and *Behind the outline* in the current Lesson 1, and every step in Lessons 2 to 4.

**Ticking by hand is fine where it's needed** (Matthew), such as a step that's only looking. It's pressed before moving on, so there's still something to complete. *Suggested by the assistant:* also show the word "Done", which only screen readers get now.

### 8. The panel shows what's left in a step that checks itself (23 Dec 2026)
**What:** each numbered part gets its own ✓ when it's done. The line at the bottom says what's left, such as "Your list has 3 items. Add one more.", then "Done. Press Next when you're ready." Only steps done by hand have a box to tick. **Check my work** goes from steps that check themselves, as the bottom line already says it.

**Why:** in *Make it yours*, Matthew thought he'd finished when he hadn't. The line at the bottom looked like a box to tick, so he tried to click it, then realised he didn't have four items.

**Turned down:** *leaving one line for the whole step,* which doesn't say which part is missing.

### 9. Check exact typing only where it has to be exact (23 Dec 2026)
**What**
- **Exact:** names that something else refers to, such as an id, a class, a file name or a link. One wrong letter breaks the connection.
- **Otherwise, what the code means:** spaces, indenting and line breaks don't matter in other code the lesson gives.
- **Their own words are never compared.**
- Where a lesson gives code to type, a **Put this in** button is offered once they've tried, as in App Builder (`app-builder/src/ui/tutorial-panel.js`). It isn't offered for a new `<li>` in Lesson 2, as writing it is the point there.

**Why:** "Not quite" should mean something would really go wrong. Copying long code isn't the skill being taught.

**This means:** the new Lessons 1 and 2 don't need it, so it can be built after the marks and ticks. *What's inside a component?* has the first use: a hero typed by hand.

**Turned down:** *checking every character everywhere,* as App Builder does for its expressions.

### 10. Guiding is explicit, or it's off (23 Dec 2026)
**What:** Matthew's rule: if something is highlighted, it's as explicit as in App Builder. The ring goes round one thing at a time, such as **Paragraph**, then the words to type over, with a few words beside it saying what to do. Where that isn't possible, such as the free choice at the end of Lesson 1, there's no ring. It still never locks (Decision 4).

**Less guided steps use other help, not a vaguer ring** (Matthew: explicit is guiding at full force, and there are other strategies for less). *Suggested by the assistant,* from what App Builder has:
- **Guided:** the ring leads one thing at a time, with a label.
- **Open:** no ring. The step's words, the ✓ on each part, the line saying what's left and **Hint** do the helping. **Show me** brings the ring up for the next thing, only when asked.
- Guide the first time something is met, then leave it open the next time. In Lesson 1, building the four parts is guided and the free choice has no ring.

**Why:** the ring round all the Add buttons left him not knowing why they were ringed. Highlighting everything a bit doesn't work well.

**Turned down:** *ringing a whole group of buttons,* which was the earlier rule ("where to go, not the answer") in the guided tutorials plan. A step where finding the answer is the point should have no ring.

**Check when testing:** Decision 4 highlights all the words between tags for "change some words". With a label such as "Change any of these words" it may be explicit enough. If not, highlight one place.

### 11. The first heading on an empty page starts as Level 1 (23 Dec 2026)
**What:** the first heading on a page with no headings is Level 1. After that they start at Level 2, as before. It can still be changed. Where a lesson asks for a level, it says where: click the heading, then choose **1 (main heading)** under **Level** on the right.

**Why:** nearly every page needs one main heading, and the new Lesson 1 needn't mention levels. "Set the first heading to Level 1" was read as "type Level 1".

**Turned down:** *only rewording the step,* which would bring in levels in a beginner's first few minutes.

### 12. A way back for the browser tab (23 Dec 2026)
**What:** a **Same as page name** button beside the browser tab box. An emptied box means the same. A new site's Home page keeps "My site" as its tab.

**Why:** after **Change** there's no clear way back. They follow each other only while they're exactly the same (`src/ui/props.js`, waypoints-tools), and nothing says so.

**This means:** a small tool change, separate from the lessons.

### 13. Guide the first time, and keep guided and free parts apart (23 Dec 2026)
**What:** learners are guided the first time they meet something, including **Style**, **Preview** and **Save**, and it's left open after that. A step is either guided or free, not both. So *Make it yours* splits into **Choose a look** (guided) and the free choice (no ring, ticked by hand), and *See it as a visitor* is guided and ticks itself. Matthew wants the rule kept for later lessons.

**Why:** in Lesson 1 the guiding stopped partway through, just as new buttons came up, and he wondered if that was a mistake.

**Turned down:** *leaving those steps unguided and ticked by hand,* which is how they were first built.

### 14. Type HTML first, then use the tool (23 Dec 2026)
**What:** Lesson 1 is typing. Learners start empty and type the same four parts, on their own topic, with the page showing beside the code. Lesson 2 makes that page again with the **Add** buttons, and they see that both have the same HTML.

**Why:** Matthew's comparison is learning maths before using a calculator: they discover HTML before a tool writes it for them. The buttons then save work they understand. It also matches the levels plan of 22 Dec.

**Turned down**
- *Building first, as Lesson 1 was built:* once a button makes a heading, typing the tags feels like a step backwards.
- *Building, then editing, then writing a page from scratch in Lesson 3:* a gentler start, but the same problem.

**Still stands from 1 to 3:** empty page, own topic, the same four parts, then free choice, and one page carried from lesson to lesson.

**This means**
- The page built for Lesson 1 becomes most of Lesson 2.
- Marks inside the code (4 and 5) are needed for Lesson 1.
- Lesson 2 needs their typed page brought across. It no longer needs a typed copy of a built page.

### 15. Less guidance as things become familiar (23 Dec 2026)
**What:** guidance is gradually reduced on things learners have been introduced to and hopefully know. It comes back when something is new. In Lesson 1:

| They make | They're given | Because |
|---|---|---|
| Heading | The whole line, with their own words inside | The idea of a tag is new |
| Sentence | Only the tag's name, `p` | The same pattern again |
| Picture | The whole line | A new kind: no closing tag, and a file name |
| List | One `<li>` inside a `<ul>` | A familiar pattern, with one new idea: things inside things |

**Hint** shows the full line, so anyone who isn't ready still has it.

**Why:** Matthew's aim is the zone of proximal development: work they can do with some help, moving towards doing it alone. If they copied every line, there'd be little to discover.

**Turned down:** *the full line for the sentence too,* with a second paragraph written alone. It's gentler, so it's the first thing to try if learners get stuck there.

### 16. "Lose a closing tag" goes at the end of Lesson 1 (23 Dec 2026)
**What:** everyone does it, on their own page: delete the `</h1>`, see what changes, then put it back.

**Why:** they've just been typing closing tags, so it answers "why do I need these?" They'll do it by accident anyway, so it's worth seeing once on purpose. In Lesson 2 the tool writes the tags, so the question doesn't come up.

**Turned down:** *keeping it in Lesson 2,* and *making it an extra for early finishers.*

### 17. The steps of Lessons 1 and 2 (23 Dec 2026)
**Lesson 1, agreed by Matthew:** type a heading, add a sentence, add a picture, add a list, lose a closing tag, see it as a visitor. **Choose a look** waits for Lesson 2. In *Lose a closing tag* they say what changed on the page first, and the message about their code waits until they have. Then they use it to find the fix.

**Lesson 2, chosen by the assistant while building, for Matthew to check:** start a new page, add the first three parts, add the list, look underneath, read the outline, choose a look, make it yours.
- *Behind the outline* became *Look underneath* and *Read the outline*. The next lesson needs learners to read the outline.
- *Move the list* is left out, to keep the lesson to one idea.
- *Choose a look* points to **Editorial** and **Night**. Some styles, such as **Playful**, barely change a page with no banner or cards.

### 18. When they mistype, say what the slip is (23 Dec 2026)
**What:** all of this is in 0.33.0.
- **The lesson panel says the real mistake,** such as "This starts as `<h1>` but ends with `</h2>`", in place of "Now close your heading". The ring moves to it. Something that may be half typed waits about three seconds.
- **Hint is the "I'm stuck" button.** While there's a mistake, it explains that first. **Show me** puts their line beside the line put right. They make the change.
- **Tags in pairs:** with the cursor in a tag, the one that goes with it lights up. One with nothing to go with turns red.
- **Only real tags are blue.** `<hl>` is red.
- **New messages:** words with no tag round them, a paragraph or list inside a heading, and a missed `<`. A sentence typed inside the heading no longer ticks its step.
- Steps that ask them to break something, or with a question about it, keep their own words.

**Why:** Matthew saw that it works if you type it right, but gives little help with a typo. The code checker knew most slips; the panel didn't use it.

**Turned down**
- *Closing tags automatically in Lesson 1:* typing them is the practice. It could come in later lessons.
- *A separate "I'm stuck" button:* it would compete with **Hint**.
- *An HTML checking plugin (html-validate, HTMLHint, parse5):* tried on 12 small mistakes. Their messages are for developers, and none caught words with no tag. html-validate would also more than double the tool's size.
- *CodeMirror, a code editor plugin, for now:* about 560 KB, and the guide and picture tools would need rebuilding round it. Look again if learners write much longer pages.

**Later, if they can edit the whole page:** content after `</body>` or `</html>`, and loose words in the `<head>`. For now, only a whole pasted page can have these, and one message covers that.

### 19. The lesson panel goes beside the code (23 Dec 2026)
**What:** it starts on the left, so it reads instruction, code, page. **⇆** moves it to the right, and the browser remembers. The label beside a mistake says what to do, such as "Make this `</h1>`", not "Look here". Lessons don't say which side the panel is on.

**Why:** Matthew found the instructions too far from the typing. At 1366 pixels wide they were about 1,100 pixels apart, and are now about 270. No other panel gets smaller or covered.

**Turned down:** *a floating panel, as in App Builder.* At this size it would always cover the code, the page or some buttons. *A panel that follows the cursor:* learners should always know where to find it.

**The cost:** settings are now furthest from the instructions. The ring and its label help there.

### 20. Steps in any order, and Done means correct (23 Dec 2026)
**What happened:** Matthew pressed **Next** before finishing the list. *Lose a closing tag* checked for the list inside the heading, so it could never pass. The message was held for a question that never showed, so he was stuck. A list with no `</li>` also said "Done".

**What:** the first four are rules for every lesson.
1. **Check only what the step is about.** *Lose a closing tag* now looks for the heading's missing end tag, whatever else is on the page.
2. **Warn only when it matters, and never lock.** A step that works on something they skipped says so, with a button back to that step. Skipped steps stay unticked.
3. **Hold a message only while its question is showing.**
4. **Done means correct.** Every `<li>` needs its `</li>`. If something breaks after a tick, the tick stays and the panel adds "Line 14 needs fixing."
5. **Where could it go?** is beside the message under the code, in place of **See in outline**. The fix is in the code, so the help is too. The Outline tab keeps its mark and shows what got caught.

**Turned down:** *ticks worked out again after every change, as in App Builder.* Undoing work removes them there, and *Lose a closing tag* breaks the page on purpose. *Locking Next,* or a warning every time: learners may have a good reason to skip.

### 21. Closing tags automatically, but only later (23 Dec 2026)
**Changed by 22:** end tags are added from Lesson 1's list onwards, and **Choose image…** is built.
- **Lesson 1:** no autocomplete. Typing `</h1>` is the skill, and *Lose a closing tag* depends on it.
- **Later lessons:** type `<p>` and `</p>` appears after the cursor. A lesson turns it on once learners can close tags themselves (14, 15).
- **Outside lessons:** an option, off to begin with.
- **Choose image…** shows beside the code in the normal view, not only in **Full screen**. File names have to be exact, and guessing them teaches nothing.

**Turned down:** *pop-up suggestions, as in VS Code.* They cover the code, learners can pick one without reading it, and beginners need only about ten tags.

### 22. Done is live, and the tool adds end tags (23 Dec 2026)
**What Matthew found:** the picture step said Done while he was still typing, then "Done. Line 12 needs fixing" when he clicked away. He also skipped a step by pressing **Next** twice.

**What:** all in 0.36.2.
1. **No tick while there's a mistake in the code,** the line being typed included. The tick is live while the step is open. Once they go on it stays, and going back to something broken says "You finished this step, but line 12 needs fixing now."
2. **The picture step** needs a picture that shows and some words in `alt`. A name nearly right gets "Did you mean images/river.svg?" If "A plant in a pot" is left on another picture, a tip says so.
3. **End tags are added as they type,** except in Lesson 1's first two steps (`end-tags: typed`), where they type their own. Typing one anyway never makes two, and a deleted one stays away. **Options** turns it off.
4. **Choose image…** is beside the code.
5. **An extra `<` or `>`** and a closing quote in the wrong place get a message.
6. **A double-click on Next or Back** counts once.

**Why end tags sooner than 21 said:** Matthew sees little harm, as *Lose a closing tag* shows why they matter. Typing the first two by hand stops them getting a second `</h1>` while following "type this".

**Checked by script**
- *Typing:* all 331 one-character slips in Lesson 1's first four steps get a message and no tick. It's a test now (`tests/browser/typing-slips.test.mjs` in waypoints-tools). Add each lesson that has typed steps.
- *Building:* a pretend student did about 10 to 25 random things in Lesson 2 (added, deleted, undid, skipped), then followed the steps. Eight different runs could all finish. It found that a chosen style is hard to get back to, so the step now says to press **Style** again. A small sample, and it can't tell what's confusing.

### 23. No cards in *What's inside a component?* (23 Dec 2026)
**What:** the lesson uses a hero only, and ends at *Spell it wrong*. Cards come in *Your page*, where a page has a use for them. *Add one more card* moves to *One change, whole site*, where it shows why a class saves writing.

**Why:** Matthew found the card row an extra, dense idea: a card, a `div`, an `article` and three levels of nesting at once.

**Turned down:** *making the card steps optional.*

### 24. CSS comes later, with a small look at it first (23 Dec 2026)
**What:** the lesson says a class is a name, and `style.css` says how anything with that name looks. It shows three simplified lines for `.hero`, to notice, not learn. *One change, whole site* is where `style.css` is taught.

**Why:** learners have used **Style**, but haven't met CSS. Without a word about it, a class seems to work by magic.

### 25. Example pictures, where words aren't enough (23 Dec 2026)
**What:** Matthew's idea, from Grok Learning: show the finished thing. The picture is a small page, drawn by the tool from real HTML, so it can't go out of date. It's labelled "An example", uses another topic, shows the page and never the code, and opens larger.
- **In the step:** when they're making something new that words don't show.
- **In the hint:** for "what happened?" steps, so it doesn't give the answer away.
- **In the hint, or none:** when they're making it their own, so they don't copy it.

### 26. One idea in each lesson, and a quick tour (23 Dec 2026)
| Lesson | Its one idea |
|---|---|
| *Type your first page* | Tags say what things are |
| *Same page, two ways* | The tool writes the same HTML |
| *What's inside a component?* | Ordinary parts in a box with a class |
| *Improve a page* (was *Your page*) | Find what a visitor needs, then improve the page to match |
| *One change, whole site* | One file controls the look |

**Pace:** the course goes faster than most HTML courses. Matthew is fine with that, if it's considerate. The first lesson's teacher notes say it's a quick tour. (*Your page* had one typed part with no guide, to show whether the tags had stuck. It went with 28.)

### 27. One question at a time, with somewhere to answer it (23 Dec 2026)
**What Matthew found** in *What's inside a component?*, now fixed on the branch:
- **Two questions, one answer.** "Did your page change? Where is your heading now?" had one set of answers. The first is now a statement.
- **A question with no answer to give.** "What happens to your heading and sentence?" had nowhere to answer. It's now the step's check.
- **"What makes this look like a banner? Its class"** was wrong, and learners couldn't have known. A class is only a name, and `style.css` has the look. *Find its class* now asks what they can see: what else is in the tag. What the name does comes when they add one.
- **The `heroo` step is guided,** round the name in the quotes. Changing something inside a tag is still new. The mark waits while there's a question to answer.
- **`End` stopped where a long line wraps.** **Home** and **End** now go to the ends of the whole line, and are meant to work on a Mac too (not tried on one).

**Stays unguided:** finding **Hero** in **Outline**, as the lesson before covered it.

### 28. Planning starts small in Lesson 1, and is taught on Bush Club (23 Dec 2026)
**Changed by 29:** Lesson 4 is *Improve a page*, and nothing is filled in. The table to type in was built and taken out.

**What Matthew found:** *Your page* was too open and vague. It asked learners to plan a site they'd already half built, and the questions didn't lead to words for the page. He also changed the wrong page, and the Biscuit example mixed in with "your page" was confusing.

**What**
- **Lesson 1 asks who might read the page,** and what they'd want to know. One question to think about, not a table. The sentence and the list are for that reader.
- **The new page in *What's inside a component?*** is about one thing from their list. They name it, and write the hero's heading and sentence. The button waits.
- **Lesson 4 is *Plan a page*,** all on Bush Club: be the visitor, fill in a plan, fix the banner (sentence and button together), change a card, add a list, be the visitor again.
- **The plan is a small table in the lesson panel.** Each row says where its answer goes on the page. Two rows are done, and three need a few words. Later steps show the rows they need, with the whole plan there to open. It's kept with their progress and in the saved file. Their answers are never judged.
- **Lesson 5: *Improve your own site*.** The same questions for their own site (built since, 31).
- **One example in the whole course.** Bush Club replaces Biscuit. When a learner's own site isn't in the browser, every step says whose site this is.

**Why:** an example comes first for a new idea, then their own. "Start from their own work" (1 to 3, 14) still suits practising something they know.

**Turned down:** *planning on paper only* (the lesson mentions it), *planning and making a new site in one lesson* (too much), and *turning Bush Club's site into theirs* (it leaves their own site behind).

**Taken out:** *Type one part yourself* and *Try it on someone*. The first may suit extra practice in Lesson 1.

**A lesson from this:** agree the plan before building a lesson (`rules.md` T14).

### 29. Lessons in the tool are for building; planning is done outside it (23 Dec 2026)
**What Matthew found:** Lesson 4 mixed two ideas, building a page and learning to plan one. The tool should be about building. Planning can be done offline, so it shouldn't get too much of the lesson. It's now rule T27 in `rules.md`.

**What:** Lesson 4 is *Improve a page*. Bush Club's page already exists, and learners make it better.
1. **Be the visitor:** what's hard to find? Where the club meets.
2. **What's missing?** Nothing says what to bring.
3. **Fix the banner, update a card, add a list:** guided. The club's finished plan shows the answers each step needs.
4. **Be the visitor again:** does it work better now?
5. **Next lesson:** the same questions, on paper, for their own page (31).

**Why:** learners notice the problems first, so the plan has a reason. Its answers are notes, which they turn into sentences on the page.

**Turned down:** *a table to fill in, in the tool.* It took over the lesson, and they typed things twice.

**Their own site** (made in Lessons 1 to 3) isn't touched here. It comes back in Lesson 5, with less help.

### 30. Say what isn't finished, at the end (23 Dec 2026)
**What:** once the last step is done, the panel lists any steps that aren't, with a button to each. Nothing is locked (20).

**Why:** Matthew skipped ahead, and nothing told him some steps were incomplete.

### 31. Check against his feedback first (23 Dec 2026)
**What:** Matthew was tired of reviewing, and asked for his feedback to be applied without him. The assistant went through all the lessons with the checklist above.

**Fixed**
- *Type your first page:* two questions with nowhere to answer are now statements.
- *Same page, two ways:* "Did it change as well?" is now a question with answers. The free choice at the end has a purpose: one more thing for their reader.
- *What's inside a component?:* each step says which page.
- *One change, whole site* is rebuilt. It opens on Bush Club's site, and the three steps in the tool are guided and tick themselves. The tool's **Export website** had moved into **Share**, so the lesson says that.

**New: *Improve your own site*** (Lesson 5). Their own site comes back. They answer the four questions on paper, finish the banner and its button, add a part that answers another question, and try it on someone. There's less guiding than on Bush Club's page.

**Moved:** the questions for paper are at the start of Lesson 5, not the end of Lesson 4, where they'd be said twice.

## Next bundle: changes to make together
Nothing yet. Add what comes up.

## Later: line up with App Builder
Matthew, 23 Dec 2026: at some point, look at how consistent the two tools' lesson panels are, as some changes here might suit App Builder too. Not planned yet. *Suggested by the assistant:* do it once these changes have been tested here, and compare both ways.
- **Could go to App Builder:** the line that always says what's left (it waits for **Check my work**), and the box straight under the instructions.
- **Could come from App Builder:** **Show me** (Decision 10), **Put this in** (Decision 9), and showing a guided step one part at a time.
- **Does the same job already, but looks different:** App Builder's green "Step done! Next: …" banner, with its own **Next**, and our "Done. Press Next when you're ready."
- **Different on purpose, so far:** App Builder can lock a step to the ringed control. Site Builder never locks.

## Open: not agreed

1. **Tool work still to do:** **Show me** on open steps (10; 18 has it for mistakes only), **Same as page name** (12), exact typing with **Put this in** (9). Highlighting all the words between tags (4) wasn't built, as no step uses it now.
2. **Names.** *Type your first page* is the assistant's suggestion.
3. ***What's inside a component?*, rebuilt by the assistant to the rules above** (23 Dec 2026). For Matthew to check as a learner:
   - **It carries on with their site** from *Same page, two ways*. They add a page, so the hero is at the top and has the only main heading. On their finished page it landed at the bottom, with a second one.
   - **They make a hero by hand on the page they typed in Lesson 1.** The old step pasted a ready-made one.
   - **Agreed with Matthew: the box first, then the class.** He saw that nothing before this lesson said what a section is. They type `<section>` round their heading and sentence, and the page looks the same, but the outline shows both inside it. Then `class="hero"` makes the banner. So a section groups things, and the class gives the look. It's explained where they first see one, as a box like `<ul>`. Lessons 1 and 2 stay as they are, as a section there would do nothing they could see.
   - **Steps:** guess (website), add a hero, open it up, find its class, put yours in a box, give it a class, spell it wrong. The card steps are out (23).
   - **Guided:** what's new (hero, its class, the typed box and class). The rest has hints only.
   - **In the panel, a question's own words aren't shown,** only its answers. The numbered part has to ask it.
   - The old table of code and meanings is gone. The question after *Find its class* covers it.
4. ***Improve a page*, for Matthew to try as a learner** (29). Chosen by the assistant:
   - The plan's answers, and the outdated card (planting is finished, and the club now builds nest boxes).
   - The banner step ticks when its words change, even if they still don't say where. The last step asks learners to check.
   - The button still goes to the cards, so the lesson says it takes them down the page to find out more.
   - The address changes from `your-page` to `improve-a-page`. The old one forwards.
5. **Chosen by the assistant in Lessons 5 and 6, for Matthew to check:** their own site needs its last page to have the banner, as *What's inside a component?* leaves it. The third part of *Try it on someone* asks if the person could say what to do next. *One change, whole site* stays on Bush Club's site, so an experiment with colours doesn't change theirs.
6. **Suggested by the assistant:** optional extra practice at the end of *Type your first page*; publish again once the lessons are merged; watch a few learners do the first lesson.

## What we found
Tried in the live tool (0.31.0, Chrome, 1366 × 650) on 23 Dec 2026. *Make it yours*, *Build your page* and *Move the list* were done; the other three steps in the panel were only read.
- **Make it yours** ticked "My page has my own words" after one word changed in the main heading and one list item was added. The sentence about the old plant was still there.
- **Build your page** ticked with "New heading" and "Write something here." never changed.
- **From the code, not tried:** a `changed` check compares with the words the lesson started with. In a lesson that starts empty there are none, so "New heading" would count as changed (`met` in `site-builder/src/core/lesson-checks.js`, waypoints-tools). This matters for the new lesson.
- **App Builder's first lesson isn't quite the model.** Learners try a finished app, then everyone builds that same app from an empty screen. Choosing your own topic would be new here.
- **"Set the first heading to Level 1" can be read as "type Level 1".** Matthew did that in *Build your page*. The panel draws **Level 1** like a button, but there isn't one: the setting is a list called **Level**, and the choice is "1 (main heading)".
- **Numbered parts don't tick by themselves today.** With part 1 done, the highlight moved to part 2 but part 1 looked no different, so it seemed not to have worked. Only the whole step gets a tick. Decision 8 covers this.
- **The ring round all the Add buttons didn't explain itself.** In *Build your page*, with one heading added, Matthew didn't know why they were ringed. It stays there until the page has a paragraph, a picture, two headings and a list of four, but nothing on the screen says so.

### Lesson audit fixes (23 Dec 2026, Matthew approved)
The audit found two misleading page-name ticks, a typo experiment that could pass without the typo, a premature picture tick, a colour-specific hint and two layout issues. Require Built/About exactly, the actual `heroo` class, and an explicit picture choice (including the default). Feedback now asks about spacing rather than assuming a coloured banner. Builder layout and guide changes are on the audit branch. Publish these lessons only after the compatible Site Builder is live; no publish from this chat.
