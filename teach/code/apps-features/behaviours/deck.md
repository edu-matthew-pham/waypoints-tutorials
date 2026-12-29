---
marp: true
theme: default
html: true
---

# Behaviours: ready-made abilities

App features · Interactive and games

<!-- Speaker note: A short, self-contained build (no videos) on behaviours: Counts down, One chosen and Draggable, in a speaking timer that students then use to take turns in a pair or group. About 30 minutes (Try 2 min · Countdown with events 2 min · Goal 1 5 min · Check 1 min · Goal 2 3 min · Goal 3 4 min · Match 1 min · Set up 4 min · Share 5 min or more). -->

---

## Today

- I can add a behaviour to an object and change its settings.
- I can write events that decide what happens when a behaviour does its job.
- I can switch a behaviour off for one copy of an object.
- I can explain to a partner what a behaviour does and what my events do.

<!-- Speaker note: Before class: Level 4, no videos. Students need events, sub-events, variables, object copies and `{ }` in text from App Builder apps. The lesson shows a countdown made with events before it shows the behaviour, so students know what the shortcut is short for. **Show the events** opens up Counts down and One chosen in the same way. Draggable doesn't have that button, because it also handles tapping and the keyboard. Core Digital Technologies skill (T23): splitting a task into parts, and deciding which part does each job. Teacher: After Goal 1, open Show the events together and find the three jobs: take 1 away, show the number, and notice when it gets to 0. Teacher: The timer is 10 seconds so students can test it quickly. They change it to 30 before they share. Teacher: The share works as A and B in pairs, or in groups of three or four. One timer for each pair or group is enough, so students who haven't finished building can still take part. Teacher: A student working alone can explain a behaviour out loud to themselves, using the timer. First names or A and B are enough on the buttons. Teacher: On a touch screen, students can drag a name, or tap it and then tap the box. -->

---

## Why it matters

> A countdown takes several events to build. A behaviour gives any text a countdown in a few clicks, and you can still open it up to see how it works.

<!-- Speaker note: **No videos this time.** Build in **Blocks** or **Text** view. Each goal ticks as soon as your app has it. Assumes [App Builder apps](../../apps/). -->

---

## Try the finished app

This is the finished **Speaking timer**, open on the **Run** tab. It helps a pair or a small group take turns to speak.

1. Choose a speaker, then press **Start**. The timer counts down from 10.
2. Choose someone else. What happens to the first name you chose?
3. When a speaker has finished, drag their name into the box at the bottom.

The buttons and the timer can do these things because they have **behaviours**. A behaviour is a ready-made ability that you add to an object.

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 26px; }</style>

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## A countdown made with events

**What would go wrong without the condition secondsLeft &gt; 0?**

- The timer would keep going, to -1, -2, -3 and so on
- The timer would never start
- The timer would count up
- Nothing. The timer would still stop at 0

* Answer: The timer would keep going, to -1, -2, -3 and so on

<!-- Speaker note: Every 1 seconds runs again and again while the screen is open. The condition stops the actions once the timer gets to 0. What this step is for: Seeing the events a countdown needs first means the behaviour in the next step is a shortcut students understand, not a mystery. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps-features/behaviours/?full=step-3#step-3](https://tutorials.learningwaypoints.com/code/apps-features/behaviours/?full=step-3#step-3)

<!-- Speaker note: **Add the behaviour** 1. In **Design**, click *TimerText*. Under **Behaviours**, press **+ Add behaviour** and choose **Counts down**. 2. Set **Seconds to count down from** to `10`. 3. Untick **Start when the screen opens**, because this timer should wait for the button. **Add the events** 4. When **StartButton** is clicked, set *TimerText*'s seconds remaining to `10`. Then add **Enable or disable counting down** *TimerText* and choose **Enable**, which means switch on. 5. When **TimerText finishes counting down**, set *MessageText*'s text to `"Time's up!"`. Run it and press **Start**. Now go back to *TimerText* in **Design** and press **Show the events**. These events do the same job as the behaviour. Can you find the line that takes 1 away? -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Check: whose job is it?

**You want the app to play a bell when the time is up. What should you do?**

- Take the behaviour off, because a timer with a behaviour can't play sounds
- Add a play sound action to the event StartButton is clicked
- Add a play sound action to the event TimerText finishes counting down
- Change a setting in the Counts down behaviour

* Answer: Add a play sound action to the event TimerText finishes counting down

<!-- Speaker note: The behaviour counts, and it lets your events know when it gets to 0. Your events decide what happens then. What this step is for: A behaviour does one job and tells the events when something happened. What that means for this app is always in the events. -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 24px; }</style>

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps-features/behaviours/?full=step-5#step-5](https://tutorials.learningwaypoints.com/code/apps-features/behaviours/?full=step-5#step-5)

<!-- Speaker note: *SpeakerButton* has four copies, one for each name. When you add a behaviour to an object, all its copies get it. 1. In **Design**, click a speaker's name and add the **One chosen** behaviour. Its settings are fine as they are. 2. In **Events**, add a sub-event to **StartButton is clicked**, with the condition **SpeakerButton is chosen**. 3. In the sub-event, set *MessageText*'s text to `"{SpeakerButton.text} is talking"`. Run it, choose a speaker and press **Start**. The condition picks the button that's chosen, so the message shows the right name. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps-features/behaviours/?full=step-6#step-6](https://tutorials.learningwaypoints.com/code/apps-features/behaviours/?full=step-6#step-6)

