/* ═══════════════════════════════════════════════
   MS DHONI TRIBUTE — script.js
   ═══════════════════════════════════════════════ */

'use strict';

/* ── DATA ──────────────────────────────────────── */
const STATS = {
  odi: [
    { icon: '🏏', value: '10773', label: 'Runs' },
    { icon: '📊', value: '50.57', label: 'Average' },
    { icon: '⚡', value: '87.56', label: 'Strike Rate' },
    { icon: '💯', value: '10', label: 'Centuries' },
    { icon: '🌟', value: '73', label: 'Half-Centuries' },
    { icon: '🧤', value: '444', label: 'Dismissals' },
  ],
  test: [
    { icon: '🏏', value: '4876', label: 'Runs' },
    { icon: '📊', value: '38.09', label: 'Average' },
    { icon: '⚡', value: '59.50', label: 'Strike Rate' },
    { icon: '💯', value: '6', label: 'Centuries' },
    { icon: '🌟', value: '33', label: 'Half-Centuries' },
    { icon: '🧤', value: '294', label: 'Dismissals' },
  ],
  t20: [
    { icon: '🏏', value: '1617', label: 'Runs' },
    { icon: '📊', value: '37.60', label: 'Average' },
    { icon: '⚡', value: '126.13', label: 'Strike Rate' },
    { icon: '💯', value: '0', label: 'Centuries' },
    { icon: '🌟', value: '2', label: 'Half-Centuries' },
    { icon: '🧤', value: '91', label: 'Dismissals' },
  ],
  ipl: [
    { icon: '🏏', value: '5243', label: 'Runs' },
    { icon: '📊', value: '39.12', label: 'Average' },
    { icon: '⚡', value: '135.92', label: 'Strike Rate' },
    { icon: '💯', value: '0', label: 'Centuries' },
    { icon: '🌟', value: '24', label: 'Half-Centuries' },
    { icon: '🏆', value: '5', label: 'IPL Titles' },
  ],
};

const TIMELINE = [
  { year: '1981', title: 'Born in Ranchi', desc: 'Mahendra Singh Dhoni is born on July 7, 1981 in Ranchi, Bihar (now Jharkhand).' },
  { year: '1999', title: 'Cricket Beginnings', desc: 'Plays for Bihar U-19 team; shows extraordinary talent as a wicketkeeper-batsman.' },
  { year: '2001', title: 'Ticket Collector, Later A Star', desc: 'Works as a ticket examiner at Kharagpur Railway Station while nurturing his cricket dream.' },
  { year: '2003', title: 'Ranji & A-Team', desc: 'Strong performances for Jharkhand in domestic cricket catch national selectors\' eyes.' },
  { year: '2004', title: 'International Debut', desc: 'Makes ODI debut vs Bangladesh on December 23, 2004. Dismissed for a duck in his first game.' },
  { year: '2005', title: 'Jamshedpur Century', desc: 'Smashes 148 off 123 balls vs Pakistan in Vizag — the world takes notice of an explosive finisher.' },
  { year: '2007', title: 'T20 World Cup Win 🏆', desc: 'Leads India to their maiden ICC T20 World Cup victory in South Africa as captain.' },
  { year: '2008', title: 'Test Captaincy', desc: 'Appointed Test captain. Leads India to the No. 1 Test ranking for the first time in history.' },
  { year: '2011', title: 'World Cup Final Six 🏆', desc: 'The iconic six off Nuwan Kulasekara wins India the 2011 ODI World Cup. MSD is Player of the Match.' },
  { year: '2013', title: 'Champions Trophy 🏆', desc: 'India win the ICC Champions Trophy in England — completing MSD\'s historic trifecta of ICC titles.' },
  { year: '2013', title: 'Padma Bhushan', desc: 'Awarded the Padma Bhushan, India\'s third highest civilian honour, by the Government of India.' },
  { year: '2019', title: 'Last ODI Match', desc: 'Plays his final ODI innings in the semi-final against New Zealand at the 2019 Cricket World Cup.' },
  { year: '2020', title: 'International Retirement', desc: 'Announces retirement from international cricket on August 15, 2020 — Independence Day.' },
  { year: '2023', title: '5th IPL Title with CSK 🏆', desc: 'Leads Chennai Super Kings to their 5th Indian Premier League title, cementing CSK\'s dynasty.' },
];

