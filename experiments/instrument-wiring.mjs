// Wiring pictures for Engineering › Build an instrument: a Raspberry Pi Pico seen from above (USB at the top) with the
// pins a lesson uses highlighted, and straight wires to each part. Writes SVGs into the lesson folders.
//   node experiments/instrument-wiring.mjs
import { writeFileSync } from 'node:fs';

const LEFT = ['GP0', 'GP1', 'GND', 'GP2', 'GP3', 'GP4', 'GP5', 'GND', 'GP6', 'GP7', 'GP8', 'GP9', 'GND', 'GP10', 'GP11', 'GP12', 'GP13', 'GND', 'GP14', 'GP15'];
const RIGHT = ['VBUS', 'VSYS', 'GND', '3V3_EN', '3V3', 'ADC_VREF', 'GP28', 'GND', 'GP27', 'GP26', 'RUN', 'GP22', 'GND', 'GP21', 'GP20', 'GP19', 'GP18', 'GND', 'GP17', 'GP16'];
const W = 820, BX = 330, BW = 160, TOP = 92, STEP = 21;
const pinY = (n) => TOP + ((n <= 20 ? n : 41 - n) - 1) * STEP;      // physical pin 1–40
const pinX = (n) => (n <= 20 ? BX : BX + BW);
const nameOf = (n) => (n <= 20 ? LEFT[n - 1] : RIGHT[40 - n]);
const COL = { gnd: '#222', power: '#c0392b', a: '#2f6fb3', b: '#1a7f37', c: '#c2570a', d: '#8a4fb8', e: '#9a7d0a' };
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

function pico(used) {
  let s = `<rect x="${BX}" y="${TOP - 40}" width="${BW}" height="${20 * STEP + 52}" rx="8" fill="#1f7a4d"/>`;
  s += `<rect x="${BX + BW / 2 - 18}" y="${TOP - 52}" width="36" height="20" rx="3" fill="#b8bcc2"/>`;
  s += `<text x="${BX + BW / 2}" y="${TOP - 22}" text-anchor="middle" class="w">USB</text>`;
  s += `<text x="${BX + BW / 2}" y="${TOP + 9.5 * STEP}" text-anchor="middle" class="big">Pico</text>`;
  s += `<text x="${BX + BW / 2 + 26}" y="${TOP - 44}" class="s">Pico, seen from above</text>`;
  for (let n = 1; n <= 40; n++) {
    const x = pinX(n), y = pinY(n), on = used.includes(n), left = n <= 20;
    s += `<circle cx="${x}" cy="${y}" r="${on ? 6 : 4}" fill="${on ? '#f5c518' : '#c9cfc9'}" stroke="#0b3d24"/>`;
    s += `<text x="${left ? x + 10 : x - 10}" y="${y + 4}" text-anchor="${left ? 'start' : 'end'}" class="${on ? 'pin on' : 'pin'}">${left ? n + ' ' + nameOf(n) : nameOf(n) + ' ' + n}</text>`;
  }
  return s;
}
/** A straight wire from a pin out to x, with its colour. */
const wire = (n, x, color) => `<line x1="${pinX(n)}" y1="${pinY(n)}" x2="${x}" y2="${pinY(n)}" stroke="${color}" stroke-width="4" stroke-linecap="round"/>`;
const end = (x, y, label, anchor) => `<circle cx="${x}" cy="${y}" r="4" fill="#333"/><text x="${anchor === 'end' ? x - 8 : x + 8}" y="${y + 4}" text-anchor="${anchor}" class="t">${esc(label)}</text>`;

