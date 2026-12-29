---
title: "Add expression"
subtitle: "Build an instrument · Play it · Lesson 6"
---

# Add expression

**Name:** {{field-24}} **Date:** {{field-15}} **Class:** {{field-15}}

> **Key question:** A violinist slides between notes and makes them shimmer; a keyboard player reaches for the bend and mod wheels beside the keys. Your keypad can only start and stop notes. Give it something to move.


:::teacher-note

**In one sentence:** Students add continuous expression to the keypad instrument. A joystick read on two analog pins (0 to 65535) becomes pitch bend (0 to 16383, middle 8192) and control 1, the mod wheel (0 to 127), with a dead zone near the middle and messages sent only when a value changes. They match music gear to its MIDI messages (drum pad, sustain pedal, volume), sort inputs into discrete and continuous, and build the whole instrument on a Pico.

**Students should be able to say:** I can explain the difference between a discrete and a continuous input. I can turn a joystick reading into pitch bend and control messages. I can explain why a dead zone and sending only on change are needed.

**Width:** the unmarked parts are the floor every student does (predict, run, investigate and make). Typical adds the modify practice; wider adds the real-world contexts. They add contexts, not difficulty. Students work in the online tutorial alongside this sheet.

:::


## Predict


:::keep-together

**Nobody is touching the stick. Its reading wobbles between 32 600 and 32 900. With no dead zone, what does the instrument do?**

☐ Nothing: the stick isn't moving

☐ Sends tiny pitch bends all the time, so notes waver

☐ Bends every note as far as it goes

☐ Stops playing notes

My prediction, and why:

{{lines-3}}

:::


:::teacher-note

**What happens:** It sends tiny pitch bends all the time, because every wobble is a new value, so held notes waver slightly out of tune. A dead zone of about 2500 either side of the middle stops that.

:::


## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Worked example: readings to messages

1. $\text{reading} \to \text{amount} \in [-1, 1]$ — Middle is 0; inside the dead zone it stays 0.
2. $\text{bend} = 8192 + \text{amount} \times 8191$ — Middle 8192, from 0 to 16383.
3. $\text{mod} = |\text{amount}| \times 127$ — Either direction adds vibrato.
4. $\text{send only if changed}$ — A few messages a second, not thousands.

:::keep-together

### Halfway

**The stick is halfway from the middle to the right: amount = 0.5. bend = 8192 + 0.5 × 8191. What is bend, to the nearest whole number?**

Answer: {{field-15}}

:::


:::teacher-note

**Answer:** 12288

8192 + 4095.5 = 12287.5, about 12288: halfway up.

:::


:::keep-together

### Fully up

**The stick is fully up: amount = −1, and mod = abs(amount) × 127. What is mod?**

Answer: {{field-15}}

:::


:::teacher-note

**Answer:** 127

abs(−1) × 127 = 127.

:::


:::keep-together

### Find the mistake

**Sam's instrument works, but the board's message list scrolls nonstop and the music app starts to lag. Click the first line that goes wrong.**

```
 1  while True:
 2      bend = int(8192 + amount(x.value, cx) * 8191)
 3      midi.send(PitchBend(bend))
 4      mod = int(abs(amount(y.value, cy)) * 127)
 5      midi.send(ControlChange(1, mod))
```

Line: {{field-15}}

Why is it wrong?

{{lines-2}}

:::


:::teacher-note

**Answer:** line 3

Line 3 sends a pitch bend every time round the loop, thousands of times a second, even when the stick hasn't moved. Send only when the value has changed (by more than a little, for pitch bend).

:::


:::typical

## Vary: pretend to be a…


**Pretend to be.** 

**Discrete or continuous?.** 

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

:::


:::typical

## On your Pico: the whole instrument


**Wire the stick.** ![Wiring: the keypad as before, plus the joystick: GND to pin 38, VCC to pin 36 (3V3, not 5V), VRy to pin 32 (GP27), VRx to pin 31 (GP26) and SW to pin 21 (GP16).](wiring-joystick.svg)

Many joystick boards print `+5V` on the power pin: still wire it to **3V3(OUT)** (pin 36, the fifth pin down from the top right), never to `VBUS` or `VSYS`, because the Pico's analog pins are 3.3 V only.

The whole program: the scale program from lesson 5, with the stick added.

**Play it.** 

**No Pico?.** The board opens a pretend Pico with the keypad and joystick on these pins, running this program. Drag its stick (or click it and use the arrow keys) while you hold a key.

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

:::


## Pins and ranges


:::keep-together

### Analog pins

**Why is the joystick on GP26 and GP27, not on a free pin such as GP10?**

☐ Only GP26, GP27 and GP28 can read analog values

☐ Any pin works; it's just tidier

☐ GP10 is too far from 3V3

☐ Joysticks need even-numbered pins

:::


:::teacher-note

**Answer:** Only GP26, GP27 and GP28 can read analog values

The Pico has three analog pins (GP26–28). The stick uses two, so one knob or sensor more fits; beyond that you need a chip that reads more (an ADC such as an MCP3008).

:::


:::keep-together

### Scale a knob

**Control messages go from 0 to 127. Your knob reads 0 to 65535. What do you divide the reading by to get 0 to 127 (nearest whole number)?**

Answer: {{field-15}}

:::


:::teacher-note

**Answer:** 516

65535 ÷ 127 ≈ 516. (Or multiply the fraction, reading ÷ 65535, by 127: the same thing.)

:::


## Make: expression for your player


Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

## Exit ticket

:::keep-together

**Why does the instrument need a dead zone, and why send only when a value changes?**

{{lines-3}}

:::


:::teacher-note

**Answer:** The reading wobbles near the middle, so without a dead zone held notes waver; sending every loop floods the app with thousands of messages a second.

:::

