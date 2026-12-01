const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const openingLoader = document.getElementById('openingLoader');
const loaderFlowerRain = document.getElementById('loaderFlowerRain');
const loaderStartedAt = Date.now();

function createLoaderFlower() {
  if (!loaderFlowerRain || openingLoader.classList.contains('is-leaving')) return;
  const flower = document.createElement('span');
  flower.className = 'loader-flower';
  flower.textContent = Math.random() > 0.45 ? '🌸' : (Math.random() > 0.5 ? '🌹' : '❀');
  flower.style.setProperty('--loader-left', `${Math.random() * 96}%`);
  flower.style.setProperty('--loader-size', `${15 + Math.random() * 20}px`);
  flower.style.setProperty('--loader-duration', `${3.2 + Math.random() * 2}s`);
  flower.style.setProperty('--loader-drift', `${-70 + Math.random() * 140}px`);
  flower.style.setProperty('--loader-opacity', `${0.62 + Math.random() * 0.36}`);
  loaderFlowerRain.appendChild(flower);
  flower.addEventListener('animationend', () => flower.remove(), { once: true });
}

let loaderFlowerTimer;
if (!reduceMotion) {
  for (let i = 0; i < 18; i += 1) setTimeout(createLoaderFlower, i * 130);
  loaderFlowerTimer = setInterval(createLoaderFlower, 210);
}

setTimeout(() => {
  clearInterval(loaderFlowerTimer);
  openingLoader.classList.add('is-leaving');
  document.body.classList.remove('loader-active');
  setTimeout(() => openingLoader.remove(), 750);
}, Math.max(0, 5000 - (Date.now() - loaderStartedAt)));

const roseLayer = document.querySelector('.petal-layer');

function createRose() {
  if (reduceMotion || document.hidden) return;
  const rose = document.createElement('span');
  rose.className = 'falling-rose';
  rose.textContent = Math.random() > 0.18 ? '🌹' : '🌸';
  rose.style.setProperty('--left', `${Math.random() * 96}%`);
  rose.style.setProperty('--size', `${16 + Math.random() * 17}px`);
  rose.style.setProperty('--duration', `${8 + Math.random() * 7}s`);
  rose.style.setProperty('--drift', `${-90 + Math.random() * 180}px`);
  rose.style.setProperty('--opacity', `${0.55 + Math.random() * 0.4}`);
  roseLayer.appendChild(rose);
  rose.addEventListener('animationend', () => rose.remove(), { once: true });
}

if (!reduceMotion) {
  for (let i = 0; i < 6; i += 1) setTimeout(createRose, i * 520);
  setInterval(createRose, 1050);
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.14, rootMargin: '0px 0px -30px' });

document.querySelectorAll('.reveal:not(.is-visible)').forEach((section) => observer.observe(section));

const parallaxItems = [...document.querySelectorAll('[data-parallax]')];
let parallaxFrame = null;

function updateParallax() {
  const viewportCenter = window.innerHeight / 2;

  parallaxItems.forEach((item) => {
    const bounds = item.getBoundingClientRect();
    if (bounds.bottom < -200 || bounds.top > window.innerHeight + 200) return;

    const speed = Number(item.dataset.parallaxSpeed || 0.05);
    const itemCenter = bounds.top + bounds.height / 2;
    const distance = (viewportCenter - itemCenter) * speed;
    const offset = Math.max(-70, Math.min(70, distance));
    item.style.setProperty('--parallax-y', `${offset.toFixed(2)}px`);
  });

  parallaxFrame = null;
}

function requestParallaxUpdate() {
  if (reduceMotion || parallaxFrame !== null) return;
  parallaxFrame = window.requestAnimationFrame(updateParallax);
}

if (!reduceMotion && parallaxItems.length) {
  updateParallax();
  window.addEventListener('scroll', requestParallaxUpdate, { passive: true });
  window.addEventListener('resize', requestParallaxUpdate);
}

const eventDate = new Date('2026-12-14T18:00:00+05:30').getTime();
const countdownIds = ['days', 'hours', 'minutes', 'seconds'];

function updateCountdown() {
  const distance = eventDate - Date.now();
  const values = distance > 0
    ? [Math.floor(distance / 86400000), Math.floor(distance / 3600000) % 24, Math.floor(distance / 60000) % 60, Math.floor(distance / 1000) % 60]
    : [0, 0, 0, 0];
  countdownIds.forEach((id, index) => { document.getElementById(id).textContent = String(values[index]).padStart(2, '0'); });
}

updateCountdown();
setInterval(updateCountdown, 1000);


