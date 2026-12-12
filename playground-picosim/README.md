# Pico simulator (vendored)

The Pico simulator from [edu-matthew-pham/waypoints-tools](https://github.com/edu-matthew-pham/waypoints-tools/tree/main/pico-sim)
(also live at https://tools.learningwaypoints.com/pico-sim/), copied here so the `midi` board can open it from this site's own
origin: the board and the simulator talk (the simulator posts each MIDI message to the board), the student's code is kept in this
site's storage, and starting programs are fetched from the lesson's folder.

It runs a student's real CircuitPython `code.py` on an emulated Raspberry Pi Pico (rp2040js in a Web Worker) with fixed parts:
8 buttons on GP2–GP9 or a 4×4 keypad (rows GP2–GP5, columns GP6–GP9), a joystick on GP26/GP27 and its press on GP16, and the
onboard LED. Not wiring, not audio out (`synthio` imports but is silent).

- `index.html`: the simulator built into one file (`npm install && npm run build` in pico-sim), with `adafruit_midi` inlined.
- `firmware/`: CircuitPython 11.0.0 for the Raspberry Pi Pico (RP2040) and `firmware.json`, which names it.
- `sound/`: SpessaSynth's audio processor and GeneralUser GS cut into one SoundFont 3 file per instrument (General MIDI sound
  when the simulator plays on its own; inside the board it starts with `?sound=off` and the board plays the notes).
- Current build: **f1567d3**, Pico simulator 0.1.4 (13 Dec 2026; 0.1.2 hides terminal codes split across USB packets, 0.1.3 lays out for the board, 0.1.4 adds `?with=` for module files): `?starter=`, `?with=`, `?key=`, `?embed=1`, `?parts=`, `?sound=off`;
  the tag `pico-sim-v0.1.0` (eb1df49) could not be pushed from the build session.

How the board uses it (`playground-board/widgets/midi.js`, `sim:` and `simcode:`): the board opens
`_playground-picosim/index.html?embed=1&sound=off&parts=<buttons|keypad>&key=<lesson>/<step>&starter=<lesson>/pico/<name>.py`;
the starting program is a region of the lesson's `pico.py`, copied by the build to `<lesson>/pico/<region>.py`. Each MIDI message
arrives as `{ wp: 'midi', bytes, t }` and counts on the board as `n_sim` (not `n_device`).

Licences: the simulator is part of waypoints-tools (PolyForm Noncommercial 1.0.0, Matthew Pham). Inside it: rp2040js (MIT, Uri
Shaked) and the RP2040 bootrom (Raspberry Pi, BSD-3-Clause), bundled; CircuitPython (MIT, Adafruit Industries and the MicroPython
contributors); adafruit_midi (MIT, Adafruit); SpessaSynth (Apache-2.0, Spessasus); GeneralUser GS (S. Christian Collins,
GeneralUser GS licence v2.0, `sound/generaluser/LICENSE.txt`, via @dsebastien/music-notation-sounds).
