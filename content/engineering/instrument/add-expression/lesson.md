---
order: 6
unit: play
title: Add expression
summary: "Keys are on or off. Expression needs a control that can be anywhere in between: a joystick is two knobs, read as numbers from 0 to 65535. Sideways becomes pitch bend (0 to 16383, middle 8192), up and down becomes the mod wheel (control 1, 0 to 127). A dead zone ignores the wobble near the middle, and the program sends only when a value changes."
language: maths
voice: { name: af_heart, speed: 1.1 }
app:
  command: node "$REPO_ROOT/tools/serve.mjs" "$REPO_ROOT/dist/_playground-board" 8604
  url: http://127.0.0.1:8604/index.html
  readySelector: ".mdwrap"
  layout: full
explainClip:
  query: { code: "@board.yml#explain", fresh: 1, id: explain }
  caption: "Moving, not just on and off"
  say: "A joystick is two knobs."
  clip:
    - caption: { text: "Sideways is pitch bend: from 8192 in the middle up towards 16383, then back.", say: "Sideways bends the pitch, and back to the middle." }
    - click: "Move the stick sideways"
    - wait: 3200
    - caption: { text: "Up and down is control 1, the mod wheel: 0 up to 127 and back.", say: "Up and down is the mod wheel." }
    - click: "Move the stick up and down"
    - wait: 3200
    - expect: { selector: ".mdlog", contains: "Control 1 (mod wheel)" }
hook: "A violinist slides between notes and makes them shimmer; a keyboard player reaches for the bend and mod wheels beside the keys. Your keypad can only start and stop notes. Give it something to move."
---
A key is **discrete**: it is up or down, nothing in between. A joystick is **continuous**: it can be anywhere in its range. Inside it are two **knobs** (potentiometers), one for each direction. The Pico reads each one on an **analog pin** as a number from **0** to **65535**, about 32768 in the middle.

MIDI has messages for continuous things:

| Message | Range | Here |
|---|---|---|
| **Pitch bend** | 0 to 16383, middle 8192 | stick left and right: slides every note down or up |
| **Control 1** (the mod wheel) | 0 to 127 | stick up or down: how much vibrato (shimmer) |

Two things make it playable. A **dead zone** treats a small wobble near the middle as the middle. And the program **sends only when a value changes**, not every time round the loop.

## Predict: a stick at rest

```step
stage: predict
insight: "Committing to what an untouched stick does tests the new move: analog readings wobble, so a dead zone is needed for 'middle' to mean middle."
check:
  type: predict
  q: "Nobody is touching the stick. Its reading wobbles between 32 600 and 32 900. With no dead zone, what does the instrument do?"
  options: ["Sends tiny pitch bends all the time, so notes waver", "Nothing: the stick isn't moving", "Bends every note as far as it goes", "Stops playing notes"]
  actual: "It sends tiny pitch bends all the time, because every wobble is a new value, so held notes waver slightly out of tune. A dead zone of about 2500 either side of the middle stops that."
```

## Try: bend and shimmer

```step
stage: run
insight: "Moving the pretend stick while holding a note settles the prediction and shows both messages and their ranges on the meters."
try: { playground: board, starter: "board.yml#try", height: 720 }
tasks:
  - check: { type: board, text: "Hold a key, then drag the stick all the way left and all the way right. Watch the pitch bend meter and listen.", when: "max_bend > 0.9 and min_bend < -0.9", explain: "Pitch bend from 0 (down) to 16383 (up). On this board it slides by up to 2 notes either way." }
  - check: { type: board, text: "Hold a key and push the stick up or down as far as it goes.", when: "max_cc_1 >= 120", explain: "Control 1 goes up to 127, and the board adds vibrato as it rises." }
```

### Bend

### Shimmer

## Worked example: readings to messages

