const nav = document.querySelector('#primary-nav');
const menu = document.querySelector('.menu-toggle');
const theme = document.querySelector('.theme-toggle');

const setMenuOpen = open => {
  if (!nav || !menu) return;
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  nav.classList.toggle('open', open);
};

const updateThemeButton = dark => {
  if (!theme) return;
  const label = dark ? 'Switch to light theme' : 'Switch to dark theme';
  theme.setAttribute('aria-label', label);
  theme.setAttribute('title', label);
  theme.setAttribute('aria-pressed', String(dark));
};

updateThemeButton(document.documentElement.dataset.theme === 'dark');

menu?.addEventListener('click', () => {
  setMenuOpen(menu.getAttribute('aria-expanded') !== 'true');
});

nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenuOpen(false)));

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu?.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    menu.focus();
  }
});

document.addEventListener('click', event => {
  if (menu?.getAttribute('aria-expanded') === 'true' &&
      !nav?.contains(event.target) && !menu.contains(event.target)) {
    setMenuOpen(false);
  }
});

theme?.addEventListener('click', () => {
  const dark = document.documentElement.dataset.theme !== 'dark';
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  updateThemeButton(dark);
  try { localStorage.setItem('ay-theme', dark ? 'dark' : 'light'); } catch { /* storage optional */ }
});

const sections = document.querySelectorAll('main section[id]');
const navLinks = Array.from(nav?.querySelectorAll('a[href^="#"]') || []);
if ('IntersectionObserver' in window && navLinks.length) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
    });
  }, { rootMargin: '-25% 0px -65% 0px' });
  sections.forEach(section => observer.observe(section));
}

const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: .08 });
  reveals.forEach(el => revealObserver.observe(el));
} else {
  reveals.forEach(el => el.classList.add('in-view'));
}

const details = {
  'edu-nyp': {
    accent: 'blue',
    kicker: 'Education · Apr 2025 – Apr 2028 (expected)',
    title: 'Diploma in Computing — Cybersecurity Specialisation',
    meta: 'Nanyang Polytechnic · School of Information Technology',
    html: '<p>Year 2 of a three-year diploma. Coursework covers web applications, databases, authentication, access control, network security, cloud, and UX.</p><p class="note">Expected graduation: April 2028.</p>'
  },
  'edu-greendale': {
    accent: 'blue',
    kicker: 'Education · 2020 – 2024',
    title: 'GCE O-Level examinations',
    meta: 'Greendale Secondary School',
    html: '<p>Completed GCE O-Level examinations; participated in robotics, school leadership, and class projects.</p>'
  },
  'exp-expeditor': {
    accent: 'rust',
    kicker: 'Work experience · Apr 2025 · Singapore',
    title: 'Freelance Food Expeditor',
    meta: 'Singapore National Stadium',
    html: '<p>Served customers, took orders, and coordinated with kitchen staff during a rugby event.</p>'
  },
  'exp-sats': {
    accent: 'rust',
    kicker: 'Work experience · Feb – Apr 2025 · Changi',
    title: 'Temporary Worker',
    meta: 'SATS Ltd.',
    html: '<p>Supported meal preparation and packing for Singapore Airlines flights, following hygiene procedures and helping guide new workers.</p>'
  },
  'exp-retail': {
    accent: 'rust',
    kicker: 'Work experience · Jan 2025 · Singapore',
    title: 'Temporary Retail Assistant',
    meta: 'Retail',
    html: '<p>Restocked and arranged products, helped customers locate items, and assisted with deliveries.</p>'
  },
  'project': {
    accent: 'amber',
    kicker: 'Selected project · Oct 2025 – Feb 2026',
    title: 'Account Management System',
    meta: 'Academic group project · Nanyang Polytechnic',
    html: '<p>A web system for administrative staff and mechanics, with role-specific login, account management, and dashboards.</p><h4>My contributions</h4><ul><li>Designed and built login and account management pages using HTML and CSS.</li><li>Developed dashboard interfaces for administrators and mechanics.</li><li>Contributed to role-based access and administrator password recovery.</li><li>Collaborated with teammates and helped prepare and demonstrate the project.</li></ul><div class="stack"><span>HTML</span><span>CSS</span><span>Python</span><span>Flask</span><span>Jinja2</span><span>SQLite</span></div><p class="note"><strong>What I learned:</strong> Web workflows, authentication concepts, account recovery, and role-specific permissions. This is coursework, not professional experience.</p>'
  },
  'lead-robotics-ic': {
    accent: 'amber',
    kicker: 'Leadership · 2023 – 2024',
    title: 'Training IC, Robotics Club',
    meta: 'Greendale Secondary School',
    html: '<ul><li>Trained junior members in Autodesk Fusion 360 CAD software and prepared learning materials.</li><li>Coordinated with teachers and the EXCO to support CCA activities.</li></ul>'
  },
  'lead-via': {
    accent: 'amber',
    kicker: 'Leadership · 2024',
    title: 'Class VIA Overall Leader',
    meta: 'Greendale Secondary School',
    html: '<ul><li>Led class groups responsible for planting and logistics.</li><li>Coordinated tasks and monitored progress so the class booth was ready on time.</li></ul>'
  },
  'lead-openhouse': {
    accent: 'amber',
    kicker: 'Volunteering · 2024',
    title: 'Robotics Club Open House Volunteer',
    meta: 'Greendale Secondary School',
    html: '<ul><li>Operated the 3D-printing station and explained the club’s activities to prospective students and parents.</li></ul>'
  },
  'lead-cadc': {
    accent: 'amber',
    kicker: 'CCA · 2025 – 2026',
    title: 'Current Affairs and Debating Club (CADC)',
    meta: 'Nanyang Polytechnic',
    html: '<ul><li>Took part in both the debating and current affairs wings.</li><li>Joined a learning journey to the Supreme Court of Singapore.</li><li>Represented the CCA in the Singapore Youth Policy Competition.</li></ul>'
  },
  'lead-sit': {
    accent: 'amber',
    kicker: 'CCA · Nanyang Polytechnic',
    title: 'Member, SIT Academic Club',
    meta: 'Nanyang Polytechnic',
    html: '<p>Member of the SIT Academic Club at Nanyang Polytechnic.</p>'
  }
};

const modal = document.querySelector('#detail-modal');
const modalKicker = document.querySelector('#modal-kicker');
const modalTitle = document.querySelector('#modal-title');
const modalMeta = document.querySelector('#modal-meta');
const modalBody = document.querySelector('#modal-body');
let lastTrigger = null;

const openDetail = (key, trigger) => {
  const data = details[key];
  if (!data || !modal) return;
  lastTrigger = trigger;
  modal.dataset.accent = data.accent || 'blue';
  modalKicker.textContent = data.kicker;
  modalTitle.textContent = data.title;
  modalMeta.textContent = data.meta;
  modalBody.innerHTML = data.html;
  modal.showModal();
};

document.querySelectorAll('[data-detail]').forEach(trigger => {
  trigger.addEventListener('click', () => openDetail(trigger.dataset.detail, trigger));
});

modal?.querySelector('.modal-close')?.addEventListener('click', () => modal.close());
modal?.addEventListener('close', () => lastTrigger?.focus());
modal?.addEventListener('click', event => {
  if (event.target === modal) modal.close();
});

const form = document.querySelector('#contact-form');
form?.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const name = String(data.get('name')).trim();
  const email = String(data.get('email')).trim();
  const message = String(data.get('message')).trim();
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nReply to: ${email}`);
  window.location.href = `mailto:yeowaloysius@gmail.com?subject=${subject}&body=${body}`;
});
