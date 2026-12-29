// Shared HAX Reading Analysis: use the App Builder asset unchanged, loaded only for this widget.
// Setup: question: ...; repeated sentence: ... (2-6 distinct single sentences); answer: 1-based index.
// Report reading_correct (0/1) and n_attempts, never the selected sentence or HAX learning record.
(function (B) {
  'use strict';
  var frame = null, activeSpec = null, attempts = 0, cached = null;
  function asset() {
    if (!cached) {
      var url = new URL('shared/reading-analysis.html', location.href);
      if (B.q.get('v')) url.searchParams.set('v', B.q.get('v'));
      cached = fetch(url, { cache: 'no-cache' }).then(function (response) {
        if (!response.ok) throw new Error('HTTP ' + response.status);
        return response.text();
      }).then(function (html) {
        if (!html.includes('__WP_READING_CONFIG__')) throw new Error('Missing reading configuration');
        return html;
      }).catch(function (err) { cached = null; throw err; });
    }
    return cached;
  }
  function post(correct) {
    B.post({ scope: { vars: { reading_correct: correct ? 1 : 0, n_attempts: attempts }, points: {} } }, correct ? 'Correct' : '');
  }
  function current(f, spec) {
    return f === frame && spec === B.spec && spec === activeSpec && f.isConnected && B.spec.widget === 'reading';
  }
  window.addEventListener('message', function (event) {
    if (!frame || !current(frame, activeSpec) || event.source !== frame.contentWindow || event.origin !== 'null') return;
    var data = event.data;
    if (!data || typeof data !== 'object') return;
    if (data.name === 'attempts' && Number.isSafeInteger(data.value) && data.value >= 0) attempts = data.value;
    if (data.name === 'correct' && typeof data.value === 'boolean') {
      B.moved = true;
      post(data.value);
    }
  });
  B.widget('reading', {
    sections: ['board'],
    label: function () { return 'Select evidence in a reading'; },
    parse: function (spec) {
      var sentences = spec.items.filter(function (item) { return item.kind === 'sentence'; }).map(function (item) { return item.value; });
      if (!spec.question || sentences.length < 2 || sentences.length > 6 || sentences.some(function (s) { return !s || s.length > 300; }) || new Set(sentences).size !== sentences.length) {
        throw new Error('Reading needs a question and 2–6 distinct sentences (up to 300 characters each).');
      }
      var answer = Number(spec.answer);
      if (!Number.isInteger(answer) || answer < 1 || answer > sentences.length) throw new Error('Reading answer must be a sentence number, starting at 1.');
      spec.readingConfig = { question: spec.question, sentences: sentences, answer: answer - 1 };
    },
    start: function () {
      var spec = B.spec, board = B.el('board');
      var f = document.createElement('iframe');
      f.title = 'Reading evidence activity';
      f.setAttribute('sandbox', 'allow-scripts');
      f.setAttribute('referrerpolicy', 'no-referrer');
      f.style.cssText = 'width:100%;height:100%;display:block;border:0;border-radius:10px;background:#fff';
      frame = f;
      activeSpec = spec;
      attempts = 0;
      B.moved = false;
      board.setAttribute('role', 'group');
      board.replaceChildren(f);
      // Restore the board role when a different task removes this iframe.
      var observer = new MutationObserver(function () {
        if (!f.isConnected) {
          observer.disconnect();
          if (B.spec.widget !== 'reading') board.setAttribute('role', 'img');
        }
      });
      observer.observe(board, { childList: true });
      B.say('Loading reading activity…');
      post(false);
      asset().then(function (html) {
        if (!current(f, spec)) return;
        var config = JSON.stringify(spec.readingConfig).replace(/</g, '\\u003c');
        f.srcdoc = html.replace('__WP_READING_CONFIG__', function () { return config; });
        B.say('');
      }).catch(function () {
        if (current(f, spec)) B.fail('The reading activity could not load. Try reloading the page.');
      });
    }
  });
})(WPB);
