---
order: 2
unit: start
title: A button is a pin and GND
summary: "A button needs only two wires: one leg to a pin, the other to GND. The Pico's own pull-up holds the pin at 3.3 V, so it reads True while the button is up; pressing joins the pin to GND, so it reads False. Pressed is False: the opposite of what most people expect."
language: maths
hook: "Every key on your instrument will be a button. Before there are sixteen of them, get one right: two wires, one line of code, and a surprise about which way round True and False go."
---
A button is a switch: while you press it, it joins its two legs together. Wire one leg to a pin (**GP2**) and the other to **GND** (0 V).

The pin needs a definite voltage when the button is up, or it **floats** and reads at random. A resistor to 3.3 V would hold it there, a **pull-up**. The Pico has one built into every pin; one line of code switches it on.

```python
import board
import digitalio
import time

button = digitalio.DigitalInOut(board.GP2)
button.switch_to_input(pull=digitalio.Pull.UP)

while True:
    print(button.value)
    time.sleep(0.1)
```

`button.value` is **True** for 3.3 V and **False** for 0 V.

## Predict: press it

```step
stage: predict
insight: "Committing to the reading while the button is held tests the new move: with a pull-up, pressed means joined to GND, so False."
check:
  type: predict
  q: "While you hold the button down, what does the program print?"
  options: ["False", "True", "pressed", "0.1"]
  actual: "False. Pressing joins GP2 to GND (0 V), and 0 V reads as False. Let go and the pull-up brings it back to True."
```

## Worked example: two joins to one pin

```step
stage: investigate
insight: "Tracing what GP2 is joined to, button up and button down, models the move; Sam's three-pin module mistake is planted after the method."
tasks:
  - smaller:
      check:
        type: question
        q: "The Pico's pull-up is a resistor of about 50 000 Ω to 3.3 V. The pressed button is a plain wire to GND. Which join lets current through more easily?"
        options: ["The button's plain wire", "The pull-up resistor", "They're equal"]
        answer: 0
        feedback: [null, "A resistor holds current back; a wire doesn't.", "50 000 Ω is a lot of holding back."]
        explain: "The wire wins easily, so the pin sits at the GND end: 0 V, False."
    check:
      type: question
      q: "While the button is held, GP2 is joined to GND through the button and to 3.3 V through the pull-up. Why does it read False?"
      options: ["The button joins it straight to GND", "The pull-up switches off when you press", "The two voltages cancel each other out", "It doesn't: it still reads True"]
      answer: 0
      feedback: [null, "Resistors don't switch off.", "A pin reads one voltage, not a sum.", "Try it, or read the Predict answer again."]
      explain: "The button is a direct join to 0 V, and the pull-up only lets a tiny current through. It is weak on purpose: it holds the pin up only when nothing else is joined to it."
  - check:
      type: bug
      code: "wiring.txt#sam"
      text: "Sam's button always reads True, pressed or not, and the Pico gets warm when the button is pressed. Click the line where Sam's reasoning first goes wrong."
      answer: 3
      fault: logic
      misconception: module-pin-labels
      explain: "Line 3: on many cheap button modules the labels are not what they seem, and on Sam's the middle pin is the switch's other leg. Wired to 3V3, pressing joins 3V3 straight to GND, a short circuit. A pin and GND is all a button needs; test which two pins the button joins before wiring power to anything."
```

### What is GP2 joined to?

```worked
\text{up: GP2} \to \text{pull-up} \to 3.3\text{ V} :: Nothing else is joined, so the weak pull-up wins.
\text{up: True} :: 3.3 V reads as True.
\text{down: GP2} \to \text{button} \to \text{GND} :: A plain wire beats the weak pull-up.
\text{down: False} :: 0 V reads as False. Pressed is False.
```

Now: why does the plain wire win?

### Find the mistake

## Vary: say "pressed"

```step
stage: modify
insight: "Reacting to a press, not printing True and False, needs the reading turned round: pressed is False, so the code asks for not button.value. Sam's version is the misconception in code."
tasks:
  - check:
      type: bug
      code: "code.py#sam"
      text: "Sam wants the program to print pressed only while the button is held. Instead it prints pressed all the time and stops when the button is pressed. Click the line that goes wrong."
      answer: 6
      fault: logic
      misconception: pullup-pressed-true
      explain: "Line 6: with a pull-up, button.value is True while the button is up. A press is False, so the test is if not button.value:."
  - check:
      type: parsons
      code: "code.py#pressed"
      text: "Put the fixed program in order: print pressed while the button is held."
      explain: "Imports, set up GP2 with the pull-up, then while True: if not button.value, print pressed."
```

### Sam's test

### Fixed

## On your Pico: one button

```step
stage: modify
tier: typical
insight: "Wiring and reading a real button checks the idea, and catches module-label surprises, before the keypad."
tasks:
  - check: { type: reflect, text: "I wired a button from GP2 to GND (no power wire), saved the first program, and saw True, then False while I held the button. Then I saved the pressed program and it printed pressed only while I held it." }
  - check: { type: reflect, text: "No Pico? I ran the first program on the pretend Pico (the link under this step) and saw True, then False while I held its GP2 button. Then I changed it to print pressed and ran it again." }
```

### Wire it

![Wiring: the Pico seen from above with the USB at the top. A button joined by two wires, one to pin 4 (GP2) and one to pin 3 (GND). No power wire.](wiring-button.svg)

### No Pico?

[Run the first program on a pretend Pico](../../../_playground-picosim/index.html?parts=buttons&key=engineering/instrument/a-button-is-a-pin/button&starter=engineering/instrument/a-button-is-a-pin/pico/button.py): hold its GP2 button with the mouse, or click the page and hold the A key.

## Practise: buttons in the wild

```step
stage: practise
insight: "Reading other buttons the same way: arcade switches and modules all come down to which two legs join."
tasks:
  - check:
      type: question
      q: "A big arcade button has three legs, labelled COM, NO and NC. NO means normally open: joined to COM only while pressed. Which two do you wire?"
      options: ["COM to GND and NO to the pin", "COM to the pin and NC to GND", "All three", "NO and NC"]
      answer: 0
      feedback: [null, "NC is joined while the button is up, so it would read False until you press: backwards from a normal button, and not what the code expects.", "Two legs are a switch; the third isn't needed.", "Those two are never joined to each other."]
      explain: "COM and NO make an ordinary button: joined only while pressed. Leave NC unconnected."
  - check:
      type: question
      q: "The Pico has about 26 pins you can use. How many buttons can you wire this way, one pin each, sharing GND?"
      options: ["About 26", "13: each button needs two pins", "Only 3", "As many as you like"]
      answer: 0
      feedback: [null, "The other leg goes to GND, which all the buttons can share.", "3 is the number of analog pins; buttons only need digital pins.", "Each button uses up a pin."]
      explain: "One pin each, and every button's other leg can share GND. For more keys than that, the keypad lesson uses rows and columns."
```

### Arcade buttons

### How many?

## Make: a two-button instrument plan

```step
stage: make
insight: "Planning the wiring for two buttons applies the move: one pin each, a shared GND, and pressed is False."
check: { type: reflect, text: "On paper (or on my Pico): two buttons on GP2 and GP3, sharing one GND wire. I wrote the code that prints low while GP2 is pressed and high while GP3 is pressed, and checked it works." }
```
