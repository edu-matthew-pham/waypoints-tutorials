---
marp: true
theme: default
html: true
---

# Meet the Pico

Build an instrument · Getting started

<!-- Speaker note: Students meet the Raspberry Pi Pico and CircuitPython. They predict what saving code.py does, match the parts (CIRCUITPY, code.py, lib, serial monitor), find an indentation slip, order a blink program, and get hello back from a real Pico. About 40 minutes (Predict 3 min · Worked example 8 min · Order 5 min · On your Pico 15 min · Practise and Make 9 min). Sources: CircuitPython: downloads for the Raspberry Pi Pico boards, https://circuitpython.org/board/raspberry_pi_pico/ (checked 10 December 2026); Adafruit: Getting started with Raspberry Pi Pico and CircuitPython (link), https://learn.adafruit.com/getting-started-with-raspberry-pi-pico-circuitpython (checked 10 December 2026); CircuitPython browser editor (code.circuitpython.org), https://code.circuitpython.org/ (checked 10 December 2026). -->

---

## Today

- I can put a program on a Pico by saving code.py.
- I can read what my program prints in the serial monitor.
- I can name the parts of a Pico program: imports, set-up, then a loop.

<!-- Speaker note: Before class: Kit per student or pair: a Raspberry Pi Pico (H or WH, with headers; the W versions work the same here) and a USB cable that carries data (some only charge). CircuitPython for the Pico from circuitpython.org (the board page for Pico, Pico W, Pico 2 or Pico 2 W; pick the matching one). Install once per Pico: hold BOOTSEL while plugging in, copy the .uf2 onto the RPI-RP2 drive, and the Pico comes back as CIRCUITPY. Doing this before the lesson saves 10 minutes. An editor with a serial monitor: Thonny (choose the CircuitPython interpreter), Mu, or the browser editor at code.circuitpython.org (Chrome or Edge). VS Code with a serial monitor extension works for confident students. Check school laptops allow the drive to mount and the editor to install. No kit? Every page check works without a Pico; the "On your Pico" steps are optional, and later lessons have a pretend Pico on the board. Without a Pico, a student can run the hello program on the Pico simulator (the link in the On your Pico step): real CircuitPython 11 in the browser, with a serial console and the onboard LED. It can't show putting CircuitPython on a Pico (BOOTSEL and the .uf2), and its tick is a separate optional task, not the real-Pico one. Teacher: Worked example: show the CIRCUITPY drive and the lib folder on the projector. Teacher: On your Pico: if hello doesn't appear, check the serial monitor is connected to the right port, then the cable. -->

---

## Why it matters

> By the end of this course a Pico will be a musical instrument that any music app on your laptop can play. First, get it talking: one file, one save, one word back.

<!-- Speaker note: A **Raspberry Pi Pico** is a small computer on a board about the size of a stick of gum. It has no screen or keyboard: you plug it into a laptop by USB and program it from there. This course uses **CircuitPython**, a version of Python made for boards like this. With CircuitPython on it, the Pico shows up on your laptop as a drive called **CIRCUITPY**, like a USB stick. On that drive is a file called **code.py**. Each time you **save** code.py, the Pico restarts and runs it. There is no Run button. ```python import time while True: print("hello") time.sleep(1) ``` `print` sends text back along the USB cable. You see it in a **serial monitor** (in Thonny, Mu, or the browser editor at code.circuitpython.org). -->

---

<span style="background:#dbeafe; color:#1a1a1a; border:1.5px solid #3b82f6; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">💬 Discussion</span>

## Predict

**You type the program above into code.py and press Save. What happens?**

- You have to unplug the Pico and plug it back in
- hello appears on the Pico itself
- The Pico restarts and hello appears in the serial monitor, once a second
- Nothing, until you press a Run button

<!-- Speaker note: What happens: Saving restarts the Pico and runs code.py. hello appears in the serial monitor once a second, because the Pico has no screen of its own. Take two or three predictions before anyone runs it. -->

<!-- Speaker note: Teacher: most expect a Run button. Saving is running. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## What happened?

* Saving restarts the Pico and runs code.py. hello appears in the serial monitor once a second, because the Pico has no screen of its own.

<!-- Speaker note: Reveal after running. Ask who predicted it, and what made them think so. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Match the parts

**Match each part to its job.**

| | |
|---|---|
| `CIRCUITPY` | A. Where extra libraries go, such as the one for MIDI |
| `code.py` | B. The drive the Pico shows up as on your laptop |
| `lib folder` | C. Repeats the lines under it for as long as the Pico has power |
| `Serial monitor` | D. The program the Pico runs, every time you save it |
| `while True:` | E. Where print's text appears on your laptop |

