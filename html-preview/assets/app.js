document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => mobileMenu.classList.toggle('open'));
    mobileMenu.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => mobileMenu.classList.remove('open'));
    });
  }

  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '-40px' }
    );
    revealEls.forEach((el) => obs.observe(el));
  }

  const typingEl = document.getElementById('typingText');
  if (typingEl && window.__typingLines) {
    let li = 0;
    let text = '';
    let del = false;
    const tick = () => {
      const full = window.__typingLines[li];
      if (!del) {
        text = full.slice(0, text.length + 1);
        if (text === full) setTimeout(() => { del = true; tick(); }, 2000);
        else setTimeout(tick, 45);
      } else {
        text = full.slice(0, text.length - 1);
        if (!text.length) {
          del = false;
          li = (li + 1) % window.__typingLines.length;
          setTimeout(tick, 300);
        } else setTimeout(tick, 28);
      }
      typingEl.textContent = text;
    };
    tick();
  }

  ['marqueeTrack', 'certMarqueeTrack'].forEach((id) => {
    const track = document.getElementById(id);
    if (track && track.children.length) track.innerHTML += track.innerHTML;
  });

  document.querySelectorAll('[data-count]').forEach((el) => {
    const target = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const isDec = target % 1 !== 0;
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      const start = performance.now();
      const dur = 1400;
      const step = (now) => {
        const p = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        const v = target * eased;
        el.textContent = (isDec ? v.toFixed(1) : Math.floor(v)) + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      obs.disconnect();
    });
    obs.observe(el);
  });

  const tests = window.__testimonials;
  if (tests && tests.length) {
    let ti = 0;
    const q = document.getElementById('testQuote');
    const a = document.getElementById('testAuthor');
    const r = document.getElementById('testRole');
    const dots = document.getElementById('testDots');
    const showT = (i) => {
      ti = i;
      if (q) q.textContent = '"' + tests[i].q + '"';
      if (a) a.textContent = '— ' + tests[i].author;
      if (r) r.textContent = tests[i].role;
      dots?.querySelectorAll('button').forEach((b, j) => b.classList.toggle('active', j === i));
    };
    tests.forEach((_, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.addEventListener('click', () => showT(i));
      dots?.appendChild(b);
    });
    document.getElementById('testPrev')?.addEventListener('click', () => showT((ti - 1 + tests.length) % tests.length));
    document.getElementById('testNext')?.addEventListener('click', () => showT((ti + 1) % tests.length));
    showT(0);
    setInterval(() => showT((ti + 1) % tests.length), 7000);
  }

  document.querySelectorAll('.faq-item').forEach((item) => {
    const btn = item.querySelector('button');
    btn?.addEventListener('click', () => {
      const open = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach((i) => i.classList.remove('open'));
      if (!open) item.classList.add('open');
    });
  });

  document.querySelectorAll('.chart-bars span').forEach((bar, i) => {
    bar.style.animationDelay = i * 0.15 + 's';
    bar.style.height = bar.style.height || (40 + (i % 5) * 12) + '%';
  });
});
