const stage = document.querySelector('.stage');
const folder = document.querySelector('#folder');
const hint = document.querySelector('#hint');
const dialog = document.querySelector('#detail');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

// Placeholder texts until the real sections are built (see docs/site-plan.html)
const descriptions = {
  'Social Media Design': 'Professional projects: visual content and announcements for company social media.',
  'Print Design': 'Professional projects: multilingual flyers, informational materials and print preparation.',
  'UI/UX & Web Design': 'Study projects: landing pages, website redesign and mobile app design.',
  'AI & Content Creation': 'Self-initiated educational content projects on TikTok and Instagram using AI tools.',
  About: 'Digital Specialist — design, digital content, AI and organizational skills. Erfurt, Germany.',
  Skills: 'Canva, Figma, ChatGPT, Claude, Leonardo AI, Grok. Currently learning WordPress, Elementor and Motion Design.',
  Contact: 'Contact details will be added later.',
  'View CV': 'The CV will be linked here when the PDF is added.',
};

function setOpen(open) {
  stage.classList.toggle('open', open);
  folder.setAttribute('aria-expanded', String(open));
  folder.setAttribute('aria-label', open ? 'Close portfolio' : 'Open portfolio');
  hint.textContent = open
    ? 'Choose a project category · Click folder to close'
    : 'Click to open my portfolio';
}

folder.addEventListener('click', () => {
  resetTilt();
  setOpen(!stage.classList.contains('open'));
});

document.querySelector('#explore').addEventListener('click', () => {
  setOpen(true);
  stage.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
});

document.querySelector('#navProjects').addEventListener('click', (e) => {
  e.preventDefault();
  document.querySelector('#explore').click();
});

document.querySelectorAll('[data-info]').forEach((el) => {
  el.addEventListener('click', (e) => {
    e.preventDefault();
    const title = el.dataset.info;
    document.querySelector('#detailTitle').textContent = title;
    document.querySelector('#detailText').textContent = descriptions[title] ?? '';
    dialog.showModal();
  });
});

// Folder tilts toward the pointer
let idleTimer;
const clamp = (v, m) => Math.max(-m, Math.min(m, v));

function resetTilt() {
  folder.classList.remove('tracking');
  for (const k of ['--rx', '--ry', '--rz']) folder.style.setProperty(k, '0deg');
}

stage.addEventListener('pointermove', (e) => {
  if (e.pointerType === 'touch' || stage.classList.contains('open') || reducedMotion.matches) return;
  const r = stage.getBoundingClientRect();
  const x = (e.clientX - r.left - r.width / 2) / (r.width / 2);
  const y = (e.clientY - r.top - r.height * 0.55) / (r.height / 2);
  folder.classList.add('tracking');
  folder.style.setProperty('--rx', clamp(-y * 20, 20) + 'deg');
  folder.style.setProperty('--ry', clamp(x * 25, 25) + 'deg');
  folder.style.setProperty('--rz', clamp(x * 5, 5) + 'deg');
  clearTimeout(idleTimer);
  idleTimer = setTimeout(resetTilt, 850);
});

stage.addEventListener('pointerleave', () => {
  clearTimeout(idleTimer);
  resetTilt();
});
