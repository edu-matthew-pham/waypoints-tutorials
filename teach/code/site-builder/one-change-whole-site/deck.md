---
marp: true
theme: default
html: true
---

# One change, whole site

Websites with Site Builder · Pages and their structure

<!-- Speaker note: Students change a two-page site's look in one place, watch style.css update live, sort HTML vs CSS edits, and optionally edit the exported CSS file by hand. About 40 minutes (A rough guide for all seven steps; it hasn't been timed with a class. Steps 1 to 5 and 7 are the main idea and work without downloads.). The Run, Modify and Make slides have the live playground in them; the tutorial link under it is the backup. -->

---

## Today

- I can say what the HTML files and `style.css` are each for.
- I can choose the right file for a change.
- I can change a colour in a real CSS file (when step 6 is included).

<!-- Speaker note: Before class: **Not yet tried with students (23 Dec 2026).** The tool steps were checked by a script in Chrome on a laptop-sized screen. Tablets, trackpads, Safari, Firefox and a real text editor haven't been tried, and the timing is a guess. Site Builder itself is a prototype. Do the lesson once yourself. Students need a computer that can open [Site Builder](https://tools.learningwaypoints.com/site-builder/?lesson=code/site-builder/one-change-whole-site). Steps 2 to 4 are done there, on Bush Club's site, with a guide and ticks. The others stay on the website. Students' own sites aren't touched. There's no sign-in, and work stays in their browser unless they save it. **Try step 6 on a student device first.** It needs a way to unzip a file and a plain text editor, which some school devices don't have. If not, skip step 6 or show it on the board. Step 7 works without it. **The idea:** keeping one thing in one place is how people manage big sites, and most software. It's also what lets a site get a new look without rewriting its pages. **Make it fit your class.** The steps in order: 1 Which files change?, 2 Change the colours, 3 Find where the colours are, 4 Add one more card, 5 Which file?, 6 Change it by hand, 7 The page with no look. | If you want | Try | |---|---| | A short version or no downloads | Do steps 1 to 5 and 7, and show step 6 on the board (or stop after watching `--primary:` change in step 3) | | More support | Do step 5 as a stand-up, sit-down vote | | More challenge | In step 6, change `--radius` or `--background` as well, and guess what will change before refreshing | Teacher: Change the colours: picking a colour palette shows 'Only the top of style.css changed. The HTML is the same.' Have students switch between Home and About to see both update. Teacher: Find where the colours are: keeping **Code** open on the left while opening **Style** on the right lets students watch `--primary:` change live as they click palettes. Teacher: Add one more card: the message says it shares the rules that are already there. Ask what 'shares' means here, and press **See them** to show `.card` in `css/style.css`. Teacher: Change it by hand: **Export website** is in the **Share** menu. Unzip the downloaded folder fully first — opening `index.html` from inside a zip can show it with no style. Buttons turn purple, so each page needs a button (the **Hero** has one). Teacher: Good to say: changes made by hand in step 6 don't go back into Site Builder. The exported folder is theirs to carry on with. -->

---

## Why it matters

> A website isn't one big file. Each page holds its own HTML, and one shared style.css controls how every page looks.

<!-- Speaker note: A website is more than one file. Each file has its own job. -->

---

<span style="background:#dbeafe; color:#1a1a1a; border:1.5px solid #3b82f6; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">💬 Discussion</span>

## Predict

**A site has two pages, index.html and about.html, and one style.css. You choose new colours. Which files change?**

- index.html only
- style.css only
- index.html and about.html
- All three files

<!-- Speaker note: What happens: style.css only. The look lives in one shared file, and both HTML pages link to it. Take two or three predictions before anyone runs it. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## What happened?

* style.css only. The look lives in one shared file, and both HTML pages link to it.

<!-- Speaker note: Reveal after running. Ask who predicted it, and what made them think so. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Run it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/site-builder/one-change-whole-site/?full=step-2#step-2](https://tutorials.learningwaypoints.com/code/site-builder/one-change-whole-site/?full=step-2#step-2)

<!-- Speaker note: This is Bush Club's site. Give it a second page, then change the colours once. 1. Press **+ Page**. Name it `About`. 2. Press **Hero**, so there's something on it. 3. Press **Style**. Scroll down to **Colours**, on the right, and choose different ones. 4. Click **Home**. What happened to it? -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Find where the colours are

