---
order: 10
unit: extensions
title: "AI image classifier"
summary: "Send a sketch to a Pattern Trainer model and display its prediction."
language: maths
shape: build
---
A drawing app can send a sketch to a model that has learned patterns from examples. This model has seen circles, squares and triangles. You’ll choose when to send a sketch and what to show when the model replies. You need button events and expressions that read an object property.

## Try the finished feature

```step
stage: info
try: { playground: appbuilder, starter: "app.json#done", tab: run, level: 4, height: 560 }
check: { type: reflect, text: "I tried two sketches and compared the predictions." }
```

Save the [practice shapes model](https://tools.learningwaypoints.com/app-builder/templates/shapes-model.json) to your computer. If it opens as text, save the page as a `.json` file. In the app’s sidebar, choose **Load model (.json)** and open that file. If the app has returned to Design, choose **Run**. Then draw a large circle and click **Guess**. Wait for a label and score. Clear it and try a triangle. The first prediction may take a moment while the image tools load. Use drawings of shapes.

## Send a drawing to the model

```step
stage: run
try: { playground: appbuilder, starter: "app.json#start", keep: build, level: 4, height: 640 }
guide: open
check:
  type: code
  text: "GuessButton classifies Pad.picture, and ClearButton clears the drawing and resets the message."
  rules: {"contains": ["extension model"], "event": [["when GuessButton is clicked", "Classify picture Pad.picture with model"], ["when ClearButton is clicked", "Clear Pad", "Set ResultText text to \"Draw something, then click Guess.\""]]}
hint:
  - "Turn on Pattern Trainer (AI Model) under Options › Extensions. Which object holds the current picture?"
  - "Use the model action on the Guess button’s click. Read Pad.picture as the input."
  - "Wire ClearButton separately. Clear the Drawing, then set ResultText back to its starting message."
```

Turn on **Pattern Trainer (AI Model)** under **Options › Extensions**. Use **Load model (.json)** in the sidebar to open the practice model in this build, too. When `GuessButton` is clicked, classify `Pad.picture`, the current sketch. When `ClearButton` is clicked, clear `Pad` and put `"Draw something, then click Guess."` back in `ResultText`. Try drawing and clearing once. You'll display the guess in the next step.

## Show the model’s reply

```step
stage: run
try: { playground: appbuilder, starter: "app.json#sol-step-2", keep: build, level: 4, height: 640 }
guide: open
check:
  type: code
  text: "The prediction event shows the label and confidence in ResultText."
  rules: {"event": [["when Model finishes predicting", "Set ResultText text to", "{Model.label}", "{round(Model.confidence)}%"]]}
hint:
  - "Which event tells you the model has finished its work?"
  - "In that event, read Model.label for the guess and Model.confidence for its score."
  - "Put the two expressions in braces inside the ResultText message. Use round(…) to display a whole percent."
```

Add **Model finishes predicting**. In that event set `ResultText` to `"{Model.label} ({round(Model.confidence)}%)"`. Click **Guess** and wait for the reply. The label is the model’s choice. The confidence score shows how strongly the model favours that choice for this drawing.

## Check when the result is ready

```step
stage: investigate
check:
  type: question
  q: "Why does the display event wait until the model finishes predicting?"
  options:
    - "The button event could read the previous guess."
    - "The Drawing object deletes its picture after a click."
    - "The result can only be displayed after Clear is clicked."
  answer: 0
  feedback: [null, "The Drawing keeps its picture until you clear or change it.", "Clear belongs to a separate event. The model signals when a new guess is ready."]
  explain: "Starting a prediction and receiving its result are two different events. Wait for the result event to show the new guess."
```

## Make it yours by testing an unfamiliar drawing

```step
stage: make
try: { playground: appbuilder, starter: "app.json#sol-step-3", keep: build, level: 4, height: 640 }
check: { type: reflect, text: "I compared a clear shape and an unfamiliar shape, including the model’s confidence for each." }
```

Draw a clear triangle and record the label and score. Then try a five-pointed star. Which of its three labels does the model choose? Explain why a high score on the star could still be misleading.
