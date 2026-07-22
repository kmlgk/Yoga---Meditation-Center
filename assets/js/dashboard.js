/* ==========================================================================
   Serenity — Member Dashboard logic.
   Client-side only demo: persists bookings/profile in localStorage so the
   dashboard is fully interactive without a backend.
   ========================================================================== */

const LS_MEMBER = 'serenity-member';
const LS_BOOKINGS = 'serenity-bookings';
const LS_ATTENDANCE = 'serenity-attendance';

function getMember() {
  return JSON.parse(localStorage.getItem(LS_MEMBER) || 'null') || { name: 'Ananya R.', email: 'ananya@serenity-demo.com' };
}

function seedAttendance() {
  if (localStorage.getItem(LS_ATTENDANCE)) return JSON.parse(localStorage.getItem(LS_ATTENDANCE));
  const days = 84; // 12 weeks
  const out = [];
  const today = new Date();
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const pseudo = (d.getDate() * 7 + d.getMonth() * 13) % 10;
    let level = 0;
    if (pseudo > 7) level = 3; else if (pseudo > 5) level = 2; else if (pseudo > 3) level = 1;
    out.push({ date: d.toISOString().slice(0, 10), level });
  }
  localStorage.setItem(LS_ATTENDANCE, JSON.stringify(out));
  return out;
}

function seedBookings() {
  if (localStorage.getItem(LS_BOOKINGS)) return JSON.parse(localStorage.getItem(LS_BOOKINGS));
  const today = new Date();
  const mk = (offsetDays, time, service, instructor) => {
    const d = new Date(today); d.setDate(d.getDate() + offsetDays);
    return { id: crypto.randomUUID ? crypto.randomUUID() : String(Math.random()), date: d.toISOString().slice(0, 10), time, service, instructor, status: 'upcoming' };
  };
  const seed = [
    mk(1, '7:00 AM', 'Vinyasa Flow', 'Maya Lindgren'),
    mk(3, '6:00 PM', 'Guided Meditation', 'Daniel Osei'),
    mk(6, '9:30 AM', 'Yin & Restorative', 'Daniel Osei'),
  ];
  localStorage.setItem(LS_BOOKINGS, JSON.stringify(seed));
  return seed;
}

function saveBookings(list) { localStorage.setItem(LS_BOOKINGS, JSON.stringify(list)); }

/* -------------------------------------------------------------- Sidebar */
const PANELS = [
  { id: 'overview', label: 'Overview', icon: 'bx-grid-alt' },
  { id: 'book', label: 'Book a Class', icon: 'bx-calendar-plus' },
  { id: 'bookings', label: 'My Bookings', icon: 'bx-calendar-check' },
  { id: 'attendance', label: 'Attendance', icon: 'bx-line-chart' },
  { id: 'membership', label: 'Membership', icon: 'bx-id-card' },
  { id: 'profile', label: 'Profile', icon: 'bx-user-circle' },
];