function button(pinA, pinG) {
  const x = 170, yA = pinY(pinA), yG = pinY(pinG), top = Math.min(yA, yG) - 26, h = Math.abs(yA - yG) + 52;
  let s = wire(pinA, x, COL.a) + wire(pinG, x, COL.gnd);
  s += `<rect x="${x - 110}" y="${top}" width="104" height="${h}" rx="8" fill="#e9e6df" stroke="#555"/>`;
  s += `<circle cx="${x - 58}" cy="${top + h / 2}" r="15" fill="#c0392b" stroke="#555"/>`;
  s += `<text x="${x - 58}" y="${top - 8}" text-anchor="middle" class="t">button</text>`;
  s += `<line x1="${x - 6}" y1="${yA}" x2="${x}" y2="${yA}" stroke="#555"/><line x1="${x - 6}" y1="${yG}" x2="${x}" y2="${yG}" stroke="#555"/>`;
  return s;
}
function keypad(rows, cols) {
  const pins = rows.concat(cols), x = 230, names = ['R1', 'R2', 'R3', 'R4', 'C1', 'C2', 'C3', 'C4'];
  let s = '';
  pins.forEach((n, i) => { s += wire(n, x, i < 4 ? COL.a : COL.b); });
  const y0 = pinY(pins[0]) - 14, y1 = pinY(pins[7]) + 14;
  s += `<rect x="${x - 4}" y="${y0}" width="14" height="${y1 - y0}" rx="3" fill="#333"/>`;
  pins.forEach((n, i) => { s += `<text x="${x - 10}" y="${pinY(n) + 4}" text-anchor="end" class="t">${names[i]}</text>`; });
  const kx = 30, ky = y0, size = 150, below = Math.max(ky + size, y1);
  s += `<rect x="${kx}" y="${ky}" width="${size}" height="${size}" rx="8" fill="#e9e6df" stroke="#555"/>`;
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
    s += `<rect x="${kx + 10 + c * 34}" y="${ky + 10 + r * 34}" width="28" height="28" rx="5" fill="#fff" stroke="#888"/>`;
    s += `<circle cx="${kx + 24 + c * 34}" cy="${ky + 24 + r * 34}" r="8" fill="#3a3a3a"/>`;
    s += `<text x="${kx + 24 + c * 34}" y="${ky + 27.5 + r * 34}" text-anchor="middle" class="k">${r * 4 + c}</text>`;
  }
  s += `<text x="${kx + size / 2}" y="${ky - 8}" text-anchor="middle" class="t">4×4 keypad (key numbers)</text>`;
  s += `<text x="${kx}" y="${below + 22}" class="s">A button module or a membrane</text>`;
  s += `<text x="${kx}" y="${below + 37}" class="s">keypad: 8 pins, rows R1–R4 then</text>`;
  s += `<text x="${kx}" y="${below + 52}" class="s">columns C1–C4 (check the labels).</text>`;
  return s;
}
function stick(parts) {
  // parts: [[pin, label, colour]] wired to the joystick's terminals on its left side.
  const x = 610;
  let s = '';
  parts.forEach(([n, , c]) => { s += wire(n, x, c); });
  const ys = parts.map(([n]) => pinY(n)), y0 = Math.min(...ys) - 22, y1 = Math.max(...ys) + 22;
  s += `<rect x="${x}" y="${y0}" width="150" height="${y1 - y0}" rx="8" fill="#e9e6df" stroke="#555"/>`;
  parts.forEach(([n, label]) => { s += end(x, pinY(n), label, 'start'); });
  const cy = (y0 + y1) / 2;
  s += `<circle cx="${x + 110}" cy="${cy}" r="26" fill="#333"/><circle cx="${x + 110}" cy="${cy}" r="14" fill="#666"/>`;
  s += `<text x="${x + 75}" y="${y0 - 8}" text-anchor="middle" class="t">joystick module</text>`;
  return s;
}

