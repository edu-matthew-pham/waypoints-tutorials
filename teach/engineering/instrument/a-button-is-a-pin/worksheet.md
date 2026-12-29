---
title: "A button is a pin and GND"
subtitle: "Build an instrument · Getting started · Lesson 2"
---

# A button is a pin and GND

**Name:** {{field-24}} **Date:** {{field-15}} **Class:** {{field-15}}

> **Key question:** Every key on your instrument will be a button. Before there are sixteen of them, get one right: two wires, one line of code, and a surprise about which way round True and False go.


:::teacher-note

**In one sentence:** Students wire a button from a pin to GND, predict that pressed reads False (the Pico's internal pull-up holds the pin at True), trace why the wire beats the pull-up, find two mistakes (a 3-pin module wired to 3V3, and a test that treats True as pressed), and order a program that prints pressed.

**Students should be able to say:** I can wire a button with two wires, a pin and GND. I can explain why a pressed button reads False with a pull-up. I can write the test for a press (if not button.value).

**Width:** the unmarked parts are the floor every student does (predict, run, investigate and make). Typical adds the modify practice; wider adds the real-world contexts. They add contexts, not difficulty. Students work in the online tutorial alongside this sheet.

:::


## Predict


:::keep-together

**While you hold the button down, what does the program print?**

☐ False

☐ True

☐ pressed

☐ 0.1

My prediction, and why:

{{lines-3}}

:::


:::teacher-note

**What happens:** False. Pressing joins GP2 to GND (0 V), and 0 V reads as False. Let go and the pull-up brings it back to True.

:::


## Worked example: two joins to one pin


:::keep-together

### What is GP2 joined to?

1. $\text{up: GP2} \to \text{pull-up} \to 3.3\text{ V}$ — Nothing else is joined, so the weak pull-up wins.
2. $\text{up: True}$ — 3.3 V reads as True.
3. $\text{down: GP2} \to \text{button} \to \text{GND}$ — A plain wire beats the weak pull-up.
4. $\text{down: False}$ — 0 V reads as False. Pressed is False.

Now: why does the plain wire win?

**While the button is held, GP2 is joined to GND through the button and to 3.3 V through the pull-up. Why does it read False?**

☐ The pull-up switches off when you press

☐ It doesn't: it still reads True

☐ The button joins it straight to GND

☐ The two voltages cancel each other out

:::


:::teacher-note

**Answer:** The button joins it straight to GND

The button is a direct join to 0 V, and the pull-up only lets a tiny current through. It is weak on purpose: it holds the pin up only when nothing else is joined to it.

:::


:::keep-together

### Find the mistake

**Sam's button always reads True, pressed or not, and the Pico gets warm when the button is pressed. Click the line where Sam's reasoning first goes wrong.**

```
 1  My button module has three pins, labelled S, (middle) and −.
 2  S means signal, so S goes to GP2.
 3  The middle pin must be power, so it goes to 3V3.
 4  − goes to GND.
 5  The Pico's pull-up is on, so it reads True until I press.
```

Line: {{field-15}}

Why is it wrong?

{{lines-2}}

:::


:::teacher-note

**Answer:** line 3

Line 3: on many cheap button modules the labels are not what they seem, and on Sam's the middle pin is the switch's other leg. Wired to 3V3, pressing joins 3V3 straight to GND, a short circuit. A pin and GND is all a button needs; test which two pins the button joins before wiring power to anything.

:::


:::typical

## Vary: say "pressed"


**Sam's test.** 

**Fixed.** 

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

:::


:::typical

## On your Pico: one button


**Wire it.** ![Wiring: the Pico seen from above with the USB at the top. A button joined by two wires, one to pin 4 (GP2) and one to pin 3 (GND). No power wire.](wiring-button.svg)

**No Pico?.** [Run the first program on a pretend Pico](../../../_playground-picosim/index.html?parts=buttons&key=engineering/instrument/a-button-is-a-pin/button&starter=engineering/instrument/a-button-is-a-pin/pico/button.py): hold its GP2 button with the mouse, or click the page and hold the A key.

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

:::


## Buttons in the wild


:::keep-together

### Arcade buttons

**A big arcade button has three legs, labelled COM, NO and NC. NO means normally open: joined to COM only while pressed. Which two do you wire?**

☐ All three

☐ COM to the pin and NC to GND

☐ COM to GND and NO to the pin

☐ NO and NC

:::


:::teacher-note

**Answer:** COM to GND and NO to the pin

COM and NO make an ordinary button: joined only while pressed. Leave NC unconnected.

:::


:::keep-together

### How many?

**The Pico has about 26 pins you can use. How many buttons can you wire this way, one pin each, sharing GND?**

☐ As many as you like

☐ 13: each button needs two pins

☐ Only 3

☐ About 26

:::


:::teacher-note

**Answer:** About 26

One pin each, and every button's other leg can share GND. For more keys than that, the keypad lesson uses rows and columns.

:::


## Make: a two-button instrument plan


Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

## Exit ticket

:::keep-together

**A button joins GP2 to GND, with the pull-up on. What does button.value give, up and pressed, and why?**

{{lines-3}}

:::


:::teacher-note

**Answer:** True up (the pull-up holds it at 3.3 V); False pressed (the button joins it straight to GND, which beats the weak pull-up).

:::

