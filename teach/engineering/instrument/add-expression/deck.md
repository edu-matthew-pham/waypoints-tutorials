---
marp: true
theme: default
html: true
---

# Add expression

Build an instrument · Play it

<!-- Speaker note: Students add continuous expression to the keypad instrument. A joystick read on two analog pins (0 to 65535) becomes pitch bend (0 to 16383, middle 8192) and control 1, the mod wheel (0 to 127), with a dead zone near the middle and messages sent only when a value changes. They match music gear to its MIDI messages (drum pad, sustain pedal, volume), sort inputs into discrete and continuous, and build the whole instrument on a Pico. About 55 minutes (Predict 3 min · Try 6 min · Worked example 10 min · Vary 8 min · On your Pico 15 min · Practise and Make 13 min). Sources: CircuitPython analogio (AnalogIn), https://docs.circuitpython.org/en/latest/shared-bindings/analogio/ (checked 10 December 2026); Adafruit CircuitPython MIDI library (PitchBend, ControlChange), https://docs.circuitpython.org/projects/midi/en/latest/ (checked 10 December 2026). -->

---

## Today

- I can explain the difference between a discrete and a continuous input.
- I can turn a joystick reading into pitch bend and control messages.
- I can explain why a dead zone and sending only on change are needed.

<!-- Speaker note: Before class: Kit: the keypad and lever from lessons 4–5, plus the joystick's other wires: VCC (often printed +5V on cheap modules) to 3V3(OUT) (pin 36, fifth pin down from the top right — not VBUS or VSYS: the analog pins must not see more than 3.3 V), GND to GND, VRx to GP26 (pin 31), VRy to GP27 (pin 32). Joystick modules label X and Y differently; if left and right bend vibrato, swap the two wires or the pins in the code. If a student adds a rotary or slide potentiometer on GP28 instead, use a linear taper (B, such as B10K) rather than a logarithmic/audio taper (A), so the ADC reading spreads evenly across the turn. The program measures the middle when it starts, so students must not touch the stick while saving. The dead zone of 2500 suits the module we tried; a looser stick may need 4000. The board's sound bends by 2 notes at the ends (the usual MIDI range); music apps let you choose it. Vibrato (control 1) is the board's choice; another app may map control 1 to something else, which is the point: the instrument sends instructions, the app decides. Without a Pico, the No Pico? task opens the Pico simulator above the board with the keypad and the joystick (GP26/GP27, drag it or use the arrow keys), running this program; bend and the mod wheel reach the board, counted separately from a real Pico's. Teacher: Vary, pretend to be: a button sending control 64 makes a sustain pedal in any music app. Teacher: On your Pico: the common fault is a stick touched while saving, so the middle is off. -->

---

## Why it matters

> A violinist slides between notes and makes them shimmer; a keyboard player reaches for the bend and mod wheels beside the keys. Your keypad can only start and stop notes. Give it something to move.

<!-- Speaker note: A key is **discrete**: it is up or down, nothing in between. A joystick is **continuous**: it can be anywhere in its range. Inside it are two **knobs** (potentiometers), one for each direction. The Pico reads each one on an **analog pin** as a number from **0** to **65535**, about 32768 in the middle. MIDI has messages for continuous things: | Message | Range | Here | |---|---|---| | **Pitch bend** | 0 to 16383, middle 8192 | stick left and right: slides every note down or up | | **Control 1** (the mod wheel) | 0 to 127 | stick up or down: how much vibrato (shimmer) | Two things make it playable. A **dead zone** treats a small wobble near the middle as the middle. And the program **sends only when a value changes**, not every time round the loop. -->

---

<span style="background:#dbeafe; color:#1a1a1a; border:1.5px solid #3b82f6; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">💬 Discussion</span>

## Predict

**Nobody is touching the stick. Its reading wobbles between 32 600 and 32 900. With no dead zone, what does the instrument do?**

- Nothing: the stick isn't moving
- Sends tiny pitch bends all the time, so notes waver
- Bends every note as far as it goes
- Stops playing notes

<!-- Speaker note: What happens: It sends tiny pitch bends all the time, because every wobble is a new value, so held notes waver slightly out of tune. A dead zone of about 2500 either side of the middle stops that. Take two or three predictions before anyone runs it. -->

<!-- Speaker note: Teacher: have a student hold a stick still and watch the numbers wobble (print(x.value)). -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

