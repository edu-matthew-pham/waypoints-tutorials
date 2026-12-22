---
order: 1
unit: structure
moveId: outline-is-html
recipes: [heading, paragraph, image, attribute, list]
title: Same page, two ways
summary: Make one page twice, by typing its HTML and by building it from parts, and find out that both have the same structure.
language: html
hook: "Most people who make websites use a builder. Underneath, every builder is writing the same thing: HTML."
---
A web page is made of things inside other things. You'll make one page twice, by typing it and by building it, and see what matches.

## Count the things

```step
stage: predict
code: page.html#plant
insight: "Students often count lines of code, or count list items as if they sat beside the list. The indents and closing tags give enough to reason from, so a guess first makes the outline in step 4 mean something."
check:
  type: predict
  q: "How many things sit directly on the page, not inside something else?"
  options: ["9", "8", "5", "1"]
  fault: logic
  misconception: every-line-a-thing
  actual: "5: a heading, a paragraph, a picture, another heading and a list. The three list items are inside the list, and </ul> only closes it."
```

Here's the code for a small page. How many things sit **directly on the page**, not inside something else?

Answer below first. You'll check it when you build the page. Then get your page ready:

1. Open <a href="https://tools.learningwaypoints.com/site-builder/" target="_blank" rel="noopener">Site Builder</a> (it opens in a new tab) and choose **Write the HTML**.
2. Press **Copy** on the code above, then paste it over what's in Site Builder.

## Make it yours

```step
tool:
  name: site-builder
  starter: page.html#plant
  check:
    page: typed
    needs:
      - { changed: h1, say: "Your main heading still has its first words." }
      - { has: li, inside: ul, count: 4, say: "Your list needs one more item, with words in it." }
  guide:
    - { page: typed, at: Your HTML, until: [{ changed: h1 }] }
    - { page: typed, at: Your HTML, until: [{ has: li, inside: ul, count: 4 }] }
stage: modify
insight: "Changing given code gets students a page of their own without writing HTML from nothing. It's their own page they'll recognise when they build it."
hint:
  - "Change only the words between the tags. Leave the tags as they are."
  - "Copy a whole list item line, from `<li>` to `</li>`, paste it on the next line, then change its words."
check: { type: reflect, text: "My page has my own words and four things in the list." }
```

Make this page about a plant, pet or hobby you know. You'll build the same page again later.

1. Change the words between the tags. Keep them short.
2. Add one more `<li>` to the list.
3. Want another picture? Change `plant` to `river`, `forest`, `desk`, `tools`, `bowl`, `book` or `planet`. Then change the words after `alt=` to match.

## Sketch it

```step
stage: investigate
insight: "The sketch is the prediction for the outline, so it has to come before opening Outline. It shows at a glance who has put the list items beside the list."
hint: "Look for a closing tag further down, like `</ul>`. Everything before it is inside."
check: { type: reflect, text: "I've sketched my page, with anything inside something else indented." }
```

On paper, list everything on your page, from top to bottom. Indent anything that's inside something else:

```text
Page
    Heading
    Paragraph
    …
```

Now open **Outline** on your **Home** page. It shows what the browser made of your HTML. Does it match your sketch?

## Build it

```step
tool: site-builder
stage: run
insight: "Building the same page from parts produces the same outline as the typed HTML. Folding the list leaves five rows directly under Page."
tasks:
  - hint:
      - "Add things in the same order as Home's outline: heading, paragraph, image, heading, list."
      - "Double-click a list item to change its words. Press **Enter** after the last one to add another."
      - "Is the first heading too small? Click it, then choose **Level 1** in its settings."
    check: { type: reflect, text: "My Built page has the same parts as my Home page, in the same order." }
    tool:
      name: site-builder
      done: "My Built page has the same parts as my Home page."
      check:
        page: built
        needs:
          - { has: p, say: "Something from Home is missing. Compare the outlines." }
          - { has: img, say: "Something from Home is missing. Compare the outlines." }
          - { has: ul, say: "Something from Home is missing. Compare the outlines." }
          - { has: h1, say: "Your main heading on Built isn't Level 1 yet." }
          - { has: h2, say: "Something from Home is missing. Compare the outlines." }
          - { has: li, inside: ul, count: 4, say: "Count the items in both lists. Do they match?" }
      guide:
        - { page: built, at: + Page }
        - { page: built, at: Add, until: [{ has: p }, { has: img }, { has: [h1, h2], count: 2 }, { has: li, inside: ul, count: 4 }] }
        - { page: built, at: Level, until: [{ has: h1 }] }
  - tool: { name: site-builder, done: "The two outlines match." }
    check:
      type: number
      q: "Fold up the list with its small arrow. How many rows are directly under Page in the outline?"
      answer: 5
      feedback: [["9", "Is the list folded up? Its items are inside it."], ["8", "Fold up the list first, then count again."], ["6", "Don't count Page itself. Count what's under it."], ["1", "Count the rows under Page, not Page itself."]]
      explain: "Five things sit directly on the page. The list items are inside the list, so they fold away with it."
```

