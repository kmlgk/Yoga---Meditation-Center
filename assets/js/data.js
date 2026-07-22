/* ==========================================================================
   Serenity — centralized content data.
   Single source of truth so no markup is duplicated across pages.
   ========================================================================== */

const SITE = {
  name: 'Serenity',
  tagline: 'Yoga & Meditation Center',
  phone: '+1 (415) 555-0142',
  email: 'hello@serenity-yoga.com',
  address: '128 Willow Creek Lane, Portland, OR',
  hours: 'Mon – Sat, 6:00 AM – 8:00 PM',
  social: [
    { label: 'Instagram', icon: 'bxl-instagram', href: '#' },
    { label: 'Facebook', icon: 'bxl-facebook', href: '#' },
    { label: 'YouTube', icon: 'bxl-youtube', href: '#' },
    { label: 'Pinterest', icon: 'bxl-pinterest', href: '#' },
  ],
};

const SERVICES = [
  { slug: 'hatha-yoga', title: 'Hatha Yoga', icon: 'bx-body', level: 'Beginner', duration: '60 min',
    excerpt: 'Slow, gentle postures that build grounding, alignment and breath awareness.',
    img: 'yoga1', accent: 'sage' },
  { slug: 'vinyasa-flow', title: 'Vinyasa Flow', icon: 'bx-run', level: 'Intermediate', duration: '75 min',
    excerpt: 'Dynamic, breath-linked movement that builds heat, strength and flow.',
    img: 'yoga2', accent: 'clay' },
  { slug: 'ashtanga', title: 'Ashtanga', icon: 'bx-trending-up', level: 'Advanced', duration: '90 min',
    excerpt: 'A rigorous, structured sequence for discipline, stamina and inner fire.',
    img: 'yoga3', accent: 'sage' },
  { slug: 'yin-restorative', title: 'Yin & Restorative', icon: 'bx-moon', level: 'All levels', duration: '60 min',
    excerpt: 'Long-held, passive poses that release deep tension and calm the nervous system.',
    img: 'yoga4', accent: 'clay' },
  { slug: 'prenatal-yoga', title: 'Prenatal Yoga', icon: 'bx-female-sign', level: 'All levels', duration: '50 min',
    excerpt: 'A safe, nurturing practice designed to support every trimester.',
    img: 'yoga5', accent: 'sage' },
  { slug: 'guided-meditation', title: 'Guided Meditation', icon: 'bx-brain', level: 'All levels', duration: '30 min',
    excerpt: 'Mindfulness and breathwork sessions to quiet the mind and reset.',
    img: 'yoga6', accent: 'clay' },
];

const INSTRUCTORS = [
  { slug: 'maya-lindgren', name: 'Maya Lindgren', role: 'Founder & Vinyasa Lead', img: 'inst1',
    bio: '500-RYT with 12 years teaching breath-led vinyasa across three continents.', styles: ['Vinyasa Flow', 'Ashtanga'] },
  { slug: 'daniel-osei', name: 'Daniel Osei', role: 'Meditation & Breathwork', img: 'inst2',
    bio: 'Former monk turned mindfulness coach; guides our sunrise meditation circles.', styles: ['Guided Meditation', 'Yin & Restorative'] },
  { slug: 'priya-nathan', name: 'Priya Nathan', role: 'Prenatal Specialist', img: 'inst3',
    bio: 'Certified prenatal & postnatal instructor supporting mothers through every stage.', styles: ['Prenatal Yoga', 'Hatha Yoga'] },
  { slug: 'leo-marchetti', name: 'Leo Marchetti', role: 'Ashtanga Lead', img: 'inst4',
    bio: 'Trained in Mysore, India; brings discipline and warmth to every advanced class.', styles: ['Ashtanga', 'Vinyasa Flow'] },
];

const PRICING_PLANS = [
  { name: 'Drop-In', price: 28, period: 'class', popular: false,
    features: ['Single class access', 'Mat & prop rental included', 'Valid any studio location', 'No commitment'] },
  { name: 'Monthly Unlimited', price: 129, period: 'month', popular: true,
    features: ['Unlimited studio classes', 'Book any instructor', 'Guest pass ×1 / month', 'Free workshop access', 'Cancel anytime'] },
  { name: 'Annual Devotion', price: 99, period: 'month, billed yearly', popular: false,
    features: ['Everything in Unlimited', '2 retreat credits / year', 'Priority booking window', '1:1 practice consult', 'Member merch gift'] },
];

const BLOG_POSTS = [
  { slug: 'breath-before-body', title: 'Breath Before Body: Why Pranayama Comes First', category: 'Practice',
    date: '2026-06-02', author: 'Maya Lindgren', img: 'blog1', readTime: '5 min',
    excerpt: 'A steady breath is the quiet engine behind every strong asana practice.' },
  { slug: 'five-minute-mornings', title: 'Five-Minute Mornings: A Meditation Starter Kit', category: 'Mindfulness',
    date: '2026-05-21', author: 'Daniel Osei', img: 'blog2', readTime: '4 min',
    excerpt: 'You don’t need an hour on the cushion to change how your day unfolds.' },
  { slug: 'prenatal-myths', title: '5 Prenatal Yoga Myths, Debunked', category: 'Wellness',
    date: '2026-05-08', author: 'Priya Nathan', img: 'blog3', readTime: '6 min',
    excerpt: 'What’s actually safe on the mat during pregnancy — from a certified specialist.' },
  { slug: 'ashtanga-primary-series', title: 'Inside the Ashtanga Primary Series', category: 'Practice',
    date: '2026-04-30', author: 'Leo Marchetti', img: 'blog4', readTime: '7 min',
    excerpt: 'A closer look at the sequence that has shaped disciplined practitioners for decades.' },
  { slug: 'nutrition-for-yogis', title: 'Eating for Energy: Nutrition for Yogis', category: 'Wellness',
    date: '2026-04-12', author: 'Maya Lindgren', img: 'blog5', readTime: '5 min',
    excerpt: 'Light, plant-forward habits that keep your practice — and your day — sustained.' },
  { slug: 'sound-healing-101', title: 'Sound Healing 101: What to Expect', category: 'Mindfulness',
    date: '2026-03-27', author: 'Daniel Osei', img: 'blog6', readTime: '4 min',
    excerpt: 'Singing bowls, gongs and the science of vibration on a settled nervous system.' },
];

