/* ==========================================================================
   Serenity — shared UI components (Header, Mobile Menu, Footer, CTA, Breadcrumb)
   Rendered via JS so markup lives in exactly one place, yet every page still
   opens directly in the browser (no fetch()/CORS issues with file://).
   ========================================================================== */

const NAV_LINKS = [
  { label: 'Home', type: 'dropdown', items: [
    { label: 'Home — Studio', href: 'index.html' },
    { label: 'Home — Retreat', href: 'home-2.html' },
  ]},
  { label: 'About', href: 'about.html' },
  { label: 'Services', type: 'mega' },
  { label: 'Blog', type: 'dropdown', items: [
    { label: 'Blog Grid', href: 'blog.html' },
    { label: 'Blog Details', href: 'blog-details.html' },
  ]},
  { label: 'Pricing', href: 'pricing.html' },
  { label: 'Contact', href: 'contact.html' },
];

function iconSvg(name) {
  const icons = {
    sun: '<svg viewBox="0 0 24 24" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" stroke-linecap="round"/></svg>',
    moon: '<svg viewBox="0 0 24 24" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5Z" stroke-linejoin="round"/></svg>',
    globe: '<svg viewBox="0 0 24 24" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 6 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-6-3.8-9s1.3-6.3 3.8-9Z"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" class="w-4 h-4 accordion-chevron transition-transform duration-300" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    menu: '<svg viewBox="0 0 24 24" class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h16M4 12h16M4 17h16" stroke-linecap="round"/></svg>',
    close: '<svg viewBox="0 0 24 24" class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 6l12 12M18 6 6 18" stroke-linecap="round"/></svg>',
    arrowUpRight: '<svg viewBox="0 0 24 24" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17 17 7M8 7h9v9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    arrowUp: '<svg viewBox="0 0 24 24" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 19V5M5 12l7-7 7 7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  };
  return icons[name] || '';
}

