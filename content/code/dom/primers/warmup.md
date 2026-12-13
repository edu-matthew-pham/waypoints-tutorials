---
title: JavaScript from what you know, in 5 minutes
---
## The idea in plain words

Variables, decisions and lists are the same ideas students met in App Builder, MakeCode or Python; JavaScript only writes them differently. `let note = 60;` makes a variable that can change, and `const` makes one that can't. `if (note > 72) { … } else { … }` decides, comparing with `>`, `<`, `>=`, `<=`, `===` and joining tests with `&&` and `||`. `[60, 64, 67]` is an array: places count from 0, `.length` says how many, `.push(72)` adds one, and `for (const note of chord) { … }` does something with each.

## Why programmers use it

- **The DOM course leans on all three** without teaching them: scores, checks on input, lists of elements.
- **Text that looks like a number is still text.** `"60" + 12` is `"6012"`; every input box gives text, so `Number(…)` comes up again and again.

## An everyday picture, and where it breaks

A label on a jar (the variable) holding a note number (the value). It breaks because `const` is a label glued on, and an array is a jar with numbered sections starting at 0.

## Try it yourself (5 minutes)

1. In a DOM playground, `console.log("60" + 12)` and then `console.log(Number("60") + 12)`.
2. Write `if (note = 60)` with one `=`. What does it print for note 64, and why is there no error?
3. Ask an array of 8 notes for place 8.

## Questions students ask

- **let or const?** const unless the value changes.
- **Why === and not ==?** `==` converts types in surprising ways; the site uses only `===`.
- **Do I have to do this unit?** No, if you did the p5.js course: it covers the same ideas.

## How it connects

Every example uses MIDI note numbers (60 is middle C, +12 an octave), which the Sound in the browser unit and the Build an instrument course use again.
