const root=document.documentElement;
const toggle=document.querySelector('.theme-toggle');
let savedTheme;try{savedTheme=localStorage.getItem('bdt-theme')}catch{}
function setTheme(theme){root.dataset.theme=theme;toggle.setAttribute('aria-pressed',String(theme==='dark'));toggle.setAttribute('aria-label',theme==='dark'?'დღის რეჟიმის ჩართვა':'ღამის რეჟიმის ჩართვა');document.querySelector('meta[name="theme-color"]').content=theme==='dark'?'#0d121a':'#ffffff'}
setTheme(savedTheme==='dark'?'dark':'light');
toggle.addEventListener('click',()=>{const theme=root.dataset.theme==='dark'?'light':'dark';setTheme(theme);try{localStorage.setItem('bdt-theme',theme)}catch{}});
document.querySelectorAll('[data-service]').forEach(card=>card.addEventListener('click',()=>{document.getElementById('contact-intro').textContent=card.dataset.service+' — დეტალების შესათანხმებლად დაგვირეკეთ ან მოგვწერეთ Facebook-ზე.'}));
document.getElementById('year').textContent=new Date().getFullYear();

// Reveal the contact number once, when it enters the viewport.
const contactPhone=document.querySelector('.contact .phone');
if('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  contactPhone.classList.add('phone-reveal');
  const phoneObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');phoneObserver.unobserve(entry.target)}});
  },{threshold:0.25});
  phoneObserver.observe(contactPhone);
}

const heroVideo = document.getElementById('hero-video');
const heroPoster = document.querySelector('.film-poster');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

function setParkedPoster() {
  heroPoster.src = root.dataset.theme === 'dark' ? 'assets/car-dark-end.jpg' : 'assets/car-end-hd.jpg';
}

function showParkedTruck() {
  setParkedPoster();
  heroVideo.classList.remove('is-playing');
}

heroVideo.addEventListener('playing', () => {
  heroVideo.classList.add('is-playing');
  setParkedPoster();
});
heroVideo.addEventListener('ended', showParkedTruck);
heroVideo.addEventListener('error', showParkedTruck);
reducedMotion.addEventListener('change', event => {
  if (event.matches) {
    heroVideo.pause();
    showParkedTruck();
  }
});
new MutationObserver(setParkedPoster).observe(root, { attributeFilter: ['data-theme'] });

if (reducedMotion.matches) {
  showParkedTruck();
} else {
  const dark = root.dataset.theme === 'dark';
  heroPoster.src = dark ? 'assets/car-dark-zero.jpg' : 'assets/car-zero-hd.jpg';
  heroVideo.src = dark ? 'assets/car-dark-scrub.mp4' : 'assets/car-1080-scrub.mp4';
  heroVideo.play().catch(showParkedTruck);
}