function renderDashboardShell() {
  const member = getMember();
  document.getElementById('dash-sidebar').innerHTML = `
    <a href="index.html" class="flex items-center gap-2.5 px-2 mb-8">
      <span class="w-10 h-10 rounded-full bg-sage-600 flex items-center justify-center text-white"><i class='bx bxs-yin-yang text-xl'></i></span>
      <span class="font-display text-xl">Serenity</span>
    </a>
    <nav class="space-y-1 flex-1" id="dash-nav" aria-label="Dashboard">
      ${PANELS.map((p) => `
        <button type="button" data-panel="${p.id}" class="dash-nav-btn w-full flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-colors hover:bg-sage-50 dark:hover:bg-white/5">
          <i class='bx ${p.icon} text-lg'></i>${p.label}
        </button>`).join('')}
    </nav>
    <div class="pt-6 border-t border-[var(--border)] space-y-1">
      <a href="index.html" class="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium hover:bg-sage-50 dark:hover:bg-white/5 transition-colors"><i class='bx bx-home text-lg'></i>Back to Site</a>
      <button type="button" id="logout-btn" class="w-full flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-clay-600 hover:bg-clay-50 dark:hover:bg-white/5 transition-colors"><i class='bx bx-log-out text-lg'></i>Logout</button>
    </div>`;

  document.getElementById('dash-topbar').innerHTML = `
    <button id="dash-menu-btn" class="lg:hidden w-10 h-10 rounded-full border border-[var(--border)] flex items-center justify-center" aria-label="Open sidebar"><i class='bx bx-menu text-xl'></i></button>
    <div class="hidden sm:block">
      <h1 class="font-display text-xl" id="topbar-title">Overview</h1>
    </div>
    <div class="flex items-center gap-3 ml-auto rtl:ml-0 rtl:mr-auto">
      <button id="theme-toggle" type="button" class="w-10 h-10 rounded-full border border-[var(--border)] flex items-center justify-center focus-ring" aria-label="Toggle dark mode">
        <span class="theme-icon-light"><i class='bx bx-sun'></i></span><span class="theme-icon-dark hidden"><i class='bx bx-moon'></i></span>
      </button>
      <button id="rtl-toggle" type="button" class="w-10 h-10 rounded-full border border-[var(--border)] flex items-center justify-center focus-ring" aria-label="Toggle direction"><i class='bx bx-globe'></i></button>
      <div class="flex items-center gap-2.5 pl-2 rtl:pl-0 rtl:pr-2 border-l rtl:border-l-0 rtl:border-r border-[var(--border)]">
        <span class="w-9 h-9 rounded-full bg-sage-600 text-white flex items-center justify-center font-display text-sm">${member.name.charAt(0)}</span>
        <span class="hidden sm:block text-sm font-medium">${member.name}</span>
      </div>
    </div>`;

  document.getElementById('logout-btn').addEventListener('click', () => {
    localStorage.removeItem(LS_MEMBER);
    window.location.href = 'login.html';
  });
}

