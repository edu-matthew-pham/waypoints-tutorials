// MIDI: hear and check a MIDI instrument plugged into this computer (a Pico running CircuitPython's usb_midi, any USB
// MIDI keyboard), or the pretend one on the board. It shows each message as words and as its numbers, lights the keys
// held down, and shows pitch bend and controls (mod wheel, sustain). First used by Engineering › Build an instrument.
//   widget: midi
//   tools: sound, record, pretend    parts to switch on (default none: show and check only)
//                          sound: play what arrives (a plain synth; wave: and bend: below)
//                          record: Record, Stop, Play back, Download MIDI (.mid) and, with sound, Download sound (.webm)
//                          pretend: a pretend instrument on the board that sends the same messages (no hardware needed;
//                          the student's own code does not run)
//   keys: 48-72            the keyboard drawn (note numbers or names such as C3-C5; default 48-72, two octaves)
//   pretend: pico          which pretend instrument (a profile below): pico (default: 8 buttons on GP2–GP9 and a
//                          joystick) or keypad (a 4×4 keypad, rows GP2–GP5 and columns GP6–GP9, keys numbered 0 to 15
//                          row by row, notes 60 to 75 unless notes: says otherwise; and the joystick)
//   notes: 60 62 64 65 67 69 71 72    the notes the pretend buttons play (default the profile's: C major from 60)
//   wave: triangle         sine | triangle | square | sawtooth (sound)
//   bend: 2                pitch bend range in semitones (default 2, the usual MIDI range)
//   channel: choose        the pretend instrument gets a menu of channels 1 to 16 (default: it sends on channel 1)
//   sim: keypad            "Run your code here": the Pico simulator (playground-picosim) in a panel above the board, running
//                          the student's own CircuitPython with buttons (8 on GP2–GP9) or keypad (4×4, rows GP2–GP5,
//                          columns GP6–GP9), both with the joystick and its press on GP16. Its MIDI arrives here and plays
//                          through this board's sound (needs tools: sound to hear it), counted as n_sim, never n_device.
//   simcode: one-note      the simulator's starting program: that region of the lesson's pico.py (the build copies each
//                          region to <lesson>/pico/<region>.py), or lesson:region for another lesson of the same course
//                          (add-expression:whole). The student's edits are kept per step.
//   simwith: grid          more regions of pico.py put on the simulator's drive beside code.py, each as <region>.py
//                          (a module the program imports); comma-separated.
//   demo: stick, lever, channel    for clips (the recorder can only click): buttons that play a move a clip can't make by
//                          hand. stick: "Move the stick sideways" and "Move the stick up and down" (a smooth sweep and
//                          back); lever: "Hold the lever" (a toggle, so the next key plays one higher); channel:
//                          "Channel 10" and "Channel 1" (needs channel: choose). Needs tools: pretend.
// Input: Web MIDI (Chrome or Edge; not Safari). Every input on the computer is heard, and one plugged in later joins.
// The connection is kept when a task loads a new setup.
// state: { scope: { vars } } (every name has an underscore or is one word):
//   connected (1 or 0), n_inputs, n_msgs (all messages), n_device (from a real instrument), n_pretend, n_sim (from the
//   Pico simulator), n_instrument (n_device + n_sim: a real Pico or the simulator, for checks that accept either),
//   n_on (note ons), n_off (note offs, including note on with velocity 0), n_notes (different notes played),
//   last_note, last_vel, low_note, high_note, held (notes held now), note_<n> (times note n was started),
//   n_bend, bend (latest, −1 to 1), max_bend, min_bend, n_cc, cc_<n> (latest value of control n), max_cc_<n>,
//   n_expr (pitch bends and controls together: any expression),
//   ch (latest channel, 1 to 16), n_channels, ch_<c> (messages on channel c),
//   rec (1 while recording), rec_notes (note ons in the last recording), rec_secs, n_playback, n_saved (downloads).
// Checks: "note_60 >= 1", "n_device >= 1 and n_notes >= 8", "max_bend > 0.5 and min_bend < -0.5", "max_cc_1 >= 100",
//   "n_channels >= 2", "rec_notes >= 10 and rec_secs >= 20".
// Board profiles (PROFILES) describe a pretend instrument as data, so another board (a micro:bit, an Arduino) is
// another entry, not new code.
(function (B) {
  'use strict';
  var PROFILES = {
    pico: {
      label: 'Pretend Pico',
      buttons: ['GP2', 'GP3', 'GP4', 'GP5', 'GP6', 'GP7', 'GP8', 'GP9'],
      notes: [60, 62, 64, 65, 67, 69, 71, 72],
      stick: { x: 'GP26', y: 'GP27', press: 'GP16' },
      keyboard: 'asdfghjk',
    },
    // A 4×4 keypad: rows on GP2–GP5, columns on GP6–GP9 (CircuitPython's keypad.KeyMatrix numbers keys row by row,
    // so key = row × 4 + column, counting from 0), plus the same joystick.
    keypad: {
      label: 'Pretend Pico with a 4×4 keypad',
      rows: ['GP2', 'GP3', 'GP4', 'GP5'],
      cols: ['GP6', 'GP7', 'GP8', 'GP9'],
      notes: [60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75],
      stick: { x: 'GP26', y: 'GP27', press: 'GP16' },
      keyboard: '1234qwerasdfzxcv',
    },
  };
  /** A profile's buttons: { small (under the note name), title } each. A grid profile numbers its keys row by row. */
  function buttonsOf(p) {
    if (p.buttons) return p.buttons.map(function (pin) { return { small: pin, title: 'Button on ' + pin }; });
    var out = [];
    p.rows.forEach(function (r, ri) { p.cols.forEach(function (c, ci) { out.push({ small: 'key ' + out.length, title: 'Key ' + out.length + ': row ' + (ri + 1) + ' (' + r + '), column ' + (ci + 1) + ' (' + c + ')' }); }); });
    return out;
  }
  var NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  var CC_NAMES = { 1: 'mod wheel', 7: 'volume', 10: 'pan', 11: 'expression', 64: 'sustain pedal' };
  var spec = null, st = null, ui = {}, queued = false;
  var midi = { access: null, handler: null, names: [] };   // kept across setups
  var audio = null;                                        // made on the first click (browsers need one)

  var CSS = '.mdwrap{display:flex;flex-direction:column;gap:10px;padding:10px;height:100%;box-sizing:border-box;overflow:auto}' +
    '.mdsimpanel{overflow:auto}.mdwrap.mdsimon{height:auto;overflow:visible}' +
    '.mdsim{display:flex;flex-direction:column;gap:6px;padding:10px 10px 0}.mdsimhead{display:flex;flex-wrap:wrap;gap:4px 10px;align-items:baseline}' +
    '.mdsimhead span{color:var(--muted,#667);font-size:13px}.mdsim iframe{width:100%;height:640px;border:1px solid var(--line,#ccd);border-radius:8px;background:#fff}' +
    '.mdbar{display:flex;flex-wrap:wrap;gap:8px;align-items:center}' +
    '.mdbar button{font:600 14px/1.2 system-ui,sans-serif;padding:7px 11px;border-radius:8px;border:1px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer}' +
    '.mdbar button.go{background:var(--accent);border-color:var(--accent);color:#fff}' +
    '.mdbar button.rec{border-color:#c0392b;color:#c0392b}.mdbar button.rec.on{background:#c0392b;color:#fff}' +
    '.mdbar button:disabled{opacity:.5;cursor:default}' +
    '.mdbar button:focus-visible,.mdpico button:focus-visible,.mdstick:focus-visible{outline:3px solid var(--accent);outline-offset:2px}' +
    '.mdmsg{margin:0;font-size:14px;color:var(--muted)}' +
    '.mdkeys{width:100%;height:auto;max-height:130px;display:block}' +
    '.mdkeys .w{fill:var(--card);stroke:var(--ink);stroke-width:1}.mdkeys .b{fill:var(--ink);stroke:var(--ink)}' +
    '.mdkeys .on{fill:var(--accent)}.mdkeys .lab{font:11px system-ui,sans-serif;fill:var(--muted)}' +
    '.mdkeys .dot{fill:var(--ok)}' +
    '.mdmeters{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px}' +
    '.mdmeter{font-size:13px}.mdmeter b{display:block;font-size:13px;margin-bottom:3px}' +
    '.mdtrack{position:relative;height:14px;border:1px solid var(--line);border-radius:7px;background:var(--bg);overflow:hidden}' +
    '.mdfill{position:absolute;top:0;bottom:0;background:var(--left)}.mdmid{position:absolute;top:0;bottom:0;left:50%;width:1px;background:var(--muted)}' +
    '.mdlog{margin:0;padding-left:1.2em;font-size:14px;max-height:190px;overflow:auto}.mdlog li{margin:1px 0}' +
    '.mdlog code{font:13px ui-monospace,Menlo,Consolas,monospace;color:var(--muted);margin-left:.5em}' +
    '.mdpico{border:2px dashed var(--line);border-radius:12px;padding:8px;display:flex;flex-wrap:wrap;gap:10px;align-items:center}' +
    '.mdpico>b{width:100%;font-size:14px}.mdbtns{display:flex;flex-wrap:wrap;gap:6px}.mdbtns.mdgrid{display:grid}' +
    '.mdbtns button{min-width:52px;padding:8px 6px;border-radius:10px;border:2px solid var(--line);background:var(--card);color:var(--ink);font:600 14px/1.15 system-ui,sans-serif;cursor:pointer;touch-action:none;user-select:none}' +
    '.mdbtns button small{display:block;font-weight:400;font-size:11px;color:var(--muted)}' +
    '.mdbtns button.down{background:var(--accent);border-color:var(--accent);color:#fff}.mdbtns button.down small{color:#fff}' +
    '.mdstickbox{display:flex;align-items:center;gap:8px}' +
    '.mdstick{position:relative;width:104px;height:104px;border-radius:50%;border:2px solid var(--line);background:var(--bg);touch-action:none;cursor:grab}' +
    '.mdknob{position:absolute;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;background:var(--left);left:50%;top:50%}' +
    '.mdsharp{min-width:64px}.mdhint{font-size:12px;color:var(--muted);max-width:180px}';
  function style() { if (document.getElementById('mdcss')) return; var s = document.createElement('style'); s.id = 'mdcss'; s.textContent = CSS; document.head.appendChild(s); }
  function h(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; }
  var SVG = 'http://www.w3.org/2000/svg';
  function svg(tag, attrs) { var e = document.createElementNS(SVG, tag); Object.keys(attrs || {}).forEach(function (k) { e.setAttribute(k, attrs[k]); }); return e; }

  function noteName(n) { return NAMES[n % 12] + (Math.floor(n / 12) - 1); }
  /** A note as a number: 60, C4, C#4 or Db4. */
  function noteNum(t, line) {
    t = String(t).trim();
    if (/^\d+$/.test(t)) { var v = Number(t); if (v <= 127) return v; }
    var m = /^([A-Ga-g])([#b]?)(-?\d)$/.exec(t);
    if (m) {
      var n = NAMES.indexOf(m[1].toUpperCase()) + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + (Number(m[3]) + 1) * 12;
      if (n >= 0 && n <= 127) return n;
    }
    throw new Error((line ? line + ': ' : '') + '"' + t + '" is not a note (use a number from 0 to 127, or a name such as C4 or F#3).');
  }
  function list(v) { return String(v || '').split(/[\s,]+/).map(function (t) { return t.trim().toLowerCase(); }).filter(Boolean); }

  function parse(s) {
    s.tools = list(s.tools);
    s.tools.forEach(function (t) { if (['sound', 'record', 'pretend'].indexOf(t) < 0) throw new Error('tools: use sound, record or pretend (got "' + t + '").'); });
    s.has = function (t) { return s.tools.indexOf(t) >= 0; };
    var r = String(s.keys || '48-72').split(/\s*(?:-|to)\s*/i);
    if (r.length !== 2) throw new Error('keys: write the lowest and highest note, such as 48-72 or C3-C5.');
    s.lo = noteNum(r[0], 'keys'); s.hi = noteNum(r[1], 'keys');
    if (s.hi - s.lo < 11 || s.hi - s.lo > 60) throw new Error('keys: show from one to five octaves (12 to 60 notes apart).');
    s.profile = PROFILES[String(s.pretend || 'pico').toLowerCase()];
    if (!s.profile) throw new Error('pretend: use ' + Object.keys(PROFILES).join(', ') + '.');
    s.pbuttons = buttonsOf(s.profile);
    s.pnotes = s.notes ? list(s.notes).map(function (t) { return noteNum(t, 'notes'); }) : s.profile.notes.slice();
    if (s.pnotes.length > s.pbuttons.length) throw new Error('notes: the ' + s.profile.label + ' has ' + s.pbuttons.length + ' buttons, so list at most ' + s.pbuttons.length + ' notes.');
    s.wave = String(s.wave || 'triangle').toLowerCase();
    if (['sine', 'triangle', 'square', 'sawtooth'].indexOf(s.wave) < 0) throw new Error('wave: use sine, triangle, square or sawtooth.');
    s.chooseChannel = String(s.channel || '').toLowerCase() === 'choose';
    if (s.channel !== undefined && !s.chooseChannel) throw new Error('channel: write "channel: choose" to let students pick the pretend instrument\'s channel.');
    s.demo = list(s.demo);
    s.demo.forEach(function (t) { if (['stick', 'lever', 'channel'].indexOf(t) < 0) throw new Error('demo: use stick, lever or channel (got "' + t + '").'); });
    if (s.demo.length && !s.has('pretend')) throw new Error('demo: needs tools: pretend.');
    if (s.demo.indexOf('channel') >= 0 && !s.chooseChannel) throw new Error('demo: channel needs channel: choose.');
    s.sim = s.sim === undefined ? '' : String(s.sim).toLowerCase();
    if (s.sim && ['buttons', 'keypad'].indexOf(s.sim) < 0) throw new Error('sim: use buttons or keypad.');
    if (s.simcode !== undefined && !/^([\w-]+:)?[\w-]+$/.test(s.simcode)) throw new Error('simcode: name a region of the lesson\'s pico.py, such as one-note (or another lesson\'s in the same course: add-expression:whole).');
    if (s.simcode !== undefined && !s.sim) throw new Error('simcode: needs sim: buttons or sim: keypad.');
    s.simwith = s.simwith === undefined ? [] : String(s.simwith).split(',').map(function (x) { return x.trim(); }).filter(Boolean);
    s.simwith.forEach(function (x) { if (!/^[\w-]+$/.test(x)) throw new Error('simwith: name regions of the lesson\'s pico.py, such as grid.'); });
    if (s.simwith.length && !s.sim) throw new Error('simwith: needs sim: buttons or sim: keypad.');
    s.range = s.bend === undefined ? 2 : Number(s.bend);
    if (!(s.range >= 1 && s.range <= 24)) throw new Error('bend: semitones from 1 to 24.');
  }

  // ---- Sound: one oscillator per held note; pitch bend and vibrato move every note's detune together. ----
  function sound() {
    if (audio || !(window.AudioContext || window.webkitAudioContext)) return audio;
    var ctx = new (window.AudioContext || window.webkitAudioContext)();
    var master = ctx.createGain(); master.gain.value = 0.25; master.connect(ctx.destination);
    var bend = ctx.createConstantSource(); bend.offset.value = 0; bend.start();
    var lfo = ctx.createOscillator(); lfo.frequency.value = 5.5; var depth = ctx.createGain(); depth.gain.value = 0; lfo.connect(depth); lfo.start();
    var tap = ctx.createMediaStreamDestination ? ctx.createMediaStreamDestination() : null; if (tap) master.connect(tap);
    audio = { ctx: ctx, master: master, bend: bend, depth: depth, tap: tap, voices: {} };
    return audio;
  }
  function wake() { var a = sound(); if (a && a.ctx.state === 'suspended') a.ctx.resume(); }
  function voiceOn(n, vel) {
    var a = audio; if (!a || !spec.has('sound')) return;
    voiceOff(n, true);
    var t = a.ctx.currentTime, o = a.ctx.createOscillator(), g = a.ctx.createGain();
    o.type = spec.wave; o.frequency.value = 440 * Math.pow(2, (n - 69) / 12);
    a.bend.connect(o.detune); a.depth.connect(o.detune);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.15 + 0.85 * vel / 127, t + 0.012);
    o.connect(g); g.connect(a.master); o.start(t);
    a.voices[n] = { o: o, g: g };
  }
  function voiceOff(n, now) {
    var a = audio, v = a && a.voices[n]; if (!v) return;
    var t = a.ctx.currentTime, rel = now ? 0.01 : 0.25;
    v.g.gain.cancelScheduledValues(t); v.g.gain.setValueAtTime(v.g.gain.value, t); v.g.gain.linearRampToValueAtTime(0, t + rel);
    v.o.stop(t + rel + 0.02); delete a.voices[n];
  }
  function allOff() { if (audio) Object.keys(audio.voices).forEach(function (n) { voiceOff(Number(n), true); }); }
  function setBend(v) { if (audio) audio.bend.offset.setTargetAtTime(v * spec.range * 100, audio.ctx.currentTime, 0.01); }
  function setVibrato(v) { if (audio) audio.depth.gain.setTargetAtTime(v / 127 * 60, audio.ctx.currentTime, 0.02); }

  // ---- Messages: one handler for the real instrument, the pretend one and playback. ----
  function describe(d) {
    var type = d[0] & 0xf0, ch = (d[0] & 0x0f) + 1, on = ' on channel ' + ch;
    if (type === 0x90 && d[2] > 0) return 'Note on: ' + d[1] + ' (' + noteName(d[1]) + '), velocity ' + d[2] + on;
    if (type === 0x80 || type === 0x90) return 'Note off: ' + d[1] + ' (' + noteName(d[1]) + ')' + on;
    if (type === 0xe0) { var v = (d[2] << 7) | d[1]; return 'Pitch bend: ' + v + ' (middle is 8192)' + on; }
    if (type === 0xb0) return 'Control ' + d[1] + (CC_NAMES[d[1]] ? ' (' + CC_NAMES[d[1]] + ')' : '') + ': ' + d[2] + on;
    return null;
  }
  function message(data, from) {
    var d = Array.prototype.slice.call(data, 0, 3);
    if (d[0] >= 0xf0 || d.length < 2) return;           // clock and system messages: not shown
    var type = d[0] & 0xf0, ch = (d[0] & 0x0f) + 1, text = describe(d);
    if (!text) return;
    var count = from !== 'play';
    if (count) {
      st.n++; st[from === 'pretend' ? 'nPretend' : from === 'sim' ? 'nSim' : 'nDevice']++;
      st.chans[ch] = (st.chans[ch] || 0) + 1; st.ch = ch; B.moved = true;
      if (st.recording) st.rec.push([performance.now() - st.recT0, d]);
    }
    st.log.unshift({ text: text, raw: d.join(' '), from: from }); if (st.log.length > 12) st.log.length = 12;
    if (type === 0x90 && d[2] > 0) {
      st.held[d[1]] = true; voiceOn(d[1], d[2]);
      if (count) {
        st.on++; st.lastNote = d[1]; st.lastVel = d[2]; st.played[d[1]] = (st.played[d[1]] || 0) + 1;
        st.low = Math.min(st.low, d[1]); st.high = Math.max(st.high, d[1]);
      }
    } else if (type === 0x80 || type === 0x90) {
      delete st.held[d[1]]; voiceOff(d[1]);
      if (count) st.off++;
    } else if (type === 0xe0) {
      var b = (((d[2] << 7) | d[1]) - 8192) / (d[2] === 127 && d[1] === 127 ? 8191 : 8192);
      st.bend = b; setBend(b);
      if (count) { st.nBend++; st.maxBend = Math.max(st.maxBend, b); st.minBend = Math.min(st.minBend, b); }
    } else if (type === 0xb0) {
      st.cc[d[1]] = d[2]; if (d[1] === 1) setVibrato(d[2]);
      if (d[1] === 123 || d[1] === 120) { st.held = {}; allOff(); }
      if (count) { st.nCc++; st.maxCc[d[1]] = Math.max(st.maxCc[d[1]] || 0, d[2]); }
    }
    later();
  }

  function connect() {
    wake();
    if (!navigator.requestMIDIAccess) { st.msg = 'This browser cannot hear MIDI instruments. Use Chrome or Edge on a laptop or Chromebook.'; paint(); report(); return; }
    st.msg = 'Asking the browser to use MIDI…'; paint();
    navigator.requestMIDIAccess({ sysex: false }).then(function (access) {
      midi.access = access; attach();
      access.onstatechange = function () { attach(); if (st) { paint(); report(); } };
      st.msg = ''; paint(); report();
    }).catch(function (e) {
      st.msg = e && /Security|NotAllowed/i.test(e.name) ? 'MIDI was blocked. Click the icon at the left of the address bar, allow MIDI devices, then Connect again.' : 'Could not use MIDI: ' + (e && e.message);
      paint(); report();
    });
  }
  function attach() {
    midi.names = [];
    midi.access.inputs.forEach(function (input) {
      if (input.state === 'disconnected') return;
      midi.names.push(input.name || 'MIDI input');
      input.onmidimessage = function (e) { if (midi.handler) midi.handler(e.data, 'device'); };
    });
  }

  // ---- Record and play back ----
  function startRec() {
    wake(); st.rec = []; st.recording = true; st.recT0 = performance.now(); st.blob = null;
    if (spec.has('sound') && audio && audio.tap && window.MediaRecorder) {
      try {
        var chunks = [], mr = new MediaRecorder(audio.tap.stream);
        mr.ondataavailable = function (e) { if (e.data.size) chunks.push(e.data); };
        mr.onstop = function () { st.blob = new Blob(chunks, { type: mr.mimeType || 'audio/webm' }); paint(); };
        mr.start(); st.mr = mr;
      } catch (e) { st.mr = null; }
    }
    paint(); report();
  }
  function stopRec() {
    if (!st.recording) return;
    st.recording = false; st.recSecs = Math.round((performance.now() - st.recT0) / 100) / 10;
    st.recNotes = st.rec.filter(function (r) { return (r[1][0] & 0xf0) === 0x90 && r[1][2] > 0; }).length;
    if (st.mr && st.mr.state !== 'inactive') st.mr.stop();
    st.mr = null; paint(); report();
  }
  function play() {
    if (!st.rec.length || st.playing) return;
    wake(); st.playing = true; st.nPlay++;
    var timers = st.timers = [];
    st.rec.forEach(function (r) { timers.push(setTimeout(function () { message(r[1], 'play'); }, r[0])); });
    timers.push(setTimeout(function () { st.playing = false; st.held = {}; allOff(); paint(); report(); }, st.rec[st.rec.length - 1][0] + 300));
    paint(); report();
  }
  function stopPlay() { (st.timers || []).forEach(clearTimeout); st.playing = false; st.held = {}; allOff(); paint(); report(); }

  /** A standard MIDI file (format 0, 480 ticks a beat, 120 beats a minute) of the recording. */
  function midiFile(rec) {
    var bytes = [], last = 0;
    function vlq(n) { var b = [n & 0x7f]; while ((n >>= 7)) b.unshift((n & 0x7f) | 0x80); return b; }
    bytes.push.apply(bytes, [0x00, 0xff, 0x51, 0x03, 0x07, 0xa1, 0x20]);     // tempo: 500000 µs a beat
    rec.forEach(function (r) {
      var tick = Math.round(r[0] * 480 / 500);
      bytes.push.apply(bytes, vlq(Math.max(0, tick - last)).concat(r[1])); last = tick;
    });
    bytes.push(0x00, 0xff, 0x2f, 0x00);
    var len = bytes.length;
    var head = [0x4d, 0x54, 0x68, 0x64, 0, 0, 0, 6, 0, 0, 0, 1, 0x01, 0xe0, 0x4d, 0x54, 0x72, 0x6b, (len >>> 24) & 255, (len >>> 16) & 255, (len >>> 8) & 255, len & 255];
    return new Uint8Array(head.concat(bytes));
  }
  function download(blob, name) {
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
    st.saved++; report();
  }

  // ---- Drawing ----
  function keyboard() {
    var whites = [], blacks = [];
    for (var n = spec.lo; n <= spec.hi; n++) ([1, 3, 6, 8, 10].indexOf(n % 12) >= 0 ? blacks : whites).push(n);
    var W = 22, Hh = 96, box = svg('svg', { viewBox: '0 0 ' + (whites.length * W + 2) + ' ' + (Hh + 16), class: 'mdkeys', role: 'img' });
    var held = Object.keys(st.held).map(Number);
    box.setAttribute('aria-label', held.length ? 'Keys held: ' + held.map(function (k) { return k + ' (' + noteName(k) + ')'; }).join(', ') : 'A keyboard with no keys held');
    var xOf = {};
    whites.forEach(function (n, i) {
      xOf[n] = 1 + i * W;
      box.appendChild(svg('rect', { x: 1 + i * W, y: 1, width: W, height: Hh, class: 'w' + (st.held[n] ? ' on' : '') }));
      if (st.played[n] && !st.held[n]) box.appendChild(svg('circle', { cx: 1 + i * W + W / 2, cy: Hh - 10, r: 3.5, class: 'dot' }));
      if (n % 12 === 0) { var t = svg('text', { x: 1 + i * W + W / 2, y: Hh + 13, 'text-anchor': 'middle', class: 'lab' }); t.textContent = noteName(n); box.appendChild(t); }
    });
    blacks.forEach(function (n) {
      var x = (xOf[n - 1] !== undefined ? xOf[n - 1] + W : 1) - 7;
      box.appendChild(svg('rect', { x: x, y: 1, width: 14, height: Hh * 0.6, class: 'b' + (st.held[n] ? ' on' : '') }));
      if (st.played[n] && !st.held[n]) box.appendChild(svg('circle', { cx: x + 7, cy: Hh * 0.6 - 8, r: 3, class: 'dot' }));
    });
    var out = held.filter(function (k) { return k < spec.lo || k > spec.hi; });
    if (out.length) { var o = svg('text', { x: 4, y: Hh + 13, class: 'lab' }); o.textContent = 'Also held, off this keyboard: ' + out.join(', '); box.appendChild(o); }
    return box;
  }
  function meter(label, frac, centred, value) {
    var m = h('div', 'mdmeter'); m.appendChild(h('b', '', label + ': ' + value));
    var tr = h('div', 'mdtrack'), f = h('div', 'mdfill');
    if (centred) { var a = 50 + frac * 50; f.style.left = Math.min(50, a) + '%'; f.style.width = Math.abs(a - 50) + '%'; tr.appendChild(h('div', 'mdmid')); }
    else { f.style.left = '0'; f.style.width = frac * 100 + '%'; }
    tr.appendChild(f); m.appendChild(tr); return m;
  }
  function meters() {
    var box = h('div', 'mdmeters');
    box.appendChild(meter('Pitch bend', st.bend, true, st.bend === 0 ? 'middle' : (st.bend > 0 ? 'up ' : 'down ') + Math.round(Math.abs(st.bend) * 100) + '%'));
    box.appendChild(meter('Mod wheel (control 1)', (st.cc[1] || 0) / 127, false, String(st.cc[1] || 0)));
    Object.keys(st.cc).filter(function (c) { return c !== '1'; }).slice(0, 2).forEach(function (c) {
      box.appendChild(meter('Control ' + c + (CC_NAMES[c] ? ' (' + CC_NAMES[c] + ')' : ''), st.cc[c] / 127, false, String(st.cc[c])));
    });
    return box;
  }
  function logList() {
    var ol = h('ol', 'mdlog'); ol.setAttribute('aria-label', 'Messages, newest first');
    st.log.forEach(function (m) { var li = h('li', '', m.text + (m.from === 'pretend' ? ' (pretend)' : m.from === 'sim' ? ' (simulator)' : m.from === 'play' ? ' (playback)' : '')); li.appendChild(h('code', '', '[' + m.raw + ']')); ol.appendChild(li); });
    ol.hidden = !st.log.length; return ol;
  }

  function pretendPanel() {
    var p = spec.profile, box = h('div', 'mdpico');
    box.appendChild(h('b', '', p.label + ': it sends the same messages a real one would'));
    var btns = h('div', 'mdbtns' + (p.cols ? ' mdgrid' : ''));
    if (p.cols) btns.style.gridTemplateColumns = 'repeat(' + p.cols.length + ', auto)';
    spec.pnotes.forEach(function (n, i) {
      var pb = spec.pbuttons[i], b = h('button', '', noteName(n)); b.type = 'button'; b.dataset.k = i; b.appendChild(h('small', '', pb.small));
      b.title = pb.title + ': note ' + n + (p.keyboard ? ' (computer key ' + p.keyboard[i].toUpperCase() + ')' : '');
      var down = function (e) { if (e) e.preventDefault(); if (b.dataset.n) return; wake(); var m = n + (st.sharp ? 1 : 0); b.dataset.n = m; b.classList.add('down'); message([0x90 | st.pch, m, 100], 'pretend'); };
      var up = function () { if (!b.dataset.n) return; var m = Number(b.dataset.n); delete b.dataset.n; b.classList.remove('down'); message([0x80 | st.pch, m, 0], 'pretend'); };
      b.addEventListener('pointerdown', function (e) { try { b.setPointerCapture(e.pointerId); } catch (x) { /* synthetic events */ } down(e); });
      b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up);
      b.addEventListener('keydown', function (e) { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) down(e); });
      b.addEventListener('keyup', function (e) { if (e.key === ' ' || e.key === 'Enter') up(); });
      ui.pbtn[i] = { down: down, up: up };
      btns.appendChild(b);
    });
    box.appendChild(btns);
    var sb = h('div', 'mdstickbox'), stick = h('div', 'mdstick'), knob = h('div', 'mdknob');
    stick.tabIndex = 0; stick.setAttribute('role', 'slider'); stick.setAttribute('aria-label', 'Joystick: left and right bend the pitch, up and down add vibrato (arrow keys move it)');
    stick.appendChild(knob);
    function move(x, y) {   // x, y from −1 to 1; y negative is up
      knob.style.left = 50 + x * 35 + '%'; knob.style.top = 50 + y * 35 + '%';
      var bend = Math.round(8192 + x * (x > 0 ? 8191 : 8192)), mod = Math.round(Math.abs(y) * 127);
      if (bend !== st.pBend) { st.pBend = bend; message([0xe0 | st.pch, bend & 0x7f, bend >> 7], 'pretend'); }
      if (mod !== st.pMod) { st.pMod = mod; message([0xb0 | st.pch, 1, mod], 'pretend'); }
      stick.setAttribute('aria-valuetext', 'bend ' + Math.round(x * 100) + '%, vibrato ' + Math.round(Math.abs(y) * 100) + '%');
    }
    function at(e) { var r = stick.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 2 - 1, y = (e.clientY - r.top) / r.height * 2 - 1, d = Math.hypot(x, y); if (d > 1) { x /= d; y /= d; } move(x, y); }
    stick.addEventListener('pointerdown', function (e) { wake(); try { stick.setPointerCapture(e.pointerId); } catch (x) { /* synthetic events */ } stick.dataset.drag = '1'; at(e); });
    stick.addEventListener('pointermove', function (e) { if (stick.dataset.drag) at(e); });
    var home = function () { delete stick.dataset.drag; move(0, 0); };
    stick.addEventListener('pointerup', home); stick.addEventListener('pointercancel', home);
    var kx = 0, ky = 0;
    stick.addEventListener('keydown', function (e) {
      var k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!k) return;
      e.preventDefault(); wake(); kx = Math.max(-1, Math.min(1, kx + k[0] * 0.25)); ky = Math.max(-1, Math.min(1, ky + k[1] * 0.25)); move(kx, ky);
    });
    stick.addEventListener('blur', function () { kx = ky = 0; if (st.pBend !== undefined && (st.pBend !== 8192 || st.pMod)) move(0, 0); });
    sb.appendChild(stick);
    var side = h('div', '');
    var sharp = h('button', 'mdsharp', 'Stick press'); sharp.type = 'button';
    sharp.title = 'Press the stick (' + p.stick.press + '): hold it, then a button plays one note higher (a sharp)';
    var sdown = function (e) { if (e) e.preventDefault(); st.sharp = true; sharp.classList.add('down'); };
    ui.move = move; ui.sharp = sharp;
    var sup = function () { st.sharp = false; sharp.classList.remove('down'); };
    sharp.addEventListener('pointerdown', function (e) { try { sharp.setPointerCapture(e.pointerId); } catch (x) { /* synthetic events */ } sdown(e); });
    sharp.addEventListener('pointerup', sup); sharp.addEventListener('pointercancel', sup);
    var sw = h('div', 'mdbtns'); sw.appendChild(sharp); side.appendChild(sw);
    side.appendChild(h('p', 'mdhint', 'Stick: X on ' + p.stick.x + ' bends the pitch, Y on ' + p.stick.y + ' adds vibrato. Hold the stick press for a sharp.' + (p.keyboard ? (p.cols ? ' Computer keys ' + p.keyboard.toUpperCase().match(/.{1,4}/g).join(' / ') + ' play the rows.' : ' Keys ' + p.keyboard.toUpperCase().split('').join(' ') + ' play the buttons.') : '')));
    sb.appendChild(side); box.appendChild(sb);
    if (spec.chooseChannel) {
      var cl = h('label', 'mdhint', 'Sends on channel '), sel = h('select', '');
      for (var c = 1; c <= 16; c++) { var o = h('option', '', String(c)); o.value = c - 1; if (c - 1 === st.pch) o.selected = true; sel.appendChild(o); }
      sel.addEventListener('change', function () { st.pch = Number(sel.value); });
      cl.appendChild(sel); box.appendChild(cl); ui.sel = sel;
    }
    if (spec.demo.length) box.appendChild(demoRow());
    return box;
  }

  /** Demo moves for clips: the recorder can click but not drag, hold or choose from a menu. */
  function demoRow() {
    var row = h('div', 'mdbtns mddemo'); row.setAttribute('aria-label', 'Demo moves');
    function add(label, f) { var b = h('button', '', label); b.type = 'button'; b.addEventListener('click', function () { wake(); f(b); }); row.appendChild(b); }
    function sweep(fx, fy) {
      if (st.sweeping) return; st.sweeping = true;
      var t0 = performance.now(), T = 2600;
      (function step() {
        if (!st || !st.sweeping) return;
        var t = Math.min(1, (performance.now() - t0) / T), a = Math.sin(Math.PI * t);
        ui.move(fx * a, fy * a);
        if (t < 1) requestAnimationFrame(step); else { ui.move(0, 0); st.sweeping = false; }
      })();
    }
    if (spec.demo.indexOf('stick') >= 0) {
      add('Move the stick sideways', function () { sweep(1, 0); });
      add('Move the stick up and down', function () { sweep(0, -1); });
    }
    if (spec.demo.indexOf('lever') >= 0) {
      add('Hold the lever', function (b) {
        st.sharp = !st.sharp; ui.sharp.classList.toggle('down', st.sharp);
        b.textContent = st.sharp ? 'Let go of the lever' : 'Hold the lever';
      });
    }
    if (spec.demo.indexOf('channel') >= 0) {
      [10, 1].forEach(function (c) { add('Channel ' + c, function () { st.pch = c - 1; if (ui.sel) ui.sel.value = String(c - 1); }); });
    }
    return row;
  }

  function paint() {
    style();
    var panel = B.el('gpanel'); ui.pbtn = [];
    // The simulator's panel (simPanel) stays put: replacing it would restart the pretend Pico.
    Array.prototype.slice.call(panel.children).forEach(function (c) { if (c !== ui.simBox) c.remove(); });
    var wrap = h('div', 'mdwrap'), bar = h('div', 'mdbar');
    var on = !!midi.access;
    var cb = h('button', on ? '' : 'go', on ? (midi.names.length ? 'Listening to: ' + midi.names.join(', ') : 'Connected: plug in an instrument') : 'Connect an instrument');
    cb.type = 'button'; cb.disabled = on; cb.addEventListener('click', connect); bar.appendChild(cb);
    if (spec.has('record')) {
      var rb = h('button', 'rec' + (st.recording ? ' on' : ''), st.recording ? 'Stop recording' : 'Record'); rb.type = 'button';
      rb.disabled = st.playing; rb.addEventListener('click', function () { if (st.recording) stopRec(); else startRec(); }); bar.appendChild(rb);
      var pb = h('button', '', st.playing ? 'Stop playing' : 'Play back'); pb.type = 'button';
      pb.disabled = st.recording || !st.rec.length; pb.addEventListener('click', function () { if (st.playing) stopPlay(); else play(); }); bar.appendChild(pb);
      var db = h('button', '', 'Download MIDI'); db.type = 'button'; db.disabled = st.recording || !st.rec.length;
      db.title = 'A .mid file: opens in GarageBand, MuseScore, BandLab and other music apps';
      db.addEventListener('click', function () { download(new Blob([midiFile(st.rec)], { type: 'audio/midi' }), 'my-instrument.mid'); }); bar.appendChild(db);
      if (spec.has('sound')) {
        var ab = h('button', '', 'Download sound'); ab.type = 'button'; ab.disabled = st.recording || !st.blob;
        ab.title = 'The sound, as a .webm file (opens in a browser, Audacity and most music apps)';
        ab.addEventListener('click', function () { download(st.blob, 'my-instrument.webm'); }); bar.appendChild(ab);
      }
    }
    wrap.appendChild(bar);
    if (st.msg) wrap.appendChild(h('p', 'mdmsg', st.msg));
    else if (!on && !spec.has('pretend') && !spec.sim) wrap.appendChild(h('p', 'mdmsg', 'Plug in your instrument (a Pico with your code on it), then Connect. Chrome or Edge only.'));
    if (spec.has('pretend')) wrap.appendChild(pretendPanel());
    var kb = h('div', ''); kb.id = 'mdkb'; kb.appendChild(keyboard()); wrap.appendChild(kb);
    var mt = h('div', ''); mt.id = 'mdmt'; mt.appendChild(meters()); wrap.appendChild(mt);
    var lg = h('div', ''); lg.id = 'mdlg'; lg.appendChild(logList()); wrap.appendChild(lg);
    if (spec.sim) wrap.classList.add('mdsimon');
    panel.appendChild(wrap);
  }

  // ---- Run your code here: the Pico simulator (playground-picosim) in an iframe, its MIDI posted to this board ----
  function simPanel() {
    var panel = B.el('gpanel');
    if (ui.simBox) { ui.simBox.remove(); ui.simBox = null; }
    if (!spec.sim) { panel.classList.remove('mdsimpanel'); return; }
    panel.classList.add('mdsimpanel');
    var slug = B.id.replace(/\/[^/]*$/, '');
    var q = new URLSearchParams({ embed: '1', sound: 'off', parts: spec.sim, key: B.id });
    if (spec.simcode) {
      var sc = spec.simcode.split(':'), from = sc.length > 1 ? slug.replace(/[^/]*$/, sc[0]) : slug;
      q.set('starter', from + '/pico/' + sc[sc.length - 1] + '.py');
    }
    spec.simwith.forEach(function (x) { q.append('with', slug + '/pico/' + x + '.py'); });
    var box = h('div', 'mdsim'), head = h('div', 'mdsimhead');
    head.appendChild(h('b', '', 'Run your code here'));
    head.appendChild(h('span', '', 'A pretend Pico running your CircuitPython. Press Run, then play: its notes arrive on the board below.'));
    var f = document.createElement('iframe');
    f.title = 'Pico simulator: your code.py on a pretend Pico';
    f.src = '../_playground-picosim/index.html?' + q.toString();
    f.setAttribute('allow', 'autoplay');
    box.appendChild(head); box.appendChild(f);
    panel.insertBefore(box, panel.firstChild);
    ui.simBox = box; ui.simFrame = f;
  }
  window.addEventListener('message', function (e) {
    var m = e.data;
    if (!m || m.wp !== 'midi' || !ui.simFrame || e.source !== ui.simFrame.contentWindow || !Array.isArray(m.bytes)) return;
    wake();
    if (midi.handler) midi.handler(m.bytes, 'sim');
  });
  /** Messages can arrive hundreds of times a second: redraw the live parts once a frame. */
  function later() {
    if (queued) return; queued = true;
    requestAnimationFrame(function () {
      queued = false; if (!st) return;
      [['mdkb', keyboard], ['mdmt', meters], ['mdlg', logList]].forEach(function (p) { var e = B.el(p[0]); if (e) e.replaceChildren(p[1]()); });
      report();
    });
  }

  function report() {
    var v = {
      connected: midi.access ? 1 : 0, n_inputs: midi.names.length, n_msgs: st.n, n_device: st.nDevice, n_pretend: st.nPretend, n_sim: st.nSim, n_instrument: st.nDevice + st.nSim,
      n_on: st.on, n_off: st.off, n_notes: Object.keys(st.played).length, held: Object.keys(st.held).length,
      n_bend: st.nBend, bend: Math.round(st.bend * 100) / 100, max_bend: Math.round(st.maxBend * 100) / 100, min_bend: Math.round(st.minBend * 100) / 100,
      n_cc: st.nCc, n_expr: st.nBend + st.nCc, ch: st.ch, n_channels: Object.keys(st.chans).length,
      rec: st.recording ? 1 : 0, rec_notes: st.recNotes, rec_secs: st.recSecs, n_playback: st.nPlay, n_saved: st.saved,
    };
    if (st.on) { v.last_note = st.lastNote; v.last_vel = st.lastVel; v.low_note = st.low; v.high_note = st.high; }
    Object.keys(st.played).forEach(function (n) { v['note_' + n] = st.played[n]; });
    Object.keys(st.cc).forEach(function (c) { v['cc_' + c] = st.cc[c]; v['max_cc_' + c] = st.maxCc[c] || 0; });
    Object.keys(st.chans).forEach(function (c) { v['ch_' + c] = st.chans[c]; });
    var out = st.on ? st.on + ' notes played (' + Object.keys(st.played).length + ' different), last ' + st.lastNote + ' (' + noteName(st.lastNote) + ')' : 'No notes yet';
    if (st.nBend) out += ', pitch bend moved'; if (st.recNotes) out += ', recorded ' + st.recNotes + ' notes in ' + st.recSecs + ' s';
    B.say(midi.access || spec.has('pretend') || spec.sim || st.n ? out + '.' : 'Plug in your instrument, then Connect.', false);
    B.post({ scope: { vars: v, points: {} } }, out);
  }

  function keys(e) {
    if (!spec || B.spec !== spec || !spec.has('pretend') || !spec.profile.keyboard || e.target.closest('input, textarea, select, .mdstick')) return;
    var i = spec.profile.keyboard.indexOf(e.key.toLowerCase()); if (i < 0 || !ui.pbtn[i]) return;
    if (e.type === 'keydown') { if (!e.repeat) ui.pbtn[i].down(e); } else ui.pbtn[i].up();
  }

  B.widget('midi', {
    sections: ['gpanel'],
    label: function () { return 'A MIDI instrument: the notes and controls it sends'; },
    parse: parse,
    start: function () {
      spec = B.spec; allOff();
      if (st && st.timers) st.timers.forEach(clearTimeout);
      st = { n: 0, nDevice: 0, nPretend: 0, nSim: 0, on: 0, off: 0, played: {}, held: {}, low: 128, high: -1, lastNote: 0, lastVel: 0,
        bend: 0, nBend: 0, maxBend: 0, minBend: 0, cc: {}, maxCc: {}, nCc: 0, ch: 0, chans: {}, log: [], msg: '',
        rec: [], recording: false, recNotes: 0, recSecs: 0, nPlay: 0, saved: 0, playing: false, sharp: false, pch: 0 };
      midi.handler = message;
      if (!B.midiKeys) { B.midiKeys = true; document.addEventListener('keydown', keys); document.addEventListener('keyup', keys); }
      simPanel(); paint(); report();
    },
    redraw: function () { if (st && !st.sweeping) paint(); },
  });
})(WPB);
