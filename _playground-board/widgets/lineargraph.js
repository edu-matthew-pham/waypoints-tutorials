// Shared linear graph pilot. Keep the imported web component unchanged; this is the Tutorials adapter.
// widget: lineargraph; slope: -1 (range -5 to 5); intercept: -2. Checks see m and c.
(function (B) {
  'use strict';
  var active = null, modulePromise = null;
  function loadComponent() {
    if (!modulePromise) {
      var url = new URL('shared/linear-graph.js', location.href);
      if (B.q.get('v')) url.searchParams.set('v', B.q.get('v'));
      modulePromise = import(url.href).then(function (mod) { mod.registerLinearGraph(JXG); }).catch(function (err) { modulePromise = null; throw err; });
    }
    return modulePromise;
  }
  function stop() {
    if (active) active.remove();
    active = null;
    B.el('board').setAttribute('role', 'img');
  }
  B.widget('lineargraph', {
    sections: ['board'],
    label: function () { return 'Explore a straight line'; },
    parse: function (spec) {
      spec.m = Number(spec.slope == null ? 1 : spec.slope);
      spec.c = Number(spec.intercept == null ? 1 : spec.intercept);
      if (!Number.isFinite(spec.m) || Math.abs(spec.m) > 5 || !Number.isFinite(spec.c) || Math.abs(spec.c) > 5) throw new Error('Slope and intercept must be numbers from −5 to 5.');
    },
    stop: stop,
    start: function (fresh) {
      var spec = B.spec, board = B.el('board');
      stop();
      if (B.jsxBoard) { JXG.JSXGraph.freeBoard(B.jsxBoard); B.jsxBoard = null; }
      var graph = document.createElement('wp-linear-graph');
      graph.style.cssText = 'width:100%;height:100%;min-height:240px';
      var saved = fresh ? null : B.saved();
      var m = saved && Number.isFinite(saved.m) && Math.abs(saved.m) <= 5 ? saved.m : spec.m;
      graph.setAttribute('slope', String(m)); graph.setAttribute('intercept', String(spec.c));
      active = graph;
      board.setAttribute('role', 'group'); board.replaceChildren(graph);
      function current() { return active === graph && B.spec === spec && graph.isConnected; }
      function post() {
        if (!current()) return;
        B.save({ m: m });
        B.post({ scope: { vars: { m: m, c: spec.c }, points: {} } }, 'm = ' + m + ', c = ' + spec.c);
      }
      B.moved = false;
      post();
      graph.addEventListener('slope-change', function (e) {
        if (!current() || !Number.isFinite(e.detail.slope)) return;
        m = e.detail.slope; B.moved = true; post();
      });
      loadComponent().then(function () { if (current()) B.say('Change the slope with the slider.'); }).catch(function (err) { if (current()) B.fail(err.message); });
    }
  });
})(WPB);
