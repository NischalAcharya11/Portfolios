const nav = document.getElementById('nav');
const menuToggle = document.getElementById('menuToggle');
const themeToggle = document.getElementById('themeToggle');
const yearEl = document.getElementById('year');

// Mobile nav
if (menuToggle) {
  menuToggle.addEventListener('click', () => nav.classList.toggle('open'));
}

// Theme
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const stored = localStorage.getItem('theme');
if (stored) document.documentElement.dataset.theme = stored;
else document.documentElement.dataset.theme = prefersDark ? 'dark' : 'light';
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    localStorage.setItem('theme', next);
  });
}

// Year
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Counters
document.querySelectorAll('.num[data-count]').forEach(el => {
  const target = +el.dataset.count;
  let cur = 0;
  const step = Math.max(1, Math.floor(target/60));
  const tick = () => {
    cur += step;
    if (cur >= target) cur = target;
    el.textContent = cur;
    if (cur < target) requestAnimationFrame(tick);
  };
  tick();
});

// Reveal on scroll
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); })
}, {threshold: 0.15});
document.querySelectorAll('[data-animate]').forEach(n => io.observe(n));
