// ── NAV SCROLL ──────────────────────────────────
const nav = document.getElementById('siteNav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 20);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ── BURGER ──────────────────────────────────────
const burger = document.getElementById('navBurger');
const drawer = document.getElementById('navDrawer');
if (burger && drawer) {
  burger.addEventListener('click', () => {
    const open = drawer.classList.toggle('is-open');
    burger.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', open);
    drawer.setAttribute('aria-hidden', !open);
  });
  document.addEventListener('click', e => {
    if (!nav.contains(e.target)) {
      drawer.classList.remove('is-open');
      burger.classList.remove('is-open');
      burger.setAttribute('aria-expanded', false);
    }
  });
}

// ── FAQ ACCORDION ───────────────────────────────
document.querySelectorAll('.faq-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if (!wasOpen) item.classList.add('open');
  });
});

// ── PROGRESS BAR ANIMATION ─────────────────────
const bars = document.querySelectorAll('.progress-fill[data-pct]');
if (bars.length) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.width = e.target.dataset.pct + '%';
        io.unobserve(e.target);
      }
    });
  }, { threshold: .3 });
  bars.forEach(b => { b.style.width = '0%'; io.observe(b); });
}

// ── SCROLL REVEAL ───────────────────────────────
const reveals = document.querySelectorAll('[data-reveal]');
if (reveals.length && window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  reveals.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity .55s cubic-bezier(.4,0,.2,1), transform .55s cubic-bezier(.4,0,.2,1)';
  });
  const revealIO = new IntersectionObserver(entries => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        const delay = e.target.dataset.delay || 0;
        setTimeout(() => {
          e.target.style.opacity = '1';
          e.target.style.transform = 'none';
        }, delay);
        revealIO.unobserve(e.target);
      }
    });
  }, { threshold: .15 });
  reveals.forEach(el => revealIO.observe(el));
}

// ── COUNTER ANIMATION ───────────────────────────
function animateCounter(el) {
  const target = parseFloat(el.dataset.target);
  const suffix = el.dataset.suffix || '';
  const prefix = el.dataset.prefix || '';
  const isFloat = el.dataset.float === 'true';
  const duration = 1800;
  const start = performance.now();
  const update = now => {
    const p = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - p, 3);
    const val = target * ease;
    el.textContent = prefix + (isFloat ? val.toFixed(1) : Math.floor(val).toLocaleString()) + suffix;
    if (p < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}
const counters = document.querySelectorAll('[data-target]');
if (counters.length) {
  const cio = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { animateCounter(e.target); cio.unobserve(e.target); }
    });
  }, { threshold: .5 });
  counters.forEach(c => cio.observe(c));
}
