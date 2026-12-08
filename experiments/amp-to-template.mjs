// One-off (9 Dec 2026, Matthew: "change them all to {}, we can still support both but just teach one method"):
// rewrite App Builder text joins `"a" & X & "b"` as templates `"a{X}b"` in lesson files.
// Works on raw text (sheet lines, code spans, clip text) and inside JSON/YAML double-quoted strings, where the quotes
// are escaped (\"). Run: node experiments/amp-to-template.mjs <file> [<file> ...]   (--dry lists changes only)
import { readFileSync, writeFileSync } from 'node:fs';

// one operand at position i: "text", a call f(...), a name (Obj.prop, list[i]) or a number; returns its end or -1
function operand(s, i) {
  if (s[i] === '"') { const j = s.indexOf('"', i + 1); return j < 0 ? -1 : j + 1; }
  const m = /^[A-Za-z_][\w]*(\.[A-Za-z_]\w*)*/.exec(s.slice(i)) || /^\d+(\.\d+)?/.exec(s.slice(i));
  if (!m) return -1;
  let j = i + m[0].length;
  while (s[j] === '(' || s[j] === '[') { // a call or an index: to the matching bracket, over any "text" inside
    const open = s[j], close = open === '(' ? ')' : ']';
    let depth = 0, k = j;
    for (; k < s.length; k++) {
      if (s[k] === '"') { k = s.indexOf('"', k + 1); if (k < 0) return -1; continue; }
      if (s[k] === open) depth++;
      else if (s[k] === close && --depth === 0) break;
    }
    if (k >= s.length) return -1;
    j = k + 1;
  }
  return j;
}

// rewrite every chain `a & b & c` (2+ operands, at least one "text") in plain text
export function convertPlain(s) {
  let out = '', i = 0;
  while (i < s.length) {
    const end = /["A-Za-z_\d]/.test(s[i]) && (i === 0 || !/[\w.]/.test(s[i - 1])) ? operand(s, i) : -1;
    if (end > 0) {
      const parts = [[i, end]];
      let j = end;
      for (;;) {
        const m = /^\s*&\s*/.exec(s.slice(j));
        if (!m) break;
        const e = operand(s, j + m[0].length);
        if (e < 0) break;
        parts.push([j + m[0].length, e]);
        j = e;
      }
      const texts = parts.map(([a, b]) => s.slice(a, b));
      if (parts.length > 1 && texts.some((t) => t.startsWith('"'))) {
        out += '"' + texts.map((t) => (t.startsWith('"') ? t.slice(1, -1).replace(/[{}]/g, (c) => c + c) : `{${t}}`)).join('') + '"';
        i = j; continue;
      }
    }
    out += s[i]; i++;
  }
  return out;
}

// the same inside double-quoted strings whose quotes are escaped (JSON values, YAML "..." scalars)
export function convertText(src) {
  const inner = src.replace(/"((?:[^"\\\n]|\\.)*)"/g, (whole, body) => {
    if (!body.includes('\\"') || !body.includes('&')) return whole;
    let raw; try { raw = JSON.parse(whole); } catch { return whole; }
    const conv = convertPlain(raw);
    if (conv === raw) return whole;
    return '"' + conv.replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '"';
  });
  return convertPlain(inner);
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) {
  const dry = process.argv.includes('--dry');
  for (const f of process.argv.slice(2).filter((a) => a !== '--dry')) {
    const was = readFileSync(f, 'utf8'), now = convertText(was);
    if (was === now) continue;
    const a = was.split('\n'), b = now.split('\n');
    console.log(`== ${f}`);
    a.forEach((l, k) => { if (l !== b[k]) console.log(`- ${l.trim().slice(0, 150)}\n+ ${b[k].trim().slice(0, 150)}`); });
    if (!dry) writeFileSync(f, now);
  }
}