<!-- Speaker note: *SpeakerButton* can have a second behaviour as well as **One chosen**. 1. In **Design**, add the **Draggable** behaviour to *SpeakerButton*. Set **Drop on** to *FinishedBox*. 2. Make a new event for when **SpeakerButton is dropped on FinishedBox**, with three actions: - **Enable or disable dragging** *SpeakerButton*. Choose **Disable**, which means switch off. - Add `1` to *finished*. - Set *FinishedText*'s text to `"Finished: {finished} of 4"`. Why switch dragging off? Without it, someone could pick up the same name, drop it again, and be counted twice. Only the name that was dropped is switched off. You can still drag the others. Run it and drag a name into the box. You can also use the keyboard: press **Tab** until you get to a name, **Enter** to pick it up, then **Enter** again to drop it in the box. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Check: which behaviour would you use?

**Match each idea to the behaviour that does the job.**

| | |
|---|---|
| `A quiz question gives you 30 seconds to answer` | A. One chosen |
| `You pick small, medium or large for a T-shirt` | B. Draggable |
| `You put each piece of rubbish in the right bin` | C. Snaps to grid |
| `The arrow keys move a desk on a classroom plan` | D. Stays inside |
| `A desk can't go past the walls of the room` | E. Counts down |
| `A task lines up with a day on a weekly planner` | F. Moves with keys |

* Answer: A quiz question gives you 30 seconds to answer → E. Counts down; You pick small, medium or large for a T-shirt → A. One chosen; You put each piece of rubbish in the right bin → B. Draggable; The arrow keys move a desk on a classroom plan → F. Moves with keys; A desk can't go past the walls of the room → D. Stays inside; A task lines up with a day on a weekly planner → C. Snaps to grid

<!-- Speaker note: Moves with keys, Stays inside and Snaps to grid are new here. You add them the same way: click the object in Design, then press + Add behaviour. What this step is for: Choosing a behaviour starts from what the person using the app needs to do. -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 16px; }</style>

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Make it yours: set it up for your group

You'll use your timer in the next step, so get it ready for a pair or a small group.

1. In **Design**, put your names on the *SpeakerButton* copies. In a pair, you can use **A** and **B**. Delete any copies you don't need.
2. *FinishedText* says `of 4`. If there aren't four of you, change the number in its text and in the event.
3. Ten seconds is too short to share an idea. Make it `30` in the **Counts down** setting, and in the action that sets the seconds remaining.

Run it and try one turn.

[Open this step](https://tutorials.learningwaypoints.com/code/apps-features/behaviours/?full=step-8#step-8)

<!-- Speaker note: What this step is for: Changing names, a setting and an action turns an example app into one a real group can use. For students who need more support: Point students to 💡 Hint. For Goal 3, open the smaller question first. For early finishers: Build the countdown with events instead, using Show the events as a guide, and compare the two. The hard part, on purpose: Seeing which part is the behaviour's job and which part is the events' job. The behaviour counts, or lets a button be dragged. The events say what that means for this app. When students get stuck: The timer starts as soon as the app opens. Ask: Which setting says when it starts? Fix: Click TimerText in Design and untick Start when the screen opens. / Pressing Start does nothing. Ask: Is the countdown switched on? Fix: Check the second action in the StartButton is clicked event. The menu starts on Disable, so it has to be changed to Enable. / Is chosen, or finishes counting down, isn't in the list of conditions. Ask: Does that object have the behaviour yet? Fix: Add the behaviour in Design first. Its conditions and actions then work for that object. / A name goes back to where it was when it's dropped. Ask: What is Drop on set to, and did the name land on the box? Fix: Set Drop on to FinishedBox, and let go when the name is over the box. -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 21px; }</style>

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Make: Use it: take turns to share

Work with a partner, or in a group of three or four. Use one person's timer.

**What to talk about:** choose one behaviour in your app. What does it do by itself? What did your events have to do?

1. Partner A talks until the time is up. Partner B listens.
2. Partner B says one thing they heard.
3. Drag A into the box, then swap.

In a group, each person talks about a different behaviour if they can. The person on your left says one thing they heard.

**Then make the timer better.** What got in the way when you used it? Fix that, or try one of these:

- **No one chosen:** the timer starts even if nobody is chosen. Show `"Choose a speaker first"` instead.
- **All finished:** show a message when everyone's name is in the box.

[Open this step](https://tutorials.learningwaypoints.com/code/apps-features/behaviours/?full=step-9#step-9)

<!-- Speaker note: What this step is for: Explaining a behaviour to someone else shows whether you can tell its job apart from the job your events do. -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 16px; }</style>

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Exit ticket

**A button has the Draggable behaviour. What do you still need an event for?**

* To say what happens when it's dropped, such as adding 1 to a total.

<!-- Speaker note: Students answer on paper or a mini whiteboard before the reveal. Anyone who cannot answer needs the main idea again next lesson. Where this leads: Pairs well with Spawning copies and grids. The other three behaviours suit a room plan or a weekly planner. -->