function renderHeader(activePage) {
  const el = document.getElementById('site-header');
  if (!el) return;

  const desktopLinks = NAV_LINKS.map((link) => {
    const isActive = link.href === activePage;
    if (link.type === 'dropdown') {
      return `
      <div class="relative group">
        <button class="nav-link flex items-center gap-1 py-2 text-sm font-medium tracking-wide focus-ring rounded" aria-haspopup="true">
          ${link.label}${iconSvg('chevron')}
        </button>
        <div class="mega-panel absolute ltr:left-0 rtl:right-0 top-full mt-3 w-56 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] shadow-soft p-2">
          ${link.items.map((i) => `<a href="${i.href}" class="block rounded-xl px-4 py-2.5 text-sm hover:bg-emerald-500/10 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">${i.label}</a>`).join('')}
        </div>
      </div>`;
    }
    if (link.type === 'mega') {
      return `
      <div class="relative group">
        <button class="nav-link flex items-center gap-1 py-2 text-sm font-medium tracking-wide focus-ring rounded" aria-haspopup="true">
          ${link.label}${iconSvg('chevron')}
        </button>
        <div class="mega-panel absolute ltr:left-1/2 rtl:right-1/2 ltr:-translate-x-1/2 rtl:translate-x-1/2 top-full mt-3 w-[640px] max-w-[92vw] rounded-3xl border border-[var(--border)] bg-[var(--bg-elevated)] shadow-soft p-6 grid grid-cols-2 gap-2">
          ${SERVICES.map((s) => `
            <a href="service-details.html?service=${s.slug}" class="flex items-start gap-3 rounded-2xl p-3 hover:bg-emerald-500/10 transition-colors">
              <span class="w-10 h-10 shrink-0 rounded-xl bg-gradient-to-br from-emerald-500 to-amber-500 flex items-center justify-center text-white"><i class='bx ${s.icon} text-lg'></i></span>
              <span>
                <span class="block text-sm font-semibold">${s.title}</span>
                <span class="block text-xs text-[var(--text-muted)] mt-0.5">${s.duration} · ${s.level}</span>
              </span>
            </a>`).join('')}
          <a href="services.html" class="col-span-2 mt-1 flex items-center justify-center gap-2 rounded-2xl border border-dashed border-emerald-400/40 py-3 text-sm font-semibold text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/10 transition-colors">
            View all classes ${iconSvg('arrowUpRight')}
          </a>
        </div>
      </div>`;
    }
    return `<a href="${link.href}" class="nav-link py-2 text-sm font-medium tracking-wide focus-ring rounded ${isActive ? 'is-active text-[var(--text)]' : ''}">${link.label}</a>`;
  }).join('');

  el.innerHTML = `
  <a href="#main-content" class="skip-link">Skip to content</a>
  <header id="site-header-el" class="glass-header fixed top-0 inset-x-0 z-50">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 pt-3">
      <div class="nav-float rounded-full flex items-center justify-between h-16 pl-4 pr-3 sm:pl-5 sm:pr-4">
        <a href="index.html" class="flex items-center gap-2.5 shrink-0 focus-ring rounded" aria-label="${SITE.name} home">
          <span class="logo-mark w-9 h-9 rounded-full flex items-center justify-center text-white shrink-0"><i class='bx bxs-yin-yang text-lg'></i></span>
          <span class="font-display font-semibold text-lg leading-none hidden sm:inline">${SITE.name}</span>
        </a>

        <nav class="hidden lg:flex items-center gap-7" aria-label="Primary">${desktopLinks}</nav>

        <div class="hidden lg:flex items-center gap-2">
          <button id="rtl-toggle" type="button" class="w-9 h-9 rounded-full border border-[var(--border)] flex items-center justify-center hover:border-emerald-400 transition-colors focus-ring" aria-label="Toggle text direction" title="Toggle LTR / RTL">${iconSvg('globe')}</button>
          <button id="theme-toggle" type="button" class="w-9 h-9 rounded-full border border-[var(--border)] flex items-center justify-center hover:border-emerald-400 transition-colors focus-ring" aria-label="Toggle dark mode">
            <span class="theme-icon-light">${iconSvg('sun')}</span>
            <span class="theme-icon-dark hidden">${iconSvg('moon')}</span>
          </button>
          <a href="login.html" class="text-sm font-medium hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors px-3">Login</a>
          <a href="contact.html" class="btn btn-primary magnetic text-sm !py-2.5 !px-5">Book a Class</a>
        </div>

        <button id="mobile-menu-btn" type="button" class="lg:hidden w-10 h-10 rounded-full border border-[var(--border)] flex items-center justify-center focus-ring" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu">${iconSvg('menu')}</button>
      </div>
    </div>
  </header>`;
}

