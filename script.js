/* ── THEME TOGGLE ──
   The <head> sets data-theme before paint (saved choice, else the OS).
   This button flips it and remembers the choice. */
(function () {
  var root = document.documentElement;
  var btn = document.getElementById('themeToggle');
  if (!btn) return;
  function current() {
    return root.getAttribute('data-theme') ||
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  }
  function sync() {
    var dark = current() === 'dark';
    btn.setAttribute('aria-pressed', String(dark));
    btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  }
  btn.addEventListener('click', function () {
    var next = current() === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
    sync();
  });
  sync();
})();

/* ── REVEAL ON SCROLL ── */
var revealObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0, rootMargin: '0px 0px 12% 0px' });  /* fires just before it scrolls in, so nothing is blank mid-talk */
document.querySelectorAll('.reveal').forEach(function (el) { revealObserver.observe(el); });
document.querySelectorAll('#hero .reveal').forEach(function (el, i) {
  setTimeout(function () { el.classList.add('visible'); }, 80 + i * 100);
});

/* ── PHOTOS: missing file → placeholder stays; loaded photo → click to enlarge ── */
document.querySelectorAll('.ph-wrap > img').forEach(function (img) {
  var wrap = img.parentElement;
  function ok() {
    if (wrap.classList.contains('hero-photo-frame')) return;
    wrap.classList.add('zoomable');
    wrap.setAttribute('tabindex', '0');
    wrap.setAttribute('role', 'button');
    wrap.setAttribute('aria-label', 'Enlarge: ' + (img.alt || 'photo'));
  }
  function fail() { img.hidden = true; }
  if (img.complete) { img.naturalWidth ? ok() : fail(); }
  img.addEventListener('load', ok);
  img.addEventListener('error', fail);
});

/* ── LIGHTBOX ── */
(function () {
  var overlay = document.getElementById('overlay');
  var big = document.getElementById('overlayImg');
  var cap = document.getElementById('overlayCap');
  var closeBtn = document.getElementById('overlayClose');
  var opener = null;
  function open(tile) {
    var img = tile.querySelector('img');
    if (!img || img.hidden) return;
    opener = tile;
    big.src = img.currentSrc || img.src;
    big.alt = img.alt;
    var fig = tile.closest('figure'); var fc = fig && fig.querySelector(':scope > figcaption');
    cap.textContent = fc ? fc.textContent : img.alt;
    overlay.classList.add('open');
    overlay.removeAttribute('aria-hidden');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }
  function close() {
    if (!overlay.classList.contains('open')) return;
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (opener) opener.focus();
    opener = null;
  }
  document.addEventListener('click', function (e) {
    var tile = e.target.closest('.zoomable');
    if (tile) open(tile);
  });
  document.addEventListener('keydown', function (e) {
    var tile = e.target.closest && e.target.closest('.zoomable');
    if (tile && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); open(tile); }
    if (e.key === 'Escape') close();
    if (e.key === 'Tab' && overlay.classList.contains('open')) { e.preventDefault(); closeBtn.focus(); }
  });
  closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', function (e) { if (e.target === overlay || e.target === big.parentElement) close(); });
})();

/* ── COUNT-UP (numbers stay real in the HTML until the strip is on screen) ── */
(function () {
  var glance = document.getElementById('glance');
  if (!glance || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var counts = glance.querySelectorAll('.count');
  var done = false;
  new IntersectionObserver(function (entries, obs) {
    if (!entries[0].isIntersecting || done) return;
    done = true; obs.disconnect();
    counts.forEach(function (el) {
      var target = parseInt(el.dataset.target, 10), start = performance.now();
      (function step(now) {
        var p = Math.min((now - start) / 1100, 1);
        el.textContent = Math.round((1 - Math.pow(1 - p, 3)) * target);
        if (p < 1) requestAnimationFrame(step);
      })(start);
    });
  }, { threshold: 0.4 }).observe(glance);
})();

/* ── SERVICE HOURS METER ──
   Set data-hours="NN" on #hoursMeter once the number is final. */
(function () {
  var meter = document.getElementById('hoursMeter');
  if (!meter) return;
  var hours = parseFloat(meter.dataset.hours);
  var goal = parseFloat(meter.dataset.goal) || 60;
  if (isNaN(hours)) return;
  meter.querySelector('.meter-value').textContent = hours;
  var fill = meter.querySelector('.meter-fill');
  meter.querySelector('.meter-track').setAttribute('aria-valuenow', String(hours));
  requestAnimationFrame(function () { fill.style.width = Math.min(hours / goal, 1) * 100 + '%'; });
})();

/* ── MOBILE NAV ── */
var hamburger = document.getElementById('hamburger');
var navLinks = document.getElementById('navLinks');
function setMenu(open) {
  hamburger.classList.toggle('open', open);
  navLinks.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', String(open));
}
hamburger.addEventListener('click', function () { setMenu(!navLinks.classList.contains('open')); });
navLinks.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && navLinks.classList.contains('open')) { setMenu(false); hamburger.focus(); }
});

/* ── ACTIVE NAV LINK ── */
(function () {
  var links = {};
  navLinks.querySelectorAll('a[href^="#"]').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      var link = links[entry.target.id];
      if (!link) return;
      if (entry.isIntersecting) {
        Object.keys(links).forEach(function (k) { links[k].classList.remove('active'); });
        link.classList.add('active');
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('.frame > section[id]').forEach(function (s) { spy.observe(s); });
})();
