---
title: "Meet the Pico"
subtitle: "Build an instrument · Getting started · Lesson 1"
---

# Meet the Pico

**Name:** {{field-24}} **Date:** {{field-15}} **Class:** {{field-15}}

> **Key question:** By the end of this course a Pico will be a musical instrument that any music app on your laptop can play. First, get it talking: one file, one save, one word back.


:::teacher-note

**In one sentence:** Students meet the Raspberry Pi Pico and CircuitPython. They predict what saving code.py does, match the parts (CIRCUITPY, code.py, lib, serial monitor), find an indentation slip, order a blink program, and get hello back from a real Pico.

**Students should be able to say:** I can put a program on a Pico by saving code.py. I can read what my program prints in the serial monitor. I can name the parts of a Pico program: imports, set-up, then a loop.

**Width:** the unmarked parts are the floor every student does (predict, run, investigate and make). Typical adds the modify practice; wider adds the real-world contexts. They add contexts, not difficulty. Students work in the online tutorial alongside this sheet.

:::


## Predict


:::keep-together

**You type the program above into code.py and press Save. What happens?**

☐ You have to unplug the Pico and plug it back in

☐ hello appears on the Pico itself

☐ The Pico restarts and hello appears in the serial monitor, once a second

☐ Nothing, until you press a Run button

My prediction, and why:

{{lines-3}}

:::


:::teacher-note

**What happens:** Saving restarts the Pico and runs code.py. hello appears in the serial monitor once a second, because the Pico has no screen of its own.

:::


## Worked example: the parts of CircuitPython


:::keep-together

### Match the parts

**Match each part to its job.**

A. Where extra libraries go, such as the one for MIDI

B. The drive the Pico shows up as on your laptop

C. Repeats the lines under it for as long as the Pico has power

D. The program the Pico runs, every time you save it

E. Where print's text appears on your laptop

{{columns 60% 40%}}

{{rows 1}}

| Part | Letter |
|---|---|
| `CIRCUITPY` | |
| `code.py` | |
| `lib folder` | |
| `Serial monitor` | |
| `while True:` | |

:::


:::teacher-note

**Answer:** CIRCUITPY → B. The drive the Pico shows up as on your laptop; code.py → D. The program the Pico runs, every time you save it; lib folder → A. Where extra libraries go, such as the one for MIDI; Serial monitor → E. Where print's text appears on your laptop; while True: → C. Repeats the lines under it for as long as the Pico has power

Save code.py on CIRCUITPY; libraries go in lib; read print's output in the serial monitor.

:::


:::keep-together

### Find the mistake

1. $\text{save code.py} \to \text{restart}$ — Saving is running: there is no Run button.
2. $\text{print("hello")} \to \text{serial monitor}$ — The Pico has no screen; text comes back along the USB cable.
3. $\text{while True:}$ — Repeats the indented lines below it, for ever.
4. $\text{time.sleep(1)}$ — Waits 1 second. CircuitPython counts in seconds.

**Sam saves this, and the serial monitor shows an error instead of hello. Click the first line that goes wrong.**

```
 1  import time
 2  while True:
 3  print("hello")
 4      time.sleep(1)
```

Line: {{field-15}}

Why is it wrong?

{{lines-2}}

:::


:::teacher-note

**Answer:** line 3

Line 3: the lines inside while True: must be indented (moved in by 4 spaces), so Python knows they are the ones to repeat.

:::


:::typical

## Vary: the light on the board


Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

:::


:::typical

## On your Pico: hello


**Your Pico.** Put CircuitPython on it, save the hello program as code.py on CIRCUITPY, and open the serial monitor.

**No Pico?.** [Run the hello program on a pretend Pico](../../../_playground-picosim/index.html?parts=buttons&key=engineering/instrument/meet-the-pico/hello&starter=engineering/instrument/meet-the-pico/pico/hello.py). It runs your real CircuitPython in the browser, with the serial console beside it and the onboard LED drawn; putting CircuitPython on a Pico still needs a real one.

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

:::


## How it works


:::keep-together

### No loop

**Your code.py has no while True:, just print("hello"). The serial monitor shows hello once, then 'Code done running.' Why?**

☐ The USB cable came loose after printing

☐ The Pico crashed after the first print

☐ print can only run once in a program

☐ Nothing repeats it, so the program finished

:::


:::teacher-note

**Answer:** Nothing repeats it, so the program finished

Without a loop, code.py runs from top to bottom once and stops. An instrument needs to keep checking its buttons, so it always has a while True: loop.

:::


:::keep-together

### Libraries

**A later lesson needs the adafruit_midi library. Where does it go?**

☐ On your laptop's desktop

☐ Inside code.py

☐ In the lib folder on CIRCUITPY

☐ Nowhere: it's built in

:::


:::teacher-note

**Answer:** In the lib folder on CIRCUITPY

Libraries the Pico doesn't have built in are copied into lib on CIRCUITPY.

:::


## Make: your own blink


Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

## Exit ticket

:::keep-together

**How do you run a program on a Pico with CircuitPython, and where does print's text appear?**

{{lines-3}}

:::


:::teacher-note

**Answer:** Save it as code.py on the CIRCUITPY drive; it runs at once. print's text appears in the serial monitor on the laptop.

:::