function renderMobileMenu() {
  const el = document.getElementById('site-mobile-menu');
  if (!el) return;

  const items = NAV_LINKS.map((link, idx) => {
    if (link.type === 'dropdown' || link.type === 'mega') {
      const subitems = link.type === 'mega'
        ? SERVICES.map((s) => `<a href="service-details.html?service=${s.slug}" class="block py-2 text-sm text-[var(--text-muted)] hover:text-sage-600">${s.title}</a>`).join('')
        : link.items.map((i) => `<a href="${i.href}" class="block py-2 text-sm text-[var(--text-muted)] hover:text-sage-600">${i.label}</a>`).join('');
      return `
      <div class="accordion-item border-b border-[var(--border)]">
        <button type="button" class="accordion-trigger w-full flex items-center justify-between py-4 font-display font-semibold text-lg" aria-expanded="false">
          ${link.label}${iconSvg('chevron')}
        </button>
        <div class="accordion-panel pl-2">${subitems}</div>
      </div>`;
    }
    return `<div class="border-b border-[var(--border)]"><a href="${link.href}" class="block py-4 font-display font-semibold text-lg">${link.label}</a></div>`;
  }).join('');

  el.innerHTML = `
  <div id="mobile-menu-backdrop" class="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 opacity-0 pointer-events-none transition-opacity duration-500"></div>
  <div id="mobile-menu" class="fixed top-0 ltr:right-0 rtl:left-0 z-50 h-full w-full sm:w-[86%] sm:max-w-sm bg-[var(--bg-elevated)] shadow-2xl flex flex-col">
    <div class="flex items-center justify-between px-6 h-20 border-b border-[var(--border)]">
      <span class="font-display font-semibold text-lg">Menu</span>
      <button id="mobile-menu-close" type="button" class="w-10 h-10 rounded-full border border-[var(--border)] flex items-center justify-center focus-ring" aria-label="Close menu">${iconSvg('close')}</button>
    </div>
    <nav class="flex-1 overflow-y-auto px-6 pt-2" aria-label="Mobile Primary">${items}</nav>
    <div class="px-6 py-6 border-t border-[var(--border)] space-y-3">
      <div class="flex items-center gap-3">
        <button id="rtl-toggle-mobile" type="button" class="flex-1 h-11 rounded-full border border-[var(--border)] flex items-center justify-center gap-2 text-sm focus-ring">${iconSvg('globe')} <span>RTL</span></button>
        <button id="theme-toggle-mobile" type="button" class="flex-1 h-11 rounded-full border border-[var(--border)] flex items-center justify-center gap-2 text-sm focus-ring">
          <span class="theme-icon-light">${iconSvg('sun')}</span><span class="theme-icon-dark hidden">${iconSvg('moon')}</span><span>Theme</span>
        </button>
      </div>
      <a href="login.html" class="btn btn-outline w-full">Member Login</a>
      <a href="contact.html" class="btn btn-primary w-full">Book a Class</a>
    </div>
  </div>`;
}

function renderCTA(target) {
  const el = document.querySelector(target || '[data-component="cta"]');
  if (!el) return;
  el.innerHTML = `
  <section class="relative overflow-hidden rounded-[2.5rem] mx-4 sm:mx-8 my-4 bg-carbon-950">
    <div class="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden="true">
      <div class="mesh-glow w-[70%] h-[140%] opacity-40"></div>
    </div>
    <div class="absolute inset-0 grain-dark opacity-60" aria-hidden="true"></div>
    <div class="relative z-10 px-8 py-16 sm:py-24 text-center text-white" data-reveal>
      <p class="inline-flex items-center gap-2 uppercase tracking-[0.3em] text-xs sm:text-sm text-white/70 mb-4"><span class="eyebrow-dot"></span>Begin Today</p>
      <h2 class="font-display font-semibold text-3xl sm:text-5xl leading-tight max-w-2xl mx-auto">Your first class is <span class="text-gradient-brand">on us.</span> Come breathe with us.</h2>
      <p class="mt-4 text-white/70 max-w-xl mx-auto">No experience, no equipment, no pressure — just a mat, an open mind, and a community that meets you where you are.</p>
      <div class="mt-8 flex flex-wrap items-center justify-center gap-4">
        <a href="pricing.html" class="btn btn-primary magnetic">View Membership Plans</a>
        <a href="contact.html" class="btn border border-white/25 text-white hover:bg-white/10 magnetic">Claim Free Class</a>
      </div>
    </div>
  </section>`;
}

function renderBreadcrumb(title, crumbs) {
  const el = document.getElementById('site-breadcrumb');
  if (!el) return;
  const trail = crumbs.map((c) => c.href
    ? `<a href="${c.href}" class="hover:text-white transition-colors">${c.label}</a>`
    : `<span class="text-white">${c.label}</span>`).join('<span class="mx-2 opacity-50">/</span>');

  el.innerHTML = `
  <section class="bg-photo-section pt-40 pb-16 sm:pt-48 sm:pb-20">
    <img src="${IMG.bgBreadcrumb}" loading="eager" width="1800" height="700" alt="" aria-hidden="true" class="bg-photo-img">
    <div class="bg-photo-overlay overlay-radial"></div>
    <div class="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 text-center" data-reveal>
      <h1 class="font-display text-4xl sm:text-6xl text-white">${title}</h1>
      <p class="mt-4 text-sm text-white/75 flex items-center justify-center flex-wrap">${trail}</p>
    </div>
  </section>`;
}

