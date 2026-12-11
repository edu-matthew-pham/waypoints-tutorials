# Pico instrument simulator spike (10 Dec 2026)

Findings: roadmap/engineering.md › "Pico instrument simulator spike". Not part of the site build.

Reproduce:
1. `git clone --depth 1 https://github.com/wokwi/rp2040js` and `https://github.com/wokwi/rp2040js-circuitpython` (for `firmware/adafruit-circuitpython-raspberry_pi_pico-en_US-7.0.0-rc.1.uf2`, copied into rp2040js as `cp7.uf2`), and `https://github.com/adafruit/Adafruit_CircuitPython_MIDI`. Then `npm ci` in rp2040js.
2. Copy the `spike-*.ts` files into `rp2040js/demo/`.
3. Build a CIRCUITPY image: `pip install pyfatfs`, then `python3 mkfat.py fat.img code.py path/to/adafruit_midi`. The lesson 6 program is the first ```python block of `content/engineering/instrument/add-expression/lesson.md`.
4. Run from rp2040js:
   - `npx tsx demo/spike-boot.ts cp7.uf2 fat.img`: boot and print serial output.
   - `spike-midi.ts`: tap the USB MIDI endpoint (5) and list the interfaces.
   - `spike-inputs.ts`: lesson 6 with a pretend keypad, lever and stick.
   - `spike-prof.ts`: instruction rate.
   - `spike-reload.ts`: re-run new code with Ctrl-C, a filesystem swap and Ctrl-D (uses `a.py` and `b.py`).
5. Browser: `npx esbuild demo/spike-worker.ts --bundle --minify --format=iife --outfile=web/worker.js`, put `page.html` (as `index.html`), `cp7.uf2` and `fat-l6.img` beside it, then `node browser-test.mjs web` (Playwright, port 8791).

No firmware or images are committed.

11 Dec 2026, CircuitPython 11.0.0 (Matthew's attached UF2, not committed): every script reports the BOOTSEL button as released (`mcu.sio.readUint32` offset 8 ORs in 2), without which 11.0.0 hangs before USB. `paced.ts` runs the Pico no faster than real time (`spike-midi-paced.ts`, `spike-inputs-paced.ts`). `spike-boot-warn.ts` and `spike-pc.ts` are the debugging helpers used to find the hang; `synth.py` tests `synthio` and `PWMAudioOut`.
