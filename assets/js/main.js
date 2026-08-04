/* OneCard — interactions */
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

  /* ── card: cursor-tracked 3D tilt ───────────────────── */
  const stage = $('#stage');
  const card  = $('#hero-card');

  if (stage && card && !reduced && window.matchMedia('(hover: hover)').matches) {
    let raf = null;

    const tilt = (e) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const r = stage.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width  - 0.5;   // -0.5 … 0.5
        const py = (e.clientY - r.top)  / r.height - 0.5;
        card.style.setProperty('--ry', `${(px * 30 - 8).toFixed(2)}deg`);
        card.style.setProperty('--rx', `${(-py * 22 + 4).toFixed(2)}deg`);
        raf = null;
      });
    };

    stage.addEventListener('pointerenter', () => card.classList.add('is-tracking'));
    stage.addEventListener('pointermove', tilt);
    stage.addEventListener('pointerleave', () => {
      card.classList.remove('is-tracking');
      card.style.removeProperty('--rx');
      card.style.removeProperty('--ry');
    });
  }

  /* ── card finishes ──────────────────────────────────── */
  const FINISHES = {
    obsidian: {
      bg:   'linear-gradient(140deg, #33333a 0%, #17171b 38%, #0a0a0d 100%)',
      fg:   '#f0eee9',
      edge: 'rgba(255,255,255,.12)',
    },
    champagne: {
      bg:   'linear-gradient(140deg, #f3e2be 0%, #d8b982 34%, #a9834c 72%, #8a6738 100%)',
      fg:   '#2a1f10',
      edge: 'rgba(255,255,255,.4)',
    },
    steel: {
      bg:   'linear-gradient(140deg, #eef2f6 0%, #b9c2cd 36%, #7d8794 74%, #59616c 100%)',
      fg:   '#1b2027',
      edge: 'rgba(255,255,255,.45)',
    },
  };

  const face = card && $('.card__face', card);

  $$('.swatch').forEach((swatch) => {
    swatch.addEventListener('click', () => {
      const key = swatch.dataset.variant;
      const finish = FINISHES[key];
      if (!finish || !face) return;

      face.style.setProperty('--card-bg', finish.bg);
      face.style.setProperty('--card-fg', finish.fg);
      face.style.setProperty('--card-edge', finish.edge);
      card.dataset.variant = key;

      $$('.swatch').forEach((s) => {
        const on = s === swatch;
        s.classList.toggle('is-active', on);
        s.setAttribute('aria-checked', String(on));
      });
    });
  });

  /* ── animated counters ──────────────────────────────── */
  const counters = $$('[data-count]');

  const runCounter = (el) => {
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

  /* ── signup ─────────────────────────────────────────── */
  const form  = $('#signup');
  const input = $('#email');
  const msg   = $('#signup-msg');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const value = input.value.trim();
      const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);

      form.classList.toggle('is-bad', !ok);
      msg.classList.toggle('is-bad', !ok);

      if (!ok) {
        msg.textContent = 'That email address doesn’t look right — give it another go.';
        input.focus();
        return;
      }

      msg.textContent = 'Thanks — we’ll email your provisional limit within a minute.';
      form.reset();
    });

    input.addEventListener('input', () => {
      form.classList.remove('is-bad');
      msg.classList.remove('is-bad');
      msg.textContent = '';
    });
  }
})();
