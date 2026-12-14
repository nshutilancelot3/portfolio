document.documentElement.classList.add('js');

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Mobile menu */
const button = document.querySelector('.menu-button');
const menu = document.querySelector('.nav-links');

function setMenu(open) {
  menu.classList.toggle('open', open);
  button.setAttribute('aria-expanded', String(open));
  button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

button.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', event => { if (event.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); button.focus(); }
});
document.addEventListener('click', event => {
  if (menu.classList.contains('open') && !event.target.closest('nav')) setMenu(false);
});

/* Fade-in on scroll and stat counters */
function countUp(el) {
  const target = parseFloat(el.dataset.count);
  const decimals = Number(el.dataset.decimals || 0);
  if (reduceMotion) return;
  const start = performance.now();
  const duration = 1200;
  function frame(now) {
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = (target * eased).toFixed(decimals);
    if (t < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

const items = document.querySelectorAll('.fade-in');
const counters = document.querySelectorAll('[data-count]');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      if (entry.target.dataset.count) countUp(entry.target);
      else entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.05 });
  items.forEach(item => observer.observe(item));
  counters.forEach(item => observer.observe(item));

  /* Highlight the nav link for the section in view */
  const links = new Map([...menu.querySelectorAll('a')].map(a => [a.getAttribute('href').slice(1), a]));
  const spy = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(a => a.removeAttribute('aria-current'));
      const link = links.get(entry.target.id);
      if (link) link.setAttribute('aria-current', 'true');
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main section[id]').forEach(section => spy.observe(section));
} else {
  items.forEach(item => item.classList.add('visible'));
}

/* Scroll progress bar and back-to-top button */
const progress = document.querySelector('.progress');
const toTop = document.querySelector('.to-top');
let ticking = false;
function onScroll() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = max > 0 ? window.scrollY / max : 0;
  progress.style.transform = `scaleX(${ratio})`;
  toTop.classList.toggle('show', window.scrollY > window.innerHeight * 0.8);
  ticking = false;
}
window.addEventListener('scroll', () => {
  if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
}, { passive: true });
onScroll();

/* Rotating hero role */
const role = document.querySelector('.role');
if (role && !reduceMotion) {
  const roles = role.dataset.roles.split('|');
  let index = 0;
  setInterval(() => {
    role.classList.add('swap');
    setTimeout(() => {
      index = (index + 1) % roles.length;
      role.textContent = roles[index];
      role.classList.remove('swap');
    }, 300);
  }, 2800);
}

/* Project filters */
const chips = document.querySelectorAll('.chip');
const cards = document.querySelectorAll('#project-grid .card');
chips.forEach(chip => chip.addEventListener('click', () => {
  const filter = chip.dataset.filter;
  chips.forEach(c => {
    const active = c === chip;
    c.classList.toggle('active', active);
    c.setAttribute('aria-pressed', String(active));
  });
  cards.forEach(card => {
    const match = filter === 'all' || card.dataset.cat.split(' ').includes(filter);
    card.hidden = !match;
    if (match) card.classList.add('visible');
  });
}));

/* Footer year */
document.getElementById('year').textContent = new Date().getFullYear();
