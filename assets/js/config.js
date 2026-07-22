/* Tailwind CDN configuration — shared across every page.
   Load AFTER the Tailwind CDN <script> and BEFORE any page content. */
tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        /* New brand system: bold grotesk display + Inter body (see style.css for the font-face import) */
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        /* Legacy serif kept only for pages not yet migrated to the new system */
        serif: ['Fraunces', 'Georgia', 'serif'],
      },
      colors: {
        sage: {
          50: '#f4f7f3', 100: '#e4ebe0', 200: '#c9d8c1', 300: '#a6bf9a',
          400: '#82a373', 500: '#647f56', 600: '#4f6644', 700: '#3f5137',
          800: '#34412e', 900: '#2c3627',
        },
        clay: {
          50: '#fdf3ee', 100: '#fbe4d8', 200: '#f5c5ac', 300: '#eea27c',
          400: '#d99873', 500: '#c97b52', 600: '#af6540', 700: '#8f5134',
          800: '#733f2a', 900: '#5c3121',
        },
        gold: { 400: '#d9b76a', 500: '#c9a04f' },
        cream: '#faf7f0',
        ink: '#26291f',
        /* New bold-SaaS brand accent: deep carbon neutrals + emerald/amber signature gradient */
        carbon: {
          50: '#f6f6f4', 100: '#e9e9e4', 200: '#d3d3cb', 300: '#a8a89c',
          400: '#7a7a6d', 500: '#54544a', 600: '#3a3a33', 700: '#28281f',
          800: '#1a1a14', 900: '#101008', 950: '#0a0a06',
        },
      },
      boxShadow: {
        soft: '0 30px 60px -30px rgba(43,54,39,.35)',
        glow: '0 10px 30px -10px rgba(79,102,68,.5)',
        'glow-brand': '0 0 0 1px rgba(16,185,129,.25), 0 20px 50px -15px rgba(16,185,129,.35)',
      },
      borderRadius: { '4xl': '2rem', '5xl': '2.5rem' },
      animation: {
        floaty: 'floaty 5s ease-in-out infinite',
        breathe: 'breathe 6s ease-in-out infinite',
      },
    },
  },
};
