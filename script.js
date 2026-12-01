document.getElementById('year').textContent = new Date().getFullYear();

const themeToggle = document.querySelector('.theme-toggle');
const themeColor = document.querySelector('meta[name="theme-color"]');
function updateThemeControl() {
  const isLight = document.documentElement.dataset.theme === 'light';
  const label = `Switch to ${isLight ? 'dark' : 'light'} mode`;
  themeToggle.setAttribute('aria-label', label);
  themeToggle.title = label;
  themeToggle.setAttribute('aria-pressed', String(isLight));
  themeColor.content = isLight ? '#ffffff' : '#000000';
}
updateThemeControl();
themeToggle.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('portfolio-theme', next); } catch (e) {}
  updateThemeControl();
});

if (window.gsap && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
  intro.from('.nav', { opacity: 0, y: -12, duration: .5 })
    .from('.hero-kicker', { opacity: 0, y: 10, duration: .4 }, '-=.2')
    .from('.hero h1 span', { opacity: 0, y: 34, duration: .7, stagger: .08 }, '-=.3')
    .from('.hero-lead, .hero-actions', { opacity: 0, y: 12, duration: .52, stagger: .06 }, '-=.38')
    .from('.portrait-frame img', { scale: 1.05, duration: 1.1 }, 0);

  if (window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.create({
      trigger: '.statement',
      start: 'top 70%',
      once: true,
      onEnter: () => document.querySelector('.statement').classList.add('is-active')
    });
  } else {
    document.querySelector('.statement').classList.add('is-active');
  }
} else {
  document.querySelector('.statement').classList.add('is-active');
}
