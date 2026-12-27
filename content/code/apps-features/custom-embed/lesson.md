---
order: 13
unit: text-code
title: "Code your own Embed"
summary: "Use messages to connect App Builder events to small HTML and JavaScript widgets."
language: maths
shape: build
---
App Builder runs the controls. A small web page inside an **Embed** can draw something or calculate a result. You’ll wire two examples, then edit the JavaScript in one. You’ll need button events, and enough JavaScript to recognise a variable, a string and an `if` condition.

## Try the finished feature

```step
stage: info
try: { playground: appbuilder, starter: "app.json#done", tab: run, level: 4, height: 560 }
check: { type: reflect, text: "I moved the gauge and counted the words in a short phrase." }
```

Move the slider and watch the gauge change. Type **one two three** and click **Count words**. The gauge has a visible box. The word counter runs inside a second Embed whose box is hidden.

## Send the slider’s value to the gauge

```step
stage: run
try: { playground: appbuilder, starter: "app.json#start", keep: build, level: 4, height: 640 }
guide: open
check:
  type: code
  text: "Moving LevelSlider sends its value to Gauge."
  rules: {"event": [["when LevelSlider is moved", "Send value = LevelSlider.value to Gauge"]]}
hint:
  - "Select Gauge in Design and look at its Listens for property."
  - "Use the event for moving LevelSlider. Look for a Send action under Gauge."
  - "Use the message name value, and send the slider’s current .value property."
```

Select `Gauge` in Design and find **Listens for**. Its page listens for `value`. When `LevelSlider` moves, send a message named `value` to `Gauge` with `LevelSlider.value` as its content. Try 20 and 80. The page uses the received number to draw its arc and label.

## Send a phrase and display the reply

```step
appPicture: [{ click: CountButton }, { wait: 800 }]
stage: run
try: { playground: appbuilder, starter: "app.json#sol-step-2", keep: build, level: 4, height: 640 }
guide: open
check:
  type: code
  text: "CountButton sends the phrase to WordHelper, and the reply updates WordText."
  rules: {"event": [["when CountButton is clicked", "Send phrase = NoteInput.text to WordHelper"], ["when WordHelper sends words", "Set WordText text to", "{WordHelper.words}"]]}
hint:
  - "Check the two message names in WordHelper’s properties. One comes in, one goes out."
  - "When CountButton is clicked, send NoteInput.text using the name WordHelper listens for."
  - "Use WordHelper sends words for the reply. Put {WordHelper.words} inside the display message."
```

When `CountButton` is clicked, send `NoteInput.text` to `WordHelper` under the name `phrase`. The page counts the words and sends a number back under the name `words`. When **WordHelper sends words**, set `WordText` to `"Words: {WordHelper.words}"`. Try two words with several spaces between them. The result should still be 2.

## Check the names on each side

```step
stage: investigate
check:
  type: question
  q: "What happens if the button sends a message named phrase but the page listens for sentence?"
  options:
    - "The page counts both names as words."
    - "The page treats the message as an empty phrase."
    - "The page skips it and sends no new count."
  answer: 2
  feedback: ["The code counts only the value of a message it handles.", "The listener checks the name before it looks at the value.", null]
  explain: "The listener runs the count only for the message name it expects. The sender and receiver have to agree on that name."
```

## Make it yours with a character counter

```step
stage: make
try: { playground: appbuilder, starter: "app.json#sol-step-3", keep: build, level: 4, height: 640 }
check: { type: reflect, text: "I edited the JavaScript and checked the new result with two inputs." }
```

Select `WordHelper` in Design and choose **Edit code**. Find the line that starts `const words =`. It trims the phrase, splits it at spaces and counts its pieces. Replace that line with `const words = String(e.data.value || '').length;` to count characters including spaces. Keep the message name `words` so the existing event still receives it. Change the output label from **Words:** to **Characters:** so it describes the new result. Save the page, then test `hi` (2) and `hi there` (8).
