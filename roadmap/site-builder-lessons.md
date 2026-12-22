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

## Plan
~~~yaml
title: What's inside a component?
move: Say which ordinary elements a component is made of, and what makes them a component.
moveId: component-is-elements
introduces: [class]
recipes: [section]
assumes: []
reviews: []
misconceptions:
  component-is-special: "Thinks a hero is a new kind of thing, not ordinary elements in a box"
  copy-adds-style: "Thinks every new card needs its own CSS"
  class-is-a-label: "Thinks the class is only a note, so spelling it wrong changes nothing"
~~~
**Predict-first:** students have seen banners on websites and can guess what's in one.

| Step | job | form | targets |
|---|---|---|---|
| 1 Guess what's inside | commit | | component-is-special |
| 2 Open it up | see | | component-is-special |
| 3 Behind the component | explain | | move |
| 4 Read a card row | do | trace | move |
| 5 One more card | do | modify | copy-adds-style |
| 6 Spell it wrong | do | bug | class-is-a-label |

## Student page

Site Builder has ready-made parts called components. What are they really made of?

### 1. Guess what's inside
A **hero** is the big banner at the top of a page. What do you think it's made of?

- A special tag called `<hero>`
- A picture with words drawn on it
- Ordinary things, like a heading and a paragraph, in one box ✓

### 2. Open it up
Press **New**, then add a **Hero**. In the outline, open it with its small arrow. Was your guess right?

- [ ] I can name the three things inside a hero.

### 3. Behind the component
Click **Hero** in the outline and look at the code.

~~~html
<!-- Component: Hero -->
<section class="hero">
  <h1>Say what your site is about</h1>
  <p>One or two sentences that make someone want to keep reading.</p>
  <a class="button" href="https://example.com">Find out more</a>
</section>
~~~

| Code | What it does |
|---|---|
| `<section>` … `</section>` | The box that holds everything |
| `class="hero"` | The name that gives the box its look |
| `<h1>`, `<p>`, `<a>` | Ordinary elements, like the ones you know |

The look itself is in `style.css`, under `.hero`.

### 4. Read a card row
Click **Page** in the outline, then add a **Card row**. Before you open it, guess: how many things sit **directly inside** the card row?

- 1
- 3 ✓
- 9

Now open it. What is each card made of?

### 5. One more card
You're going to add a fourth card. What will happen to `style.css`?

- It gets new rules for the new card
- Nothing changes ✓
- The card rules are written out again

Click a card in the outline, press **Copy**, and read the message.

### 6. Spell it wrong
Press **+ Page**, choose **Write the HTML**, and swap what's there for this:

~~~html
<section class="hero">
  <h1>Hello</h1>
  <p>I typed this one.</p>
</section>
~~~

You've made a hero by hand. Now change `hero` to `heroo`. What do you think will happen?

- Nothing, because the class is only a label
- The words disappear
- The words stay, but the banner look goes ✓

Try it, then fix it.

### Answers and feedback
| Step | Answer | Feedback |
|---|---|---|
| 1 | Ordinary things in one box | There's no `<hero>` tag. The box is a `<section>`, and its class makes it a hero. |
| 4 | 3 | **9** counts what's inside the cards. **1:** open the card row and count again. |
| 5 | Nothing changes | All the cards have the class `card`, so they share one set of rules. |
| 6 | The look goes | No rule is called `.heroo`, so the box gets no style. The HTML inside is still fine. |

## Teacher notes
**In short:** students open up two components, find ordinary elements inside, and see that the class connects them to their look.

**I can:**
- name what's inside a hero and a card
- explain what a class does
- say why a fourth card needs no new CSS

**Why it matters.** Most site builders and many websites are made from components. Knowing they're ordinary parts in a box makes them easier to change, and easier to fix.

**Make it fit your class.** Steps 1 to 4 are the main idea.

| If you want | Try |
|---|---|
| A short version | Steps 1 to 3 on the board, then step 5 as a class vote |
| More support | Stay with the hero and leave out the card row |
| More challenge | Type a card by hand with `<article class="card">`, then compare it with a built one |
| No typing | Leave out step 6, or show it on the board |

**Running it**
- **Step 5:** the message says "No new CSS: it shares the image and card row rules." Ask what "shares" means here.
- **Step 6:** nothing warns students about the spelling. Ask how they'd find a mistake like this with no message.
- **Extra question:** delete the hero's button. Is it still a hero? Yes: it still has its box and class.

**If they get stuck**
| What you see | Try |
|---|---|
| The card row won't go where they want | Click **Page** in the outline first, then add it |
| No code showing | Press **Code** at the top |
| The banner look won't come back | Check the spelling: `class="hero"`, with both quote marks |

---

# Lesson 3: Your page