**Which part of that line changes?**

- The code after --primary:
- The word --primary
- Nothing in this file changes

* Answer: The code after --primary:

<!-- Speaker note: That code is the main colour. It's kept once, in style.css, and every page uses it. What this step is for: Watching one line of style.css change as they choose colours joins the Style panel to the real file. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Add one more card

The cards on **Home** all look the same, because they share a class, `card`. Does one more card need anything new in `style.css`?

1. On **Home**, open **Outline**. Click one **Card**, then press **Copy**.
2. Read the message at the bottom of the screen. What changed in `style.css`?

<!-- Speaker note: What this step is for: Every card shares the class card, so another one adds nothing to style.css. That's the point of a class. Hints, in order: Can't see any cards in **Outline**? Click the small arrow beside **Card row**. Then click a **Card**, press **Copy**, and read the message at the bottom of the screen. For students who need more support: Skip step 6 and focus on steps 1 to 5 and 7; do step 5 together as a class vote. For early finishers: In the exported `css/style.css`, change `--radius` or `--background` as well, and predict what will change on both pages before refreshing. The hard part, on purpose: Students often think each page stores its own colours, or that a website is one single file. Watching one change in `css/style.css` update both pages — and then spotting a broken `<link>` in `about.html` — clears up both. When students get stuck: They can't see `--primary:` change in step 3. Ask: Is the `css/style.css` tab open on the left? Fix: Click **Code**, then click **css/style.css** before clicking a colour palette under **Style**. / Changing `--primary:` in step 6 did nothing. Ask: Did you save `css/style.css`, and is the `;` still at the end of the line? Fix: Make sure it reads `--primary: purple;` with the semicolon, save the file, then refresh the browser. / The exported page has no style at all. Ask: Was the zip folder unzipped first? Fix: Extract all files from the zip into a normal folder, then open `index.html` from there. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Which file?

**For each change, is it the page's HTML or style.css?**

Groups: The page's HTML · style.css

Fix a spelling mistake in a heading · Make all the corners rounder · Move the footer's words into the hero · Make every button orange

* Answer: Fix a spelling mistake in a heading → The page's HTML; Make all the corners rounder → style.css; Move the footer's words into the hero → The page's HTML; Make every button orange → style.css

<!-- Speaker note: Content and order belong in the page's HTML. Colours, corners and look belong in style.css. What this step is for: Sorting real edits into HTML vs style.css checks whether students can separate content and order from appearance. -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 26px; }</style>

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Change it by hand

See the same colour change work outside Site Builder, in the real files.

1. In Site Builder, press **Share**, then **Export website**. Unzip the folder.
2. Open `index.html` in your browser.
3. Open `css/style.css` in a text editor.
4. Find `--primary:` near the top, change its colour to `purple` (keeping the `;` at the end), and save.
5. Go back to your browser and refresh `index.html`, then open `about.html`. Both have purple buttons now.

<!-- Speaker note: What this step is for: Editing css/style.css in a plain text editor outside Site Builder proves that the exported website is just ordinary files on the computer. Hints, in order: Unzip the downloaded folder first before opening `index.html`. Check that you kept the `;` at the end of the `--primary:` line and saved `css/style.css`. -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 23px; }</style>

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## The page with no look

**Which file does Sam need to fix, and why?**

- style.css: the colours for about.html are missing
- index.html: it needs to pass its look to about.html
- about.html: the link to style.css is spelt wrong

* Answer: about.html: the link to style.css is spelt wrong

<!-- Speaker note: The home page looks right, so style.css is fine. The link in about.html says styles.css with an extra s, so the browser can't find css/style.css. What this step is for: Diagnosing a misspelt stylesheet link makes students reason across files: if index.html looks right, style.css is fine and the bug must be in about.html. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Exit ticket

**If a ten-page website needs its main colour changed, how many files need to be edited? Why?**

* One: `css/style.css`, because all ten HTML pages link to that same stylesheet.

<!-- Speaker note: Students answer on paper or a mini whiteboard before the reveal. Anyone who cannot answer needs the main idea again next lesson. Where this leads: Next: a button that adds a class while someone is using the page ([A button that changes the page](/code/site-builder/a-button-that-changes-the-page/)). Going further: *How a web page is made*, in the Data pathway, looks at content, structure and style in more depth. -->
