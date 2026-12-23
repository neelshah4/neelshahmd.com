(function () {
  function one(s, el) { return (el || document).querySelector(s); }
  function all(s, el) { return [].slice.call((el || document).querySelectorAll(s)); }
  function data(name) { return JSON.parse(one('script[data-um-data="' + name + '"]').textContent); }
  function pick(root, name, value) { all('input[name="' + name + '"]', root).forEach(function (i) { i.checked = i.value === String(value); }); }
  function picked(root, name) { return one('input[name="' + name + '"]:checked', root).value; }
  var p2p = one('[data-um-p2p]');
  if (p2p) (function () {
    var set = data('p2p'), state = { den: 'all', partial: 0, plan: 'All' };
    var WHAT = { all: 'denials', requested: 'requested calls', decided: 'decided calls' };
    var captions = all('.um-captions li'), live = one('[data-um-live]', p2p), partialBox = one('input[name="um-partial"]', p2p);
    function rate(plan) {
      var c = set.plans[plan], n = c.overturned + c.partly + c.upheld;
      if (state.den !== 'decided') n += c.not_completed;
      if (state.den === 'all') n += c.never_requested;
      var top = c.overturned + (state.partial ? c.partly : 0);
      return { top: top, n: n, pct: n >= set.min ? Math.round(100 * top / n) + '%' : '' };
    }
    function draw() {
      var r = rate(state.plan), counts = set.plans[state.plan];
      p2p.setAttribute('data-den', state.den);
      p2p.setAttribute('data-partial', state.partial);
      p2p.setAttribute('data-plan', state.plan);
      all('.um-strip', p2p).forEach(function (s) {
        var plan = s.getAttribute('data-strip-plan'), q = rate(plan);
        s.classList.toggle('is-on', plan === state.plan);
        one('[data-pct]', s).textContent = q.pct;
        one('[data-count]', s).textContent = q.top + ' of ' + q.n;
      });
      all('[data-key]', p2p).forEach(function (b) { b.textContent = counts[b.getAttribute('data-key')]; });
      one('[data-big]', p2p).textContent = r.pct || r.top + ' of ' + r.n;
      one('[data-big-count]', p2p).textContent = r.pct ? r.top + ' of ' + r.n : '';
      one('[data-big-what]', p2p).textContent = WHAT[state.den] + ' ' + (state.partial ? 'overturned, in full or in part' : 'overturned') + (r.pct ? '' : '. Too few for a percentage.');
      captions.forEach(function (li) {
        li.classList.toggle('is-here', li.getAttribute('data-den') === state.den && +li.getAttribute('data-partial') === state.partial);
      });
      return r;
    }
    function say(r) {
      live.textContent = 'Invented data. ' + (state.plan === 'All' ? 'All plans' : 'Plan ' + state.plan) + ': ' + r.top + ' of ' + r.n + ' ' + WHAT[state.den] +
        ' overturned' + (state.partial ? ', in full or in part' : '') + (r.pct ? ', ' + r.pct + '.' : '. Too few for a percentage.');
    }
    pick(p2p, 'um-den', state.den); pick(p2p, 'um-plan', state.plan); partialBox.checked = false;
    draw();
    var touched = function () {};
    p2p.addEventListener('change', function () {
      state = { den: picked(p2p, 'um-den'), partial: partialBox.checked ? 1 : 0, plan: picked(p2p, 'um-plan') };
      touched();
      say(draw());
    });
    (function () {
      if (!one('[data-pinned]')) return;
      var note = one('[data-um-note]', p2p), text = note.textContent, byHand = false, waiting = false;
      function pinned() { return getComputedStyle(p2p).position === 'sticky'; }
      function mark() { captions.forEach(function (li) { if (pinned()) li.setAttribute('data-motion', 'linked'); else li.removeAttribute('data-motion'); }); }
      function follow() {
        waiting = false;
        if (byHand || !pinned()) return;
        var line = window.innerHeight * 0.45, here = captions[0];
        captions.forEach(function (li) { if (li.getBoundingClientRect().top <= line) here = li; });
        var den = here.getAttribute('data-den'), partial = +here.getAttribute('data-partial');
        if (den === state.den && partial === state.partial) return;
        state.den = den; state.partial = partial;
        pick(p2p, 'um-den', den); partialBox.checked = !!partial;
        draw();
      }
      function onScroll() { if (!waiting) { waiting = true; requestAnimationFrame(follow); } }
      touched = function () {
        if (byHand || !pinned()) return;
        byHand = true;
        note.textContent = 'You set the chart, so scrolling no longer changes it. ';
        var back = document.createElement('button');
        back.type = 'button'; back.className = 'um-back'; back.textContent = 'Let scrolling set it again';
        back.addEventListener('click', function () {
          byHand = false;
          note.textContent = text;
          state.plan = 'All'; pick(p2p, 'um-plan', 'All');
          follow(); say(draw());
          one('input[name="um-den"]:checked', p2p).focus({ preventScroll: true });
        });
        note.appendChild(back);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', function () { mark(); onScroll(); });
      mark(); follow();
    })();
  })();
  var drg = one('[data-um-drg]');
  if (drg) (function () {
    var set = data('drg'), plot = one('[data-plot]', drg), slider = one('#um-days'), live = one('[data-um-live]', drg);
    function days(n) { return n + (n === 1 ? ' day' : ' days'); }
    function draw() {
      var d = +slider.value, s = +picked(drg, 'um-sev'), daily = d * set.perDay, once = set.case[s], even = set.breakEven[s], gap = once - daily;
      plot.style.setProperty('--day', d);
      plot.style.setProperty('--case', once);
      plot.style.setProperty('--even', even);
      all('.um-col', plot).forEach(function (c, i) { c.classList.toggle('is-on', i + 1 === d); c.classList.toggle('is-past', i + 1 < d); });
      all('.um-case', plot).forEach(function (c) { c.classList.toggle('is-on', c.getAttribute('data-case') === String(s)); });
      one('[data-gap]', plot).toggleAttribute('data-same', gap === 0);
      var flag = one('[data-even]', plot);
      flag.setAttribute('data-side', even > set.maxDays / 2 ? 'left' : 'right');
      flag.firstElementChild.textContent = 'Equal at day ' + even;
      var words = gap === 0 ? 'the same' : Math.abs(gap) + ' units ' + (gap > 0 ? 'more' : 'less');
      one('[data-drg-big]', drg).textContent = gap === 0 ? 'The same' : words;
      one('[data-drg-sub]', drg).textContent = 'for ' + days(d) + ' at severity ' + s;
      one('[data-drg-day]', drg).textContent = days(d) + ' × ' + set.perDay + ' = ' + daily;
      one('[data-drg-case]', drg).textContent = once + ' for the whole stay';
      slider.setAttribute('aria-valuetext', days(d));
      return 'Invented data. ' + days(d) + ' at severity ' + s + ': the case rate pays ' + words + (gap === 0 ? ' as' : ' than') + ' the daily rate, ' + once + ' against ' + daily + ' units.';
    }
    slider.value = set.start.days; pick(drg, 'um-sev', set.start.severity);
    draw();
    var wait = null;
    drg.addEventListener('input', function () {
      var line = draw();
      clearTimeout(wait);
      wait = setTimeout(function () { live.textContent = line; }, 250);
    });
  })();
  var sched = one('[data-um-sched]');
  if (sched) (function () {
    var set = data('scheduler'), token = one('[data-token]', sched), live = one('[data-um-live]', sched);
    function draw() {
      var input = one('input[name="um-request"]:checked', sched), i = +input.value, q = set.requests[i];
      sched.setAttribute('data-result', q.result);
      token.style.setProperty('--day', q.day);
      token.style.setProperty('--h', q.hour - set.first);
      one('[data-token-name]', sched).textContent = 'Call ' + (i + 1);
      one('[data-res-head]', sched).textContent = input.getAttribute('data-head');
      one('[data-res-line]', sched).textContent = input.getAttribute('data-line');
      return 'Invented data. Call ' + (i + 1) + ', ' + input.getAttribute('data-when') + ': ' + input.getAttribute('data-head') + '. ' + input.getAttribute('data-line');
    }
    pick(sched, 'um-request', 0);
    draw();
    sched.addEventListener('change', function () { live.textContent = draw(); });
  })();
})();
