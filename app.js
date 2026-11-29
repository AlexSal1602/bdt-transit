const root = document.documentElement;
const toggle = document.querySelector('.theme-toggle');
const themeColor = document.querySelector('meta[name="theme-color"]');
const poster = document.querySelector('.film-poster');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function setTheme(theme) {
  const dark = theme === 'dark';
  root.dataset.theme = theme;
  toggle.setAttribute('aria-pressed', String(dark));
  toggle.setAttribute('aria-label', dark ? 'დღის რეჟიმის ჩართვა' : 'ღამის რეჟიმის ჩართვა');
  themeColor.content = dark ? '#0d121a' : '#ffffff';
  if (poster) poster.src = dark ? '/assets/truck-dark.webp' : '/assets/truck-light.webp';
}

let initialTheme = 'light';
try {
  if (localStorage.getItem('bdt-theme') === 'dark') initialTheme = 'dark';
} catch {}
setTheme(initialTheme);
toggle.addEventListener('click', () => {
  const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(theme);
  try { localStorage.setItem('bdt-theme', theme); } catch {}
});

document.getElementById('year').textContent = new Date().getFullYear();

const contactPhone = document.querySelector('.contact .phone');
if (contactPhone && 'IntersectionObserver' in window && !reducedMotion.matches) {
  contactPhone.classList.add('phone-reveal');
  const observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) {
      contactPhone.classList.add('is-visible');
      observer.disconnect();
    }
  }, { threshold: 0.25 });
  observer.observe(contactPhone);
}

const heroVideo = document.getElementById('hero-video');
if (heroVideo) {
  const showPoster = () => heroVideo.classList.remove('is-playing');
  heroVideo.addEventListener('playing', () => heroVideo.classList.add('is-playing'));
  heroVideo.addEventListener('ended', showPoster);
  heroVideo.addEventListener('error', showPoster);
  reducedMotion.addEventListener('change', event => {
    if (event.matches) {
      heroVideo.pause();
      showPoster();
    }
  });

  // Paint the parked truck before downloading the one-shot animation.
  function startVideo() {
    if (reducedMotion.matches || navigator.connection?.saveData) return;
    heroVideo.src = root.dataset.theme === 'dark' ? '/assets/truck-dark.mp4' : '/assets/truck-light.mp4';
    heroVideo.play().catch(showPoster);
  }
  if (document.readyState === 'complete') startVideo();
  else window.addEventListener('load', startVideo, { once: true });
}
