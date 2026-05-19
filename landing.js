/* ═══════════════════════════════════════════════════════════════
   BAKLAVA LABS · LIGHT CINEMATIC LANDING — INTERACTIONS
   ═══════════════════════════════════════════════════════════════ */

(() => {
  /* ─── NAV SCROLL ─── */
  const nav = document.getElementById('nav');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ─── REVEAL ON SCROLL + COUNT-UP ─── */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');

      // intel-card animations (bars, segments, chart)
      if (e.target.classList.contains('intel-card')) {
        e.target.classList.add('in-view');
      }

      // count-up for stat numbers
      const countEl = e.target.querySelector ? e.target.querySelector('[data-count]') : null;
      const target_el = e.target.dataset && e.target.dataset.count ? e.target : countEl;
      if (target_el && target_el.dataset.count) {
        const target = +target_el.dataset.count;
        const dur = 1200;
        const start = performance.now();
        const tick = (t) => {
          const p = Math.min((t - start) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          target_el.textContent = Math.round(target * eased);
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
      io.unobserve(e.target);
    });
  }, { threshold: .15 });

  document.querySelectorAll('.reveal, [data-count], .intel-card').forEach(el => io.observe(el));

  /* ─── MARQUEE FILL ─── */
  const agents = [
    '👑 Mudur', '💰 Pricing', '📊 Menu Engineering', '👥 Vardiya', '↩ İade',
    '♻ Atık Tahmini', '📦 Tedarikçi', '🥘 Reçete', '📸 Visual Content', '🎬 Reels Studio',
    '💬 Yorum Yanıt', '🎯 Kampanya', '🌐 Çoklu Dil', '📞 Sesli Sipariş', '📱 WhatsApp',
    '⚠ Alerjen', '🔁 CRM Win-Back', '📋 Compliance', '🗺 Rakip Harita', '⛏ Yorum Madenci',
    '🔍 Menü Casusu', '🕳 Boşluk Analizi', '📈 Trend Avcısı', '🏷 Kampanya Takipçi',
    '⭐ Influencer', '⏱ Wait Time', '📅 Calendar', '🤖 Auto-Post', '💌 DM Yanıt',
    '📷 UGC', '👥 Topluluk', '🎭 Sentiment', '🎥 YOLOv11', '🔮 Forecast',
    '🎯 Segment', '🚨 Anomali', '✨ Recommender'
  ];
  const marquee = document.getElementById('marquee');
  if (marquee) {
    const html = agents.map(a => `<div class="marquee-item">${a}<span class="dot"></span></div>`).join('');
    marquee.innerHTML = html + html;
  }

  /* ─── HERO PARTICLE CANVAS (soft, light themed) ─── */
  const canvas = document.getElementById('hero-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let W, H, particles, raf;

    const COLORS = [
      'rgba(13,110,59,.35)',
      'rgba(155,204,79,.4)',
      'rgba(212,162,74,.35)',
      'rgba(13,110,59,.2)',
    ];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      W = canvas.width = rect.width * dpr;
      H = canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
    };

    const initParticles = () => {
      const rect = canvas.getBoundingClientRect();
      const count = Math.min(60, Math.floor((rect.width * rect.height) / 18000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * rect.width,
        y: Math.random() * rect.height,
        vx: (Math.random() - .5) * .3,
        vy: (Math.random() - .5) * .3,
        r: Math.random() * 2 + .6,
        c: COLORS[Math.floor(Math.random() * COLORS.length)],
      }));
    };

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);

      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > rect.width) p.vx *= -1;
        if (p.y < 0 || p.y > rect.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.c;
        ctx.fill();
      });

      // soft connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i], b = particles[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 120) {
            ctx.strokeStyle = `rgba(13,110,59,${(1 - d / 120) * .07})`;
            ctx.lineWidth = .6;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      raf = requestAnimationFrame(draw);
    };

    resize();
    draw();
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        cancelAnimationFrame(raf);
        resize();
        draw();
      }, 200);
    });
  }

  /* ─── SMOOTH SCROLL ─── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href').slice(1);
      if (!id) return;
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  /* ─── CTA FORM ─── */
  const form = document.getElementById('cta-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input');
      const email = input.value.trim();
      if (!email) return;
      try { localStorage.setItem('baklava_beta_email', email); } catch (_) {}
      const btn = form.querySelector('button');
      const orig = btn.textContent;
      btn.textContent = '✓ Eklendi!';
      btn.style.background = '#9bcc4f';
      input.value = '';
      setTimeout(() => { btn.textContent = orig; btn.style.background = ''; }, 2400);
    });
  }

  /* ─── GENAI TYPING EFFECT ─── */
  const typingEl = document.querySelector('.genai-typing span');
  if (typingEl) {
    const text = typingEl.textContent;
    typingEl.textContent = '';
    let i = 0;
    const typeIO = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        typeIO.unobserve(e.target);
        const typeChar = () => {
          if (i < text.length) {
            typingEl.textContent += text[i++];
            setTimeout(typeChar, 35 + Math.random() * 30);
          }
        };
        setTimeout(typeChar, 600);
      });
    }, { threshold: .3 });
    typeIO.observe(typingEl.closest('.intel-card'));
  }

})();