## Plan
~~~yaml
title: Your page
move: Plan a page's outline from what its visitor needs, then build it.
moveId: plan-for-a-visitor
introduces: []
recipes: []
assumes: []
reviews: [outline-is-html, component-is-elements]
misconceptions:
  any-order: "Thinks it doesn't matter where things go, as long as they're on the page"
  looks-first: "Starts with colours and pictures before deciding what the page has to say"
~~~
**Predict-first:** everyone has looked for something on a website.

| Step | job | form | targets |
|---|---|---|---|
| 1 Where would you look? | commit | | any-order |
| 2 Try it | see | | any-order |
| 3 Fix it | do | modify | move |
| 4 Three questions | explain | | looks-first |
| 5 Plan yours | do | trace | move |
| 6 Build yours | make | | move |
| 7 Read a friend's page | review | | review |

`introduces` is empty: planning isn't a code construct. If the lint wants an explain step only when something is introduced, this one still needs it.

## Student page

A good page helps someone do something. You'll fix one, then plan and build your own.

### 1. Where would you look?
You're new at school. You want to know **when and where** Bush Club meets. Where on their page would you look first?

- The banner at the top
- The cards in the middle
- The very bottom

### 2. Try it
Press **New**, then **Start with an example**. Find out when and where Bush Club meets. Was it all where you looked?

### 3. Fix it
Change the banner so a new student finds both answers there. Double-click its words to type.

- [ ] The banner says when and where.

### 4. Three questions
Before you build a page, answer these:

| Question | For Bush Club |
|---|---|
| Who is it for? | Students who might join |
| What do they need to know? | What we do, when and where |
| What should they do next? | Come along on Thursday |

The most important answer goes near the top. Colours come last.

### 5. Plan yours
Choose a hobby, a club, or something you know about. On paper:

1. Answer the three questions.
2. Sketch your outline, with the most important things first.

These parts can help:

| If you need to | Use |
|---|---|
| Say what the page is about | Hero |
| Show a few things of the same kind | Card row |
| Put two things side by side | 2 columns |
| Give steps or a list | List |
| Finish the page | Footer |

- [ ] A friend looked at my sketch and could tell who the page is for.

### 6. Build yours
Press **New** and build your page from your sketch.

- Click **Page** in the outline before you add each new part.
- To fill a column, click it in the outline, then add something.
- When the words are done, press **Style** to choose how it looks.

- [ ] My page answers my three questions.

### 7. Read a friend's page
Swap screens with a friend.

1. What is their page for? Find the answer without asking them.
2. Click a component on their page. Which ordinary elements is it made of?
3. Tell them one thing that was easy to find, and one that wasn't.

Swap back and change one thing. Press **Save** to keep your page.

### Answers and feedback
| Step | Answer | Feedback |
|---|---|---|
| 1 and 2 | No single right answer | The time is in the banner, but the place is at the very bottom. |
| 3 | One way | "We walk, draw and look after the bush behind the school. Every Thursday at lunch, at the back gate." |
| 7 | Depends on the page | A hero has a heading, paragraph and button. A card has a picture, heading and paragraph. |

## Teacher notes
**In short:** students find a problem in an example page, learn three planning questions, then plan and build a page of their own.

**I can:**
- say who my page is for and what they need
- plan an outline before I build
- use what a friend noticed to improve my page

**Why it matters.** Builders make it easy to add things, so the harder part is deciding what belongs and in what order. That's true for apps, posters and reports too.

**Make it fit your class.** Planning before building (steps 4 to 6) is the main idea.

| If you want | Try |
|---|---|
| A short version | Skip steps 1 to 3, and build a hero and one other section |
| Several lessons | Stop after step 5, or part way through step 6. Students **Save**, then **Open** next time |
| More support | Give everyone the same outline to build with their own words, or start from the example and change it |
| More challenge | Add a second page, and use the hero's button to link to it |
| A link to another subject | Explain a topic from science, history or a book |
| To follow App Builder | Make a page about their app: what it does, how to use it, how it was made. The app can't go inside the page yet, but a button can link to it |

If your class already uses a planning method, use that in place of the three questions.

**Running it**
- **Step 2:** some students will say it was easy. Ask how long someone would look before giving up.
- **Step 5:** pages without a plan tend to grow by adding parts. Ask "which question does that part answer?"
- **Step 6:** students can only use the built-in pictures for now. Suggest topics that don't depend on photos.
- **Privacy:** pages stay on the computer unless students share the files. Still, ask them to leave out full names, addresses and phone numbers.

**If they get stuck**
| What you see | Try |
|---|---|
| New things land inside a column or the hero | Click **Page** in the outline before adding |
| "I don't know what to write" | Go back to question 2: what does the visitor need to know? |
| All style, no words | Ask them to finish the words before opening **Style** again |
| Their page has gone | Look in **Recent** |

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
