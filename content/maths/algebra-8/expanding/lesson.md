---
order: 1
unit: brackets
node: AC9M8A01 n1
assumes: [AC9M8N04 n1]   # multiplying negatives (−2 × −5): Year 8 Number's Multiplying and dividing integers; Algebra does not need that course first, so a quick check in Modify retrieves it
title: Expanding brackets
summary: The number outside a bracket multiplies every term inside it. 3(2x + 4) is 3 rows of 2x + 4, so 6x + 12. Then collect any like terms.
language: maths
voice: { name: af_heart, speed: 1.1 }
hook: "Three friends each buy a drink and a $4 snack. How do you write what they spend together?"
connection: group-booking-expand   # data/connections/maths.yml (Make on paper and Also used in; documentation only)
app:
  command: node "$REPO_ROOT/tools/serve.mjs" "$REPO_ROOT/dist/_playground-board" 8165
  url: http://127.0.0.1:8165/index.html
  readySelector: "#sl-k"
  layout: full
explainPicture: { ref: tiles.yml#explain-pic, caption: "$3(2x + 4)$: 3 rows of $2x + 4$ make $6x + 12$." }
explainClip:
  query: { code: "@tiles.yml#explain", fresh: 1, id: explain }
  caption: "The number outside multiplies every term inside"
  say: "The number outside a bracket multiplies every term inside."
  clip:
    - caption: { text: "2(x + 3) is 2 rows of x + 3: 2x + 6.", say: "Two lots of x plus three is two rows: two x, and six ones." }
    - wait: 400
    - caption: { text: "3 rows: 3x + 9. The 3 multiplies the x and the 3.", say: "Three rows: three x plus nine. The three multiplies both terms." }
    - click: Make k bigger
    - wait: 400
    - caption: { text: "3(x − 1): each row takes 1 away, so 3x − 3.", say: "Three lots of x minus one: each row takes one away. Three x minus three." }
    - click: Make b smaller
    - click: Make b smaller
    - click: Make b smaller
    - click: Make b smaller
    - expect: { selector: "#tsum", contains: "3x − 3" }
    - wait: 1200
---
In Year 7 Algebra you wrote expressions with brackets: $3(x + 2)$ means "add 2 to $x$, then multiply by 3". **Expanding** writes the same expression without the bracket.

What does the number outside the bracket do to the terms inside? Algebra tiles show it: a long tile for each $x$ and a small square for each 1.

## Predict: 3(x + 2)

```step
stage: predict
insight: "Committing to an expansion of 3(x + 2) before building it tests whether they think the 3 reaches the 2."
check:
  type: predict
  q: "Which expression is the same as $3(x + 2)$?"
  options:
    - "$3x + 6$"
    - "$3x + 2$"
    - "$3x + 5$"
    - "$x + 6$"
  actual: "3x + 6. 3(x + 2) is 3 lots of x + 2: three x-tiles and three lots of 2 ones, which is 6."
```

<figure class="situation" role="img" aria-label="Three rows of tiles. Each row is one x tile and two ones: x + 2."><svg viewBox="0 0 290 124" width="290" style="max-width:100%;height:auto" fill="none" stroke="currentColor" font-family="inherit" font-size="14"><text x="10" y="29" fill="currentColor" stroke="none">x + 2</text><rect x="64" y="10" width="140" height="28" rx="3" fill="#7F77DD" fill-opacity="0.35" stroke="#534AB7" stroke-width="0.8"/><text x="134" y="29" text-anchor="middle" fill="currentColor" stroke="none">x</text><rect x="210" y="10" width="28" height="28" rx="3" fill="#1D9E75" fill-opacity="0.3" stroke="#0F6E56" stroke-width="0.8"/><text x="224" y="29" text-anchor="middle" fill="currentColor" stroke="none">1</text><rect x="242" y="10" width="28" height="28" rx="3" fill="#1D9E75" fill-opacity="0.3" stroke="#0F6E56" stroke-width="0.8"/><text x="256" y="29" text-anchor="middle" fill="currentColor" stroke="none">1</text><text x="10" y="67" fill="currentColor" stroke="none">x + 2</text><rect x="64" y="48" width="140" height="28" rx="3" fill="#7F77DD" fill-opacity="0.35" stroke="#534AB7" stroke-width="0.8"/><text x="134" y="67" text-anchor="middle" fill="currentColor" stroke="none">x</text><rect x="210" y="48" width="28" height="28" rx="3" fill="#1D9E75" fill-opacity="0.3" stroke="#0F6E56" stroke-width="0.8"/><text x="224" y="67" text-anchor="middle" fill="currentColor" stroke="none">1</text><rect x="242" y="48" width="28" height="28" rx="3" fill="#1D9E75" fill-opacity="0.3" stroke="#0F6E56" stroke-width="0.8"/><text x="256" y="67" text-anchor="middle" fill="currentColor" stroke="none">1</text><text x="10" y="105" fill="currentColor" stroke="none">x + 2</text><rect x="64" y="86" width="140" height="28" rx="3" fill="#7F77DD" fill-opacity="0.35" stroke="#534AB7" stroke-width="0.8"/><text x="134" y="105" text-anchor="middle" fill="currentColor" stroke="none">x</text><rect x="210" y="86" width="28" height="28" rx="3" fill="#1D9E75" fill-opacity="0.3" stroke="#0F6E56" stroke-width="0.8"/><text x="224" y="105" text-anchor="middle" fill="currentColor" stroke="none">1</text><rect x="242" y="86" width="28" height="28" rx="3" fill="#1D9E75" fill-opacity="0.3" stroke="#0F6E56" stroke-width="0.8"/><text x="256" y="105" text-anchor="middle" fill="currentColor" stroke="none">1</text></svg></figure>

Think of $x + 2$ as one row of tiles: one $x$ and two ones. What do 3 rows hold?

## Run: build it with tiles

```step
stage: run
insight: "Building k rows of the bracket and counting the tiles shows the number outside multiplies every term inside, not just the first."
try: { playground: board, starter: "tiles.yml#run", height: 560 }
check: { type: board, text: "Set the board to $3(x + 2)$ and count the tiles. Was your prediction right?", when: "k = 3 and a = 1 and b = 2" }
```

$k$ is the number outside the bracket. $a$ is the number of $x$ inside, and $b$ the number on its own. The board draws $k$ rows of the bracket, then counts every tile.

## Investigate: multiply every term

```step
stage: investigate
insight: "Expanding multiplies each term in the bracket by the number outside, signs included; collecting like terms then tidies up. Sam's mistake multiplies only the first term."
tasks:
  - check:
      type: answer
      q: "Expand $2(5x - 3)$."
      answer: "10x - 6"
      form: expanded
      feedback:
        - ["10x - 3", "The 2 multiplies the 3 too: 2 × 3 = 6."]
        - ["10x + 6", "The bracket has − 3, so 2 × (−3) = −6."]
        - ["7x - 3", "Multiply, don't add: 2 × 5x."]
      explain: "2 × 5x = 10x and 2 × (−3) = −6, so 10x − 6."
  - check:
      type: bug
      code: "working.txt#sam"
      text: "Sam expands $4(x + 3)$. Click the line where his working goes wrong."
      answer: 3
      fault: logic
      misconception: partial-distribution
      explain: "Line 3: the 4 multiplies every term in the bracket, so the 3 becomes 4 × 3 = 12. 4(x + 3) = 4x + 12."
  - check:
      type: working
      q: "Expand and simplify $3(2x + 4) - x$. Write one step per line."
      start: "3(2x + 4) - x"
      form: expanded
      example: ["6x + 12 - x", "5x + 12"]
      wrong: [["6x + 4 - x", "5x + 4"], ["6x + 12 - x"]]
      explain: "First expand: 6x + 12 − x. Then collect the like terms 6x and −x: 5x + 12."
```

### Expand, then collect

Here is how to expand a bracket and then collect like terms.

```worked
3(2x + 4) - x :: Expand the bracket first.
3 \times 2x = 6x :: The 3 multiplies the first term.
3 \times 4 = 12 :: And the second term: every term in the bracket.
6x + 12 - x :: The bracket is gone. The $-x$ was outside it, so it stays as it is.
5x + 12 :: Collect like terms: $6x - x = 5x$. The 12 has no like term.
```

Try one: expand $2(5x - 3)$.

### Find the mistake

Read Sam's working one line at a time. Which term did the 4 miss?

### Your working

Write each step on its own line. The checker marks the first line that does not follow.

## Modify: one change at a time

```step
stage: modify
insight: "One change at a time: bigger numbers, subtraction in the bracket, a negative outside (after a quick check of multiplying negatives), extra terms to collect, then the edge case of two brackets."
try: { playground: board, starter: "tiles.yml#vary", height: 600 }
tasks:
  - starter: "tiles.yml#vary"
    hint: "Set k, a and b, then count: k × a x-tiles and k × b ones."
    check: { type: answer, q: "Expand $5(2x + 3)$. Build it on the board to check.", answer: "10x + 15", form: expanded, feedback: [["10x + 3", "The 5 multiplies the 3 as well."]], explain: "5 × 2x = 10x and 5 × 3 = 15." }
  - starter: "tiles.yml#vary"
    hint: "b is negative here: each row has 2 negative ones."
    check: { type: answer, q: "Expand $4(3x - 2)$.", answer: "12x - 8", form: expanded, feedback: [["12x - 2", "The 4 multiplies the 2 as well."], ["12x + 8", "4 × (−2) is −8."]], explain: "4 × 3x = 12x and 4 × (−2) = −8." }
  - check:
      type: answer
      q: "Quick check before a negative outside: what is $-2 \\times (-5)$?"
      answer: "10"
      feedback:
        - ["-10", "Same signs give a positive: −2 × (−5) = 10."]
        - ["-7", "That is −2 + (−5). Multiply."]
      explain: "Same signs give a positive: 10 (Year 8 Number, Multiplying and dividing integers)."
  - starter: "tiles.yml#vary"
    hint: ["Set k to −2. Every tile flips sign.", "−2 × x = −2x and −2 × (−5) = +10."]
    check: { type: answer, q: "Expand $-2(x - 5)$.", answer: "-2x + 10", form: expanded, feedback: [["-2x - 10", "A negative times a negative is positive: −2 × (−5) = +10."], ["-2x + 5", "The −2 multiplies the 5 as well."]], explain: "−2 × x = −2x and −2 × (−5) = +10, so −2x + 10." }
  - starter: "tiles.yml#collect"
    hint: ["Expand the bracket first: 2(x + 3) = 2x + 6.", "Then collect: 2x + 3x, and 6 − 1."]
    check: { type: answer, q: "Expand and simplify $2(x + 3) + 3x - 1$. Use p and q for the terms after the bracket.", answer: "5x + 5", form: expanded, feedback: [["2x + 6 + 3x - 1", "That is expanded. Now collect the like terms."], ["5x + 2", "2 × 3 = 6, then 6 − 1 = 5."]], explain: "2x + 6 + 3x − 1 = 5x + 5." }
  - check:
      type: answer
      q: "Edge case, two brackets: expand and simplify $2(x + 3) + 3(x - 1)$."
      answer: "5x + 3"
      form: expanded
      feedback:
        - ["2x + 6 + 3x - 3", "That is expanded. Now collect the like terms."]
        - ["5x + 9", "3 × (−1) is −3, not +3."]
      explain: "2x + 6 + 3x − 3 = 5x + 3. Expand each bracket on its own, then collect."
```

### Bigger numbers

Each task changes one thing. The board shows the tiles; type the expansion.

### Subtraction inside

### Quick check

Multiplying two negatives, from Year 8 Number.

### A negative outside

$k$ can be negative now: watch every tile change sign.

### Collect afterwards

### Two brackets

No board for this one: expand each bracket, then collect.

## Practise: expand and simplify

```step
stage: practise
insight: "Expanding with each sign, collecting, and full working, mixed; the review keeps writing brackets from words fresh."
tasks:
  - check:
      type: answer
      q: "Expand $6(x + 2)$."
      answer: "6x + 12"
      form: expanded
      feedback:
        - ["6x + 2", "The 6 multiplies the 2 as well."]
      explain: "6 × x = 6x and 6 × 2 = 12."
  - check:
      type: answer
      q: "Expand $-3(2x - 4)$."
      answer: "-6x + 12"
      form: expanded
      feedback:
        - ["-6x - 12", "−3 × (−4) is +12."]
        - ["-6x - 4", "The −3 multiplies the 4 as well."]
      explain: "−3 × 2x = −6x and −3 × (−4) = +12."
    smaller:
      check: { type: "number", q: "Just the last bit: what's $-3 \\times (-4)$?", answer: 12, explain: "A negative times a negative is positive: 12. So that term is +12." }
  - check:
      type: working
      q: "Expand and simplify $4(2x - 3) + 5$. Write one step per line."
      start: "4(2x - 3) + 5"
      form: expanded
      example: ["8x - 12 + 5", "8x - 7"]
      wrong: [["8x - 3 + 5", "8x + 2"]]
      explain: "8x − 12 + 5 = 8x − 7."
  - check:
      type: question
      q: "Review: which expression means \"add 3 to $n$, then multiply by 5\"?"
      options: ["$5(n + 3)$", "$5n + 3$", "$n + 3 \\times 5$"]
      answer: 0
      feedback: [null, "5n + 3 multiplies n first, then adds 3.", "That multiplies only the 3."]
      explain: "Brackets group the part done first: 5(n + 3)."
```

### Positive

### Negative outside

### Full working

### Review

## Make: brackets backwards

```step
stage: make
insight: "Finding a bracket that expands to a given expression reverses the lesson, and shows more than one bracket can give the same result."
try: { playground: board, starter: "tiles.yml#make", height: 560 }
hint: ["Which number goes into both 6 and 12?", "Try k = 3: then 3 × a = 6 and 3 × b = 12."]
check: { type: board, text: "Set $k$, $a$ and $b$ so the bracket expands to $6x + 12$, with $k$ bigger than 1.", when: "m = 6 and c = 12 and k > 1", explain: "2(3x + 6), 3(2x + 4) and 6(x + 2) all expand to 6x + 12. Going backwards like this is called factorising." }
```

Find a bracket that expands to $6x + 12$. Then find a different one.

Stretch: which bracket with the biggest possible $k$ expands to $12x + 18$?

## Make: a group booking on paper

```step
stage: make
insight: "Expanding says the same total two ways: per person, then everything together; the paper task asks for the step where the number outside reaches both terms."
hint: ["Four people each pay the ticket and the fee.", "The 4 multiplies both terms inside."]
check:
  type: reasoning
  paper: true
  q: "Four friends each pay $t$ dollars for a ticket plus a \\$6 fee. Write the total as $4(t + 6)$, then expand it on paper. Find the total when a ticket costs \\$18, both ways."
  steps:
    - ["Total $= 4(t + 6)$", "four people each pay $t + 6$"]
    - ["$4t + 24$", "the 4 multiplies both terms: four tickets and four fees"]
    - ["$t = 18$: $4 \\times 18 + 24 = 72 + 24 = 96$", "put 18 into the expanded form"]
    - ["Check: $4(18 + 6) = 4 \\times 24 = 96$", "the bracket form gives the same total"]
  picks:
    - step: 2
      q: "Why is the expansion $4t + 24$?"
      options:
        - "The 4 multiplies the $t$ and the 6: four tickets and four fees"
        - "The 4 only multiplies the $t$, and the 6 stays"
        - "The 4 is added to both terms"
      answer: 0
      feedback: [null, "The fee is paid four times, so the 4 multiplies the 6 as well.", "Brackets with a number outside mean multiply, not add."]
  answer: "96"
  answerLabel: "Total (dollars)"
  feedback:
    - ["78", "That is $4t + 6$: only one fee. Four people pay the fee, so $4 \\times 6 = 24$."]
    - ["24", "That is just the fees. Add the four tickets."]
  criteria:
    - "I multiplied the ticket and the fee by 4."
    - "I got the same total from the bracket and the expansion."
    - "My expansion has no brackets left."
  explain: "4(t + 6) = 4t + 24. With t = 18: 72 + 24 = 96 dollars, and 4 × 24 = 96."
```

Do this one in your book. The prices are made up, but any group booking works this way. Expand, put in 18 both ways, then type the total and choose the reason for the expansion.


## Wider: spot the incorrect expansion

Look at these three lines. The first line is the expression to expand. Which line first changes its value?

```step
stage: practise
tier: wider
insight: "Spot the incorrect expansion in a new example, without changing the main lesson checks."
try: { playground: board, starter: "identify.yml#activity", height: 330 }
check: { type: board, text: "Select the first incorrect line and check your answer.", when: "identify_correct = 1", explain: "The 3 must multiply both terms in the brackets, so the second line should be 3x + 6 + 4, which simplifies to 3x + 10." }
```

```code identify.yml#activity
widget: identify
mode: text
activity: identify-expansion
```

**Also used in**

- **Group bookings.** $3(t + 5) = 3t + 15$: the total of the tickets plus the total of the fees.
- **Mental maths.** $7 \times 48 = 7(50 - 2) = 350 - 14 = 336$.
- **Next lessons.** Factorising, which runs it backwards, and two brackets in Year 9.
