/* Baklava · Launchpad interactions
   Sade ve odaklı: nav-scroll, reveal, count-up, parallax floats, marquee duplication. */
(() => {
  'use strict';

  // ─── Sticky nav style on scroll ──────────────────
  const nav = document.getElementById('lpNav');
  const onScroll = () => {
    if (!nav) return;
    nav.classList.toggle('scrolled', window.scrollY > 30);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ─── Reveal-on-scroll (IntersectionObserver) ─────
  const revealEls = document.querySelectorAll('.reveal, .panel-frame');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
  revealEls.forEach(el => io.observe(el));

  // ─── Count-up animation ──────────────────────────
  const easeOutCubic = t => 1 - Math.pow(1 - t, 3);
  const animateCount = (el) => {
    const target = parseFloat(el.dataset.count || el.textContent) || 0;
    const isFloat = !Number.isInteger(target);
    const dur = 1600;
    const start = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - start) / dur);
      const v = target * easeOutCubic(t);
      el.textContent = isFloat ? v.toFixed(1) : Math.floor(v).toLocaleString('tr-TR');
      if (t < 1) requestAnimationFrame(step);
      else el.textContent = isFloat ? target.toFixed(1) : Math.round(target).toLocaleString('tr-TR');
    };
    requestAnimationFrame(step);
  };
  const counters = document.querySelectorAll('[data-count]');
  const ioCount = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCount(e.target);
        ioCount.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => ioCount.observe(c));

  // ─── Parallax floating cards on hero ─────────────
  const floats = document.querySelectorAll('.lp-hero .float-card');
  if (floats.length && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const hero = document.querySelector('.lp-hero');
    let ticking = false;
    const moveFloats = (mx, my) => {
      floats.forEach((el, i) => {
        const depth = (i + 1) * 8;
        el.style.transform += '';
        const tx = (mx - 0.5) * depth;
        const ty = (my - 0.5) * depth;
        el.style.setProperty('translate', `${tx}px ${ty}px`);
      });
    };
    hero.addEventListener('mousemove', (ev) => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const r = hero.getBoundingClientRect();
        moveFloats((ev.clientX - r.left) / r.width, (ev.clientY - r.top) / r.height);
        ticking = false;
      });
    });
  }

  // ─── Live ticker tiny jitter ─────────────────────
  const k1 = document.getElementById('kpi1');
  if (k1) {
    let base = 184;
    setInterval(() => {
      base += Math.floor((Math.random() - 0.4) * 3);
      base = Math.max(160, Math.min(220, base));
      k1.textContent = base;
    }, 2400);
  }

  // ─── Smooth-scroll for hash links (extra easing) ─
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (ev) => {
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      ev.preventDefault();
      const y = target.getBoundingClientRect().top + window.scrollY - 60;
      window.scrollTo({ top: y, behavior: 'smooth' });
    });
  });

})();
