# Site Builder: lessons 2 to 4 (22 Dec 2026)

**Before using these drafts:**
- They were written for Site Builder 0.8.1, so check every step in the live tool.
- Keep one prediction at most in each lesson (Matthew: too much predicting gets stale). Turn the others into things to do, look at or fix.
- Steps done in the tool must make sense on their own, as guided tutorials use the same words.
- When a lesson becomes real, replace its draft here with a link to it.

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

Built in [`content/code/site-builder/your-page/`](../content/code/site-builder/your-page/) (checked in Site Builder 0.21.0).

---

# Lesson 4: One change, whole site

## Plan
~~~yaml
title: One change, whole site
move: Say which file a change belongs in, the page's HTML or style.css.
moveId: which-file-changes
introduces: [css-variable]
recipes: []
assumes: []
reviews: [component-is-elements]
misconceptions:
  each-page-own-look: "Thinks colours are stored in each page, so every page has to be changed"
  code-is-one-file: "Thinks a website is one file"
~~~
**Predict-first:** students can reason about one site with two pages.

| Step | job | form | targets |
|---|---|---|---|
| 1 Which files change? | commit | | each-page-own-look |
| 2 Change the colours | see | | each-page-own-look |
| 3 Behind the look | explain | | move |
| 4 Which file? | do | trace | move |
| 5 Change it by hand | do | modify | code-is-one-file |
| 6 The banner that lost its look | review | | review |

## Student page

A website is more than one file. Each file has its own job.

### 1. Which files change?
A site has two pages, `index.html` and `about.html`, and one `style.css`. You choose new colours. Which files change?

- `index.html` only
- `index.html` and `about.html`
- `style.css` only ✓
- All three

### 2. Change the colours
1. Open the site you made, or press **New** and **Start with an example**.
2. Press **+ Page**, name it `About`, and add a **Hero**.
3. Press **Style** and choose different colours.
4. Read the message, then look at both pages.

- [ ] Both pages changed, and I know which file did it.

### 3. Behind the look
| File | Its job |
|---|---|
| `index.html`, `about.html` | What's on each page, and in what order |
| `style.css` | How everything looks |
| `images/` | The pictures |

Both pages have this line, so they share one look:

~~~html
<link rel="stylesheet" href="css/style.css">
~~~

At the top of `style.css`, each colour has a name. Change it there and it changes everywhere it's used.

~~~css
--primary: #2f5d3a;
~~~

### 4. Which file?
For each change, is it the page's HTML or `style.css`?

1. Fix a spelling mistake in a heading
2. Make all the corners rounder
3. Move the footer's words into the hero
4. Make every button orange

### 5. Change it by hand
Now do it without Site Builder.

1. Press **Export website** and unzip the file.
2. Open `index.html`. It opens in your browser.
3. Open `css/style.css` in a text editor.
4. Find `--primary:` near the top. Change its colour to `purple`, keeping the `;` at the end. Save it.
5. Go back to the browser and refresh.

Which things changed? Check the About page too, by opening `about.html`.

### 6. The banner that lost its look
Sam's home page is fine, but the banner on the About page has no style.

~~~html
<section class="heroo">
  <h1>About us</h1>
  <p>We started in 2024.</p>
</section>
~~~

Which file does Sam need to fix, and what's wrong?

- `about.html`: the class is spelt wrong ✓
- `style.css`: the hero's colours are missing
- Both files

### Answers and feedback
| Step | Answer | Feedback |
|---|---|---|
| 1 | `style.css` only | The look is kept in one place and both pages use it. |
| 4 | HTML, CSS, HTML, CSS | Ask: is it about what's there, or how it looks? |
| 5 | The buttons, on both pages | Other things may change too, depending on the style chosen. |
| 6 | `about.html` | The home page's banner works, so `style.css` must be fine. The class should be `hero`. |

## Teacher notes
**In short:** students change a whole site's look in one place, then do it by hand in the files they downloaded.

**I can:**
- say what the HTML and `style.css` are each for
- choose the right file for a change
- change a colour in a real CSS file

**Why it matters.** Keeping one thing in one place is how people manage big sites, and most software. It's also what lets a site get a new look without rewriting its pages.

**Make it fit your class.** Steps 1 to 4 are the main idea.

| If you want | Try |
|---|---|
| A short version | Steps 1 to 4 only |
| No downloads | Show step 5 on the board. Students read `style.css` in Site Builder instead |
| More support | Do step 4 as a stand-up, sit-down vote |
| More challenge | Change `--radius` or `--background` as well, and guess what will change before refreshing |

**Before class**
- **Try step 5 on a student device.** It needs a way to unzip a file and a plain text editor, which some school devices don't have. If not, show it on the board.
- Unzip fully first. Opening the page from inside the zip may show it with no style.

**Running it**
- **Step 5:** the buttons turn purple, so the site needs at least one button on each page. The hero has one.
- **If a colour does nothing:** check for a missing `;`, and that the file was saved.
- **Good to say:** changes made by hand don't go back into Site Builder. The download is theirs to carry on with.

**Going further:** *How a web page is made*, in the Data pathway, looks at content, structure and style in more depth.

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
