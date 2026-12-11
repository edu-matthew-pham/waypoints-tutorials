---
order: 1
unit: start
title: Meet the Pico
summary: "A Raspberry Pi Pico is a small, cheap computer for building things. With CircuitPython on it, it shows up as a drive called CIRCUITPY, and the file code.py on that drive runs every time you save it. print sends text back to your computer's serial monitor."
language: maths
hook: "By the end of this course a Pico will be a musical instrument that any music app on your laptop can play. First, get it talking: one file, one save, one word back."
---
A **Raspberry Pi Pico** is a small computer on a board about the size of a stick of gum. It has no screen or keyboard: you plug it into a laptop by USB and program it from there. This course uses **CircuitPython**, a version of Python made for boards like this.

With CircuitPython on it, the Pico shows up on your laptop as a drive called **CIRCUITPY**, like a USB stick. On that drive is a file called **code.py**. Each time you **save** code.py, the Pico restarts and runs it. There is no Run button.

```python
import time

while True:
    print("hello")
    time.sleep(1)
```

`print` sends text back along the USB cable. You see it in a **serial monitor** (in Thonny, Mu, or the browser editor at code.circuitpython.org).

## Predict: save it

```step
stage: predict
insight: "Committing to what saving does tests the new move: on CircuitPython, saving code.py is running it."
check:
  type: predict
  q: "You type the program above into code.py and press Save. What happens?"
  options: ["The Pico restarts and hello appears in the serial monitor, once a second", "Nothing, until you press a Run button", "You have to unplug the Pico and plug it back in", "hello appears on the Pico itself"]
  actual: "Saving restarts the Pico and runs code.py. hello appears in the serial monitor once a second, because the Pico has no screen of its own."
```

## Worked example: the parts of CircuitPython

```step
stage: investigate
insight: "Matching each name to its job models the setup students will meet on the real Pico; Sam's indentation slip is planted after the method."
tasks:
  - check:
      type: match
      q: "Match each part to its job."
      pairs:
        - ["CIRCUITPY", "The drive the Pico shows up as on your laptop"]
        - ["code.py", "The program the Pico runs, every time you save it"]
        - ["lib folder", "Where extra libraries go, such as the one for MIDI"]
        - ["Serial monitor", "Where print's text appears on your laptop"]
        - ["while True:", "Repeats the lines under it for as long as the Pico has power"]
      explain: "Save code.py on CIRCUITPY; libraries go in lib; read print's output in the serial monitor."
  - check:
      type: bug
      code: "code.py#sam"
      text: "Sam saves this, and the serial monitor shows an error instead of hello. Click the first line that goes wrong."
      answer: 3
      fault: syntax
      misconception: loop-body-indent
      explain: "Line 3: the lines inside while True: must be indented (moved in by 4 spaces), so Python knows they are the ones to repeat."
```

### Match the parts

### Find the mistake

```worked
\text{save code.py} \to \text{restart} :: Saving is running: there is no Run button.
\text{print("hello")} \to \text{serial monitor} :: The Pico has no screen; text comes back along the USB cable.
\text{while True:} :: Repeats the indented lines below it, for ever.
\text{time.sleep(1)} :: Waits 1 second. CircuitPython counts in seconds.
```

## Vary: the light on the board

```step
stage: modify
insight: "Ordering a blink program shows the shape every Pico program in this course has: import, set up the parts, then a loop that repeats."
check:
  type: parsons
  code: "code.py#blink"
  text: "The Pico has a small light on it (board.LED). Put the program in order so it blinks: on for half a second, off for half a second."
  explain: "Imports first, then set up the light as an output, then while True: on, wait, off, wait."
```

## On your Pico: hello

```step
stage: modify
tier: typical
insight: "Getting hello back from a real Pico confirms the whole setup (CircuitPython installed, code.py saving, serial monitor open) before any wiring."
tasks:
  - check: { type: reflect, text: "I put CircuitPython on my Pico (hold BOOTSEL while plugging it in, then copy the .uf2 file from circuitpython.org onto the RPI-RP2 drive), saved the hello program as code.py on CIRCUITPY, and saw hello in the serial monitor. Then I saved the blink program and watched the light." }
  - check: { type: reflect, text: "No Pico? I opened the pretend Pico (the link under this step), pressed Run and saw hello in its serial console, then changed the message and ran it again." }
```

### Your Pico

Put CircuitPython on it, save the hello program as code.py on CIRCUITPY, and open the serial monitor.

### No Pico?

[Run the hello program on a pretend Pico](../../../_playground-picosim/index.html?parts=buttons&key=engineering/instrument/meet-the-pico/hello&starter=engineering/instrument/meet-the-pico/pico/hello.py). It runs your real CircuitPython in the browser, with the serial console beside it and the onboard LED drawn; putting CircuitPython on a Pico still needs a real one.

## Practise: how it works

```step
stage: practise
insight: "Reading the Pico's behaviour from what was saved and what the serial monitor says."
tasks:
  - check:
      type: question
      q: "Your code.py has no while True:, just print(\"hello\"). The serial monitor shows hello once, then 'Code done running.' Why?"
      options: ["Nothing repeats it, so the program finished", "The Pico crashed after the first print", "print can only run once in a program", "The USB cable came loose after printing"]
      answer: 0
      feedback: [null, "No error is shown: it just reached the end.", "print works as often as you call it.", "Then you wouldn't see the message at all."]
      explain: "Without a loop, code.py runs from top to bottom once and stops. An instrument needs to keep checking its buttons, so it always has a while True: loop."
  - check:
      type: question
      q: "A later lesson needs the adafruit_midi library. Where does it go?"
      options: ["In the lib folder on CIRCUITPY", "Inside code.py", "On your laptop's desktop", "Nowhere: it's built in"]
      answer: 0
      feedback: [null, "code.py is your program, not its libraries.", "The Pico can't see your laptop's files.", "Some are built in (time, board), but this one isn't."]
      explain: "Libraries the Pico doesn't have built in are copied into lib on CIRCUITPY."
```

### No loop

### Libraries

## Make: your own blink

```step
stage: make
insight: "Changing the timings is the first edit-save-check cycle, the loop every later lesson uses."
check: { type: reflect, text: "I changed the blink program to a pattern of my own (for example short, short, long), saved it, and checked the light matched what I expected. If it didn't, I read the serial monitor for an error message." }
```
