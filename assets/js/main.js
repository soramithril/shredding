/* Shredy Ready — interactions */
(() => {
  'use strict';

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

  /* ── sticky nav ─────────────────────────────────────── */
  const nav = $('#nav');
  const onScroll = () => nav.classList.toggle('is-stuck', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ── mobile menu ────────────────────────────────────── */
  const toggle = $('#nav-toggle');
  const links  = $('#nav-links');

  const setMenu = (open) => {
    links.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };

  toggle.addEventListener('click', () => {
    setMenu(toggle.getAttribute('aria-expanded') !== 'true');
  });
  links.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') setMenu(false);
  });
  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target)) setMenu(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setMenu(false);
  });

  /* ── reveal on scroll ───────────────────────────────── */
  const reveals = $$('.reveal');
  if (reduced || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach((el) => io.observe(el));
  }

  /* ── shredder: cursor-tracked 3D tilt ───────────────── */
  const stage    = $('#stage');
  const shredder = $('#shredder');

  if (stage && shredder && !reduced && window.matchMedia('(hover: hover)').matches) {
    let raf = null;

    const tilt = (e) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const r = stage.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width  - 0.5;   // -0.5 … 0.5
        const py = (e.clientY - r.top)  / r.height - 0.5;
        shredder.style.setProperty('--ry', `${(px * 22 - 5).toFixed(2)}deg`);
        shredder.style.setProperty('--rx', `${(-py * 15 + 3).toFixed(2)}deg`);
        raf = null;
      });
    };

    stage.addEventListener('pointerenter', () => shredder.classList.add('is-tracking'));
    stage.addEventListener('pointermove', tilt);
    stage.addEventListener('pointerleave', () => {
      shredder.classList.remove('is-tracking');
      shredder.style.removeProperty('--rx');
      shredder.style.removeProperty('--ry');
    });
  }

  /* ── quote estimator ────────────────────────────────── */
  /* Rates mirror config/site.ts on the main site — keep the two in step. */
  const RATES = {
    residential: { minimum: 89,  included: 5,  perExtra: 12, label: 'boxes or bags' },
    business:    { minimum: 129, included: 10, perExtra: 10, label: 'boxes' },
  };
  const RANGE_PADDING = 0.15;

  const slider   = $('#boxes');
  const boxesOut = $('#boxes-out');
  const priceOut = $('#est-price');
  const noteOut  = $('#est-note');
  let kind = 'residential';

  const money = (n) => '$' + Math.round(n).toLocaleString('en-CA');

  const renderEstimate = () => {
    if (!slider) return;
    const boxes = Number(slider.value);
    const rate  = RATES[kind];

    const extra = Math.max(0, boxes - rate.included);
    const base  = rate.minimum + extra * rate.perExtra;
    const high  = base * (1 + RANGE_PADDING);

    boxesOut.textContent = boxes === 1
      ? '1 box or bag'
      : `${boxes}${boxes === 40 ? '+' : ''} ${rate.label}`;

    // Below the included allowance the minimum is the price, so quote it flat
    // rather than padding a number we've already committed to.
    priceOut.textContent = extra === 0 ? money(base) : `${money(base)} – ${money(high)}`;

    noteOut.textContent = extra === 0
      ? `Covers the visit plus up to ${rate.included} ${rate.label}.`
      : `${rate.included} ${rate.label} included, then $${rate.perExtra} each for ${extra} more.`;

    // paint the filled portion of the track
    const pct = ((boxes - slider.min) / (slider.max - slider.min)) * 100;
    slider.style.setProperty('--fill', `${pct}%`);
  };

  if (slider) {
    slider.addEventListener('input', renderEstimate);

    $$('.seg__btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        kind = btn.dataset.kind;
        $$('.seg__btn').forEach((b) => {
          const on = b === btn;
          b.classList.toggle('is-on', on);
          b.setAttribute('aria-checked', String(on));
        });
        renderEstimate();
      });
    });

    renderEstimate();
  }

  /* ── animated counters ──────────────────────────────── */
  const counters = $$('[data-count]');

  const runCounter = (el) => {
    // Some figures read better as a word than a number ("None" contracts).
    if (el.dataset.plain) { el.textContent = el.dataset.plain; return; }

    const target   = parseFloat(el.dataset.count);
    const prefix   = el.dataset.prefix || '';
    const suffix   = el.dataset.suffix || '';
    const decimals = el.dataset.decimals !== undefined
      ? parseInt(el.dataset.decimals, 10)
      : (String(target).split('.')[1] || '').length;

    if (reduced) {
      el.textContent = prefix + target.toFixed(decimals) + suffix;
      return;
    }

    const DURATION = 1500;
    let start = null;

    const step = (ts) => {
      if (start === null) start = ts;
      const p = Math.min((ts - start) / DURATION, 1);
      const eased = 1 - Math.pow(1 - p, 3);              // ease-out cubic
      el.textContent = prefix + (target * eased).toFixed(decimals) + suffix;
      if (p < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  };

  if (!('IntersectionObserver' in window)) {
    counters.forEach(runCounter);
  } else {
    const co = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        runCounter(entry.target);
        co.unobserve(entry.target);
      });
    }, { threshold: 0.6 });
    counters.forEach((el) => co.observe(el));
  }

  /* ── bento: pointer-follow glow ─────────────────────── */
  if (!reduced) {
    $$('.tile').forEach((tile) => {
      tile.addEventListener('pointermove', (e) => {
        const r = tile.getBoundingClientRect();
        tile.style.setProperty('--mx', `${e.clientX - r.left}px`);
        tile.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    });
  }

  /* ── faq: one open at a time ────────────────────────── */
  const faqs = $$('.faq details');
  faqs.forEach((d) => {
    d.addEventListener('toggle', () => {
      if (!d.open) return;
      faqs.forEach((other) => { if (other !== d) other.open = false; });
    });
  });

  /* ── postal code checker ────────────────────────────── */
  /* Prefixes are forward sortation areas, matched as prefixes so "L4M"
     covers every code inside it. Mirrors serviceAreas in config/site.ts. */
  const AREAS = [
    { town: 'Barrie',   prefixes: ['L4M', 'L4N'] },
    { town: 'Orillia',  prefixes: ['L3V'] },
    { town: 'Innisfil', prefixes: ['L9S'] },
  ];

  const checker  = $('#checker');
  const pcInput  = $('#pc');
  const pcMsg    = $('#checker-msg');

  if (checker) {
    checker.addEventListener('submit', (e) => {
      e.preventDefault();
      const raw = pcInput.value.replace(/\s+/g, '').toUpperCase();

      if (!/^[A-Z]\d[A-Z]/.test(raw)) {
        checker.classList.add('is-bad');
        pcMsg.classList.add('is-bad');
        pcMsg.textContent = 'That doesn’t look like a postal code — try the first three characters, like L4M.';
        return;
      }

      const hit = AREAS.find((a) => a.prefixes.some((p) => raw.startsWith(p)));

      checker.classList.remove('is-bad');
      pcMsg.classList.remove('is-bad');
      pcMsg.textContent = hit
        ? `Yes — we collect in ${hit.town}. Call and we’ll book you in.`
        : 'Not on our regular routes, but we travel up to 50 km — call and we’ll tell you honestly.';
    });

    pcInput.addEventListener('input', () => {
      checker.classList.remove('is-bad');
      pcMsg.classList.remove('is-bad');
      pcMsg.textContent = '';
    });
  }
})();
