# Serenity — Yoga & Meditation Center HTML Template

A premium, production-ready HTML5 template for yoga studios, meditation centers and wellness brands. Built with **Tailwind CSS (CDN)** and **vanilla JavaScript (ES6)** — no Node.js, npm, or build step required. Open any `.html` file directly in a browser and it runs.

See `documentation/index.html` for the full setup guide, or read on below.

## Highlights

- 13 pages: Home 1 (Studio), Home 2 (Retreat), About, Services, Service Details, Blog, Blog Details, Pricing, Contact, Login, Member Dashboard, 404, Coming Soon.
- Shared header, mobile menu, footer, CTA and breadcrumb — rendered from a single JS source (`assets/js/components.js`) so no markup is duplicated across pages.
- Content (services, instructors, blog posts, pricing, testimonials, FAQs) lives in one file, `assets/js/data.js` — edit it once, every page updates.
- Dark / light mode with persisted preference, and full RTL layout support, both toggled from the header.
- Sticky glassmorphism header, mega menu, mobile accordion navigation.
- Member Dashboard: book classes by style + instructor, view a GitHub-style attendance heatmap, track membership renewal — all persisted to `localStorage` for a working demo without a backend.
- Animation stack wired via CDN: GSAP + ScrollTrigger, Lenis smooth scroll, Swiper, SplitType, AOS, CountUp, GLightbox, Typed.js — plus custom magnetic buttons, scroll progress bar, animated gradients and a preloader.
- Accessible: skip link, focus rings, semantic landmarks, alt text on every image, reduced-motion support.

## Folder Structure

```
template/
├── index.html              Home 1 — Studio
├── home-2.html              Home 2 — Retreat
├── about.html
├── services.html
├── service-details.html     ?service=<slug> (see data.js SERVICES)
├── blog.html
├── blog-details.html        ?post=<slug> (see data.js BLOG_POSTS)
├── pricing.html
├── contact.html
├── login.html
├── dashboard.html            Member dashboard (client-side demo)
├── 404.html
├── coming-soon.html
├── assets/
│   ├── css/style.css        Design tokens, theme, components, animation utilities
│   ├── js/
│   │   ├── config.js         Tailwind CDN theme config
│   │   ├── data.js           All site content (single source of truth)
│   │   ├── components.js     Header / footer / mobile menu / CTA / breadcrumb / cards
│   │   ├── main.js           Theme, RTL, smooth scroll, reveal, counters, header behaviour
│   │   └── dashboard.js       Member dashboard logic (booking, attendance, membership)
│   ├── vendor/, images/, icons/, fonts/, videos/   (empty — see Assets below)
├── documentation/index.html
├── README.md
└── LICENSE.txt
```

## Quick Start

1. Unzip the template.
2. Double-click any `.html` file (start with `index.html`) — it opens and runs fully in your browser.
3. To edit content, open `assets/js/data.js` — update the `SERVICES`, `INSTRUCTORS`, `BLOG_POSTS`, `PRICING_PLANS`, `TESTIMONIALS` or `FAQS` arrays.
4. To edit the header, footer, mobile menu or CTA, edit `assets/js/components.js` once — the change applies to every page.

No build tools, no `npm install`, no compilation step.

## Why components are rendered by JavaScript

Static HTML `<head>`/`<body>` cannot `fetch()` shared partials when a file is opened directly from disk (`file://`) — browsers block that for CORS reasons. To keep the "no duplicate code" requirement while still working with a plain double-click, the header, mobile menu, footer, CTA and breadcrumb are defined once in `components.js` and injected via `innerHTML` into placeholder `<div>`s on each page. This avoids duplication without requiring a local server.

If you deploy to a real web server, everything above still works unchanged.

## Customizing

- **Colors / fonts**: edit `tailwind.config` in `assets/js/config.js` and the CSS variables at the top of `assets/css/style.css`.
- **Logo**: replace the `bxs-yin-yang` icon markup in `components.js` (`renderHeader`, `renderFooter`) with an `<img>`.
- **Images**: this template ships with lightweight `picsum.photos` placeholder photography (deterministic seeds, so the same photo always loads) referenced from `assets/js/data.js` → `IMG`. Replace each URL with your own licensed images before going live, and drop optimized files into `assets/images/`.
- **Dashboard demo data**: seeded on first load into `localStorage` (keys `serenity-member`, `serenity-bookings`, `serenity-attendance`). Clear site data in DevTools to reset the demo.

## Animation Libraries (all via CDN)

| Library | Used for |
|---|---|
| GSAP + ScrollTrigger | Parallax hero, split-text reveal, scroll-linked motion |
| Lenis | Smooth scrolling |
| Swiper | Instructor / testimonial / quote carousels |
| SplitType | Word-by-word hero text reveal (Home 2) |
| AOS | Optional scroll-reveal (in addition to the built-in `data-reveal` system) |
| CountUp.js | Animated statistics |
| GLightbox | Gallery lightbox |
| Typed.js | Rotating hero headline |
| Three.js | WebGL "energy orb" graphic in the Home 1 hero (no photography — nested wireframe icosahedrons + a particle field) |

## Browser Support

Latest two versions of Chrome, Firefox, Safari and Edge. Uses CSS custom properties, `backdrop-filter`, and `IntersectionObserver` — all widely supported; the template degrades gracefully (no animation) if `prefers-reduced-motion` is set or a CDN script fails to load.

## License

See `LICENSE.txt`.
