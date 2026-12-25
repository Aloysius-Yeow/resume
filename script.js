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

const details = JSON.parse(document.getElementById('detail-data')?.textContent || '{}');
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
