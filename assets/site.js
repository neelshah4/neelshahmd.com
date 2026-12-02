/* neelshahmd.com: progressive enhancement, loaded on every page.
   Without JavaScript every link and every line stays visible: the Menu pill is a link to the footer's site index,
   no block is ever hidden for motion, and the form posts with its honeypot alone. */
(function () {
  var d = document.documentElement;
  d.classList.add('js');
  var reduce = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };

  /* ------------------------------------------------------------ menu: the pill stretches into the full menu */
  var morph = document.querySelector('[data-morph]');
  if (morph) (function () {
    var toggle = morph.querySelector('.morph-toggle');
    var panel = morph.querySelector('.morph-panel');
    if (!toggle || !panel) return;
    var open = false, timer = null, inerted = [];

    function links() { return [toggle].concat([].slice.call(panel.querySelectorAll('a[href]'))); }
    // the panel's background starts at the pill's size (pill plus the 6 px inset on each side) and scales to its own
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
      panel.getBoundingClientRect();           // commit the pill-sized start before the class change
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

  /* ------------------------------------------------------------ motion
     Nothing is hidden or moved at load, so any capture shows every block and every cohort dot at its true position.
     The first time the reader scrolls (wheel, touch or a scroll key), blocks that are still wholly below the screen are
     set pending; each rises into place once as it enters. The utilization sequence draws itself and the cohort dots
     travel to their values the same way. Reduced motion: none of this runs. */
  var REVEAL = 'main .section-head, main .block-head, main .path-row, main .rows > li, main .faq-item, main .table tbody tr, main .split, main .inquiry-head, main .seq-steps--list > .step';
  var DEVICES = 'main .seq-steps:not(.seq-steps--list), main .scale';
  var canMove = !reduce.matches && 'IntersectionObserver' in window;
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
  }

  /* ------------------------------------------------------------ inquiry form: Web3Forms hCaptcha check
     Web3Forms documents a client-side check that stops a send while the hCaptcha field is empty. It runs only when
     the widget has rendered; if the widget never loads, the form posts with the honeypot alone. */
  var form = document.getElementById('inquiry-form');
  // Chrome sets no :focus on a cross-origin iframe in the parent page, so the widget's focus ring is drawn from here
  var cap = form && form.querySelector('.h-captcha');
  // The captcha row stays collapsed until the reader starts on the form (or 4 s after the widget's frame appears):
  // hCaptcha paints its checkbox a second or more after its frame loads, and an unpainted frame is an empty band.
  if (cap) {
    var ready = function () { cap.classList.add('is-ready'); };
    form.addEventListener('focusin', ready);
    var timed = false;
    var scan = function () { if (!timed && cap.querySelector('iframe')) { timed = true; setTimeout(ready, 4000); } };
    scan();
    if ('MutationObserver' in window) new MutationObserver(scan).observe(cap, { childList: true, subtree: true });
  }
  if (cap) {
    var mark = function () { cap.classList.toggle('is-focused', !!(document.activeElement && cap.contains(document.activeElement))); };
    window.addEventListener('blur', function () { mark(); setTimeout(mark, 0); });
    window.addEventListener('focus', function () { cap.classList.remove('is-focused'); });
    document.addEventListener('focusin', function () { cap.classList.remove('is-focused'); });
  }
  if (form) form.addEventListener('submit', function (e) {
    var field = form.querySelector('textarea[name="h-captcha-response"]');
    var msg = document.getElementById('f-captcha-msg');
    if (field && !field.value) {
      e.preventDefault();
      if (cap) cap.classList.add('is-ready');
      if (msg) msg.textContent = 'Complete the captcha check, then send.';
      var frame = form.querySelector('.h-captcha iframe');
      if (frame) frame.focus();
    } else if (msg) {
      msg.textContent = '';
    }
  });
})();
