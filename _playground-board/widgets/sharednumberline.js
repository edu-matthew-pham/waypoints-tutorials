// Small reusable number-line adapter. The established numberline board handles richer activities.
// widget: sharednumberline; range: -10, 10; snap: 1; value: 0; point A: -4. Checks see p and x(A).
(function(B) {
  'use strict';
  var active = null, modulePromise = null;
  function loadComponent() {
    if (!modulePromise) {
      var url = new URL('shared/number-line.js', location.href);
      if (B.q.get('v')) url.searchParams.set('v', B.q.get('v'));
      modulePromise = import(url.href).then(function(mod) { mod.registerNumberLine(); }).catch(function(err) { modulePromise = null; throw err; });
    }
    return modulePromise;
  }
  function stop() {
    if (active) active.remove();
    active = null;
    B.el('board').setAttribute('role', 'img');
  }
  B.widget('sharednumberline', {
    sections: ['board'], label: function() { return 'Explore the number line'; },
    parse: function(spec) {
      var range = (spec.range || '-10, 10').split(',').map(Number);
      var snap = Number(spec.snap == null ? 1 : spec.snap), value = Number(spec.value == null ? 0 : spec.value);
      if (range.length !== 2 || range.some(function(n) { return !Number.isFinite(n) || Math.abs(n) > 1000000; }) || range[0] >= range[1] || !Number.isFinite(snap) || snap <= 0 || (range[1]-range[0])/snap > 10000 || snap > range[1]-range[0] || !Number.isFinite(value) || value < range[0] || value > range[1]) throw new Error('Use a finite increasing range, a positive snap and a value inside the range.');
      spec.min = range[0]; spec.max = range[1]; spec.snap = snap; spec.initial = value;
      spec.fixed = spec.items.filter(function(i){return i.kind === 'point';}).map(function(i){
        var n = Number(i.value);
        if (!/^[A-OQ-Z]$/.test(i.name || '') || !i.value || !Number.isFinite(n) || n < spec.min || n > spec.max) throw new Error('Fixed points need distinct capital letters other than P and a value inside the range.');
        return {label:i.name,value:n};
      });
      if(spec.fixed.length > 8 || new Set(spec.fixed.map(function(p){return p.label;})).size !== spec.fixed.length) throw new Error('Use up to eight distinct fixed points.');
    },
    stop: stop,
    start: function(fresh) {
      var spec=B.spec, board=B.el('board'); stop();
      if (B.jsxBoard) { JXG.JSXGraph.freeBoard(B.jsxBoard); B.jsxBoard = null; }
      var line = document.createElement('wp-number-line');
      var saved = fresh ? null : B.saved();
      var value = saved && Number.isFinite(saved.p) ? saved.p : spec.initial;
      line.setAttribute('min', String(spec.min)); line.setAttribute('max', String(spec.max));
      line.setAttribute('step', String(spec.snap)); line.setAttribute('value', String(value)); line.setAttribute('label','P');
      active = line; board.setAttribute('role','group'); board.replaceChildren(line); B.moved = false;
      function current(){return active===line && B.spec===spec && line.isConnected;}
      function report(){
        if (!current()) return;
        var p = line.value, points = { P: [p,0] };
        spec.fixed.forEach(function(item){points[item.label]=[item.value,0];});
        B.save({p:p}); B.post({scope:{vars:{p:p},points:points}},'P = '+p);
      }
      line.addEventListener('value-change', function(e){if(current() && Number.isFinite(e.detail.value)){B.moved=true;report();}});
      loadComponent().then(function(){if(current()){line.points=spec.fixed;report();B.say('Move P with the slider.');}}).catch(function(err){if(current())B.fail(err.message);});
    }
  });
})(WPB);