const TROPHIES = [
  { emoji: '🏆', year: '2007', name: 'ICC T20 World Cup', desc: 'Led India to glory in the inaugural ICC World Twenty20 in South Africa. India\'s first-ever T20 World title.' },
  { emoji: '🏆', year: '2011', name: 'ICC Cricket World Cup', desc: 'The defining moment — MSD\'s iconic six at Wankhede ended India\'s 28-year wait for the ODI World Cup.' },
  { emoji: '🏆', year: '2013', name: 'ICC Champions Trophy', desc: 'Completed the historic ICC triple crown, becoming the only captain to win all three ICC trophies.' },
  { emoji: '🏅', year: '2007', name: 'ICC ODI Player of the Year', desc: 'Won the ICC\'s most prestigious individual batting award in One-Day Internationals.' },
  { emoji: '🏅', year: '2009', name: 'Rajiv Gandhi Khel Ratna', desc: 'India\'s highest sporting honour, awarded for his exceptional cricket achievements.' },
  { emoji: '🎖️', year: '2013', name: 'Padma Bhushan', desc: 'India\'s third highest civilian award, recognizing his distinguished service to Indian cricket.' },
  { emoji: '🌟', year: '2011', name: 'World Cup Final MOTM', desc: 'Promoted himself up the batting order and hit the winning six to seal the World Cup for India.' },
  { emoji: '🏏', year: '2023', name: '5x IPL Champion (CSK)', desc: 'Led Chennai Super Kings to five Indian Premier League titles — the most by any captain in IPL history.' },
];

const QUOTES = [
  "If I achieve something, I feel happy for some time, then I start thinking about what\'s next.",
  "Don\'t keep expectations from others. Do your work and move forward.",
  "It doesn\'t matter where you come from. What matters is where you are going.",
  "Backing people in difficult moments, that\'s real captaincy.",
  "I always watch the ball. I never watch the batsman.",
  "If you complicate things, you make it difficult to execute. Keep it simple.",
  "The day I\'m not enjoying cricket is the day I\'ll step away. I\'ve always played for the love of the game.",
];

/* ── NAVBAR ─────────────────────────────────────── */
const navbar    = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

/* ── PARTICLES ──────────────────────────────────── */
(function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  const count = 70;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.style.cssText = `
      position:absolute;
      border-radius:50%;
      background:rgba(245,197,24,${(Math.random() * 0.4 + 0.05).toFixed(2)});
      width:${(Math.random() * 3 + 1).toFixed(1)}px;
      height:${(Math.random() * 3 + 1).toFixed(1)}px;
      left:${(Math.random() * 100).toFixed(1)}%;
      top:${(Math.random() * 100).toFixed(1)}%;
      animation: floatUp ${(Math.random() * 12 + 8).toFixed(1)}s linear ${(Math.random() * -12).toFixed(1)}s infinite;
    `;
    container.appendChild(p);
  }
  // inject keyframe
  const style = document.createElement('style');
  style.textContent = `
    @keyframes floatUp {
      0%   { transform: translateY(0)   scale(1);   opacity: 0; }
      10%  { opacity: 1; }
      90%  { opacity: 0.7; }
      100% { transform: translateY(-110vh) scale(0.5); opacity: 0; }
    }
  `;
  document.head.appendChild(style);
})();

/* ── STAT CARDS ─────────────────────────────────── */
const statCardsEl = document.getElementById('statCards');
const formatTabs  = document.getElementById('formatTabs');
let currentFormat = 'odi';

function renderStats(format) {
  statCardsEl.style.opacity = '0';
  setTimeout(() => {
    statCardsEl.innerHTML = STATS[format].map(s => `
      <div class="stat-card reveal">
        <div class="stat-icon">${s.icon}</div>
        <div class="stat-value">${s.value}</div>
        <div class="stat-label">${s.label}</div>
      </div>
    `).join('');
    statCardsEl.style.opacity = '1';
    observeReveal();
  }, 200);
}

formatTabs.addEventListener('click', (e) => {
  const btn = e.target.closest('.tab-btn');
  if (!btn) return;
  formatTabs.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  currentFormat = btn.dataset.format;
  renderStats(currentFormat);
});

renderStats('odi');

/* ── TIMELINE ───────────────────────────────────── */
const timelineEl = document.getElementById('timelineEl');
timelineEl.innerHTML = TIMELINE.map((item, i) => `
  <div class="timeline-item reveal">
    <div class="tl-dot-col"><div class="tl-dot"></div></div>
    <div class="tl-content">
      <div class="tl-card">
        <div class="tl-year">${item.year}</div>
        <div class="tl-title">${item.title}</div>
        <div class="tl-desc">${item.desc}</div>
      </div>
    </div>
    <div class="tl-empty"></div>
  </div>
`).join('');

