/* ==========================================================================
   Serenity — global interactions: theme, RTL, smooth scroll, reveal
   animations, header behaviour, mobile menu, magnetic buttons, counters.
   Runs on every page after components.js has injected the shared markup.
   ========================================================================== */

(function () {
  'use strict';

  /* ---------------------------------------------------------------- theme */
  const root = document.documentElement;
  const THEME_KEY = 'serenity-theme';
  const DIR_KEY = 'serenity-dir';

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    root.classList.toggle('dark', theme === 'dark');
    document.querySelectorAll('.theme-icon-light').forEach((n) => n.classList.toggle('hidden', theme === 'dark'));
    document.querySelectorAll('.theme-icon-dark').forEach((n) => n.classList.toggle('hidden', theme !== 'dark'));
    localStorage.setItem(THEME_KEY, theme);
  }

  function applyDir(dir) {
    root.setAttribute('dir', dir);
    localStorage.setItem(DIR_KEY, dir);
    suppressPhantomNavHover();
  }

  /* Flipping dir mirrors the whole nav (flex order reverses), so a nav item
     the user never touched can end up sitting right under their still-frozen
     cursor. Browsers re-hit-test :hover against the new layout on every
     repaint regardless of whether the pointer actually moved, so that item's
     dropdown pops open on its own — a "popup" that has nothing to do with
     the button that was actually clicked, and a fixed-duration suppression
     doesn't fix it: the instant pointer-events comes back, the still-frozen
     cursor gets re-hit-tested against the same spot and it pops right back
     open. So instead the guard stays up until the cursor genuinely moves —
     only then is hover state actually meaningful again — with a timeout
     fallback for touch/keyboard use where no mousemove will ever come. */
  function suppressPhantomNavHover() {
    const nav = document.querySelector('#site-header nav');
    if (!nav) return;
    nav.style.pointerEvents = 'none';
    let done = false;
    const restore = () => {
      if (done) return;
      done = true;
      nav.style.pointerEvents = '';
      window.removeEventListener('mousemove', restore);
    };
    window.addEventListener('mousemove', restore, { once: true });
    setTimeout(restore, 1200);
  }

  function toggleTheme() {
    applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  }
  function toggleDir() {
    applyDir(root.getAttribute('dir') === 'rtl' ? 'ltr' : 'rtl');
  }

  ['theme-toggle', 'theme-toggle-mobile'].forEach((id) => {
    document.addEventListener('click', (e) => {
      if (e.target.closest('#' + id)) toggleTheme();
    });
  });
  ['rtl-toggle', 'rtl-toggle-mobile'].forEach((id) => {
    document.addEventListener('click', (e) => {
      if (e.target.closest('#' + id)) toggleDir();
    });
  });

  /* ------------------------------------------------------------ preloader */
  window.addEventListener('load', () => {
    const pre = document.getElementById('preloader');
    if (pre) setTimeout(() => pre.classList.add('is-hidden'), 350);
    document.querySelectorAll('img.lazy-img').forEach((img) => {
      if (img.complete) img.classList.add('is-loaded');
      else img.addEventListener('load', () => img.classList.add('is-loaded'), { once: true });
    });
  });

  /* --------------------------------------------------------- mobile menu */
  function openMobileMenu() {
    document.getElementById('mobile-menu')?.classList.add('is-open');
    const bd = document.getElementById('mobile-menu-backdrop');
    if (bd) { bd.classList.remove('pointer-events-none'); bd.classList.add('opacity-100'); }
    document.body.style.overflow = 'hidden';
    document.getElementById('mobile-menu-btn')?.setAttribute('aria-expanded', 'true');
  }
  function closeMobileMenu() {
    document.getElementById('mobile-menu')?.classList.remove('is-open');
    const bd = document.getElementById('mobile-menu-backdrop');
    if (bd) { bd.classList.add('pointer-events-none'); bd.classList.remove('opacity-100'); }
    document.body.style.overflow = '';
    document.getElementById('mobile-menu-btn')?.setAttribute('aria-expanded', 'false');
  }
  document.addEventListener('click', (e) => {
    if (e.target.closest('#mobile-menu-btn')) openMobileMenu();
    if (e.target.closest('#mobile-menu-close') || e.target.closest('#mobile-menu-backdrop')) closeMobileMenu();
    const trigger = e.target.closest('.accordion-trigger');
    if (trigger) {
      const item = trigger.closest('.accordion-item');
      const wasOpen = item.classList.contains('is-open');
      item.parentElement.querySelectorAll('.accordion-item').forEach((i) => i.classList.remove('is-open'));
      if (!wasOpen) item.classList.add('is-open');
    }
  });

  /* The mobile drawer's own open/close state has no idea what the viewport
     is doing — leave it open on a phone, then resize/rotate up past the
     desktop nav breakpoint (lg, 1024px), and it stays open on top of the
     full desktop nav with the page still scroll-locked. Force it closed
     whenever the viewport crosses back into desktop width. */
  const desktopNavQuery = window.matchMedia('(min-width: 1024px)');
  function closeMobileMenuIfDesktop() {
    if (desktopNavQuery.matches) closeMobileMenu();
  }
  desktopNavQuery.addEventListener('change', closeMobileMenuIfDesktop);
  window.addEventListener('resize', closeMobileMenuIfDesktop);

  /* ------------------------------------------------------ sticky header */
  let lastY = window.scrollY;
  function onScrollHeader() {
    const header = document.getElementById('site-header-el');
    const progress = document.getElementById('scroll-progress');
    const y = window.scrollY;
    if (header) {
      header.classList.toggle('is-scrolled', y > 12);
      if (y > lastY && y > 140) header.classList.add('is-hidden');
      else header.classList.remove('is-hidden');
    }
    if (progress) {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
    }
    const btt = document.getElementById('back-to-top');
    if (btt) {
      const show = y > 480;
      btt.classList.toggle('opacity-0', !show);
      btt.classList.toggle('pointer-events-none', !show);
      btt.classList.toggle('translate-y-4', !show);
    }
    lastY = y;
  }
  window.addEventListener('scroll', onScrollHeader, { passive: true });
  document.addEventListener('click', (e) => {
    if (e.target.closest('#back-to-top')) window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* --------------------------------------------------------- smooth scroll */
  let lenis;
  if (window.Lenis) {
    lenis = new Lenis({ duration: 1.1, smoothWheel: true, lerp: 0.1 });
    function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
    if (window.gsap && window.gsap.ticker) {
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    }
    lenis.on('scroll', onScrollHeader);
  }

  /* anchor links smooth-scroll (works with or without Lenis) */
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.getAttribute('href') === '#') return;
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(target, { offset: -90 });
    else target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  /* ------------------------------------------------------------- GSAP */
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  /* -------------------------------------------------------- AOS init */
  if (window.AOS) {
    AOS.init({ duration: 800, easing: 'ease-out-cubic', once: true, offset: 60 });
  }

  /* ----------------------------------- reveal fallback (no AOS needed) */
  const revealObserver = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15 })
    : null;
  function observeReveals() {
    document.querySelectorAll('[data-reveal]:not([data-reveal-bound])').forEach((el) => {
      el.setAttribute('data-reveal-bound', '');
      revealObserver ? revealObserver.observe(el) : el.classList.add('is-visible');
    });
  }

  /* ---------------------------------------------- magnetic btns (delegated
     so buttons injected later by components.js/dashboard.js still work) */
  document.addEventListener('mousemove', (e) => {
    const btn = e.target.closest('.magnetic');
    if (!btn) return;
    const r = btn.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    btn.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
  });
  document.addEventListener('mouseout', (e) => {
    const btn = e.target.closest('.magnetic');
    if (btn && !btn.contains(e.relatedTarget)) btn.style.transform = '';
  });

  /* ------------------------------------------------------------ counters */
  function animateCount(el) {
    const end = parseFloat(el.dataset.count || '0');
    const decimals = (el.dataset.count || '').includes('.') ? 1 : 0;
    if (window.CountUp) {
      const cu = new countUp.CountUp(el, end, { duration: 2.2, decimalPlaces: decimals, suffix: el.dataset.suffix || '' });
      if (!cu.error) cu.start();
      return;
    }
    el.textContent = end + (el.dataset.suffix || '');
  }
  const counterObserver = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) { animateCount(entry.target); counterObserver.unobserve(entry.target); }
        });
      }, { threshold: 0.4 })
    : null;
  function observeCounters() {
    document.querySelectorAll('[data-count]:not([data-count-bound])').forEach((el) => {
      el.setAttribute('data-count-bound', '');
      counterObserver ? counterObserver.observe(el) : animateCount(el);
    });
  }

  /* Elements injected later by components.js / dashboard.js / page scripts
     (header, footer, CTA, cards, FAQ) don't exist yet when this file first
     runs — pages call window.refreshScrollEffects() once they're rendered. */
  window.refreshScrollEffects = function () {
    observeReveals();
    observeCounters();
  };
  refreshScrollEffects();

  /* ------------------------------------------------------------ init on DOM ready */
  document.addEventListener('DOMContentLoaded', () => {
    applyTheme(localStorage.getItem(THEME_KEY) || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
    applyDir(localStorage.getItem(DIR_KEY) || 'ltr');
    onScrollHeader();
  });
})();