function svg(title, desc, body, notes, h = 600) {
  const lines = notes.map((t, i) => `<text x="20" y="${h - 14 - (notes.length - 1 - i) * 17}" class="s">${esc(t)}</text>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${h}" role="img" aria-labelledby="t d" font-family="system-ui,-apple-system,Segoe UI,sans-serif">
<title id="t">${esc(title)}</title><desc id="d">${esc(desc)}</desc>
<style>.pin{font-size:10px;fill:#d9efe2}.pin.on{fill:#fff;font-weight:700;font-size:11px}.w{font-size:11px;fill:#d9efe2}.big{font-size:20px;font-weight:700;fill:#fff}.t{font-size:13px;fill:#222}.s{font-size:12px;fill:#444}.k{font-size:9px;fill:#fff;font-weight:700}</style>
<rect width="${W}" height="${h}" fill="#fbfaf8" rx="10"/>${body}${lines}</svg>
`;
}
const BASE = 'content/engineering/instrument/';
const NOTE = 'Seen from above with the USB at the top: pin 1 is top left. The GP names are printed underneath the board.';

const btn = svg('Wiring: one button', 'A button with two wires: one to pin 4 (GP2), one to pin 3 (GND). No power wire.',
  pico([3, 4]) + button(4, 3) + `<text x="20" y="34" class="t">Two wires: GP2 (pin 4) and GND (pin 3). No power wire.</text>`,
  [NOTE, 'A 3-pin button module: use only the two pins the button joins (test them), never 3V3.']);
writeFileSync(BASE + 'a-button-is-a-pin/wiring-button.svg', btn);
writeFileSync(BASE + 'notes-are-numbers/wiring-button.svg', btn);

const KR = [4, 5, 6, 7], KC = [9, 10, 11, 12];
writeFileSync(BASE + 'sixteen-keys/wiring-keypad.svg', svg('Wiring: a 4×4 keypad',
  'The keypad\'s 8 pins go to pins 4 to 7 (GP2 to GP5, the rows) and 9 to 12 (GP6 to GP9, the columns). Pin 8 is GND and is skipped.',
  pico([...KR, ...KC]) + keypad(KR, KC) + `<text x="20" y="34" class="t">Rows to GP2–GP5 (pins 4–7), columns to GP6–GP9 (pins 9–12). Pin 8 (GND) is skipped.</text>`,
  [NOTE, 'Take the lesson 2 button off GP2 first.'], 600));

writeFileSync(BASE + 'keys-to-notes/wiring-lever.svg', svg('Wiring: keypad and sharp lever',
  'The keypad as before, plus the joystick\'s SW pin to pin 21 (GP16) and its GND to pin 23 (GND).',
  pico([...KR, ...KC, 21, 23]) + keypad(KR, KC) + stick([[21, 'SW (press)', COL.e], [23, 'GND', COL.gnd]]) +
  `<text x="20" y="34" class="t">The keypad as before, plus the stick's press: SW to GP16 (pin 21), GND to pin 23.</text>`,
  [NOTE, 'The joystick\'s other wires are added in the next lesson.'], 600));

writeFileSync(BASE + 'add-expression/wiring-joystick.svg', svg('Wiring: keypad and joystick',
  'The keypad as before. The joystick: GND to pin 38, VCC to pin 36 (3V3), VRy to pin 32 (GP27), VRx to pin 31 (GP26), SW to pin 21 (GP16).',
  pico([...KR, ...KC, 38, 36, 32, 31, 21]) + keypad(KR, KC) +
  stick([[38, 'GND', COL.gnd], [36, 'VCC (+5V label)', COL.power], [32, 'VRy', COL.d], [31, 'VRx', COL.c], [21, 'SW', COL.e]]) +
  `<text x="20" y="34" class="t">The keypad as before. The joystick's VCC goes to 3V3 (pin 36), never to 5V or VBUS.</text>`,
  [NOTE, 'Many joystick modules print +5V on VCC: still wire it to 3V3, so the readings stay in the analog pins\' range.', 'Move the lever\'s GND wire from pin 23 to the joystick\'s GND (pin 38), or keep both.'], 640));
console.log('wiring pictures written');