/* ── TROPHIES ───────────────────────────────────── */
const trophyGrid = document.getElementById('trophyGrid');
trophyGrid.innerHTML = TROPHIES.map(t => `
  <div class="trophy-card reveal">
    <div class="trophy-emoji">${t.emoji}</div>
    <div class="trophy-year">${t.year}</div>
    <div class="trophy-name">${t.name}</div>
    <div class="trophy-desc">${t.desc}</div>
  </div>
`).join('');

/* ── QUOTES ─────────────────────────────────────── */
let qIndex = 0;
const quoteText = document.getElementById('quoteText');
const quoteDots = document.getElementById('quoteDots');
const quoteCard = document.getElementById('quoteDisplay');

function renderDots() {
  quoteDots.innerHTML = QUOTES.map((_, i) =>
    `<div class="q-dot${i === qIndex ? ' active' : ''}" data-i="${i}"></div>`
  ).join('');
  quoteDots.querySelectorAll('.q-dot').forEach(dot => {
    dot.addEventListener('click', () => goToQuote(+dot.dataset.i));
  });
}

function goToQuote(idx) {
  quoteCard.classList.add('fade-out');
  setTimeout(() => {
    qIndex = (idx + QUOTES.length) % QUOTES.length;
    quoteText.textContent = QUOTES[qIndex];
    renderDots();
    quoteCard.classList.remove('fade-out');
  }, 350);
}

document.getElementById('quoteNext').addEventListener('click', () => goToQuote(qIndex + 1));
document.getElementById('quotePrev').addEventListener('click', () => goToQuote(qIndex - 1));

// Auto-advance
let quoteTimer = setInterval(() => goToQuote(qIndex + 1), 6000);
quoteCard.addEventListener('mouseenter', () => clearInterval(quoteTimer));
quoteCard.addEventListener('mouseleave', () => {
  quoteTimer = setInterval(() => goToQuote(qIndex + 1), 6000);
});

quoteText.textContent = QUOTES[0];
renderDots();

/* ── SCROLL-REVEAL ──────────────────────────────── */
function observeReveal() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal:not(.visible)').forEach(el => io.observe(el));
}
observeReveal();

// Add reveal to static elements
document.querySelectorAll(
  '.about-image-card, .about-text, .quote-carousel, .trophy-card, .timeline-item'
).forEach(el => el.classList.add('reveal'));
observeReveal();

/* ── COUNTER ANIMATION ──────────────────────────── */
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1800;
  const step = 16;
  const increment = target / (duration / step);
  let current = 0;
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      el.textContent = target.toLocaleString();
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(current).toLocaleString();
    }
  }, step);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.big-num[data-target]').forEach(el => counterObserver.observe(el));

/* ── ACTIVE NAV ─────────────────────────────────── */
const sections = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navLinkEls.forEach(link => {
    link.style.color = link.getAttribute('href') === `#${current}`
      ? 'var(--gold)' : '';
  });
}, { passive: true });

/* ── GALLERY ─────────────────────────────────────── */
const GALLERY = [
  {
    emoji: '🏆', year: '2011', featured: true,
    title: 'The Six That Won It All',
    desc: 'MSD\'s iconic six off Nuwan Kulasekara at Wankhede on April 2, 2011 — the moment India lifted the World Cup after 28 years.',
  },
  {
    emoji: '⚡', year: '2007',
    title: 'T20 World Cup Final',
    desc: 'India\'s inaugural T20 World Cup triumph. Dhoni gave the last over to Joginder Sharma — a gamble that paid off.',
  },
  {
    emoji: '🎯', year: '2005',
    title: '148 vs Pakistan, Vizag',
    desc: 'One of the finest ODI innings ever — 148 off 123 balls, including 15 fours and 4 sixes. The world took notice.',
  },
  {
    emoji: '🧤', year: '2016',
    title: 'The Helicopter Shot',
    desc: 'MSD\'s signature stroke — invented in the streets of Ranchi — became one of cricket\'s most feared shots.',
  },
  {
    emoji: '👑', year: '2013',
    title: 'Champions Trophy Glory',
    desc: 'India beat England in the final at Edgbaston to become the only team to hold all three ICC trophies simultaneously.',
  },
];

