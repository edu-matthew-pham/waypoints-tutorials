---
marp: true
theme: default
html: true
---

# A button is a pin and GND

Build an instrument · Getting started

<!-- Speaker note: Students wire a button from a pin to GND, predict that pressed reads False (the Pico's internal pull-up holds the pin at True), trace why the wire beats the pull-up, find two mistakes (a 3-pin module wired to 3V3, and a test that treats True as pressed), and order a program that prints pressed. About 45 minutes (Predict 3 min · Worked example 10 min · Vary 8 min · On your Pico 12 min · Practise and Make 12 min). Sources: CircuitPython digitalio documentation, https://docs.circuitpython.org/en/latest/shared-bindings/digitalio/ (checked 10 December 2026). -->

---

## Today

- I can wire a button with two wires, a pin and GND.
- I can explain why a pressed button reads False with a pull-up.
- I can write the test for a press (if not button.value).

<!-- Speaker note: Before class: Kit: the Pico from lesson 1, a pushbutton or button module, and two jumper wires (female–female straight onto the Pico's header pins, or male–female from a breadboard). No resistor is needed: the Pico's internal pull-up is about 50–80 kΩ. Many 3-pin button modules (KY-004 style) have a built-in resistor and labels that vary between makers. On at least one common module the middle pin is the switch's other leg, so wiring it to 3V3 shorts 3V3 to GND on every press. Use only two wires: the pin and GND, onto whichever two pins the button joins (check with the program: True up, False pressed). Simplification: we say the pull-up "holds" the pin at 3.3 V; a pin reading True means above about 2 V. Without a Pico, the link in the On your Pico step opens the Pico simulator with this program and 8 buttons on GP2–GP9 (the mouse or the A key holds GP2). It runs the code but can't teach the wiring; its tick is a separate optional task. Teacher: Worked example: draw both joins on the board, and ask which is stronger. Teacher: On your Pico: count pins by their printed labels. With headers up you see the underside, so left and right swap. -->

---

## Why it matters

> Every key on your instrument will be a button. Before there are sixteen of them, get one right: two wires, one line of code, and a surprise about which way round True and False go.

<!-- Speaker note: A button is a switch: while you press it, it joins its two legs together. Wire one leg to a pin (**GP2**) and the other to **GND** (0 V). The pin needs a definite voltage when the button is up, or it **floats** and reads at random. A resistor to 3.3 V would hold it there, a **pull-up**. The Pico has one built into every pin; one line of code switches it on. ```python import board import digitalio import time button = digitalio.DigitalInOut(board.GP2) button.switch_to_input(pull=digitalio.Pull.UP) while True: print(button.value) time.sleep(0.1) ``` `button.value` is **True** for 3.3 V and **False** for 0 V. -->

---

<span style="background:#dbeafe; color:#1a1a1a; border:1.5px solid #3b82f6; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">💬 Discussion</span>

## Predict

**While you hold the button down, what does the program print?**

- False
- True
- pressed
- 0.1

<!-- Speaker note: What happens: False. Pressing joins GP2 to GND (0 V), and 0 V reads as False. Let go and the pull-up brings it back to True. Take two or three predictions before anyone runs it. -->

<!-- Speaker note: Teacher: most choose True. Don't correct yet: let the Pico or the worked example do it. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## What happened?

* False. Pressing joins GP2 to GND (0 V), and 0 V reads as False. Let go and the pull-up brings it back to True.

<!-- Speaker note: Reveal after running. Ask who predicted it, and what made them think so. -->

---

<span style="background:#dbeafe; color:#1a1a1a; border:1.5px solid #3b82f6; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">💬 Discussion</span>

## What is GP2 joined to?

Now: why does the plain wire win?

$$\text{up: GP2} \to \text{pull-up} \to 3.3\text{ V}$$

1) $\text{up: True}$ — 3.3 V reads as True.
2) $\text{down: GP2} \to \text{button} \to \text{GND}$ — A plain wire beats the weak pull-up.
3) $\text{down: False}$ — 0 V reads as False. Pressed is False.

<!-- Speaker note: Model this live on the board before revealing anything: write each line and say why, pausing to ask the class what comes next. Then click to reveal the lines and compare. Script. Start: write up: GP2 pull-up 3.3 V and say "Nothing else is joined, so the weak pull-up wins." Line 1: write up: True and say "3.3 V reads as True." Line 2: write down: GP2 button GND and say "A plain wire beats the weak pull-up." Line 3: write down: False and say "0 V reads as False. Pressed is False." -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## What is GP2 joined to?