```step
stage: investigate
insight: "Converting a reading to a pitch bend value models the move; Sam's program, which sends on every loop, is planted after the method."
tasks:
  - smaller:
      check: { type: number, q: "Pitch bend's middle is 8192 and its top is 16383. What is the stick fully right?", answer: 16383, explain: "As far up as pitch bend goes." }
    check: { type: number, q: "The stick is halfway from the middle to the right: amount = 0.5. bend = 8192 + 0.5 × 8191. What is bend, to the nearest whole number?", answer: 12288, tolerance: 1, explain: "8192 + 4095.5 = 12287.5, about 12288: halfway up." }
  - check: { type: number, q: "The stick is fully up: amount = −1, and mod = abs(amount) × 127. What is mod?", answer: 127, feedback: [[-127, "abs makes it positive: up and down both add vibrato."]], explain: "abs(−1) × 127 = 127." }
  - check:
      type: bug
      code: "code.py#sam"
      text: "Sam's instrument works, but the board's message list scrolls nonstop and the music app starts to lag. Click the first line that goes wrong."
      answer: 3
      fault: logic
      misconception: send-every-loop
      explain: "Line 3 sends a pitch bend every time round the loop, thousands of times a second, even when the stick hasn't moved. Send only when the value has changed (by more than a little, for pitch bend)."
```

```worked
\text{reading} \to \text{amount} \in [-1, 1] :: Middle is 0; inside the dead zone it stays 0.
\text{bend} = 8192 + \text{amount} \times 8191 :: Middle 8192, from 0 to 16383.
\text{mod} = |\text{amount}| \times 127 :: Either direction adds vibrato.
\text{send only if changed} :: A few messages a second, not thousands.
```

### Halfway

### Fully up

### Find the mistake

## Vary: pretend to be a…

```step
stage: modify
insight: "Matching music gear to the MIDI messages it sends shows that 'instrument' is a choice: the same buttons and stick can pretend to be a drum pad, a pedal or a wheel."
tasks:
  - check:
      type: match
      q: "Every music app understands these. Match each device to the message it sends."
      pairs:
        - ["Drum pad", "Note on, on channel 10 (drums)"]
        - ["Sustain pedal", "Control 64: 127 down, 0 up"]
        - ["Mod wheel", "Control 1, from 0 to 127"]
        - ["Volume pedal", "Control 7, from 0 to 127"]
        - ["Pitch bend wheel", "Pitch bend, middle 8192"]
      explain: "Send control 64 from a button and your instrument has a sustain pedal; send notes on channel 10 and a music app plays drums."
  - check:
      type: sort
      q: "Discrete (on or off) or continuous (anywhere in a range)?"
      options: ["Discrete", "Continuous"]
      items:
        - ["A key on the keypad", "Discrete", "Up or down."]
        - ["The joystick's left and right", "Continuous", "Anywhere from 0 to 65535."]
        - ["The joystick's press", "Discrete", "It's a button inside the stick."]
        - ["A light sensor", "Continuous", "Brighter or darker by any amount."]
        - ["A slide potentiometer (fader)", "Continuous", "Like one direction of a joystick."]
```

### Pretend to be

### Discrete or continuous?

## On your Pico: the whole instrument

```step
stage: modify
tier: typical
insight: "Adding the stick to the keypad program on a real Pico gives a playable instrument: notes from the keys, expression from the stick."
try: { playground: board, starter: "board.yml#pico", height: 820 }
tasks:
  - check: { type: reflect, text: "I wired the joystick: VCC to 3V3 (not 5V), GND to GND, VRx to GP26, VRy to GP27, SW to GP16. I saved the program without touching the stick (it measures the middle when it starts)." }
  - check: { type: board, text: "Hold a key and bend both ways, then push the stick up or down.", when: "n_device >= 1 and max_bend > 0.5 and min_bend < -0.5 and max_cc_1 >= 100", explain: "Keys for notes, a stick for expression: a playable instrument." }
  - starter: "board.yml#sim"
    check: { type: board, text: "No Pico? Run the whole program on the pretend Pico above the board: hold a key and drag its stick both ways, then up or down.", when: "n_sim >= 1 and max_bend > 0.5 and min_bend < -0.5 and max_cc_1 >= 100", explain: "Notes from the keys and expression from the stick, from your program on a pretend Pico." }
```

### Wire the stick

