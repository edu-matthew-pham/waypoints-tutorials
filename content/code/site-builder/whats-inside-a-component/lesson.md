---
order: 2
unit: structure
moveId: component-is-elements
introduces: [class]
recipes: [semantic, link]
title: "What's inside a component?"
summary: Open up a hero and a card row in Site Builder and find out that every component is ordinary HTML elements in one box with a class.
language: html
hook: "Site builders give you ready-made banners and cards. Open one up and you'll find the exact same HTML tags you already know."
---
Site Builder has ready-made parts called components. What are they really made of?

## Guess what's inside

```step
stage: predict
insight: "Students often treat a component like a hero as a special tag of its own. Guessing before opening it makes the ordinary elements inside stand out."
check:
  type: predict
  q: "A hero is the big banner at the top of a page. What do you think it's made of?"
  options: ["A special <hero> tag", "A picture with words on it", "Ordinary parts in one box"]
  fault: logic
  misconception: component-is-special
  actual: "Ordinary parts in one box: a heading, a paragraph and a button inside a <section>. Its class gives it the banner look."
```

A **hero** is the big banner at the top of a page. What do you think it's made of?

Answer the question below first. Then open <a href="https://tools.learningwaypoints.com/site-builder/?lesson=code/site-builder/whats-inside-a-component" target="_blank" rel="noopener">Site Builder</a> (it opens in a new tab).

## Open it up

```step
tool:
  name: site-builder
  done: "I added a hero."
  check:
    page: built
    needs:
      - { has: h1, inside: section, say: "There isn't a Hero on your page yet. Look in the Add menu." }
      - { has: p, inside: section, say: "Your Hero is missing a part. Check the Outline tab." }
      - { has: a, inside: section, say: "Your Hero is missing a part. Check the Outline tab." }
stage: run
insight: "Opening the hero in the outline shows three ordinary elements inside it: a heading, a paragraph and a button."
hint: "Click the small arrow beside **Hero** in the **Outline** tab to open it."
check: { type: reflect, text: "I can name the three things inside a hero." }
```

See what a hero is actually made of.

1. Press **New** if your page isn't empty, then add a **Hero**.
2. Open **Outline** and click the small arrow beside **Hero**. What's inside?

## Behind the component

```step
tool: site-builder
stage: investigate
insight: "A component isn't a new kind of HTML tag. It's a container element, ordinary elements inside it, and a class that connects it to style.css."
check: { type: reflect, text: "I found the hero's box, class and ordinary elements in the Code tab." }
```

A component isn't a special tag. Look at the hero's code to see its three parts.

1. In **Outline**, click **Hero**, then open **Code**.
2. Match what you see to this table:

| Code | What it does |
|---|---|
| `<section>` … `</section>` | The box that holds everything |
| `class="hero"` | The name that gives the box its look |
| `<h1>`, `<p>`, `<a>` | Ordinary elements you already know |

3. Click **css/style.css** in **Code** to see the `.hero` rules that give it its look.

## Read a card row

```step
tool: site-builder
stage: investigate
insight: "A card row holds three cards, and each card holds an image, a heading and a paragraph. Components can hold other components."
tasks:
  - hint: "Open the **Outline** tab, add a **Card row**, then click its small arrow. Click a card's arrow too to see what's inside it."
    check: { type: reflect, text: "I opened a card row and looked inside one of its cards." }
    tool:
      name: site-builder
      done: "I added a card row."
      check:
        page: built
        needs:
          - { has: article, inside: div, count: 3, say: "There isn't a Card row on your page yet. Look in the Add menu." }
  - tool: { name: site-builder, done: "I counted three cards inside the card row." }
    check:
      type: number
      q: "How many things sit directly inside the card row?"
      answer: 3
      feedback: [["9", "That counts what's inside the cards. Look one level up, directly under Card row."], ["1", "Open the card row with its small arrow and count the rows directly under it."]]
      explain: "Three cards sit directly inside the card row. Each card then holds an image, a heading and a paragraph."
```

### Open the card row

Components can hold other components. Look inside a card row to see how it's built.

1. Open **Outline** and add a **Card row**.
2. Click the small arrow beside **Card row**.
3. Open one **Card** with its arrow too. What is each card made of?
4. Press **Preview** to see the cards side by side, then press **Back to editing**.

### Count what's inside

Fold the card back up so only the cards show under **Card row**, then count how many things sit directly inside it.

## One more card

```step
tool:
  name: site-builder
  done: "I added a fourth card."
  check:
    page: built
    needs:
      - { has: article, inside: div, count: 4, say: "Your card row doesn't have a fourth card yet. Look for a Card in Outline." }
stage: modify
insight: "Every card shares the class card, so adding another card adds no new CSS rules. That's the point of a class."
hint: "Click one **Card** in the **Outline** tab, press **Copy**, and read the message at the bottom of the screen."
check:
  type: question
  q: "You added a fourth card. What changed in style.css?"
  options: ["It gets new rules for the card", "Nothing changes in style.css", "The card rules repeat again"]
  answer: 1
  feedback: ["Look at the message when you press Copy: it says no new CSS was added.", null, "All four cards share the class card, so one set of rules styles them all."]
  fault: logic
  misconception: copy-adds-style
  explain: "Nothing changes in style.css. All four cards have class=\"card\", so they share the same rules."
```

Add a fourth card and see what happens to the CSS.

1. In **Outline**, click one **Card** and press **Copy**.
2. Read the message at the bottom of the screen.
3. Press **See them** if you want to jump to `css/style.css`.

## Spell it wrong

```step
tool: { name: site-builder, done: "I spelt hero wrong, saw the look go, then fixed it." }
stage: investigate
insight: "A class connects an element to its rules in style.css. If the class is spelt wrong, the HTML still works but the look disappears — and no error stops the page."
hint: "Change `class=\"hero\"` to `class=\"heroo\"` and look at the page in the middle. Then fix the spelling back to `hero`."
check:
  type: question
  q: "You changed hero to heroo. What happened on the page?"
  options: ["Nothing changes on the page", "The words disappear too", "The words stay, the look goes"]
  answer: 2
  feedback: ["Look closely at the banner box around the words. Did its colour and space stay?", "The <h1> and <p> tags are still fine, so the words stay.", null]
  fault: syntax
  misconception: class-is-a-label
  explain: "No rule in style.css is called .heroo, so the box loses its banner look. The HTML inside is still valid, so the words stay."
```

Make a hero by hand, then misspell its class to see what breaks.

1. Press **+ Page**, then choose **Write the HTML**.
2. Copy this code, select what's in the code box, and paste over it:

   ```html
   <section class="hero">
     <h1>Hello</h1>
     <p>I typed this one.</p>
   </section>
   ```

3. You've made a hero by hand. Now change `hero` to `heroo` and look at the page.
4. Change `heroo` back to `hero` to bring the banner look back.

**Finished?** Press **Save** if you want to keep your site.
