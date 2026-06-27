const themeToggle = document.querySelector('.theme-toggle');
const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme === 'light') document.body.removeAttribute('data-theme');
const syncThemeLabel = () => {
  const isDark = document.body.getAttribute('data-theme') === 'dark';
  if (themeToggle) {
    themeToggle.textContent = isDark ? 'Light' : 'Dark';
    themeToggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
  }
};
syncThemeLabel();
themeToggle?.addEventListener('click', () => {
  const isDark = document.body.getAttribute('data-theme') === 'dark';
  if (isDark) {
    document.body.removeAttribute('data-theme');
    localStorage.setItem('portfolio-theme', 'light');
  } else {
    document.body.setAttribute('data-theme', 'dark');
    localStorage.setItem('portfolio-theme', 'dark');
  }
  syncThemeLabel();
});

const menuBtn = document.querySelector('.menu-btn');
const nav = document.querySelector('.nav-links');
menuBtn?.addEventListener('click', () => nav.classList.toggle('open'));
nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

document.getElementById('year').textContent = new Date().getFullYear();

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.14 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const parallaxItems = document.querySelectorAll('.hero-visual, .hero-project .project-phones');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  parallaxItems.forEach((el, i) => {
    const move = Math.min(28, y * 0.018 * (i + 1));
    el.style.transform = `translateY(${move}px)`;
  });
}, { passive: true });
