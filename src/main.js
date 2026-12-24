// Portfolio orchestrator — Barath Kishor S C.
// Plays the hero intro video immediately (zero delay) while the sleek
// architectural curtain unveils the portfolio with a grand keynote entrance.

import { initUniverse } from './scene2/boot2.js';
import { initChrono } from './scene3/boot3.js';
import { initGallery } from './scene4/boot4.js';
import { initFinale } from './scene6/boot6.js';

if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

const root = document.documentElement;
const heroWrap = document.getElementById('heroStage');
const heroVideo = document.getElementById('heroVideo');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

let heroOnScreen = true;

function playHeroVideo() {
  if (!heroVideo || reduced || !heroOnScreen) return;
  heroVideo.play().catch(() => {
    const retry = () => {
      if (heroOnScreen) heroVideo.play().catch(() => {});
    };
    window.addEventListener('pointerdown', retry, { once: true });
    window.addEventListener('scroll', retry, { once: true });
  });
}

function main() {
  // Start hero video playback IMMEDIATELY (zero delay)
  if (heroVideo) {
    heroVideo.muted = true;
    heroVideo.defaultMuted = true;
    playHeroVideo();
  }

  // Trigger grand architectural curtain unveil + staggered typography entrance
  if (reduced) {
    root.classList.add('is-video-live', 'is-unveiled', 'is-opened');
  } else {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        root.classList.add('is-video-live', 'is-unveiled');
      });
    });
    // Remove curtain overlay from layout after it finishes parting
    setTimeout(() => root.classList.add('is-opened'), 2000);
  }

  // Initialise all scenes below the hero
  initUniverse().catch((e) => console.warn('[barath] scene2 unavailable:', e.message));
  initChrono().catch((e) => console.warn('[barath] scene3 unavailable:', e.message));
  initGallery().catch((e) => console.warn('[barath] scene4 unavailable:', e.message));
  initFinale().catch((e) => console.warn('[barath] finale unavailable:', e.message));
}

// Mobile menu
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
function setMenu(open) {
  if (!burger || !menu) return;
  burger.setAttribute('aria-expanded', String(open));
  root.classList.toggle('is-menu', open);
  if (open) menu.hidden = false;
  else setTimeout(() => { if (!root.classList.contains('is-menu')) menu.hidden = true; }, 360);
}
burger?.addEventListener('click', () =>
  setMenu(burger.getAttribute('aria-expanded') !== 'true'));
menu?.addEventListener('click', (e) => {
  if (e.target.closest('a')) setMenu(false);
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && root.classList.contains('is-menu')) setMenu(false);
});

// Smooth scrolling + active link highlight across header and mobile menu
const navLinks = [...document.querySelectorAll('a[data-nav]')];
function setActiveNav(href) {
  navLinks.forEach((n) => n.classList.toggle('is-active', n.getAttribute('href') === href));
}

function goToSection(href) {
  if (root.classList.contains('is-menu')) setMenu(false);
  setActiveNav(href);
  if (href === '#top') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    history.replaceState(null, '', '#top');
    return;
  }
  const target = document.querySelector(href);
  if (!target) return;
  const top = target.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top, behavior: 'smooth' });
  history.replaceState(null, '', href);
}

navLinks.forEach((a) => {
  a.addEventListener('click', (e) => {
    const href = a.getAttribute('href');
    if (!href || !href.startsWith('#')) return;
    e.preventDefault();
    goToSection(href);
  });
});

// Keep active navbar underline synced while scrolling naturally
const sections = [
  ['#top', document.querySelector('.hero-spacer')],
  ['#universe', document.getElementById('universe')],
  ['#chrono', document.getElementById('chrono')],
  ['#gallery', document.getElementById('gallery')],
  ['#fin', document.getElementById('fin')],
].filter(([, el]) => !!el);

function syncActiveNav() {
  const probe = window.scrollY + window.innerHeight * 0.35;
  let active = '#top';
  for (const [href, el] of sections) {
    const y = el.getBoundingClientRect().top + window.scrollY;
    if (probe >= y) active = href;
  }
  setActiveNav(active);
}
window.addEventListener('scroll', syncActiveNav, { passive: true });
syncActiveNav();

// Support direct hash navigation on load (e.g. /#projects)
if (location.hash && document.querySelector(location.hash)) {
  setTimeout(() => goToSection(location.hash), 80);
}

// Pause hero video decoder when scrolled away or tab hidden
if (heroWrap && 'IntersectionObserver' in window) {
  const spacer = document.querySelector('.hero-spacer');
  if (spacer) {
    new IntersectionObserver(([e]) => {
      heroOnScreen = e.isIntersecting;
      if (!heroVideo) return;
      if (e.isIntersecting) {
        heroWrap.style.visibility = '';
        if (!reduced) playHeroVideo();
      } else {
        heroVideo.pause();
        heroWrap.style.visibility = 'hidden';
      }
    }, { threshold: 0 }).observe(spacer);
  }
}

document.addEventListener('visibilitychange', () => {
  if (!heroVideo) return;
  if (document.visibilityState === 'hidden') heroVideo.pause();
  else if (heroOnScreen && !reduced) playHeroVideo();
});

main();
