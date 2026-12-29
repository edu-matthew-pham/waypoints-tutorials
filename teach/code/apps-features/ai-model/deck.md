---
marp: true
theme: default
html: true
---

# AI image classifier

App features · Extensions

<!-- Speaker note: Send a sketch to a Pattern Trainer model and display its prediction. About 20 minutes. -->

---

## Today

- I can send a drawing to a classifier and show its reply.
- I can test a guess and explain what its confidence score tells me.

<!-- Speaker note: Before class: Students need click events and object properties. The lesson links to the practice model. Prediction may need network access for the image runtime. Use sketches of shapes. Teacher: Use the same model in the finished example and the build. The example opens in Run. Switch to Design to load the model if the sidebar controls are out of view. Teacher: The event check verifies the wiring. Ask students to run the app and show a prediction. -->

---

## Try the finished feature

Save the [practice shapes model](https://tools.learningwaypoints.com/app-builder/templates/shapes-model.json) to your computer. If it opens as text, save the page as a `.json` file. In the app’s sidebar, choose **Load model (.json)** and open that file. If the app has returned to Design, choose **Run**. Then draw a large circle and click **Guess**. Wait for a label and score. Clear it and try a triangle. The first prediction may take a moment while the image tools load. Use drawings of shapes.

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps-features/ai-model/?full=step-2#step-2](https://tutorials.learningwaypoints.com/code/apps-features/ai-model/?full=step-2#step-2)

<!-- Speaker note: Turn on **Pattern Trainer (AI Model)** under **Options › Extensions**. Use **Load model (.json)** in the sidebar to open the practice model in this build, too. When `GuessButton` is clicked, classify `Pad.picture`, the current sketch. When `ClearButton` is clicked, clear `Pad` and put `"Draw something, then click Guess."` back in `ResultText`. Try drawing and clearing once. You'll display the guess in the next step. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps-features/ai-model/?full=step-3#step-3](https://tutorials.learningwaypoints.com/code/apps-features/ai-model/?full=step-3#step-3)

<!-- Speaker note: Add **Model finishes predicting**. In that event set `ResultText` to `"{Model.label} ({round(Model.confidence)}%)"`. Click **Guess** and wait for the reply. The label is the model’s choice. The confidence score shows how strongly the model favours that choice for this drawing. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Check when the result is ready

**Why does the display event wait until the model finishes predicting?**

- The button event could read the previous guess.
- The Drawing object deletes its picture after a click.
- The result can only be displayed after Clear is clicked.

* Answer: The button event could read the previous guess.

<!-- Speaker note: Starting a prediction and receiving its result are two different events. Wait for the result event to show the new guess. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Make it yours by testing an unfamiliar drawing

Draw a clear triangle and record the label and score. Then try a five-pointed star. Which of its three labels does the model choose? Explain why a high score on the star could still be misleading.

[Open this step](https://tutorials.learningwaypoints.com/code/apps-features/ai-model/?full=step-5#step-5)

<!-- Speaker note: For students who need more support: Trace the button click and the result as two distinct moments before editing. For early finishers: Change one part of a drawing at a time and compare scores. Keep a clear drawing as your reference. The hard part, on purpose: Some students put the display in the Guess click event and get a blank or stale label. Ask which event signals the result arrived. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Exit ticket

**Can the model confidently label a star as a triangle?**

* Yes. It chooses among its learned classes, and a high confidence score can accompany a wrong guess.

<!-- Speaker note: Students answer on paper or a mini whiteboard before the reveal. Anyone who cannot answer needs the main idea again next lesson. -->