{{embed: https://tutorials.learningwaypoints.com/_playground-board/index.html?id=deck%2Fengineering%2Finstrument%2Fadd-expression%2Fstep-2&code=widget%3A+midi%0Atools%3A+sound%2C+pretend%0Apretend%3A+keypad%0Akeys%3A+C4-E6%0Anotes%3A+60+62+64+65+67+69+71+72+74+76+77+79+81+83+84+86%0A&fresh=1}}

[Open this step in the tutorial](https://tutorials.learningwaypoints.com/engineering/instrument/add-expression/?full=step-2#step-2)

<!-- Speaker note:  -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 25px; }</style>

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## What happened?

* It sends tiny pitch bends all the time, because every wobble is a new value, so held notes waver slightly out of tune. A dead zone of about 2500 either side of the middle stops that.

<!-- Speaker note: Reveal after running. Ask who predicted it, and what made them think so. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Halfway

**The stick is halfway from the middle to the right: amount = 0.5. bend = 8192 + 0.5 × 8191. What is bend, to the nearest whole number?**

* Answer: 12288

<!-- Speaker note: 8192 + 4095.5 = 12287.5, about 12288: halfway up. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Fully up

**The stick is fully up: amount = −1, and mod = abs(amount) × 127. What is mod?**

* Answer: 127

<!-- Speaker note: abs(−1) × 127 = 127. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Find the mistake

**Sam's instrument works, but the board's message list scrolls nonstop and the music app starts to lag. Click the first line that goes wrong.**

```
 1  while True:
 2      bend = int(8192 + amount(x.value, cx) * 8191)
 3      midi.send(PitchBend(bend))
 4      mod = int(abs(amount(y.value, cy)) * 127)
 5      midi.send(ControlChange(1, mod))
```

* Answer: line 3

<!-- Speaker note: Line 3 sends a pitch bend every time round the loop, thousands of times a second, even when the stick hasn't moved. Send only when the value has changed (by more than a little, for pitch bend). -->

<style scoped>pre, marp-pre { font-size: 0.85em; line-height: 1.25; }</style>

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Vary: pretend to be a…



- **Pretend to be:** 
- **Discrete or continuous?:** 

<!-- Speaker note: What this step is for: Matching music gear to the MIDI messages it sends shows that 'instrument' is a choice: the same buttons and stick can pretend to be a drum pad, a pedal or a wheel. For students who need more support: A table with the three ranges (reading, pitch bend, control) and where the middle is. For early finishers: Make velocity continuous: read a third knob on GP28 and use it for how hard each note is (0 to 127). The hard part, on purpose: Three ranges in one lesson (65535, 16383, 127) blur together. Keep a three-row table on the board, and let the meters on the board show each range as students move the stick. When students get stuck: Notes bend by themselves. Ask: Was the stick touched when you saved? Fix: Save again without touching it, or make DEAD bigger. / Left and right do vibrato, up and down bend. Ask: Which pin is VRx on? Fix: Swap the GP26 and GP27 wires (or the names in the code). / ImportError for pitch_bend or control_change. Ask: Is the whole adafruit_midi folder in lib? Fix: Copy the full folder from the bundle, not just one file. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## On your Pico: the whole instrument



- **Wire the stick:** ![Wiring: the keypad as before, plus the joystick: GND to pin 38, VCC to pin 36 (3V3, not 5V), VRy to pin 32 (GP27), VRx to pin 31 (GP26) and SW to pin 21 (GP16
- **Play it:** 
- **No Pico?:** The board opens a pretend Pico with the keypad and joystick on these pins, running this program. Drag its stick (or click it and use the arrow keys) while you h

[Open this step](https://tutorials.learningwaypoints.com/engineering/instrument/add-expression/?full=step-5#step-5)

<!-- Speaker note: What this step is for: Adding the stick to the keypad program on a real Pico gives a playable instrument: notes from the keys, expression from the stick. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Analog pins

**Why is the joystick on GP26 and GP27, not on a free pin such as GP10?**

- Only GP26, GP27 and GP28 can read analog values
- Any pin works; it's just tidier
- GP10 is too far from 3V3
- Joysticks need even-numbered pins

* Answer: Only GP26, GP27 and GP28 can read analog values

<!-- Speaker note: The Pico has three analog pins (GP26–28). The stick uses two, so one knob or sensor more fits; beyond that you need a chip that reads more (an ADC such as an MCP3008). -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Scale a knob

**Control messages go from 0 to 127. Your knob reads 0 to 65535. What do you divide the reading by to get 0 to 127 (nearest whole number)?**

* Answer: 516

<!-- Speaker note: 65535 ÷ 127 ≈ 516. (Or multiply the fraction, reading ÷ 65535, by 127: the same thing.) -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Make: expression for your player



<!-- Speaker note: What this step is for: Choosing what the continuous input does, for a particular player, applies the move as a design decision. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Exit ticket

**Why does the instrument need a dead zone, and why send only when a value changes?**

* The reading wobbles near the middle, so without a dead zone held notes waver; sending every loop floods the app with thousands of messages a second.

<!-- Speaker note: Students answer on paper or a mini whiteboard before the reveal. Anyone who cannot answer needs the main idea again next lesson. Where this leads: Next: One program, any grid (optional: a module for any keypad or light-up grid), Sound from the Pico (optional), then the challenge: an instrument for a player. Science: waves, for why bending changes pitch (link only). -->