const galleryGrid = document.getElementById('galleryGrid');
if (galleryGrid) {
  galleryGrid.innerHTML = GALLERY.map(g => `
    <div class="gallery-card${g.featured ? ' featured' : ''} reveal">
      <div class="gallery-card-bg">${g.emoji}</div>
      <div class="gallery-card-overlay">
        <div class="gallery-card-year">${g.year}</div>
        <div class="gallery-card-title">${g.title}</div>
        <div class="gallery-card-desc">${g.desc}</div>
      </div>
    </div>
  `).join('');
  observeReveal();
}

/* ── FAN POLL ─────────────────────────────────────── */
const POLLS = [
  {
    question: 'What is MS Dhoni\'s greatest achievement in cricket?',
    options: [
      '2011 World Cup Final Six',
      'Winning the T20 World Cup 2007 as debutant captain',
      'ICC Triple Crown (all 3 major trophies)',
      'Taking India to No.1 in Test Cricket',
      '5 IPL titles with CSK',
    ],
  },
  {
    question: 'Which Dhoni innings impressed you the most?',
    options: [
      '148* vs Pakistan (Vizag, 2005)',
      '91* in 2011 World Cup Final',
      '183* vs Sri Lanka (Jaipur, 2005)',
      '53* in 2013 Champions Trophy Final',
      '79* vs England (2014 T20 WC)',
    ],
  },
  {
    question: 'What makes Dhoni the greatest captain of all time?',
    options: [
      'Unshakeable calm under pressure',
      'Ability to read the game better than anyone',
      'Backing youngsters at crucial moments',
      'Winning record — best in history',
      'Tactical genius & wicketkeeping instincts',
    ],
  },
];

let pollIndex = 0;
let pollVotes = {};

function loadPoll(idx) {
  const poll = POLLS[idx];
  const letters = 'ABCDE';
  document.getElementById('pollQuestion').textContent = poll.question;
  document.getElementById('pollOptions').innerHTML = poll.options.map((opt, i) => `
    <button class="poll-option-btn" data-opt="${i}" id="pollOpt${i}">
      <span class="poll-opt-letter">${letters[i]}</span>
      ${opt}
    </button>
  `).join('');
  document.getElementById('pollResult').style.display = 'none';
  document.getElementById('pollOptions').style.display = 'flex';

  document.querySelectorAll('.poll-option-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const chosen = +btn.dataset.opt;
      const total = poll.options.length;
      // Simulate realistic votes
      const baseVotes = poll.options.map((_, i) => Math.floor(Math.random() * 300 + 50));
      baseVotes[chosen] += Math.floor(Math.random() * 200 + 300);
      const sum = baseVotes.reduce((a, b) => a + b, 0);
      const pcts = baseVotes.map(v => Math.round((v / sum) * 100));

      // Adjust to sum to 100
      const diff = 100 - pcts.reduce((a, b) => a + b, 0);
      pcts[chosen] += diff;

      document.getElementById('pollOptions').style.display = 'none';
      const resultEl = document.getElementById('pollResult');
      resultEl.style.display = 'block';
      document.getElementById('pollResultText').textContent =
        `You voted: "${poll.options[chosen]}" — Here's what fans think:`;

      document.getElementById('pollBars').innerHTML = poll.options.map((opt, i) => `
        <div class="poll-bar-row">
          <div class="poll-bar-label">${opt}</div>
          <div class="poll-bar-track">
            <div class="poll-bar-fill" style="width: 0%" data-pct="${pcts[i]}"></div>
          </div>
          <div class="poll-bar-pct">${pcts[i]}%</div>
        </div>
      `).join('');

      // Animate bars
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          document.querySelectorAll('.poll-bar-fill').forEach(bar => {
            bar.style.width = bar.dataset.pct + '%';
          });
        });
      });
    });
  });
}

document.getElementById('pollReset').addEventListener('click', () => {
  pollIndex = (pollIndex + 1) % POLLS.length;
  loadPoll(pollIndex);
});

loadPoll(0);

/* ── TICKER duplicate ─────────────────────────────── */
// Duplicate ticker items for seamless infinite scroll
(function duplicateTicker() {
  const ticker = document.getElementById('ticker');
  if (!ticker) return;
  ticker.innerHTML += ticker.innerHTML; // double it
})();

/* ── BACK TO TOP ──────────────────────────────────── */
const backTop = document.getElementById('backTop');
if (backTop) {
  window.addEventListener('scroll', () => {
    backTop.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
  backTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