/* ---------------------------------------------------------- reusable cards */
function serviceCardHTML(s, i) {
  return `
  <article class="card glow-ring group overflow-hidden" data-reveal style="transition-delay:${(i % 3) * 90}ms">
    <a href="service-details.html?service=${s.slug}" class="block relative h-56 overflow-hidden rounded-t-[1.5rem]">
      <img src="${IMG[s.img]}" loading="lazy" width="700" height="900" alt="${s.title} class" class="lazy-img w-full h-full object-cover group-hover:scale-110 transition-transform duration-700">
      <span class="absolute top-4 ltr:left-4 rtl:right-4 rounded-full bg-white/90 dark:bg-carbon-900/80 backdrop-blur px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">${s.level}</span>
    </a>
    <div class="p-6">
      <span class="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-500 to-amber-500 flex items-center justify-center text-white mb-4"><i class='bx ${s.icon} text-xl'></i></span>
      <h3 class="font-display font-semibold text-xl mb-2"><a href="service-details.html?service=${s.slug}" class="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">${s.title}</a></h3>
      <p class="text-sm text-[var(--text-muted)] leading-relaxed">${s.excerpt}</p>
      <div class="mt-5 flex items-center justify-between text-sm">
        <span class="text-[var(--text-muted)] flex items-center gap-1.5"><i class='bx bx-time-five'></i>${s.duration}</span>
        <a href="service-details.html?service=${s.slug}" class="inline-flex items-center gap-1.5 font-semibold text-emerald-600 dark:text-emerald-400 group/link">
          Explore <span class="transition-transform group-hover/link:translate-x-1 rtl:group-hover/link:-translate-x-1">${iconSvg('arrowUpRight')}</span>
        </a>
      </div>
    </div>
  </article>`;
}

function instructorCardHTML(p) {
  return `
  <article class="card glow-ring overflow-hidden group">
    <div class="relative h-72 overflow-hidden rounded-t-[1.5rem]">
      <img src="${IMG[p.img]}" loading="lazy" width="600" height="700" alt="${p.name}, ${p.role}" class="lazy-img w-full h-full object-cover group-hover:scale-110 transition-transform duration-700">
      <div class="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/50 to-transparent"></div>
      <div class="absolute bottom-4 ltr:left-4 rtl:right-4 flex gap-2">
        <a href="#" aria-label="Instagram" class="w-8 h-8 rounded-full bg-white/90 flex items-center justify-center text-emerald-700 hover:bg-white"><i class='bx bxl-instagram text-sm'></i></a>
        <a href="#" aria-label="LinkedIn" class="w-8 h-8 rounded-full bg-white/90 flex items-center justify-center text-emerald-700 hover:bg-white"><i class='bx bxl-linkedin text-sm'></i></a>
      </div>
    </div>
    <div class="p-6 text-center">
      <h3 class="font-display font-semibold text-lg">${p.name}</h3>
      <p class="text-xs uppercase tracking-widest text-amber-600 dark:text-amber-400 mt-1">${p.role}</p>
      <p class="text-sm text-[var(--text-muted)] mt-3 leading-relaxed">${p.bio}</p>
    </div>
  </article>`;
}