### Build your page

Now make your **Home** page again from ready-made parts, without typing any code. Will the two match?

1. Press **+ Page** and name it `Built`.
2. Look at Home's **Outline**. Make the same one on Built with the **Add** buttons, starting with **Heading**.
3. Set the first heading to **Level 1**.

### Compare the outlines

You've made one page two ways. Keep **Outline** open and switch between **Home** and **Built**. What's the same?

## Behind the outline

```step
tool:
  name: site-builder
  guide:
    - { page: built, at: Code }
    - { page: built, at: Outline }
    - { page: typed, at: Code }
stage: investigate
insight: "The outline isn't a menu beside the page. It is the HTML, drawn another way."
check: { type: reflect, text: "I found the same thing in the outline, on the page and in the code." }
```

The outline and the code are two views of the same page. See how they match up.

1. On **Built**, open **Code**. Click things on the page. Which lines are marked?
2. Open **Outline**. The same thing is picked there.
3. On **Home**, find the same tags in the code you typed.

| Outline | Code |
|---|---|
| **Page** | `<body>` |
| A row | An element, like `<p>` |
| An indented row | An element inside another |

The outline **is** the HTML, drawn another way.

## Lose a closing tag

```step
tool:
  name: site-builder
  done: "I broke the heading, then fixed it."
  check:
    page: typed
    in-order:
      - { has: ul, inside: h2, say: "The list is still outside the heading. Look at the end of the <h2> line." }
      - { has: ul, outside: h2, say: "The list is still inside the heading. Look at the end of the <h2> line." }
  guide:
    - { page: typed, at: Your HTML, until: [{ has: ul, inside: h2 }] }
    - { page: typed, at: Outline }
    - { page: typed, at: Your HTML }
stage: investigate
insight: "A tag stays open until it's closed, so the list ends up inside the heading. No error stops the page; it only looks wrong."
hint: "Scroll down the page to see the list, or open the **Outline** tab: a box shows everything caught inside the open heading."
check:
  type: question
  q: "You deleted </h2>. What is the list inside now?"
  options: ["The heading", "The paragraph", "Nothing: it's where it was", "The picture"]
  answer: 0
  feedback: [null, "The paragraph has its own </p>, so it's already closed. Which tag isn't?", "Look at the size of its words. What else on the page looks like that?", "A picture can't have anything inside it. Which tag is still open?"]
  fault: syntax
  misconception: line-ends-tag
  explain: "The heading is never closed, so everything after it is inside it, list and all. A tag ends at its closing tag, not at the end of the line."
```

One missing tag can change a whole page. Break yours to see how, then fix it.

1. On **Home**, open **Code** and find the `<h2>` line. Delete the `</h2>` at its end:

   ```html find="</h2>"
   <h2>Your words</h2>
   ```

2. Scroll down the page to see the list, then open **Outline**. Where has the list gone?
3. Put `</h2>` back.

## Move the list

```step
tool:
  name: site-builder
  done: "I moved the list, then put it back."
  check:
    page: built
    in-order:
      - { has: ul, before: h2, say: "The list hasn't moved above its heading yet." }
      - { has: ul, after: h2, say: "The list is above its heading. Put it back where it was." }
  guide:
    - { page: built, at: List }
    - { page: built, at: ↑, until: [{ has: ul, before: h2 }] }
    - { page: built, at: Code }
    - { page: built, at: Undo }
stage: investigate
insight: "Moving a thing moves everything inside it. That's what being inside means, in the outline and in the code."
hint: "Press **Undo**, check where `<ul>` and `</ul>` sit on the **Code** tab, then move **List** up again and look back at **Code**."
check:
  type: question
  q: "You moved the list up one place. Which lines of code moved?"
  options: ["Every line from <ul> to </ul>", "Only the line with <ul> on it", "Only the lines with <li> on them", "None: only the page changed"]
  answer: 0
  feedback: [null, "Then what would the items be inside? Look at the marked lines again.", "Where are <ul> and </ul> now?", "Press Undo, check the Code tab, move it again, and open Code to compare."]
  fault: logic
  misconception: every-line-a-thing
  explain: "The items are inside the list, so they go with it. Moving a row in the outline moves its whole element in the code."
```

When you move something, what moves with it?

1. On **Built**, open **Outline** and click **List**.
2. Press **↑** to move it up one place.
3. Open **Code**. The marked lines are the ones that moved.
4. Press **Undo**.

**Finished?** Press **Save** if you want to keep your site.
