const root = document.documentElement;
const select = selector => document.querySelector(selector);
select('#year').textContent = new Date().getFullYear();

try { root.dataset.theme = localStorage.getItem('theme') || 'light'; } catch {}
select('#theme').onclick = () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch {}
};

const burger = select('.burger');
const menu = select('.nav nav');
function toggleMenu(open) {
  menu.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', String(open));
}
burger.onclick = () => toggleMenu(!menu.classList.contains('open'));
menu.onclick = event => {
  if (event.target.closest('a')) toggleMenu(false);
};
addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    toggleMenu(false);
    burger.focus();
  }
});

const motion = !matchMedia('(prefers-reduced-motion: reduce)').matches;
const words = ['modernes.', 'rapides.', 'accessibles.', 'qui te ressemblent.'];
const typed = select('#typed');
let w = 0, c = 0, deleting = false;
function type() {
  const word = words[w];
  typed.textContent = word.slice(0, c);
  if (!deleting && c < word.length) c++;
  else if (!deleting) {
    deleting = true;
    return setTimeout(type, 1400);
  } else if (c > 0) c--;
  else {
    deleting = false;
    w = (w + 1) % words.length;
  }
  setTimeout(type, deleting ? 40 : 90);
}
if (motion) type();
else typed.textContent = words[0];

function reveal(section) {
  section.classList.add('in');
  section.querySelectorAll('.skill').forEach(skill => {
    skill.querySelector('i').style.width = skill.dataset.level + '%';
  });
}
const panels = document.querySelectorAll('.reveal');
if (motion && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      reveal(entry.target);
      observer.unobserve(entry.target);
    }
  });
  root.classList.add('animated');
  panels.forEach(panel => observer.observe(panel));
} else panels.forEach(reveal);

const links = [...menu.querySelectorAll('a')];
const sections = links.map(link => select(link.hash));
const progress = select('#progress');
function updateScroll() {
  const max = root.scrollHeight - root.clientHeight;
  progress.style.width = (max ? root.scrollTop / max * 100 : 0) + '%';
  let current = -1;
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= 140) current = i;
  });
  if (max && root.scrollTop >= max - 1) current = links.length - 1;
  links.forEach((link, i) => link.classList.toggle('active', i === current));
}
addEventListener('scroll', updateScroll, { passive: true });
addEventListener('resize', updateScroll);
updateScroll();

if (motion) {
  const hero = select('.hero');
  hero.onmousemove = e => {
    const r = hero.getBoundingClientRect();
    hero.style.setProperty('--mx', e.clientX - r.left + 'px');
    hero.style.setProperty('--my', e.clientY - r.top + 'px');
  };
  document.querySelectorAll('[data-tilt]').forEach(card => {
    card.onmousemove = e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(700px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`;
    };
    card.onmouseleave = () => { card.style.transform = ''; };
  });
}

select('#form').onsubmit = event => {
  event.preventDefault();
  const f = new FormData(event.target);
  const body = `${f.get('message')}\n\n${f.get('nom')} (${f.get('email')})`;
  const address = select('.links a[href^="mailto:"]').href;
  location.href = address + '?subject=' + encodeURIComponent('Message depuis ton portfolio') + '&body=' + encodeURIComponent(body);
  select('#status').textContent = 'Confirme l’envoi dans ton application mail. Si elle ne s’ouvre pas, utilise l’adresse ci-dessous.';
};
