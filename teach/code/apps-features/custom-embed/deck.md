---
marp: true
theme: default
html: true
---

# Code your own Embed

App features · Text and custom code

<!-- Speaker note: Use messages to connect App Builder events to small HTML and JavaScript widgets. About 20 minutes. -->

---

## Today

- I can send a named value to an Embed and use its reply.
- I can edit one line of JavaScript and test the change.

<!-- Speaker note: Before class: Students need App Builder events and basic JavaScript. Both HTML pages are included locally in the project. Teacher: The automatic checks cover the App Builder event wiring. Check the JavaScript edit by running the examples. Teacher: Try a one-word input and an empty string as well as a phrase with repeated spaces. -->

---

## Try the finished feature

Move the slider and watch the gauge change. Type **one two three** and click **Count words**. The gauge has a visible box. The word counter runs inside a second Embed whose box is hidden.

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps-features/custom-embed/?full=step-2#step-2](https://tutorials.learningwaypoints.com/code/apps-features/custom-embed/?full=step-2#step-2)

<!-- Speaker note: Select `Gauge` in Design and find **Listens for**. Its page listens for `value`. When `LevelSlider` moves, send a message named `value` to `Gauge` with `LevelSlider.value` as its content. Try 20 and 80. The page uses the received number to draw its arc and label. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps-features/custom-embed/?full=step-3#step-3](https://tutorials.learningwaypoints.com/code/apps-features/custom-embed/?full=step-3#step-3)

<!-- Speaker note: When `CountButton` is clicked, send `NoteInput.text` to `WordHelper` under the name `phrase`. The page counts the words and sends a number back under the name `words`. When **WordHelper sends words**, set `WordText` to `"Words: {WordHelper.words}"`. Try two words with several spaces between them. The result should still be 2. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Check the names on each side

**What happens if the button sends a message named phrase but the page listens for sentence?**

- The page treats the message as an empty phrase.
- The page skips it and sends no new count.
- The page counts both names as words.

* Answer: The page skips it and sends no new count.

<!-- Speaker note: The listener runs the count only for the message name it expects. The sender and receiver have to agree on that name. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Make it yours with a character counter

Select `WordHelper` in Design and choose **Edit code**. Find the line that starts `const words =`. It trims the phrase, splits it at spaces and counts its pieces. Replace that line with `const words = String(e.data.value || '').length;` to count characters including spaces. Keep the message name `words` so the existing event still receives it. Change the output label from **Words:** to **Characters:** so it describes the new result. Save the page, then test `hi` (2) and `hi there` (8).

[Open this step](https://tutorials.learningwaypoints.com/code/apps-features/custom-embed/?full=step-5#step-5)

<!-- Speaker note: For students who need more support: Keep the gauge example visible and trace LevelSlider → value → Gauge on paper. For early finishers: Count characters after trimming leading and trailing spaces, and test a phrase that distinguishes the two versions. The hard part, on purpose: Students may switch Sends and Listens for. Follow each message from its sender to its receiver before editing the JavaScript. -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 27px; }</style>

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Exit ticket

**Where does the app get the number displayed by WordText?**

* The Embed sends a value named words back. The app reads it as WordHelper.words.

<!-- Speaker note: Students answer on paper or a mini whiteboard before the reveal. Anyone who cannot answer needs the main idea again next lesson. -->
