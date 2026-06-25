const nav = document.getElementById('siteNav');
const burger = document.getElementById('navBurger');
const drawer = document.getElementById('navDrawer');

if (burger && drawer && nav) {
  burger.addEventListener('click', () => {
    const open = drawer.classList.toggle('is-open');
    burger.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    drawer.setAttribute('aria-hidden', String(!open));
  });

  document.addEventListener('click', event => {
    if (!nav.contains(event.target)) {
      drawer.classList.remove('is-open');
      burger.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
      drawer.setAttribute('aria-hidden', 'true');
    }
  });
}

document.querySelectorAll('.faq-btn').forEach(button => {
  button.addEventListener('click', () => {
    const item = button.closest('.faq-item');
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(entry => entry.classList.remove('open'));
    if (!wasOpen) item.classList.add('open');
  });
});
