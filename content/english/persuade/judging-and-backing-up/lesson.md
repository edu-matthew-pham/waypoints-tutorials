---
order: 6
unit: core
title: "Judging and backing it up"
summary: "Evaluative language says how a writer feels (emotional response), what they think of a person's actions (judgement), or how good a thing is (appreciation). A judgement is stronger when it is backed up (substantiated) with a detail from the text or a trusted outside source, and weaker when it stands alone."
language: maths
node: [AC9E7LA02 n1, AC9E7LA02 n2]
explainPicture: { ref: text.yml#explain-pic, caption: "Three kinds of evaluative word: a feeling, a person and a thing. A judgement backed by a detail is stronger." }
hook: "'The play was good.' Why should anyone believe you? What would make it stronger?"
---
When we review a story, a film or an event, we use **judging words**. Words that judge are called **evaluative language**. They come in three kinds:

- **How it made me feel**: *amused*, *anxious*. This is an **emotional response**.
- **What I think of a person's actions**: *generous*, *selfish*. This is a **judgement** of a person.
- **How good the thing is**: *smooth*, *dull*. This is **appreciation** of the thing.

A judgement on its own is easy to ignore. It is stronger when it is **backed up** with a detail from the text, such as what a character does, or with a trusted outside source. Backing up a judgement is called **substantiating** it. A review that does both is easier to believe.

## Predict: what would convince you?

```step
stage: predict
insight: "Predicting what makes a judgement convincing previews that a detail from the text backs it up."
check:
  type: predict
  q: "A review says 'The book is gripping.' What would make a reader believe it?"
  options: ["A detail showing a tense moment in the story", "Saying it again in a louder way", "Making the sentence longer"]
  actual: "A detail showing a tense moment. A reader can check it against the book. Saying it louder or longer adds nothing to check."
```

## Try: what kind of evaluative word?

```step
stage: run
insight: "Labelling six judging phrases by their kind shows that evaluative language comes in three kinds: emotional response, judgement and appreciation."
try: { playground: board, starter: "text.yml#run", height: 520 }
hint: ["Is it about a feeling, a person or the thing itself?", "What is the word describing?"]
smaller:
  check: { type: question, q: "'Ben was sly.' Which kind of judging is this?", options: ["How I felt", "What I think of a person's actions", "How good the thing is"], answer: 1, feedback: ["Sly does not say how the reader felt.", null, "Sly is not about the book's quality."], explain: "Sly judges a person's actions, so it is the second kind." }
check: { type: board, text: "Label each phrase: emotional response, judgement or appreciation.", when: "n_right = 6", explain: "Thrilled and terrified are emotional responses. Brave and cruel are judgements of people's actions. Graceful and beautifully drawn are appreciation: they judge how good the thing is." }
```

Which was hardest? For each one, ask what is being judged: the book, a person or the reader.

## Worked example: is the judgement backed?

```step
stage: investigate
insight: "Sorting judgements by their backing, finding a judgement with none and saying why a detail strengthens it shows how to substantiate."
tasks:
  - check:
      type: sort
      q: "How is each judgement backed up?"
      options: ["A detail from the text", "An outside source", "Not backed up"]
      items:
        - ["The villain is so scary.", "Not backed up", "It gives no reason."]
        - ["Ravi is honest: in chapter four he hands the lost purse to the office.", "A detail from the text", "It points to what Ravi does."]
        - ["The book is popular: the library lists it as borrowed 80 times this term.", "An outside source", "The library record is outside the book."]
        - ["The setting is amazing.", "Not backed up", "It gives no reason."]
        - ["Tom is cruel, because he laughs when Maya falls.", "A detail from the text", "It points to what Tom does."]
        - ["The writer is skilful: the librarian named it the school's book of the year.", "An outside source", "The librarian's choice is outside the book."]
  - check:
      type: bug
      code: "working.txt#nib"
      text: "Here is Nib's book review, one point per line. One judgement has nothing to back it up. Click it."
      answer: 4
      fault: logic
      misconception: claim-without-backing
      explain: "Line 4 says 'The ending is just amazing' and gives no detail. The other lines each point to something in the book."
  - check:
      type: question
      q: "Why does adding a quote from the story make a review stronger?"
      options: ["Quotes show that the reviewer reads a lot", "Quotes make the whole review longer", "A reader can check the judgement"]
      answer: 2
      feedback: ["That may be true, but it does not back up the judgement.", "Longer is not the same as stronger.", null]
      explain: "A quote shows where the judgement comes from, so a reader can check it."
```

### What kind of evaluation, and is it backed?

```worked
\text{Find the evaluative word} :: Emotional response, judgement of a person or appreciation of the thing?
\text{Look for backing} :: A detail from the text or a trusted outside source?
\text{Decide the strength} :: Backed means a reader can check. Unbacked means they must take your word.
```

### Spot the judgement with no backing

### Why a quote helps

## Vary: match the backing to the judgement

```step
stage: modify
insight: "Choosing the detail that backs a judgement shows that backing must match what is claimed."
try: { playground: board, starter: "text.yml#vary", height: 340 }
hint: ["What exactly is the judgement?", "Which detail shows that?"]
check: { type: board, text: "Choose the detail that backs each judgement.", when: "n_gaps_right = 2", explain: "Giving half his lunch away shows generosity. Fog that hides the path and echoing sounds make the setting eerie." }
```

## Practise: find the evaluative words

```step
stage: practise
insight: "Colouring the evaluative words in a short review applies the idea to a new text."
try: { playground: board, starter: "text.yml#practise", height: 340 }
hint: ["Which words say how good or bad something is?", "Which words only report?"]
check: { type: board, text: "Colour every evaluative word in the review.", when: "chains_ok = 1 and n_stray = 0", explain: "Stunning, courageous and dreadful all judge. Some scenes last ten minutes is a fact." }
```

## Make: a short review

In your own document, write at least four sentences reviewing a book, film or event. Back up one judgement with a detail in quotation marks (a phrase from the text, or what happened, in quotes).

Here is one example: "The school play was funny and warm. The lead actor was confident because he never forgot a line. My favourite moment was when the dog barked and he said, **'Even the audience is cast tonight.'** The costumes were bright and well made."

Then swap with a partner. Does the detail really back up your judgement?

```step
stage: make
insight: "Writing a review with a detail in quotation marks puts judging and backing up to use."
hint: ["What did you think of it?", "Which detail shows that?"]
check: { type: reflect, text: "I wrote a review of at least four sentences with a detail in quotation marks, and a partner and I checked that the detail backs my judgement." }
```

## In your own writing

```step
stage: make
tier: typical
insight: "Backing up a real judgement puts the idea to use outside the board."
check: { type: reflect, text: "I made a judgement about something I watched or read and backed it up with a detail." }
```

## Wider: the same play, three judgements

```step
stage: make
tier: wider
insight: "Judging one event in three ways builds a word bank at the same level."
check:
  type: reasoning
  q: "For a school play you imagine, write one evaluative word of each kind: an emotional response (a feeling), a judgement (a view of a person) and appreciation (a view of the thing). Then say which is easiest to back up."
  placeholder: "Feeling ... Person ... Thing ..."
  models:
    - title: "A strong answer"
      text: "Feeling: delighted. Person: confident (the lead actor). Thing: colourful (the costumes). Colourful is easiest to back up, because you can point to the costumes."
    - title: "A different view that also works"
      text: "Feeling: bored. Person: careless (the stage crew). Thing: slow (the second act). Careless is easiest, because I can describe a moment when something was dropped."
  criteria: ["I gave a word of each kind.", "I chose one and said why.", "I did not need the word to be positive."]
  explain: "Any of the three can be backed up if you point to something that happened or something you could show."
```

## Wider: choose evidence from a passage

Read this made-up story. A reviewer says Maya is helpful. Select the sentence that gives the clearest example of her helping, then check your answer.

```step
stage: practise
tier: wider
insight: "Selecting a sentence from a short story practises finding evidence that directly supports a judgement."
try: { playground: board, starter: "text.yml#reading-evidence", height: 570 }
hint: ["Look for what Maya actually does.", "Noticing a problem is different from doing something to help."]
check: { type: board, text: "Select the sentence that best backs up the judgement.", when: "reading_correct = 1", explain: "Maya carries the heavy box for the younger student. That action directly supports the judgement that she is helpful." }
```