function blogCardHTML(post, i) {
  const d = new Date(post.date);
  return `
  <article class="card glow-ring overflow-hidden group" data-reveal style="transition-delay:${(i % 3) * 90}ms">
    <a href="blog-details.html?post=${post.slug}" class="relative h-52 block overflow-hidden rounded-t-[1.5rem]">
      <img src="${IMG[post.img]}" loading="lazy" width="800" height="560" alt="${post.title}" class="lazy-img w-full h-full object-cover group-hover:scale-110 transition-transform duration-700">
      <span class="absolute top-4 ltr:left-4 rtl:right-4 rounded-full bg-gradient-to-r from-emerald-500 to-amber-500 text-white px-3 py-1 text-xs font-semibold">${post.category}</span>
    </a>
    <div class="p-6">
      <p class="text-xs text-[var(--text-muted)] flex items-center gap-2 mb-3">
        <i class='bx bx-calendar'></i>${d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
        <span class="opacity-40">·</span><i class='bx bx-time-five'></i>${post.readTime}
      </p>
      <h3 class="font-display font-semibold text-lg leading-snug"><a href="blog-details.html?post=${post.slug}" class="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">${post.title}</a></h3>
      <p class="text-sm text-[var(--text-muted)] mt-2 leading-relaxed">${post.excerpt}</p>
      <a href="blog-details.html?post=${post.slug}" class="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600 dark:text-emerald-400">Read Article ${iconSvg('arrowUpRight')}</a>
    </div>
  </article>`;
}

function testimonialCardHTML(t) {
  return `
  <div class="card p-8 h-full flex flex-col">
    <div class="flex gap-1 text-amber-500 mb-4">${'<i class="bx bxs-star"></i>'.repeat(5)}</div>
    <p class="font-display text-lg leading-relaxed flex-1">"${t.quote}"</p>
    <div class="flex items-center gap-3 mt-6">
      <img src="${IMG[t.img]}" loading="lazy" width="48" height="48" alt="${t.name}" class="w-12 h-12 rounded-full object-cover lazy-img">
      <div>
        <p class="font-semibold text-sm">${t.name}</p>
        <p class="text-xs text-[var(--text-muted)]">${t.role}</p>
      </div>
    </div>
  </div>`;
}

function faqItemHTML(f, idx) {
  return `
  <div class="accordion-item border-b border-[var(--border)] ${idx === 0 ? 'is-open' : ''}">
    <button type="button" class="accordion-trigger w-full flex items-center justify-between gap-4 py-5 text-left rtl:text-right font-display font-semibold text-lg focus-ring" aria-expanded="${idx === 0}">
      <span>${f.q}</span>${iconSvg('chevron')}
    </button>
    <div class="accordion-panel"><p class="pb-5 text-sm text-[var(--text-muted)] leading-relaxed max-w-2xl">${f.a}</p></div>
  </div>`;
}