![Wiring: the keypad as before, plus the joystick: GND to pin 38, VCC to pin 36 (3V3, not 5V), VRy to pin 32 (GP27), VRx to pin 31 (GP26) and SW to pin 21 (GP16).](wiring-joystick.svg)

Many joystick boards print `+5V` on the power pin: still wire it to **3V3(OUT)** (pin 36, the fifth pin down from the top right), never to `VBUS` or `VSYS`, because the Pico's analog pins are 3.3 V only.

The whole program: the scale program from lesson 5, with the stick added.

```python
import board
import digitalio
import analogio
import keypad
import usb_midi
import adafruit_midi
from adafruit_midi.note_on import NoteOn
from adafruit_midi.note_off import NoteOff
from adafruit_midi.pitch_bend import PitchBend
from adafruit_midi.control_change import ControlChange

KEY = 60
SCALE = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19, 21, 23, 24, 26]
DEAD = 2500

midi = adafruit_midi.MIDI(midi_out=usb_midi.ports[1], out_channel=0)
keys = keypad.KeyMatrix(
    row_pins=(board.GP2, board.GP3, board.GP4, board.GP5),
    column_pins=(board.GP6, board.GP7, board.GP8, board.GP9))
lever = digitalio.DigitalInOut(board.GP16)
lever.switch_to_input(pull=digitalio.Pull.UP)
x = analogio.AnalogIn(board.GP26)
y = analogio.AnalogIn(board.GP27)
cx, cy = x.value, y.value      # the middle: don't touch the stick when you save

def amount(v, c):              # -1 to 1, and 0 inside the dead zone
    d = v - c
    if abs(d) < DEAD:
        return 0
    return max(-1, min(1, d / ((65535 - c) if d > 0 else c)))

playing = {}
last_bend, last_mod = 8192, 0

while True:
    event = keys.events.get()
    if event:
        k = event.key_number
        if event.pressed:
            note = KEY + SCALE[k]
            if not lever.value:
                note = note + 1
            playing[k] = note
            midi.send(NoteOn(note, 100))
        elif k in playing:
            midi.send(NoteOff(playing.pop(k), 0))
    bend = max(0, min(16383, int(8192 + amount(x.value, cx) * 8191)))
    if abs(bend - last_bend) > 64 or (bend == 8192 and last_bend != 8192):
        midi.send(PitchBend(bend))
        last_bend = bend
    mod = int(abs(amount(y.value, cy)) * 127)
    if mod != last_mod:
        midi.send(ControlChange(1, mod))
        last_mod = mod
```

### Play it

### No Pico?

The board opens a pretend Pico with the keypad and joystick on these pins, running this program. Drag its stick (or click it and use the arrow keys) while you hold a key.

## Practise: pins and ranges

```step
stage: practise
insight: "Using what analog pins and message ranges allow when planning more controls."
tasks:
  - check:
      type: question
      q: "Why is the joystick on GP26 and GP27, not on a free pin such as GP10?"
      options: ["Only GP26, GP27 and GP28 can read analog values", "GP10 is too far from 3V3", "Joysticks need even-numbered pins", "Any pin works; it's just tidier"]
      answer: 0
      feedback: [null, "Distance doesn't matter for a pin.", "The number's evenness doesn't matter.", "Other pins only read True or False."]
      explain: "The Pico has three analog pins (GP26–28). The stick uses two, so one knob or sensor more fits; beyond that you need a chip that reads more (an ADC such as an MCP3008)."
  - check: { type: number, q: "Control messages go from 0 to 127. Your knob reads 0 to 65535. What do you divide the reading by to get 0 to 127 (nearest whole number)?", answer: 516, tolerance: 2, explain: "65535 ÷ 127 ≈ 516. (Or multiply the fraction, reading ÷ 65535, by 127: the same thing.)" }
```

### Analog pins

### Scale a knob

## Make: expression for your player

```step
stage: make
insight: "Choosing what the continuous input does, for a particular player, applies the move as a design decision."
check: { type: reflect, text: "I decided what the stick (or a knob) does for the person I'm designing for (bend, vibrato, volume on control 7, or something else) and why it suits them. I tried it on my Pico or the pretend keypad, and wrote down one thing to change after they try it." }
```