const TESTIMONIALS = [
  { name: 'Ananya R.', role: 'Member since 2023', quote: 'Serenity changed my relationship with stress entirely. The instructors actually remember your name — and your injuries.', img: 'client1' },
  { name: 'Marcus T.', role: 'Member since 2022', quote: 'I walked in stiff and skeptical. Six months later I’m doing Ashtanga at 6 AM and loving it.', img: 'client2' },
  { name: 'Sofia L.', role: 'Member since 2024', quote: 'The prenatal classes were a lifeline during my pregnancy. Priya is an absolute gift.', img: 'client3' },
  { name: 'James K.', role: 'Member since 2021', quote: 'Best studio in the city, hands down. The evening meditation circle is worth the membership alone.', img: 'client4' },
];

const FAQS = [
  { q: 'Do I need experience to join a class?', a: 'Not at all. Every class lists a level, and our beginner Hatha and Guided Meditation sessions are open to everyone, every week.' },
  { q: 'What should I bring to my first class?', a: 'Just comfortable clothing and water. Mats, blocks, straps and bolsters are provided free of charge for every member and drop-in guest.' },
  { q: 'Can I freeze or cancel my membership?', a: 'Monthly plans can be paused for up to 60 days a year, and cancelled anytime with no penalty from your account dashboard.' },
  { q: 'Do you offer private or corporate sessions?', a: 'Yes — reach out via the contact page and our studio manager will build a custom private or workplace program.' },
];

/* Keyword-matched photography placeholders — real Yoga & Meditation photos
   pulled by tag (loremflickr), locked so each key always resolves to the
   same image. Swap for licensed imagery before production. */
function flickr(w, h, tags, lock) { return `https://loremflickr.com/${w}/${h}/${tags}?lock=${lock}`; }

const IMG = {
  hero1: flickr(1000, 1200, 'yoga,woman,studio', 101),
  hero2: flickr(1000, 1400, 'meditation,sunrise,peace', 102),
  hero3: flickr(1600, 1200, 'yoga,retreat,mountains', 103),
  about1: flickr(1000, 1200, 'yoga,instructor,studio', 104),
  about2: flickr(900, 700, 'meditation,group,circle', 105),
  studio1: flickr(900, 700, 'yoga,studio,mat', 106),
  studio2: flickr(700, 900, 'yoga,class,sunlight', 107),
  yoga1: flickr(700, 900, 'hatha,yoga,pose', 111),
  yoga2: flickr(700, 900, 'vinyasa,yoga,flow', 112),
  yoga3: flickr(700, 900, 'ashtanga,yoga,strength', 113),
  yoga4: flickr(700, 900, 'yin,yoga,restorative', 114),
  yoga5: flickr(700, 900, 'prenatal,yoga,pregnancy', 115),
  yoga6: flickr(700, 900, 'meditation,mindfulness,zen', 116),
  inst1: flickr(600, 700, 'yoga,teacher,portrait', 121),
  inst2: flickr(600, 700, 'meditation,teacher,portrait', 122),
  inst3: flickr(600, 700, 'yoga,woman,portrait', 123),
  inst4: flickr(600, 700, 'yoga,man,portrait', 124),
  blog1: flickr(800, 560, 'yoga,breathing,practice', 131),
  blog2: flickr(800, 560, 'meditation,morning,calm', 132),
  blog3: flickr(800, 560, 'prenatal,yoga,wellness', 133),
  blog4: flickr(800, 560, 'ashtanga,yoga,discipline', 134),
  blog5: flickr(800, 560, 'healthyfood,wellness,nutrition', 135),
  blog6: flickr(800, 560, 'soundbath,healing,zen', 136),
  client1: flickr(200, 200, 'woman,portrait,smile', 141),
  client2: flickr(200, 200, 'man,portrait,smile', 142),
  client3: flickr(200, 200, 'woman,portrait,face', 143),
  client4: flickr(200, 200, 'man,portrait,face', 144),
  gallery1: flickr(900, 900, 'yoga,studio,interior', 151),
  gallery2: flickr(900, 900, 'meditation,candles,peace', 152),
  gallery3: flickr(900, 900, 'yoga,mat,props', 153),
  gallery4: flickr(900, 900, 'spa,wellness,relax', 154),
  gallery5: flickr(900, 900, 'yoga,outdoor,nature', 155),
  gallery6: flickr(900, 900, 'meditation,garden,zen', 156),
  bgBreadcrumb: flickr(1800, 700, 'yoga,studio,sunlight', 161),
  bgCta: flickr(1800, 900, 'meditation,sunset,peace', 162),
  bgInstructors: flickr(1800, 1000, 'yoga,class,group', 163),
  bgValues: flickr(1800, 1000, 'meditation,nature,calm', 164),
  bgBooking: flickr(1800, 1200, 'yoga,studio,mat', 165),
  bg404: flickr(1800, 1200, 'meditation,forest,calm', 166),
  bgTestimonials: flickr(1800, 1000, 'yoga,studio,peaceful', 167),
};

function findBySlug(list, slug) { return list.find((i) => i.slug === slug) || list[0]; }