function switchPanel(id) {
  document.querySelectorAll('.dash-panel').forEach((p) => p.classList.toggle('hidden', p.id !== 'panel-' + id));
  document.querySelectorAll('.dash-nav-btn').forEach((b) => {
    const active = b.dataset.panel === id;
    b.classList.toggle('bg-sage-600', active);
    b.classList.toggle('text-white', active);
  });
  const panel = PANELS.find((p) => p.id === id);
  document.getElementById('topbar-title').textContent = panel ? panel.label : '';
  closeSidebar();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openSidebar() {
  document.getElementById('dash-sidebar-wrap').classList.add('is-open');
  document.getElementById('dash-sidebar-backdrop')?.classList.add('is-open');
}
function closeSidebar() {
  document.getElementById('dash-sidebar-wrap').classList.remove('is-open');
  document.getElementById('dash-sidebar-backdrop')?.classList.remove('is-open');
}

/* -------------------------------------------------------------- Overview */
function renderOverview() {
  const bookings = seedBookings();
  const attendance = seedAttendance();
  const upcoming = bookings.filter((b) => b.status === 'upcoming').sort((a, b) => new Date(a.date) - new Date(b.date))[0];
  const attendedCount = attendance.filter((a) => a.level > 0).length;
  const streak = (() => {
    let s = 0;
    for (let i = attendance.length - 1; i >= 0; i--) { if (attendance[i].level > 0) s++; else break; }
    return s;
  })();

  document.getElementById('panel-overview').innerHTML = `
    <div class="grid sm:grid-cols-3 gap-6">
      <div class="card p-6"><i class='bx bx-calendar-week text-2xl text-sage-600 dark:text-sage-300'></i><p class="font-display text-3xl mt-3" data-count="${attendedCount}">0</p><p class="text-sm text-[var(--text-muted)] mt-1">Classes This Quarter</p></div>
      <div class="card p-6"><i class='bx bx-flame text-2xl text-clay-500'></i><p class="font-display text-3xl mt-3" data-count="${streak}">0</p><p class="text-sm text-[var(--text-muted)] mt-1">Day Attendance Streak</p></div>
      <div class="card p-6"><i class='bx bx-id-card text-2xl text-gold-500'></i><p class="font-display text-3xl mt-3" id="renewal-days-ov">—</p><p class="text-sm text-[var(--text-muted)] mt-1">Days Until Renewal</p></div>
    </div>

    <div class="grid lg:grid-cols-3 gap-6 mt-6">
      <div class="card p-6 lg:col-span-2">
        <div class="flex items-center justify-between mb-4"><h3 class="font-display text-lg">Next Class</h3><button data-goto="book" class="text-sm font-semibold text-sage-700 dark:text-sage-300">Book Another →</button></div>
        ${upcoming ? `
        <div class="flex flex-wrap items-center gap-5 rounded-2xl bg-sage-50 dark:bg-white/5 p-5">
          <span class="w-14 h-14 rounded-2xl bg-sage-600 text-white flex flex-col items-center justify-center leading-none">
            <span class="text-xs">${new Date(upcoming.date).toLocaleDateString(undefined, { month: 'short' })}</span>
            <span class="font-display text-xl">${new Date(upcoming.date).getDate()}</span>
          </span>
          <div class="flex-1 min-w-[160px]">
            <p class="font-display text-lg">${upcoming.service}</p>
            <p class="text-sm text-[var(--text-muted)] mt-1">with ${upcoming.instructor} · ${upcoming.time}</p>
          </div>
          <span class="rounded-full bg-sage-600 text-white text-xs font-semibold px-3 py-1.5">Confirmed</span>
        </div>` : `<p class="text-sm text-[var(--text-muted)]">No upcoming classes booked yet.</p>`}

        <h3 class="font-display text-lg mt-8 mb-4">Practice Consistency</h3>
        <div id="mini-heatmap" class="grid grid-flow-col grid-rows-7 gap-1 overflow-x-auto pb-2"></div>
      </div>

      <div class="card p-6">
        <h3 class="font-display text-lg mb-4">Membership</h3>
        <p class="text-sm text-[var(--text-muted)]">Monthly Unlimited</p>
        <p class="font-display text-2xl mt-1">Active</p>
        <div class="w-full h-2 rounded-full bg-sage-100 dark:bg-white/10 mt-4 overflow-hidden"><div id="renewal-bar-ov" class="h-full bg-sage-500" style="width:0%"></div></div>
        <p class="text-xs text-[var(--text-muted)] mt-2" id="renewal-text-ov"></p>
        <button data-goto="membership" class="btn btn-outline w-full mt-5">Manage Membership</button>
      </div>
    </div>`;

  renderHeatmap('mini-heatmap', attendance, true);
  paintRenewal('renewal-days-ov', 'renewal-bar-ov', 'renewal-text-ov');
  document.querySelectorAll('[data-goto]').forEach((b) => b.addEventListener('click', () => switchPanel(b.dataset.goto)));
  document.querySelectorAll('#panel-overview [data-count]').forEach((el) => {
    if (window.CountUp) { const cu = new countUp.CountUp(el, parseFloat(el.dataset.count)); if (!cu.error) cu.start(); }
    else el.textContent = el.dataset.count;
  });
}

function renderHeatmap(targetId, attendance, mini) {
  const colors = ['bg-sage-100 dark:bg-white/5', 'bg-sage-200 dark:bg-sage-800', 'bg-sage-400 dark:bg-sage-600', 'bg-sage-600 dark:bg-sage-400'];
  const cells = mini ? attendance.slice(-49) : attendance;
  document.getElementById(targetId).innerHTML = cells.map((a) => `
    <span title="${a.date} · ${['No class', 'Light', 'Attended', 'Great day'][a.level]}" class="w-3.5 h-3.5 rounded-sm ${colors[a.level]}"></span>`).join('');
}

/* -------------------------------------------------------------- Book */
function renderBook() {
  document.getElementById('panel-book').innerHTML = `
    <div class="card p-6 sm:p-8 max-w-3xl">
      <h3 class="font-display text-xl mb-6">Book a Class</h3>
      <div class="grid sm:grid-cols-2 gap-5">
        <div>
          <label class="text-sm font-medium" for="book-style">Style</label>
          <select id="book-style" class="mt-2 w-full rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 text-sm focus-ring">
            ${SERVICES.map((s) => `<option value="${s.title}">${s.title}</option>`).join('')}
          </select>
        </div>
        <div>
          <label class="text-sm font-medium" for="book-instructor">Instructor</label>
          <select id="book-instructor" class="mt-2 w-full rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 text-sm focus-ring"></select>
        </div>
      </div>
      <div class="mt-6">
        <p class="text-sm font-medium mb-3">Choose a Day</p>
        <div id="book-days" class="flex gap-2 overflow-x-auto pb-2"></div>
      </div>
      <div class="mt-6">
        <p class="text-sm font-medium mb-3">Choose a Time</p>
        <div id="book-times" class="grid grid-cols-3 sm:grid-cols-4 gap-2"></div>
      </div>
      <button id="book-confirm" class="btn btn-primary w-full mt-8 magnetic">Confirm Booking</button>
      <p id="book-success" class="hidden text-sm text-sage-600 mt-3 flex items-center gap-2"><i class='bx bx-check-circle text-lg'></i>Class booked! Check "My Bookings" for details.</p>
    </div>`;

  function refreshInstructors() {
    const style = document.getElementById('book-style').value;
    const list = INSTRUCTORS.filter((i) => i.styles.includes(style));
    document.getElementById('book-instructor').innerHTML = (list.length ? list : INSTRUCTORS).map((i) => `<option>${i.name}</option>`).join('');
  }
  document.getElementById('book-style').addEventListener('change', refreshInstructors);
  refreshInstructors();

  const today = new Date();
  let selectedDayIdx = 0, selectedTime = null;
  const days = Array.from({ length: 7 }, (_, i) => { const d = new Date(today); d.setDate(d.getDate() + i); return d; });
  function paintDays() {
    document.getElementById('book-days').innerHTML = days.map((d, i) => `
      <button type="button" data-day="${i}" class="day-btn shrink-0 w-16 rounded-2xl border border-[var(--border)] py-3 text-center text-sm transition-colors ${i === selectedDayIdx ? 'bg-sage-600 text-white border-sage-600' : 'hover:border-sage-400'}">
        <span class="block text-xs opacity-80">${d.toLocaleDateString(undefined, { weekday: 'short' })}</span>
        <span class="block font-display text-lg">${d.getDate()}</span>
      </button>`).join('');
  }
  const TIMES = ['6:00 AM', '7:00 AM', '9:30 AM', '12:00 PM', '5:30 PM', '6:30 PM', '7:00 PM', '8:00 PM'];
  function paintTimes() {
    document.getElementById('book-times').innerHTML = TIMES.map((t) => `
      <button type="button" data-time="${t}" class="time-btn rounded-xl border border-[var(--border)] py-2.5 text-sm transition-colors ${t === selectedTime ? 'bg-sage-600 text-white border-sage-600' : 'hover:border-sage-400'}">${t}</button>`).join('');
  }
  paintDays(); paintTimes();

  document.getElementById('book-days').addEventListener('click', (e) => {
    const btn = e.target.closest('.day-btn'); if (!btn) return;
    selectedDayIdx = Number(btn.dataset.day); paintDays();
  });
  document.getElementById('book-times').addEventListener('click', (e) => {
    const btn = e.target.closest('.time-btn'); if (!btn) return;
    selectedTime = btn.dataset.time; paintTimes();
  });

  document.getElementById('book-confirm').addEventListener('click', () => {
    if (!selectedTime) { selectedTime = TIMES[1]; paintTimes(); }
    const bookings = seedBookings();
    bookings.push({
      id: crypto.randomUUID ? crypto.randomUUID() : String(Math.random()),
      date: days[selectedDayIdx].toISOString().slice(0, 10),
      time: selectedTime,
      service: document.getElementById('book-style').value,
      instructor: document.getElementById('book-instructor').value,
      status: 'upcoming',
    });
    saveBookings(bookings);
    document.getElementById('book-success').classList.remove('hidden');
    setTimeout(() => switchPanel('bookings'), 900);
  });
}

/* -------------------------------------------------------------- Bookings */
function renderBookings() {
  const bookings = seedBookings().sort((a, b) => new Date(a.date) - new Date(b.date));
  document.getElementById('panel-bookings').innerHTML = `
    <div class="flex items-center justify-between mb-6"><h3 class="font-display text-xl">My Bookings</h3><button data-goto="book" class="btn btn-primary">+ New Booking</button></div>
    <div class="space-y-4" id="bookings-list"></div>`;
  document.querySelectorAll('[data-goto]').forEach((b) => b.addEventListener('click', () => switchPanel(b.dataset.goto)));

  function paint() {
    const list = seedBookings().sort((a, b) => new Date(a.date) - new Date(b.date));
    document.getElementById('bookings-list').innerHTML = list.length ? list.map((b) => `
      <div class="card p-5 flex flex-wrap items-center gap-4">
        <span class="w-12 h-12 rounded-xl bg-sage-100 dark:bg-white/5 text-sage-600 dark:text-sage-300 flex items-center justify-center"><i class='bx bx-calendar text-xl'></i></span>
        <div class="flex-1 min-w-[180px]">
          <p class="font-semibold">${b.service}</p>
          <p class="text-sm text-[var(--text-muted)] mt-0.5">${new Date(b.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} · ${b.time} · ${b.instructor}</p>
        </div>
        <span class="rounded-full ${b.status === 'upcoming' ? 'bg-sage-100 text-sage-700 dark:bg-sage-500/10 dark:text-sage-300' : 'bg-clay-100 text-clay-600 dark:bg-clay-500/10'} text-xs font-semibold px-3 py-1.5 capitalize">${b.status}</span>
        <button data-cancel="${b.id}" class="text-sm font-semibold text-clay-600 hover:underline">Cancel</button>
      </div>`).join('') : `<p class="text-sm text-[var(--text-muted)]">No bookings yet — book your first class!</p>`;

    document.querySelectorAll('[data-cancel]').forEach((btn) => btn.addEventListener('click', () => {
      const remaining = seedBookings().filter((b) => b.id !== btn.dataset.cancel);
      saveBookings(remaining);
      paint();
    }));
  }
  paint();
}

/* -------------------------------------------------------------- Attendance */
function renderAttendance() {
  const attendance = seedAttendance();
  const attended = attendance.filter((a) => a.level > 0);
  const rate = Math.round((attended.length / attendance.length) * 100);
  document.getElementById('panel-attendance').innerHTML = `
    <div class="grid sm:grid-cols-3 gap-6 mb-6">
      <div class="card p-6"><p class="font-display text-3xl">${attended.length}</p><p class="text-sm text-[var(--text-muted)] mt-1">Classes Attended (12 wks)</p></div>
      <div class="card p-6"><p class="font-display text-3xl">${rate}%</p><p class="text-sm text-[var(--text-muted)] mt-1">Consistency Rate</p></div>
      <div class="card p-6"><p class="font-display text-3xl">${INSTRUCTORS[0].name.split(' ')[0]}</p><p class="text-sm text-[var(--text-muted)] mt-1">Most-Booked Instructor</p></div>
    </div>
    <div class="card p-6">
      <h3 class="font-display text-lg mb-4">Practice Heatmap — Last 12 Weeks</h3>
      <div id="full-heatmap" class="grid grid-flow-col grid-rows-7 gap-1 overflow-x-auto pb-2"></div>
      <div class="flex items-center gap-2 mt-4 text-xs text-[var(--text-muted)]">
        <span>Less</span>
        <span class="w-3 h-3 rounded-sm bg-sage-100 dark:bg-white/5"></span><span class="w-3 h-3 rounded-sm bg-sage-200 dark:bg-sage-800"></span><span class="w-3 h-3 rounded-sm bg-sage-400 dark:bg-sage-600"></span><span class="w-3 h-3 rounded-sm bg-sage-600 dark:bg-sage-400"></span>
        <span>More</span>
      </div>
    </div>
    <div class="card p-6 mt-6">
      <h3 class="font-display text-lg mb-4">Recent History</h3>
      <div class="overflow-x-auto"><table class="w-full text-sm min-w-[520px]">
        <thead><tr class="text-left rtl:text-right text-[var(--text-muted)]"><th class="pb-3 font-normal">Date</th><th class="pb-3 font-normal">Class</th><th class="pb-3 font-normal">Status</th></tr></thead>
        <tbody id="attendance-table" class="divide-y divide-[var(--border)]"></tbody>
      </table></div>
    </div>`;

  renderHeatmap('full-heatmap', attendance, false);

  const rows = attendance.slice(-10).reverse();
  document.getElementById('attendance-table').innerHTML = rows.map((a) => `
    <tr><td class="py-3">${new Date(a.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</td>
    <td class="py-3">${a.level > 0 ? SERVICES[a.level % SERVICES.length].title : '—'}</td>
    <td class="py-3">${a.level > 0 ? '<span class="text-sage-600 dark:text-sage-300 font-semibold">Attended</span>' : '<span class="text-[var(--text-muted)]">No class</span>'}</td></tr>`).join('');
}

/* -------------------------------------------------------------- Membership */
function renewalDate() {
  const d = new Date();
  d.setDate(d.getDate() + 23);
  return d;
}
function paintRenewal(daysElId, barElId, textElId) {
  const total = 30;
  const target = renewalDate();
  const daysLeft = Math.max(0, Math.ceil((target - new Date()) / 86400000));
  const pct = Math.round(((total - daysLeft) / total) * 100);
  const daysEl = document.getElementById(daysElId);
  if (daysEl) daysEl.textContent = daysLeft;
  const barEl = document.getElementById(barElId);
  if (barEl) setTimeout(() => { barEl.style.width = pct + '%'; }, 100);
  const textEl = document.getElementById(textElId);
  if (textEl) textEl.textContent = `Renews on ${target.toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}`;
}

function renderMembership() {
  const target = renewalDate();
  document.getElementById('panel-membership').innerHTML = `
    <div class="grid lg:grid-cols-3 gap-6">
      <div class="card p-8 lg:col-span-2">
        <div class="flex flex-wrap items-center justify-between gap-4">
          <div><p class="text-xs uppercase tracking-widest text-clay-500 font-semibold">Current Plan</p><h3 class="font-display text-2xl mt-2">Monthly Unlimited</h3></div>
          <span class="rounded-full bg-sage-100 text-sage-700 dark:bg-sage-500/10 dark:text-sage-300 text-xs font-semibold px-3 py-1.5">Active</span>
        </div>
        <div class="w-full h-2.5 rounded-full bg-sage-100 dark:bg-white/10 mt-6 overflow-hidden"><div id="renewal-bar-mem" class="h-full bg-sage-500 transition-all duration-1000" style="width:0%"></div></div>
        <p class="text-sm text-[var(--text-muted)] mt-3" id="renewal-text-mem"></p>
        <p class="font-display text-lg mt-1"><span id="renewal-days-mem"></span> days remaining in this cycle</p>
        <div class="flex flex-wrap gap-3 mt-6">
          <button class="btn btn-primary magnetic">Renew Now</button>
          <a href="pricing.html" class="btn btn-outline">Change Plan</a>
        </div>
      </div>
      <div class="card p-6">
        <h3 class="font-display text-lg mb-4">Plan Includes</h3>
        <ul class="space-y-3 text-sm">
          ${PRICING_PLANS[1].features.map((f) => `<li class="flex items-start gap-2"><i class='bx bx-check text-sage-600 dark:text-sage-300 mt-0.5'></i>${f}</li>`).join('')}
        </ul>
      </div>
    </div>
    <div class="card p-6 mt-6">
      <h3 class="font-display text-lg mb-4">Billing History</h3>
      <div class="overflow-x-auto"><table class="w-full text-sm min-w-[480px]">
        <thead><tr class="text-left rtl:text-right text-[var(--text-muted)]"><th class="pb-3 font-normal">Date</th><th class="pb-3 font-normal">Plan</th><th class="pb-3 font-normal">Amount</th><th class="pb-3 font-normal">Receipt</th></tr></thead>
        <tbody class="divide-y divide-[var(--border)]" id="billing-table"></tbody>
      </table></div>
    </div>`;

  paintRenewal('renewal-days-mem', 'renewal-bar-mem', 'renewal-text-mem');

  const billing = [0, 1, 2].map((i) => { const d = new Date(target); d.setMonth(d.getMonth() - i); return d; });
  document.getElementById('billing-table').innerHTML = billing.map((d) => `
    <tr><td class="py-3">${d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</td><td class="py-3">Monthly Unlimited</td><td class="py-3">$129.00</td><td class="py-3"><a href="#" class="text-sage-700 dark:text-sage-300 font-semibold">Download</a></td></tr>`).join('');
}

/* -------------------------------------------------------------- Profile */
function renderProfile() {
  const member = getMember();
  document.getElementById('panel-profile').innerHTML = `
    <div class="card p-8 max-w-2xl">
      <div class="flex items-center gap-5 mb-8">
        <span class="w-16 h-16 rounded-full bg-sage-600 text-white flex items-center justify-center font-display text-2xl">${member.name.charAt(0)}</span>
        <div><p class="font-display text-xl">${member.name}</p><p class="text-sm text-[var(--text-muted)]">${member.email}</p></div>
      </div>
      <form id="profile-form" class="grid sm:grid-cols-2 gap-5">
        <div><label class="text-sm font-medium">Full Name</label><input value="${member.name}" id="p-name" class="mt-2 w-full rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 text-sm focus-ring"></div>
        <div><label class="text-sm font-medium">Email</label><input value="${member.email}" id="p-email" type="email" class="mt-2 w-full rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 text-sm focus-ring"></div>
        <div><label class="text-sm font-medium">Phone</label><input placeholder="+1 (415) 555-0100" class="mt-2 w-full rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 text-sm focus-ring"></div>
        <div><label class="text-sm font-medium">Preferred Style</label>
          <select class="mt-2 w-full rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 text-sm focus-ring">${SERVICES.map((s) => `<option>${s.title}</option>`).join('')}</select>
        </div>
        <label class="sm:col-span-2 flex items-center gap-3 text-sm"><input type="checkbox" checked class="rounded accent-sage-600"> Email me class reminders</label>
        <label class="sm:col-span-2 flex items-center gap-3 text-sm"><input type="checkbox" class="rounded accent-sage-600"> Send me the weekly journal newsletter</label>
        <button type="submit" class="btn btn-primary sm:col-span-2 magnetic">Save Changes</button>
        <p id="profile-success" class="hidden sm:col-span-2 text-sm text-sage-600">Profile updated (demo only).</p>
      </form>
    </div>`;

  document.getElementById('profile-form').addEventListener('submit', (e) => {
    e.preventDefault();
    localStorage.setItem(LS_MEMBER, JSON.stringify({ name: document.getElementById('p-name').value, email: document.getElementById('p-email').value }));
    document.getElementById('profile-success').classList.remove('hidden');
  });
}

/* -------------------------------------------------------------- Boot */
function initDashboard() {
  renderDashboardShell();
  renderOverview();
  renderBook();
  renderBookings();
  renderAttendance();
  renderMembership();
  renderProfile();
  switchPanel('overview');

  document.getElementById('dash-nav').addEventListener('click', (e) => {
    const btn = e.target.closest('.dash-nav-btn');
    if (!btn) return;
    switchPanel(btn.dataset.panel);
    if (btn.dataset.panel === 'bookings') renderBookings();
    if (btn.dataset.panel === 'overview') renderOverview();
  });
  document.getElementById('dash-menu-btn')?.addEventListener('click', openSidebar);
  document.getElementById('dash-sidebar-backdrop')?.addEventListener('click', closeSidebar);
}
