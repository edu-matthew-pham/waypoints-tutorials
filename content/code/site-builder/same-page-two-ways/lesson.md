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

This is the code for a small page about a plant. How many things sit **directly on the page**, not inside something else?

You'll check your answer when you build the page.

Answer the question below first. Then get your page ready:

1. Open <a href="https://tools.learningwaypoints.com/site-builder/" target="_blank" rel="noopener">Site Builder</a> (it opens in a new tab) and choose **Write the HTML**.
2. Press **Copy** on the code above. In Site Builder, select what's there and paste over it.

## Make it yours

```step
tool: { name: site-builder, starter: page.html#plant }
stage: modify
insight: "Changing given code gets students a page of their own without writing HTML from nothing. It's their own page they'll recognise when they build it."
hint:
  - "Change only the words between the tags. Leave the tags as they are."
  - "Copy a whole list item line, from `<li>` to `</li>`, paste it on the next line, then change its words."
check: { type: reflect, text: "My page has my own words and four things in the list." }
```

Change the words so it's about a plant, pet or hobby you know. Keep them short. Then add one more `<li>` to the list.

For a different picture, change `plant` to `river`, `forest`, `desk`, `tools`, `bowl`, `book` or `planet`. Then change the words after `alt=` to say what it shows.

## Sketch it

```step
stage: investigate
insight: "The sketch is the prediction for the outline, so it has to come before opening Outline. It shows at a glance who has put the list items beside the list."
hint: "Look for a closing tag further down, like `</ul>`. Everything before it is inside."
check: { type: reflect, text: "I've sketched my page, with anything inside something else indented." }
```

On paper, list everything on your page from top to bottom, one per line. If something is inside another thing, indent it. Start like this:

```text
Page
    Heading
    Paragraph
    …
```

Now open the **Outline** tab on your **Home** page and compare it with your sketch. The outline shows what the browser made of the HTML you typed.

## Build it

```step
tool: site-builder
stage: run
insight: "Building the same page from parts produces the same outline as the typed HTML. Folding the list leaves five rows directly under Page."
tasks:
  - hint:
      - "Add things in the same order as Home's outline: heading, paragraph, image, heading, list."
      - "A new heading starts at Level 2. The first one on the page needs to be Level 1. Change it on the right."
    check: { type: reflect, text: "My Built page has the same parts as my Home page, in the same order." }
  - check:
      type: number
      q: "Fold up the list with its small arrow. How many rows are directly under Page in the outline?"
      answer: 5
      feedback: [["9", "Is the list folded up? Its items are inside it."], ["8", "Fold up the list first, then count again."], ["6", "Don't count Page itself. Count what's under it."], ["1", "Count the rows under Page, not Page itself."]]
      explain: "Five things sit directly on the page. The list items are inside the list, so they fold away with it."
```

### Build your page

Look at the **Outline** tab on your **Home** page. Now press **+ Page** and name it `Built`. This time, don't type any code. Build the same outline with the **Add** buttons, from top to bottom.

- After you add a heading or paragraph, type its words straight away.
- Set the first heading to **Level 1**, on the right.
- Pick the same picture as before, and check its description.
- Double-click a list item to change it. Press **Enter** after the last one to add another.

### Compare the outlines

Now compare the two outlines, **Home** and **Built**. What's the same?

## Behind the outline

```step
tool: site-builder
stage: investigate
insight: "The outline isn't a menu beside the page. It is the HTML, drawn another way."
check: { type: reflect, text: "I found the same thing in the outline, on the page and in the code." }
```

Open the **Code** tab on the left. Click different things on your **Built** page and see which lines of code are marked. Now open the **Outline** tab. The same thing is picked there too. Then click the **Home** tab and find the same tags in the code you typed.

| In the outline | In the code |
|---|---|
| A row | One element, such as `<p>…</p>` |
| An indented row | An element inside another one |
| **List**, with four rows under it | `<ul>`, four `<li>` elements, then `</ul>` |
| **Page**, at the top | `<body>`, which holds everything you see |

The outline **is** the HTML, drawn another way.

## Lose a closing tag

```step
tool: site-builder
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

On your **Home** page, open the **Code** tab and find the `<h2>` line. What happens to the list if you delete `</h2>`?

Try deleting `</h2>`, then scroll down the page to look. Open the **Outline** tab to see what the browser put inside the heading. Then put `</h2>` back.

## Move the list

```step
tool: site-builder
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

On your **Built** page, open the **Outline** tab and click **List**. Press **↑** to move it up one place, then open the **Code** tab. The marked lines are the ones that moved. Press **Undo** when you're done.

**Finished?** Press **Save** if you want to keep your site.