function renderFooter() {
  const el = document.getElementById('site-footer');
  if (!el) return;
  const year = new Date().getFullYear();
  el.innerHTML = `
  <footer class="relative mt-24 bg-carbon-950 text-white overflow-hidden">
    <div class="absolute inset-0 grain-dark opacity-50" aria-hidden="true"></div>
    <div class="relative max-w-7xl mx-auto px-5 sm:px-8 pt-8">
      <div class="glass-dark rounded-[2rem] p-8 sm:p-10 grid sm:grid-cols-[1.3fr_1fr] gap-8 items-center">
        <div>
          <p class="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-white/60"><span class="eyebrow-dot"></span>Stay in Touch</p>
          <h3 class="font-display font-semibold text-2xl sm:text-3xl mt-3">Weekly reflections, class drops and early workshop access.</h3>
        </div>
        <form class="flex items-center gap-2" onsubmit="event.preventDefault(); this.reset(); this.querySelector('[data-ok]').classList.remove('hidden');">
          <label for="footer-email" class="sr-only">Email address</label>
          <input id="footer-email" required type="email" placeholder="you@email.com" class="flex-1 min-w-0 rounded-full border border-white/15 bg-white/5 px-5 py-3.5 text-sm text-white placeholder:text-white/40 focus-ring">
          <button type="submit" class="btn btn-primary shrink-0 !px-5" aria-label="Subscribe"><i class='bx bx-right-arrow-alt text-lg'></i></button>
        </form>
      </div>
      <p data-ok class="hidden text-xs text-emerald-400 mt-3 text-center sm:text-left">Thank you — you're on the list 🌿</p>
    </div>

    <div class="relative max-w-7xl mx-auto px-5 sm:px-8 pt-16 pb-8 grid grid-cols-1 md:grid-cols-4 gap-10">
      <div>
        <a href="index.html" class="flex items-center gap-2.5 mb-4">
          <span class="logo-mark w-10 h-10 rounded-full flex items-center justify-center text-white"><i class='bx bxs-yin-yang text-xl'></i></span>
          <span class="font-display font-semibold text-xl">${SITE.name}</span>
        </a>
        <p class="text-sm text-white/55 max-w-xs">A calm, welcoming studio for yoga, breathwork and meditation — for every body, every level.</p>
        <div class="flex items-center gap-2 mt-5">
          ${SITE.social.map((s) => `<a href="${s.href}" aria-label="${s.label}" class="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center hover:border-emerald-400 hover:text-emerald-400 transition-colors focus-ring"><i class='bx ${s.icon}'></i></a>`).join('')}
        </div>
      </div>
      <div>
        <h3 class="font-display font-semibold text-base mb-4">Explore</h3>
        <ul class="space-y-2.5 text-sm text-white/55">
          <li><a href="about.html" class="hover:text-emerald-400 transition-colors">About the Studio</a></li>
          <li><a href="services.html" class="hover:text-emerald-400 transition-colors">Classes &amp; Styles</a></li>
          <li><a href="pricing.html" class="hover:text-emerald-400 transition-colors">Membership Plans</a></li>
          <li><a href="blog.html" class="hover:text-emerald-400 transition-colors">Journal</a></li>
          <li><a href="contact.html" class="hover:text-emerald-400 transition-colors">Contact</a></li>
        </ul>
      </div>
      <div>
        <h3 class="font-display font-semibold text-base mb-4">Studio</h3>
        <ul class="space-y-3 text-sm text-white/55">
          <li class="flex items-start gap-2"><i class='bx bx-map shrink-0 mt-0.5'></i>${SITE.address}</li>
          <li class="flex items-start gap-2"><i class='bx bx-time shrink-0 mt-0.5'></i>${SITE.hours}</li>
          <li class="flex items-start gap-2"><i class='bx bx-phone shrink-0 mt-0.5'></i><a href="tel:${SITE.phone.replace(/[^+\d]/g, '')}" class="hover:text-emerald-400">${SITE.phone}</a></li>
          <li class="flex items-start gap-2"><i class='bx bx-envelope shrink-0 mt-0.5'></i><a href="mailto:${SITE.email}" class="hover:text-emerald-400">${SITE.email}</a></li>
        </ul>
      </div>
      <div>
        <h3 class="font-display font-semibold text-base mb-4">More</h3>
        <ul class="space-y-2.5 text-sm text-white/55">
          <li><a href="404.html" class="hover:text-emerald-400 transition-colors">404 Page</a></li>
          <li><a href="coming-soon.html" class="hover:text-emerald-400 transition-colors">Coming Soon</a></li>
          <li><a href="documentation/index.html" class="hover:text-emerald-400 transition-colors">Documentation</a></li>
        </ul>
      </div>
    </div>
    <div class="relative border-t border-white/10 py-6 px-5 sm:px-8 max-w-7xl mx-auto text-center text-xs text-white/45">
      <p>© ${year} ${SITE.name}. All rights reserved.</p>
    </div>
  </footer>
  <button id="back-to-top" type="button" aria-label="Back to top" class="fixed bottom-6 ltr:right-6 rtl:left-6 z-40 w-12 h-12 rounded-full bg-gradient-to-br from-emerald-500 to-amber-500 text-white shadow-glow-brand flex items-center justify-center opacity-0 pointer-events-none translate-y-4 transition-all duration-400">${iconSvg('arrowUp')}</button>`;
}