**While the button is held, GP2 is joined to GND through the button and to 3.3 V through the pull-up. Why does it read False?**

- The pull-up switches off when you press
- It doesn't: it still reads True
- The button joins it straight to GND
- The two voltages cancel each other out

* Answer: The button joins it straight to GND

<!-- Speaker note: The button is a direct join to 0 V, and the pull-up only lets a tiny current through. It is weak on purpose: it holds the pin up only when nothing else is joined to it. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Find the mistake

**Sam's button always reads True, pressed or not, and the Pico gets warm when the button is pressed. Click the line where Sam's reasoning first goes wrong.**

```
 1  My button module has three pins, labelled S, (middle) and −.
 2  S means signal, so S goes to GP2.
 3  The middle pin must be power, so it goes to 3V3.
 4  − goes to GND.
 5  The Pico's pull-up is on, so it reads True until I press.
```

* Answer: line 3

<!-- Speaker note: Line 3: on many cheap button modules the labels are not what they seem, and on Sam's the middle pin is the switch's other leg. Wired to 3V3, pressing joins 3V3 straight to GND, a short circuit. A pin and GND is all a button needs; test which two pins the button joins before wiring power to anything. -->

<style scoped>pre, marp-pre { font-size: 0.85em; line-height: 1.25; }</style>

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Vary: say "pressed"



- **Sam's test:** 
- **Fixed:** 

<!-- Speaker note: What this step is for: Reacting to a press, not printing True and False, needs the reading turned round: pressed is False, so the code asks for not button.value. Sam's version is the misconception in code. For students who need more support: A card with two pictures, up and down, and a highlighter for what GP2 is joined to. For early finishers: Print only when the button changes (pressed, then released), not every tenth of a second. You need a variable that remembers the last reading. The hard part, on purpose: 'Pressed is False' fights intuition. Let the prediction be wrong, then trace what the pin is joined to. And expect cheap button modules to be wired strangely: test before trusting the labels. When students get stuck: It always reads True. Ask: Which two pins of the button are joined when you press? Fix: Move the GND wire to the other leg (or test the module's pins one pair at a time). / It prints pressed when nothing is pressed. Ask: What does button.value give while the button is up? Fix: True, so test if not button.value:. / Nothing changes at all. Ask: Which pin is GP2? Count from the printed labels. Fix: GP2 is the fourth pin on the left (pin 4), next to a GND at pin 3. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## On your Pico: one button



- **Wire it:** ![Wiring: the Pico seen from above with the USB at the top. A button joined by two wires, one to pin 4 (GP2) and one to pin 3 (GND). No power wire.](wiring-butt
- **No Pico?:** [Run the first program on a pretend Pico](../../../_playground-picosim/index.html?parts=buttons&key=engineering/instrument/a-button-is-a-pin/button&starter=engi

<!-- Speaker note: What this step is for: Wiring and reading a real button checks the idea, and catches module-label surprises, before the keypad. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Arcade buttons

**A big arcade button has three legs, labelled COM, NO and NC. NO means normally open: joined to COM only while pressed. Which two do you wire?**

- All three
- COM to the pin and NC to GND
- COM to GND and NO to the pin
- NO and NC

* Answer: COM to GND and NO to the pin

<!-- Speaker note: COM and NO make an ordinary button: joined only while pressed. Leave NC unconnected. -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 27px; }</style>

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## How many?

**The Pico has about 26 pins you can use. How many buttons can you wire this way, one pin each, sharing GND?**

- As many as you like
- 13: each button needs two pins
- Only 3
- About 26

* Answer: About 26

<!-- Speaker note: One pin each, and every button's other leg can share GND. For more keys than that, the keypad lesson uses rows and columns. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Make: a two-button instrument plan



<!-- Speaker note: What this step is for: Planning the wiring for two buttons applies the move: one pin each, a shared GND, and pressed is False. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Exit ticket

**A button joins GP2 to GND, with the pull-up on. What does button.value give, up and pressed, and why?**

* True up (the pull-up holds it at 3.3 V); False pressed (the button joins it straight to GND, which beats the weak pull-up).

<!-- Speaker note: Students answer on paper or a mini whiteboard before the reveal. Anyone who cannot answer needs the main idea again next lesson. Where this leads: Next: Notes are numbers (the button sends a note). Circuits with the micro:bit, A button is an input: the same idea with a pull-down resistor and 1 for pressed. -->
