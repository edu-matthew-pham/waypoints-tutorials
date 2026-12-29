---
title: "Behaviours: ready-made abilities"
subtitle: "App features · Interactive and games · Lesson 6.5"
---

# Behaviours: ready-made abilities

**Name:** {{field-24}} **Date:** {{field-15}} **Class:** {{field-15}}

> **Key question:** A countdown takes several events to build. A behaviour gives any text a countdown in a few clicks, and you can still open it up to see how it works.


:::teacher-note

**In one sentence:** A short, self-contained build (no videos) on behaviours: Counts down, One chosen and Draggable, in a speaking timer that students then use to take turns in a pair or group.

**Students should be able to say:** I can add a behaviour to an object and change its settings. I can write events that decide what happens when a behaviour does its job. I can switch a behaviour off for one copy of an object. I can explain to a partner what a behaviour does and what my events do.

**Width:** the unmarked parts are the floor every student does (predict, run, investigate and make). Typical adds the modify practice; wider adds the real-world contexts. They add contexts, not difficulty. Students work in the online tutorial alongside this sheet.

:::


## Try the finished app

This is the finished **Speaking timer**, open on the **Run** tab. It helps a pair or a small group take turns to speak.

1. Choose a speaker, then press **Start**. The timer counts down from 10.
2. Choose someone else. What happens to the first name you chose?
3. When a speaker has finished, drag their name into the box at the bottom.

The buttons and the timer can do these things because they have **behaviours**. A behaviour is a ready-made ability that you add to an object.

## A countdown made with events

You could build a countdown yourself. Make a variable called `secondsLeft` that starts at 10, then add this event:

> **Every 1 seconds**, if **secondsLeft > 0**:
>
> - Take 1 away from **secondsLeft**
> - Show **secondsLeft** in *TimerText*

That's only the counting. You'd need more events to start the timer and to say when the time is up.

Lots of apps need a countdown, so App Builder has one ready-made: the **Counts down** behaviour.

:::keep-together

**What would go wrong without the condition secondsLeft &gt; 0?**

☐ The timer would keep going, to -1, -2, -3 and so on

☐ The timer would never start

☐ The timer would count up

☐ Nothing. The timer would still stop at 0

:::


:::teacher-note

**Answer:** The timer would keep going, to -1, -2, -3 and so on

Every 1 seconds runs again and again while the screen is open. The condition stops the actions once the timer gets to 0.

:::


## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Check: whose job is it?


:::keep-together

**You want the app to play a bell when the time is up. What should you do?**

☐ Take the behaviour off, because a timer with a behaviour can't play sounds

☐ Add a play sound action to the event StartButton is clicked

☐ Add a play sound action to the event TimerText finishes counting down

☐ Change a setting in the Counts down behaviour

:::


:::teacher-note

**Answer:** Add a play sound action to the event TimerText finishes counting down

The behaviour counts, and it lets your events know when it gets to 0. Your events decide what happens then.

:::


## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Check: which behaviour would you use?

You've used three behaviours. App Builder has three more, and their names say what they do.

:::keep-together

**Match each idea to the behaviour that does the job.**

A. One chosen

B. Draggable

C. Snaps to grid

D. Stays inside

E. Counts down

F. Moves with keys

{{columns 60% 40%}}

{{rows 1}}

| Part | Letter |
|---|---|
| `A quiz question gives you 30 seconds to answer` | |
| `You pick small, medium or large for a T-shirt` | |
| `You put each piece of rubbish in the right bin` | |
| `The arrow keys move a desk on a classroom plan` | |
| `A desk can't go past the walls of the room` | |
| `A task lines up with a day on a weekly planner` | |

:::


:::teacher-note

**Answer:** A quiz question gives you 30 seconds to answer → E. Counts down; You pick small, medium or large for a T-shirt → A. One chosen; You put each piece of rubbish in the right bin → B. Draggable; The arrow keys move a desk on a classroom plan → F. Moves with keys; A desk can't go past the walls of the room → D. Stays inside; A task lines up with a day on a weekly planner → C. Snaps to grid

Moves with keys, Stays inside and Snaps to grid are new here. You add them the same way: click the object in Design, then press + Add behaviour.

:::


## Make it yours: set it up for your group

You'll use your timer in the next step, so get it ready for a pair or a small group.

1. In **Design**, put your names on the *SpeakerButton* copies. In a pair, you can use **A** and **B**. Delete any copies you don't need.
2. *FinishedText* says `of 4`. If there aren't four of you, change the number in its text and in the event.
3. Ten seconds is too short to share an idea. Make it `30` in the **Counts down** setting, and in the action that sets the seconds remaining.

Run it and try one turn.

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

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

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

## Exit ticket

:::keep-together

**A button has the Draggable behaviour. What do you still need an event for?**

{{lines-3}}

:::


:::teacher-note

**Answer:** To say what happens when it's dropped, such as adding 1 to a total.

:::

