// Sequencer: a grid of notes and beats, after MakeCode's music editor. Rows are the notes of a scale (lowest at the
// bottom, each labelled with its name and note number), columns are beats; click a cell to put a note on that beat.
// A piano under the grid marks the scale's keys and lights each note as it plays. Optional drum rows. Play loops the grid at the tempo, with a playhead. For basic music theory: beats and tempo,
// how a scale sits in note numbers, melody (one note a beat) and chords (several notes on one beat).
// First used by Code › The DOM and the browser console › Notes on a grid (14 Dec 2026).
//   widget: sequencer
//   beats: 8               columns, 4 to 16 (default 8); every 4th beat is marked
//   tempo: 100             beats a minute, 40 to 200 (default 100)
//   scale: major           major | minor | pentatonic (default major)
//   root: 60               the bottom note's number (default 60, middle C)
//   rows: 8                how many notes, counted up the scale from the root (2 to 15; default 8, an octave of major)
//   drums: on              kick, snare and hi-hat rows under the notes
//   tools: tempo scale key controls switched on: tempo (a slider), scale (a menu), key (a menu of the 12 notes the scale
//                          starts on, in root's octave: a key change moves every row by the same number) (default all
//                          three; tools: none for none)
//   notes: 0:0 1:2 2:4     cells on at the start, as beat:row (counting from 0, row 0 the bottom note)
//   beatsdrum: 0:kick 2:snare   drum hits on at the start, as beat:kick|snare|hat
//   lock: on               the grid can be played but not changed (a pattern to read)
// state: { scope: { vars } } (names have an underscore, as conditions need): tempo_bpm, n_beats, n_notes (note cells
//   on), n_drums (drum cells on), n_kick, n_snare, n_hat, melody_beats (beats with at least one note), max_chord (most
//   notes on one beat), low_row and high_row (lowest and highest rows used, -1 when none), is_minor (1 when the scale is
//   minor), is_pentatonic, key_root (the bottom row's note number, after any key change), n_plays (times Play was pressed), n_loops (times the grid played to the end), secs_beat
//   (seconds per beat, 2 places).
// Checks: "n_plays >= 1 and n_notes >= 6", "melody_beats >= 8", "max_chord >= 3", "tempo_bpm >= 140 and n_loops >= 1",
//   "n_kick >= 2 and n_snare >= 2", "is_minor = 1 and n_plays >= 1".
// Styles are added by this file (not style.css), so other board clips keep their hash.
(function (B) {
  'use strict';
  var SCALES = { major: [0, 2, 4, 5, 7, 9, 11], minor: [0, 2, 3, 5, 7, 8, 10], pentatonic: [0, 2, 4, 7, 9] };
  var NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  var DRUMS = ['hat', 'snare', 'kick'];   // top to bottom under the notes
  var DRUM_LABEL = { kick: 'Kick drum', snare: 'Snare', hat: 'Hi-hat' };
  var spec = null, st = null, ui = {}, audio = null, timer = null;
  var noteName = function (n) { return NAMES[n % 12] + (Math.floor(n / 12) - 1); };

  function styles() {
    if (document.getElementById('sq-style')) return;
    var s = document.createElement('style'); s.id = 'sq-style';
    s.textContent = '.sqwrap{height:100%;overflow:auto;padding:8px}' +
      '.sqgrid{display:grid;gap:3px;min-width:min-content}' +
      '.sqlab{font:600 13px/1.1 system-ui,sans-serif;color:var(--muted);display:flex;align-items:center;justify-content:flex-end;padding-right:6px;white-space:nowrap}' +
      '.sqlab b{color:var(--ink);margin-right:5px}' +
      '.sqhead{font:600 12px/1 system-ui,sans-serif;color:var(--muted);text-align:center;padding:2px 0}' +
      '.sqhead.sqbar{color:var(--ink)}' +
      '.sqcell{min-width:30px;height:30px;border:1px solid var(--line);border-radius:6px;background:var(--bg);cursor:pointer;padding:0}' +
      '.sqcell.sqbar{border-left:2px solid var(--muted)}' +
      '.sqcell.sqdrum{border-style:dashed}' +
      '.sqcell[aria-pressed=true]{background:var(--accent);border-color:var(--accent)}' +
      '.sqcell.sqdrum[aria-pressed=true]{background:var(--left);border-color:var(--left)}' +
      '.sqcell.sqnow{box-shadow:0 0 0 3px var(--ok) inset}' +
      '.sqcell[aria-pressed=true].sqnow{filter:brightness(1.25)}' +
      '.sqcell:focus-visible{outline:3px solid var(--accent);outline-offset:1px}' +
      '.sqgap{grid-column:1/-1;height:6px}' +
      '.sqbar2{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;font-size:15px}' +
      '.sqbar2 button{font:600 14px/1 system-ui,sans-serif;padding:8px 14px;border-radius:8px;border:1px solid transparent;background:var(--accent);color:#fff;cursor:pointer}' +
      '.sqbar2 button.quiet{background:var(--card);color:var(--ink);border-color:var(--line)}' +
      '.sqbar2 input[type=range]{accent-color:var(--accent);width:150px}' +
      '.sqbar2 select{font:inherit;padding:5px 6px;border-radius:8px;border:1px solid var(--line);background:var(--card);color:var(--ink)}' +
      '.sqbar2 label{display:flex;align-items:center;gap:6px}' +
      '.sqnote{margin:2px 0 0;color:var(--muted);font:14px system-ui,sans-serif}' +
      '.sqpiano{position:relative;display:flex;height:74px;margin-top:12px;min-width:min-content;user-select:none}' +
      '.sqw{flex:1 0 26px;position:relative;border:1px solid var(--line);border-radius:0 0 5px 5px;background:#fff;cursor:pointer;padding:0;display:flex;align-items:flex-end;justify-content:center;font:600 10px/1.1 system-ui,sans-serif;color:#5d6675;padding-bottom:3px}' +
      '.sqb{position:absolute;top:0;height:46px;border-radius:0 0 4px 4px;background:#2b2433;border:1px solid #2b2433;cursor:pointer;padding:0;z-index:1}' +
      '.sqw.sqin{box-shadow:inset 0 -6px 0 var(--accent)}' +
      '.sqb.sqin{box-shadow:inset 0 -9px 0 var(--accent)}' +
      '.sqw.sqlit,.sqb.sqlit{background:var(--accent)}' +
      '.sqw.sqlit{color:#fff}' +
      '.sqw:focus-visible,.sqb:focus-visible{outline:3px solid var(--accent);outline-offset:1px}' +
      '.sqkey{margin:4px 0 0;color:var(--muted);font:13px system-ui,sans-serif}' +
      '@media (prefers-color-scheme: dark){.sqbar2 button:not(.quiet){color:#14181f}}';
    document.head.appendChild(s);
  }

  function parse(s) {
    s.nb = s.beats === undefined ? 8 : Number(s.beats);
    if (!(s.nb >= 4 && s.nb <= 16 && s.nb === Math.round(s.nb))) throw new Error('beats: a whole number from 4 to 16.');
    s.t0 = s.tempo === undefined ? 100 : Number(s.tempo);
    if (!(s.t0 >= 40 && s.t0 <= 200)) throw new Error('tempo: beats a minute, from 40 to 200.');
    s.sc = (s.scale || 'major').toLowerCase();
    if (!SCALES[s.sc]) throw new Error('scale: major, minor or pentatonic.');
    s.rt = s.root === undefined ? 60 : Number(s.root);
    if (!(s.rt >= 36 && s.rt <= 84 && s.rt === Math.round(s.rt))) throw new Error('root: a note number from 36 to 84 (60 is middle C).');
    s.nr = s.rows === undefined ? 8 : Number(s.rows);
    if (!(s.nr >= 2 && s.nr <= 15 && s.nr === Math.round(s.nr))) throw new Error('rows: a whole number from 2 to 15.');
    s.hasDrums = /^on$/i.test(s.drums || '');
    s.lock = /^on$/i.test(s.lock || '');
    var tools = (s.tools === undefined ? 'tempo scale key' : s.tools).toLowerCase().split(/[\s,]+/).filter(Boolean);
    tools.forEach(function (t) { if (['tempo', 'scale', 'key', 'none'].indexOf(t) < 0) throw new Error('tools: tempo, scale, key or none (got "' + t + '").'); });
    s.tTempo = tools.indexOf('tempo') >= 0; s.tScale = tools.indexOf('scale') >= 0; s.tKey = tools.indexOf('key') >= 0;
    s.cells0 = {};
    (s.notes || '').split(/[\s,]+/).filter(Boolean).forEach(function (p) {
      var m = /^(\d+):(\d+)$/.exec(p);
      if (!m || Number(m[1]) >= s.nb || Number(m[2]) >= s.nr) throw new Error('notes: beat:row pairs counting from 0, such as 0:0 1:2 (got "' + p + '").');
      s.cells0[m[1] + ':' + m[2]] = true;
    });
    s.drums0 = {};
    (s.beatsdrum || '').split(/[\s,]+/).filter(Boolean).forEach(function (p) {
      var m = /^(\d+):(kick|snare|hat)$/i.exec(p);
      if (!m || Number(m[1]) >= s.nb) throw new Error('beatsdrum: beat:kick, beat:snare or beat:hat, counting from 0 (got "' + p + '").');
      if (!s.hasDrums) throw new Error('beatsdrum: needs drums: on.');
      s.drums0[m[1] + ':' + m[2].toLowerCase()] = true;
    });
  }

  function rowNote(r) {
    var steps = SCALES[st.scale], k = steps.length;
    return st.root + 12 * Math.floor(r / k) + steps[r % k];
  }

  // ---- Sound: a soft synth for notes, and drums made from a falling sine (kick) and filtered noise (snare, hat). ----
  function sound() {
    if (audio || !(window.AudioContext || window.webkitAudioContext)) return audio;
    var ctx = new (window.AudioContext || window.webkitAudioContext)();
    var master = ctx.createGain(); master.gain.value = 0.3; master.connect(ctx.destination);
    var len = ctx.sampleRate * 0.5, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    audio = { ctx: ctx, master: master, noise: buf };
    return audio;
  }
  function wake() { var a = sound(); if (a && a.ctx.state === 'suspended') a.ctx.resume(); return a; }
  function playNote(n, t, len) {
    var a = audio; if (!a) return;
    var o = a.ctx.createOscillator(), g = a.ctx.createGain();
    o.type = 'triangle'; o.frequency.value = 440 * Math.pow(2, (n - 69) / 12);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.5, t + 0.01); g.gain.linearRampToValueAtTime(0, t + len);
    o.connect(g); g.connect(a.master); o.start(t); o.stop(t + len + 0.02);
  }
  function playDrum(kind, t) {
    var a = audio; if (!a) return;
    var g = a.ctx.createGain(); g.connect(a.master);
    if (kind === 'kick') {
      var o = a.ctx.createOscillator(); o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(45, t + 0.15);
      g.gain.setValueAtTime(0.9, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
      o.connect(g); o.start(t); o.stop(t + 0.27); return;
    }
    var src = a.ctx.createBufferSource(); src.buffer = a.noise;
    var f = a.ctx.createBiquadFilter(); f.type = kind === 'hat' ? 'highpass' : 'bandpass'; f.frequency.value = kind === 'hat' ? 7000 : 1800;
    var len = kind === 'hat' ? 0.05 : 0.15;
    g.gain.setValueAtTime(kind === 'hat' ? 0.35 : 0.6, t); g.gain.exponentialRampToValueAtTime(0.001, t + len);
    src.connect(f); f.connect(g); src.start(t); src.stop(t + len + 0.02);
  }
  function playBeat(b, t) {
    var len = Math.min(0.5, 60 / st.tempo * 0.9);
    for (var r = 0; r < spec.nr; r++) if (st.cells[b + ':' + r]) playNote(rowNote(r), t, len);
    if (spec.hasDrums) DRUMS.forEach(function (k) { if (st.drums[b + ':' + k]) playDrum(k, t); });
  }

  // Play: a look-ahead timer schedules each beat on the audio clock, so the beat stays steady.
  function play() {
    var a = wake(); if (!a) { note('This browser cannot play sound.'); return; }
    stop(true);
    st.playing = true; st.plays++; st.beat = 0; st.next = a.ctx.currentTime + 0.05; B.moved = true;
    timer = setInterval(tick, 25); tick(); paintBar(); report();
  }
  function tick() {
    var a = audio; if (!a || !st.playing) return;
    while (st.next < a.ctx.currentTime + 0.1) {
      var b = st.beat, t = st.next;
      playBeat(b, t);
      setTimeout(function () { if (st.playing) head(b); }, Math.max(0, (t - a.ctx.currentTime) * 1000));
      st.next += 60 / st.tempo;
      st.beat = (b + 1) % spec.nb;
      if (st.beat === 0) { st.loops++; setTimeout(report, Math.max(0, (st.next - a.ctx.currentTime) * 1000)); }
    }
  }
  function stop(quiet) {
    if (timer) clearInterval(timer); timer = null;
    if (st) { st.playing = false; head(-1); }
    if (!quiet) { paintBar(); report(); }
  }
  function head(b) {
    if (!ui.cells) return;
    ui.cells.forEach(function (c) { c.classList.toggle('sqnow', Number(c.dataset.beat) === b); });
    var on = [];
    if (b >= 0) for (var r = 0; r < spec.nr; r++) if (st.cells[b + ':' + r]) on.push(rowNote(r));
    light(on);
  }

  function draw() {
    styles();
    var el = B.el('board'); el.replaceChildren();
    var wrap = document.createElement('div'); wrap.className = 'sqwrap';
    var grid = document.createElement('div'); grid.className = 'sqgrid';
    grid.style.gridTemplateColumns = 'max-content repeat(' + spec.nb + ', minmax(30px, 1fr))';
    grid.setAttribute('role', 'group'); grid.setAttribute('aria-label', 'Notes and beats: rows are notes, columns are beats');
    ui.cells = [];
    // Header: beat numbers, every 4th marked as the start of a bar.
    grid.appendChild(document.createElement('div'));
    for (var b = 0; b < spec.nb; b++) {
      var h = document.createElement('div'); h.className = 'sqhead' + (b % 4 === 0 ? ' sqbar' : ''); h.textContent = b + 1; grid.appendChild(h);
    }
    function cell(key, label, drum, b) {
      var c = document.createElement('button'); c.type = 'button';
      c.className = 'sqcell' + (b % 4 === 0 && b > 0 ? ' sqbar' : '') + (drum ? ' sqdrum' : '');
      c.dataset.key = key; c.dataset.beat = b;
      c.setAttribute('aria-label', label + ', beat ' + (b + 1));
      if (spec.lock) c.disabled = true;
      c.addEventListener('click', function () {
        var map = drum ? st.drums : st.cells, k = c.dataset.key;
        if (map[k]) delete map[k]; else {
          map[k] = true;
          var a = wake(); if (a && !st.playing) { if (drum) playDrum(k.split(':')[1], a.ctx.currentTime); else { var pn = rowNote(Number(k.split(':')[1])); playNote(pn, a.ctx.currentTime, 0.3); light([pn]); setTimeout(function () { if (!st.playing) light([]); }, 300); } }
        }
        B.moved = true; paintCells(); report();
      });
      ui.cells.push(c); return c;
    }
    for (var r = spec.nr - 1; r >= 0; r--) {
      var lab = document.createElement('div'); lab.className = 'sqlab'; lab.dataset.row = r; grid.appendChild(lab);
      for (b = 0; b < spec.nb; b++) grid.appendChild(cell(b + ':' + r, 'Row ' + (r + 1), false, b));
    }
    if (spec.hasDrums) {
      var gap = document.createElement('div'); gap.className = 'sqgap'; grid.appendChild(gap);
      DRUMS.forEach(function (k) {
        var l = document.createElement('div'); l.className = 'sqlab'; l.innerHTML = '<b>' + DRUM_LABEL[k] + '</b>'; grid.appendChild(l);
        for (var b2 = 0; b2 < spec.nb; b2++) grid.appendChild(cell(b2 + ':' + k, DRUM_LABEL[k], true, b2));
      });
    }
    ui.piano = document.createElement('div'); ui.piano.className = 'sqpiano'; ui.piano.setAttribute('role', 'group');
    ui.pianoNote = document.createElement('p'); ui.pianoNote.className = 'sqkey';
    wrap.append(grid, ui.piano, ui.pianoNote); el.appendChild(wrap);
    ui.grid = grid;
    labels(); paintCells();
  }
  // The piano under the grid: every key from the bottom row's note to the top row's, black keys included, so the keys a
  // scale skips can be seen. Keys in the scale have an orange edge; a key lights while it plays. Clicking a key plays it.
  function piano() {
    var lo = rowNote(0), hi = rowNote(spec.nr - 1), inScale = {};
    for (var r = 0; r < spec.nr; r++) inScale[rowNote(r)] = true;
    if (NAMES[lo % 12].length > 1) lo--;                // start and end on white keys
    if (NAMES[hi % 12].length > 1) hi++;
    var whites = [], blacks = [];
    for (var n = lo; n <= hi; n++) (NAMES[n % 12].length > 1 ? blacks : whites).push(n);
    ui.piano.replaceChildren(); ui.keys = {};
    ui.piano.setAttribute('aria-label', 'Piano keys ' + noteName(lo) + ' to ' + noteName(hi) + '; the keys in the scale are marked');
    var w = 100 / whites.length;
    function key(n, black) {
      var k = document.createElement('button'); k.type = 'button'; k.className = (black ? 'sqb' : 'sqw') + (inScale[n] ? ' sqin' : '');
      k.setAttribute('aria-label', noteName(n) + ', note ' + n + (inScale[n] ? ', in the scale' : ', not in the scale'));
      if (!black && n % 12 === 0) k.textContent = noteName(n) + ' ' + n;
      k.addEventListener('click', function () { var a = wake(); if (a) playNote(n, a.ctx.currentTime, 0.3); light([n]); setTimeout(function () { light([]); }, 300); });
      ui.keys[n] = k; return k;
    }
    whites.forEach(function (n) { ui.piano.appendChild(key(n, false)); });
    blacks.forEach(function (n) {
      var before = whites.filter(function (x) { return x < n; }).length;   // white keys to its left
      var k = key(n, true); k.style.left = 'calc(' + (before * w) + '% - ' + (w * 0.3) + '%)'; k.style.width = (w * 0.6) + '%';
      ui.piano.appendChild(k);
    });
    var skipped = 0; for (var m = rowNote(0); m <= rowNote(spec.nr - 1); m++) if (!inScale[m]) skipped++;
    ui.pianoNote.textContent = 'The ' + NAMES[st.root % 12] + ' ' + st.scale + ' scale uses the marked keys. Every key is one note number (a semitone), black keys too' + (skipped ? '; this scale skips ' + skipped + ' of them.' : '.');
  }
  function light(notes) {
    if (!ui.keys) return;
    Object.keys(ui.keys).forEach(function (n) { ui.keys[n].classList.toggle('sqlit', notes.indexOf(Number(n)) >= 0); });
  }
  function labels() {
    piano();
    ui.grid.querySelectorAll('.sqlab[data-row]').forEach(function (l) {
      var n = rowNote(Number(l.dataset.row)); l.innerHTML = '<b>' + noteName(n) + '</b>' + n;
    });
    ui.cells.forEach(function (c) {
      var k = c.dataset.key.split(':');
      if (!c.classList.contains('sqdrum')) c.setAttribute('aria-label', noteName(rowNote(Number(k[1]))) + ' (note ' + rowNote(Number(k[1])) + '), beat ' + (Number(k[0]) + 1));
    });
  }
  function paintCells() {
    ui.cells.forEach(function (c) { var on = !!(c.classList.contains('sqdrum') ? st.drums : st.cells)[c.dataset.key]; c.setAttribute('aria-pressed', String(on)); });
  }

  function paintPanel() {
    var panel = B.el('gpanel'); panel.replaceChildren();
    var bar = document.createElement('div'); bar.className = 'sqbar2';
    ui.play = document.createElement('button'); ui.play.type = 'button';
    ui.play.addEventListener('click', function () { if (st.playing) stop(); else play(); });
    bar.appendChild(ui.play);
    if (spec.tTempo) {
      var tl = document.createElement('label'); tl.textContent = 'Tempo';
      var tr = document.createElement('input'); tr.type = 'range'; tr.min = 40; tr.max = 200; tr.step = 1; tr.value = st.tempo; tr.setAttribute('aria-label', 'Tempo in beats a minute');
      ui.tempo = document.createElement('span');
      tr.addEventListener('input', function () { st.tempo = Number(tr.value); B.moved = true; paintBar(); report(); });
      tl.append(tr, ui.tempo); bar.appendChild(tl);
    }
    if (spec.tScale) {
      var sl = document.createElement('label'); sl.textContent = 'Scale';
      var sel = document.createElement('select'); sel.setAttribute('aria-label', 'Scale');
      ['major', 'minor', 'pentatonic'].forEach(function (k) { var o = document.createElement('option'); o.value = k; o.textContent = k; sel.appendChild(o); });
      sel.value = st.scale;
      sel.addEventListener('change', function () { st.scale = sel.value; B.moved = true; labels(); report(); });
      sl.appendChild(sel); bar.appendChild(sl);
    }
    if (spec.tKey) {
      var kl = document.createElement('label'); kl.textContent = 'Key';
      var ks = document.createElement('select'); ks.setAttribute('aria-label', 'Key: the note the scale starts on');
      var base = spec.rt - (spec.rt % 12);
      for (var i = 0; i < 12; i++) { var o = document.createElement('option'); o.value = base + i; o.textContent = NAMES[i]; ks.appendChild(o); }
      ks.value = st.root;
      ks.addEventListener('change', function () { st.root = Number(ks.value); B.moved = true; labels(); report(); });
      kl.appendChild(ks); bar.appendChild(kl);
    }
    if (!spec.lock) {
      var clr = document.createElement('button'); clr.type = 'button'; clr.className = 'quiet'; clr.textContent = 'Clear';
      clr.addEventListener('click', function () { st.cells = {}; st.drums = {}; B.moved = true; paintCells(); report(); });
      bar.appendChild(clr);
    }
    var again = document.createElement('button'); again.type = 'button'; again.className = 'quiet'; again.textContent = 'Start again';
    again.addEventListener('click', function () { stop(true); B.restart(); });
    bar.appendChild(again);
    ui.note = document.createElement('p'); ui.note.className = 'sqnote'; ui.note.setAttribute('aria-live', 'polite');
    panel.append(bar, ui.note);
    paintBar();
  }
  function paintBar() {
    if (ui.play) ui.play.textContent = st.playing ? 'Stop' : 'Play';
    if (ui.tempo) ui.tempo.textContent = st.tempo + ' beats a minute';
    if (ui.note) ui.note.textContent = 'Each column is one beat. At ' + st.tempo + ' beats a minute, a beat lasts ' + B.fmt(Math.round(6000 / st.tempo) / 100) + (st.tempo === 60 ? ' second' : ' seconds') + '; every 4 beats is a bar.';
  }
  function note(t) { if (ui.note) ui.note.textContent = t; }

  function report() {
    var nNotes = 0, beatsWith = {}, perBeat = {}, low = -1, high = -1;
    Object.keys(st.cells).forEach(function (k) {
      var p = k.split(':'), b = Number(p[0]), r = Number(p[1]);
      nNotes++; beatsWith[b] = true; perBeat[b] = (perBeat[b] || 0) + 1;
      if (low < 0 || r < low) low = r; if (r > high) high = r;
    });
    var drumCount = { kick: 0, snare: 0, hat: 0 };
    Object.keys(st.drums).forEach(function (k) { drumCount[k.split(':')[1]]++; });
    var maxChord = Object.keys(perBeat).reduce(function (m, b) { return Math.max(m, perBeat[b]); }, 0);
    var v = {
      tempo_bpm: st.tempo, n_beats: spec.nb, n_notes: nNotes, n_drums: drumCount.kick + drumCount.snare + drumCount.hat,
      n_kick: drumCount.kick, n_snare: drumCount.snare, n_hat: drumCount.hat,
      melody_beats: Object.keys(beatsWith).length, max_chord: maxChord, low_row: low, high_row: high,
      key_root: st.root, is_minor: st.scale === 'minor' ? 1 : 0, is_pentatonic: st.scale === 'pentatonic' ? 1 : 0,
      n_plays: st.plays, n_loops: st.loops, secs_beat: Math.round(6000 / st.tempo) / 100,
    };
    var out = nNotes + (nNotes === 1 ? ' note' : ' notes') + ' on ' + v.melody_beats + ' of ' + spec.nb + ' beats' +
      (maxChord > 1 ? ', up to ' + maxChord + ' at once' : '') + (v.n_drums ? ', ' + v.n_drums + ' drum hits' : '') +
      ', ' + NAMES[st.root % 12] + ' ' + st.scale + ', ' + st.tempo + ' beats a minute' + (st.playing ? ' (playing)' : '');
    B.say(out + '.', false);
    B.save({ cells: st.cells, drums: st.drums, tempo: st.tempo, scale: st.scale, root: st.root });
    B.post({ scope: { vars: v, points: {} } }, out);
  }

  B.widget('sequencer', {
    sections: ['board', 'gpanel'],
    label: function () { return 'A grid of notes and beats: click a cell to put a note on that beat, then Play'; },
    parse: parse,
    start: function (fresh) {
      if (st) stop(true);
      spec = B.spec;
      var sv = fresh ? null : B.saved();
      st = { cells: Object.assign({}, spec.cells0), drums: Object.assign({}, spec.drums0), tempo: spec.t0, scale: spec.sc, root: spec.rt, plays: 0, loops: 0, playing: false, beat: 0, next: 0 };
      if (sv) {
        if (sv.cells && !spec.lock) st.cells = sv.cells;
        if (sv.drums && !spec.lock) st.drums = sv.drums;
        if (sv.tempo >= 40 && sv.tempo <= 200) st.tempo = sv.tempo;
        if (SCALES[sv.scale]) st.scale = sv.scale;
        if (sv.root >= spec.rt - (spec.rt % 12) && sv.root < spec.rt - (spec.rt % 12) + 12) st.root = sv.root;
      }
      ui = {};
      paintPanel(); draw(); report();
    },
    redraw: function () { if (st) { draw(); } },
  });
})(WPB);
