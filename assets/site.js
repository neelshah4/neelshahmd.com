(function () {
  var d = document.documentElement;
  d.classList.add('js');
  var reduce = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  var morph = document.querySelector('[data-morph]');
  if (morph) (function () {
    var toggle = morph.querySelector('.morph-toggle');
    var panel = morph.querySelector('.morph-panel');
    if (!toggle || !panel) return;
    var open = false, timer = null, inerted = [];
    function links() { return [toggle].concat([].slice.call(panel.querySelectorAll('a[href]'))); }
    function pillScale() {
      var p = panel.getBoundingClientRect(), t = toggle.getBoundingClientRect();
      if (!p.width || !p.height) return;
      panel.style.setProperty('--sx', ((t.width + 12) / p.width).toFixed(4));
      panel.style.setProperty('--sy', ((t.height + 12) / p.height).toFixed(4));
    }
    function setInert(on) {
      if (on) {
        inerted = [].slice.call(document.querySelectorAll('body > *:not(.site-head):not(script), .head-row > *:not(.head-actions), .head-actions > *:not(.morph)'));
        inerted.forEach(function (el) { el.inert = true; });
      } else {
        inerted.forEach(function (el) { el.inert = false; });
        inerted = [];
      }
    }
    function openMenu() {
      if (open) return;
      open = true;
      clearTimeout(timer);
      panel.hidden = false;
      pillScale();
      panel.getBoundingClientRect();
      morph.classList.add('is-open');
      d.classList.add('menu-open');
      toggle.setAttribute('aria-expanded', 'true');
      setInert(true);
      var first = panel.querySelector('a[href]');
      if (first) first.focus({ preventScroll: true });
    }
    function closeMenu(returnFocus) {
      if (!open) return;
      open = false;
      pillScale();
      morph.classList.remove('is-open');
      d.classList.remove('menu-open');
      toggle.setAttribute('aria-expanded', 'false');
      setInert(false);
      if (returnFocus !== false) toggle.focus({ preventScroll: true });
      var hide = function () { if (!open) panel.hidden = true; };
      if (reduce.matches) hide(); else timer = setTimeout(hide, 420);
    }
    toggle.addEventListener('click', function () { if (open) closeMenu(); else openMenu(); });
    document.addEventListener('keydown', function (e) {
      if (!open) return;
      if (e.key === 'Escape' || e.key === 'Esc') { e.preventDefault(); closeMenu(); return; }
      if (e.key !== 'Tab') return;
      var f = links(), i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && (i === -1 || i === f.length - 1)) { e.preventDefault(); f[0].focus(); }
    });
    document.addEventListener('click', function (e) { if (open && !morph.contains(e.target)) closeMenu(); });
    panel.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('a[href]')) closeMenu(false); });
    window.addEventListener('pageshow', function (e) { if (e.persisted && open) closeMenu(false); });
  })();
  var REVEAL = 'main .section-head, main .block-head, main .path-row, main .rows > li, main .faq-item, main .table tbody tr, main .split, main .inquiry-head';
  var DEVICES = 'main .seq-steps, main .scale, main [data-build]';
  var canMove = !reduce.matches && 'IntersectionObserver' in window;
  var linked = canMove && !!window.CSS && CSS.supports && CSS.supports('animation-timeline: view()');
  var armed = false, io = null;
  function arm() {
    if (armed) return;
    armed = true;
    window.removeEventListener('wheel', arm);
    window.removeEventListener('touchmove', arm);
    window.removeEventListener('keydown', onKey);
    if (!canMove || reduce.matches) return;
    var vh = window.innerHeight;
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        en.target.classList.remove('is-pending');
        en.target.classList.add('is-in');
      });
    }, { rootMargin: '0px 0px -10% 0px' });
    [].forEach.call(document.querySelectorAll(REVEAL + ', ' + DEVICES), function (el) {
      if (el.classList.contains('is-in') || el.getBoundingClientRect().top <= vh) return;
      if (linked && el.matches('.seq-steps') && window.innerWidth < 900) { el.classList.add('is-linked'); return; }
      if (!el.matches(DEVICES)) el.classList.add('rv');
      el.classList.add('is-pending');
      io.observe(el);
    });
  }
  var SCROLL_KEYS = { PageDown: 1, PageUp: 1, ArrowDown: 1, ArrowUp: 1, ' ': 1, Spacebar: 1, End: 1, Home: 1 };
  function onKey(e) {
    if (!SCROLL_KEYS[e.key]) return;
    if (e.target && e.target.closest && e.target.closest('input, textarea, select, [contenteditable]')) return;
    arm();
  }
  if (canMove) {
    window.addEventListener('wheel', arm, { passive: true });
    window.addEventListener('touchmove', arm, { passive: true });
    window.addEventListener('keydown', onKey);
    if (reduce.addEventListener) reduce.addEventListener('change', function () {
      if (!reduce.matches) return;
      [].forEach.call(document.querySelectorAll('.is-pending'), function (el) { el.classList.remove('is-pending'); });
    });
  }
  var strip = document.querySelector('[data-topic-strip]');
  var topics = [].map.call(strip ? strip.querySelectorAll('a[href^="#"]') : [], function (a) {
    return { a: a, target: document.getElementById(a.getAttribute('href').slice(1)) };
  }).filter(function (t) { return t.target; });
  if (topics.length) (function () {
    var asked = false;
    function here() {
      asked = false;
      if (!strip.getClientRects().length) return;
      var line = strip.getBoundingClientRect().bottom + 40, on = null;
      topics.forEach(function (t) { if (t.target.getBoundingClientRect().top <= line) on = t; });
      if (topics[topics.length - 1].target.getBoundingClientRect().bottom < line) on = null;
      topics.forEach(function (t) {
        if (t === on) t.a.setAttribute('aria-current', 'location'); else t.a.removeAttribute('aria-current');
      });
    }
    function ask() { if (!asked) { asked = true; requestAnimationFrame(here); } }
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    window.addEventListener('load', ask);
    here();
  })();
  if (strip && linked) {
    var names = [];
    topics.forEach(function (t, i) {
      var a = t.a, target = t.target, name = '--topic-' + i;
      target.style.setProperty('view-timeline-name', name);
      a.style.setProperty('--topic', name);
      names.push(name);
    });
    document.body.style.setProperty('timeline-scope', names.join(', '));
    strip.classList.add('is-live');
  }
  if (linked) [].forEach.call(document.querySelectorAll('main > .section'), function (s) {
    var line = document.createElement('div'), fill = document.createElement('i');
    line.className = 'read-line';
    line.setAttribute('aria-hidden', 'true');
    fill.setAttribute('data-motion', 'linked');
    line.appendChild(fill);
    s.appendChild(line);
  });
  var homeRow = document.querySelector('.site-head--home .head-row'), bigName = document.querySelector('.hero .name');
  if (homeRow && bigName && !homeRow.querySelector('.wordmark') && 'IntersectionObserver' in window) {
    var small = null;
    new IntersectionObserver(function (entries) {
      var gone = !entries[entries.length - 1].isIntersecting;
      if (gone && !small) {
        small = document.createElement('a');
        small.className = 'wordmark wordmark--arrive';
        small.href = '#main';
        small.innerHTML = 'Neel Shah<span class="wm-suffix">, MD, MSc</span>';
        homeRow.insertBefore(small, homeRow.firstChild);
      } else if (!gone && small && small !== document.activeElement) {
        small.remove();
        small = null;
      }
    }, { rootMargin: '-72px 0px 0px 0px' }).observe(bigName);
  }
  var form = document.getElementById('inquiry-form');
  var cap = form && form.querySelector('.h-captcha');
  if (cap) {
    var ready = function () { cap.classList.add('is-ready'); };
    form.addEventListener('focusin', function (e) { if (!e.target.closest('button')) ready(); });
    var mark = function () {
      var inside = !!(document.activeElement && cap.contains(document.activeElement));
      cap.classList.toggle('is-focused', inside);
      if (inside) ready();
    };
    window.addEventListener('blur', function () { mark(); setTimeout(mark, 0); });
    window.addEventListener('focus', function () { cap.classList.remove('is-focused'); });
    document.addEventListener('focusin', function () { cap.classList.remove('is-focused'); });
  }
  if (form) {
    var asked = 0, blocked = false, sending = false;
    var msg = document.getElementById('f-captcha-msg'), send = form.querySelector('button[type="submit"]');
    var need = form.querySelector('textarea[name="need"]');
    var loadCaptcha = function () {
      if (asked) return;
      asked = Date.now();
      var s = document.createElement('script');
      s.src = 'https://web3forms.com/client/script.js';
      s.async = true;
      s.onerror = function () { blocked = true; };
      document.body.appendChild(s);
    };
    var say = function (text, link) {
      msg.textContent = text;
      if (link) {
        var a = document.createElement('a');
        a.href = link.href;
        a.textContent = 'message me on LinkedIn';
        msg.append(' You can also ', a, '.');
      }
    };
    var blank = function () { need.setCustomValidity(need.value && !need.value.trim() ? 'Say what you need.' : ''); };
    form.addEventListener('focusin', loadCaptcha);
    need.addEventListener('input', blank);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (sending) return;
      loadCaptcha();
      var field = form.querySelector('textarea[name="h-captcha-response"]');
      if (field ? !field.value : !blocked && Date.now() - asked < 8000) {
        cap.classList.add('is-ready');
        say(field ? 'Complete the captcha check, then send.' : 'The captcha check is loading. Wait a moment, then send.');
        var frame = cap.querySelector('iframe');
        if (frame) frame.focus();
        return;
      }
      var data = Object.fromEntries(new FormData(form)), thanks = new URL(data.redirect).pathname;
      delete data.redirect;
      var stop = new AbortController(), timer = setTimeout(function () { stop.abort(); }, 20000);
      sending = true;
      send.disabled = true;
      say('Sending.');
      fetch(form.action, {
        method: 'POST', body: JSON.stringify(data), signal: stop.signal,
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' }
      }).then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) {
          if (!r.ok || j.success === false) throw new Error('refused');
          location.assign(thanks);
        });
      }).catch(function (err) {
        say(err.name === 'AbortError'
          ? 'No answer came back, so your inquiry may not have been sent. Your text is still here.'
          : 'Your inquiry was not sent. Your text is still here, so you can try again.',
          document.querySelector('.site-foot a[href*="linkedin.com"], footer a[href*="linkedin.com"]'));
        if (window.hcaptcha && field) { try { window.hcaptcha.reset(); } catch (x) {  } }
        sending = false;
        send.disabled = false;
      }).then(function () { clearTimeout(timer); });
    });
    window.addEventListener('pageshow', function () { sending = false; send.disabled = false; say(''); });
    var PREFILL = { run: 'f-run', need: 'f-need', timeline: 'f-time' };
    var prefill = function () {
      var asks = new URLSearchParams(location.hash.slice(1));
      var keys = Object.keys(PREFILL).filter(function (k) { return asks.has(k); });
      if (!keys.length) return;
      var filled = 0;
      keys.forEach(function (k) {
        var el = document.getElementById(PREFILL[k]);
        if (!el || el.value) return;
        var v = asks.get(k).replace(/\r\n?/g, '\n').trim().slice(0, el.maxLength).replace(/[\uD800-\uDBFF]$/, '');
        if (!v) return;
        el.value = v;
        filled += 1;
      });
      history.replaceState(history.state, '', location.pathname + location.search);
      if (filled) setTimeout(function () {
        document.getElementById('f-prefill-msg').textContent = 'A link filled in some of the fields below. Check them before you send.';
      }, 100);
    };
    window.addEventListener('hashchange', prefill);
    prefill();
  }
})();