* Answer: CIRCUITPY → B. The drive the Pico shows up as on your laptop; code.py → D. The program the Pico runs, every time you save it; lib folder → A. Where extra libraries go, such as the one for MIDI; Serial monitor → E. Where print's text appears on your laptop; while True: → C. Repeats the lines under it for as long as the Pico has power

<!-- Speaker note: Save code.py on CIRCUITPY; libraries go in lib; read print's output in the serial monitor. -->

<style scoped>pre, marp-pre { font-size: 0.5em; line-height: 1.25; } section { font-size: 16px; }</style>

---

<span style="background:#dbeafe; color:#1a1a1a; border:1.5px solid #3b82f6; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">💬 Discussion</span>

## Find the mistake

$$\text{save code.py} \to \text{restart}$$

1) $\text{print("hello")} \to \text{serial monitor}$ — The Pico has no screen; text comes back along the USB cable.
2) $\text{while True:}$ — Repeats the indented lines below it, for ever.
3) $\text{time.sleep(1)}$ — Waits 1 second. CircuitPython counts in seconds.

<!-- Speaker note: Model this live on the board before revealing anything: write each line and say why, pausing to ask the class what comes next. Then click to reveal the lines and compare. Script. Start: write save code.py restart and say "Saving is running: there is no Run button." Line 1: write print("hello") serial monitor and say "The Pico has no screen; text comes back along the USB cable." Line 2: write while True: and say "Repeats the indented lines below it, for ever." Line 3: write time.sleep(1) and say "Waits 1 second. CircuitPython counts in seconds." -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Find the mistake

**Sam saves this, and the serial monitor shows an error instead of hello. Click the first line that goes wrong.**

```
 1  import time
 2  while True:
 3  print("hello")
 4      time.sleep(1)
```

* Answer: line 3

<!-- Speaker note: Line 3: the lines inside while True: must be indented (moved in by 4 spaces), so Python knows they are the ones to repeat. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Vary: the light on the board



<!-- Speaker note: What this step is for: Ordering a blink program shows the shape every Pico program in this course has: import, set up the parts, then a loop that repeats. For students who need more support: A card with the three steps: save code.py on CIRCUITPY, look in the serial monitor, read the error's line number. For early finishers: Print a counter that goes up each second (count = count + 1). What happens to it when you save? The hard part, on purpose: The first setup is the hard part, not the code: installing CircuitPython and finding the serial monitor. Get every Pico saying hello before moving on, and pair students who finish with those who are stuck. When students get stuck: The Pico doesn't show up as CIRCUITPY. Ask: Does it show up as RPI-RP2 when you hold BOOTSEL? Fix: CircuitPython isn't installed yet: copy the .uf2 onto RPI-RP2. If neither appears, try another cable (charge-only cables carry no data). / IndentationError in the serial monitor. Ask: Which lines should repeat? Fix: Indent them by 4 spaces under while True:. / The serial monitor is blank. Ask: Is it connected to the Pico's port? Fix: Pick the Pico's port (or click Connect in the browser editor), then save code.py again. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## On your Pico: hello



- **Your Pico:** Put CircuitPython on it, save the hello program as code.py on CIRCUITPY, and open the serial monitor.
- **No Pico?:** [Run the hello program on a pretend Pico](../../../_playground-picosim/index.html?parts=buttons&key=engineering/instrument/meet-the-pico/hello&starter=engineeri

<!-- Speaker note: What this step is for: Getting hello back from a real Pico confirms the whole setup (CircuitPython installed, code.py saving, serial monitor open) before any wiring. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## No loop

**Your code.py has no while True:, just print("hello"). The serial monitor shows hello once, then 'Code done running.' Why?**

- The USB cable came loose after printing
- The Pico crashed after the first print
- print can only run once in a program
- Nothing repeats it, so the program finished

* Answer: Nothing repeats it, so the program finished

<!-- Speaker note: Without a loop, code.py runs from top to bottom once and stops. An instrument needs to keep checking its buttons, so it always has a while True: loop. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Libraries

**A later lesson needs the adafruit_midi library. Where does it go?**

- On your laptop's desktop
- Inside code.py
- In the lib folder on CIRCUITPY
- Nowhere: it's built in

* Answer: In the lib folder on CIRCUITPY

<!-- Speaker note: Libraries the Pico doesn't have built in are copied into lib on CIRCUITPY. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Make: your own blink



<!-- Speaker note: What this step is for: Changing the timings is the first edit-save-check cycle, the loop every later lesson uses. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Exit ticket

**How do you run a program on a Pico with CircuitPython, and where does print's text appear?**

* Save it as code.py on the CIRCUITPY drive; it runs at once. print's text appears in the serial monitor on the laptop.

<!-- Speaker note: Students answer on paper or a mini whiteboard before the reveal. Anyone who cannot answer needs the main idea again next lesson. Where this leads: Next: A button is a pin and GND. Code: the Python pathway uses the same while loops and indentation. -->
