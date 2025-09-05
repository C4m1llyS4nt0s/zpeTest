// Carrossel
document.addEventListener('DOMContentLoaded', () => {
  const carousel = document.querySelector('.carousel-cards');
  const prev = document.querySelector('.carousel-button.prev');
  const next = document.querySelector('.carousel-button.next');
  if (!carousel || !prev || !next) return;

  const gap = 20;
  const step = () => {
    const c = carousel.querySelector('.carousel-card');
    return c ? c.getBoundingClientRect().width + gap : 0;
  };
  let amount = step();

  prev.addEventListener('click', () => carousel.scrollBy({ left: -amount, behavior: 'smooth' }));
  next.addEventListener('click', () => carousel.scrollBy({ left:  amount, behavior: 'smooth' }));
  window.addEventListener('resize', () => { amount = step(); });
});

// Menu Mobile
(() => {
  const header = document.querySelector('.header');
  const btn = document.querySelector('.menu-toggle');
  const sheet = document.getElementById('mobile-menu');
  if (!header || !btn || !sheet) return;

  const toggle = (force) => {
    const open = force ?? !header.classList.contains('header--open');
    header.classList.toggle('header--open', open);
    document.documentElement.classList.toggle('html-lock', open);
    btn.setAttribute('aria-expanded', String(open));
  };

  btn.addEventListener('click', () => toggle());
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') toggle(false); });
  sheet.addEventListener('click', (e) => { if (e.target.closest('a')) toggle(false); });
})();
