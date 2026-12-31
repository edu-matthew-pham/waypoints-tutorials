// Trailheads on a subject page (tools/trail.mjs › trailheadsHtml): marks each pathway's trail picture with this
// browser's progress (wp-progress via progress.js), shows "n of m courses done", fills Continue with the course of
// the last lesson opened (else one in progress), lights a land's status line and fog (tools/lands.mjs), and follows the teacher view switch (wp-view): trails in student view, the list in teacher view.
(function () {
  var dataEl = document.getElementById('trailheads-data');
  if (!dataEl) return;
  var script = document.currentScript, root = (script && script.dataset.root) || '';
  var pws = JSON.parse(dataEl.textContent), doc = document.documentElement;

  // Student view (trails) or teacher view (list) is the site-wide teacher view switch (TV_JS in tools/lesson-view.mjs).

  var latest;
  function apply(sum) {
    latest = sum;
    var last = null; try { last = JSON.parse(localStorage.getItem('wp-last-lesson')); } catch (e) { /* ignore */ }
    var lastPath = last && last.href ? String(last.href) : '';
    var st = {}, here = null, going = null;
    pws.forEach(function (pw) {
      pw.nodes.forEach(function (n) {
        var s = { kind: n.soon ? 'soon' : 'todo', next: null };
        var p = n.path && (sum || []).filter(function (x) { return x.href === n.path + '/'; })[0];
        if (p) {
          var ls = n.unit ? p.lessons.filter(function (l) { return l.unit === n.unit; }) : p.lessons;
          n.hrefs = ls.map(function (l) { return l.href; });
          var req = ls.filter(function (l) { return l.checks && !l.optional; });
          var done = req.filter(function (l) { return l.complete; }).length;
          s.next = req.filter(function (l) { return !l.complete; })[0] || null;
          s.kind = req.length && done === req.length ? 'done' : ls.some(function (l) { return l.done; }) ? 'going' : 'todo';
          s.done = done; s.total = req.length;
        }
        st[pw.id + '|' + n.id] = s;
        var open = s.kind === 'going' || s.kind === 'todo';
        var hit = n.unit ? (n.hrefs || []).some(function (h) { return lastPath.indexOf('/' + h) >= 0; }) : lastPath.indexOf('/' + n.path + '/') >= 0;
        if (!here && n.path && open && hit) here = { pw: pw, n: n, s: s };
        if (!going && s.kind === 'going') going = { pw: pw, n: n, s: s };
      });
    });
    here = here || going;
    // Lands (tools/lands.mjs): a land you have not visited is in the fog, but only once you have been somewhere, so a
    // first visit shows every land clear. Fog is a look, never a lock: the tile opens as usual and says so in words.
    var cardsEl = document.querySelector('.wpt-cards'), fogOn = !(cardsEl && cardsEl.dataset.fog === '0');
    // The student's own "I've done this" stamps (site/trail.js, wp-stamps) count as explored on a land's tile.
    var stamps = {}; try { stamps = JSON.parse(localStorage.getItem('wp-stamps')) || {}; } catch (e) { /* storage unavailable */ }
    function stampedCourse(n) { return !!n.path && !!stamps[n.path]; }
    function stampedTopics(n) { return n.path ? Object.keys(stamps).filter(function (k) { return k.indexOf(n.path + '#') === 0; }).length : 0; }
    // Only this subject's own progress and stamps count as "been somewhere" (a Maths stamp doesn't fog Code's lands).
    var mineStamped = pws.some(function (pw) { return pw.nodes.some(function (n) { return stampedCourse(n) || stampedTopics(n) > 0; }); });
    var anywhere = mineStamped || pws.some(function (pw) { return pw.nodes.some(function (n) { var k = st[pw.id + '|' + n.id].kind; return k === 'done' || k === 'going'; }); }) || !!here;

    pws.forEach(function (pw) {
      var card = document.querySelector('.wpt-card[data-pw="' + pw.id + '"]');
      if (!card) return;
      var built = pw.nodes.filter(function (n) { return !n.soon; });
      var done = built.filter(function (n) { return st[pw.id + '|' + n.id].kind === 'done'; }).length;
      var started = built.filter(function (n) { return st[pw.id + '|' + n.id].kind === 'going'; }).length;
      pw.nodes.forEach(function (n) {
        var s = st[pw.id + '|' + n.id], dot = card.querySelector('[data-id="' + n.id + '"]');
        if (!dot) return;
        if (s.kind === 'done') dot.classList.add('done');
        if (s.kind === 'going') dot.classList.add('going');
        if (here && here.pw === pw && here.n === n) dot.classList.add('here');
        if (s.kind === 'done') [].forEach.call(card.querySelectorAll('path[data-from="' + n.id + '"]'), function (p) { p.classList.add('walked'); });
      });
      var prog = card.querySelector('.wpt-prog');
      prog.hidden = true;
      if (done || started) {
        prog.hidden = false;
        prog.textContent = done + ' of ' + built.length + (built.some(function (n) { return n.unit; }) ? ' topics done' : ' courses done') + (started ? ' · ' + started + ' in progress' : '');
      }
      if (here && here.pw === pw) card.querySelector('.wpt-go').textContent = pw.land ? 'Continue on ' + pw.land + ' →' : 'Continue the ' + pw.title + ' trail →';
      var status = card.querySelector('.wl-status');
      if (status) {
        var explored = built.filter(function (n) { return st[pw.id + '|' + n.id].kind === 'done' || stampedCourse(n); }).length;
        var topics = built.reduce(function (t, n) { return t + stampedTopics(n); }, 0);
        var visited = done || started || explored || topics || (here && here.pw === pw);
        if (explored > done || topics) {
          prog.hidden = false;
          prog.textContent = (explored > done ? explored + ' of ' + built.length + ' explored' : done + ' of ' + built.length + ' courses done') + (started ? ' · ' + started + ' in progress' : '') + (topics ? ' · ' + topics + (topics === 1 ? ' topic' : ' topics') + ' marked by you' : '');
        }
        var line = here && here.pw === pw ? 'You are here · ' + here.n.title : built.length && done === built.length ? 'Every stop done' : !visited && anywhere && fogOn ? 'Not visited yet · take a look' : '';
        status.textContent = line; status.hidden = !line;
        card.classList.toggle('wl-fog', fogOn && !visited && anywhere);
      }
    });

    var cont = document.getElementById('wpt-cont');
    if (cont && here) {
      cont.textContent = '';
      var k = document.createElement('small'); k.textContent = here.pw.land ? 'Continue · ' + here.pw.land : 'Continue on the ' + here.pw.title + ' trail';
      var b = document.createElement('b'); b.textContent = here.n.title;
      cont.append(k, b);
      if (here.s.next) { var sp = document.createElement('span'); sp.textContent = (here.s.next.order != null ? 'Lesson ' + here.s.next.order + ': ' : 'Next: ') + here.s.next.title; cont.append(sp); }
      cont.href = here.s.next ? root + here.s.next.href : root + here.n.path + '/';
      cont.hidden = false;
    }
  }
  if (window.wpProgressSummary) window.wpProgressSummary().then(apply).catch(function () { /* cards stay as built */ });
  function refreshStamps() { if (latest) apply(latest); }
  window.addEventListener('storage', function (e) { if (e.key === 'wp-stamps' || e.key === null) refreshStamps(); });
  window.addEventListener('pageshow', function (e) { if (e.persisted) refreshStamps(); });
})();
