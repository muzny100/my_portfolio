const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Mobile menu
const burger = $('.burger'), nav = $('nav');
const setMenu = (open) => { nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
burger.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', () => setMenu(false));

// Underline the section in view
const spy = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (e.isIntersecting) $$('nav a').forEach((a) => a.classList.toggle('on', a.hash === '#' + e.target.id));
}), { rootMargin: '-45% 0px -54% 0px' });
$$('main section').forEach((s) => spy.observe(s));

// Animate in every time a block enters the screen, from whichever side it comes
document.documentElement.classList.add('js');
const reveal = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting, intersectionRatio, boundingClientRect }) => {
  if (intersectionRatio >= 0.08) target.classList.add('in');
  else if (!isIntersecting) {
    // Reset only once fully out of view, ready to replay
    target.classList.remove('in');
    target.classList.toggle('above', boundingClientRect.top < 0);
  }
}), { threshold: [0, 0.08] });
$$('.reveal').forEach((el) => reveal.observe(el));

// Typing effect
const roles = ['Software Engineer', 'Full-Stack Developer', 'IT Undergraduate', 'Payments Integration Builder'];
if (!calm) {
  const out = $('#typed');
  let role = 0, length = roles[0].length, step = -1;
  (function type() {
    length += step;
    out.textContent = roles[role].slice(0, length);
    let wait = step > 0 ? 80 : 40;
    if (length === 0) { step = 1; role = (role + 1) % roles.length; }
    else if (length === roles[role].length) { step = -1; wait = 1800; }
    setTimeout(type, wait);
  })();
}

// The muted demo video plays only while visible
const video = $('video');
if (!calm) new IntersectionObserver(([e]) => {
  if (e.isIntersecting) video.play().catch(() => {}); else video.pause();
}, { threshold: 0.5 }).observe(video);

// Enlarge screenshots
const zoom = $('.zoom');
$$('.shot').forEach((shot) => shot.addEventListener('click', () => {
  const img = shot.querySelector('img');
  Object.assign(zoom.querySelector('img'), { src: img.src, alt: img.alt });
  zoom.showModal();
}));
zoom.addEventListener('click', (e) => { if (e.target.tagName !== 'IMG') zoom.close(); });

// No server: hand the message to the visitor's email app
$('form').addEventListener('submit', (e) => {
  e.preventDefault();
  const d = new FormData(e.target);
  const body = `${d.get('message')}\n\n${d.get('first')} ${d.get('last')}\n${d.get('email')}`;
  location.href = `mailto:muznymuaaz22@gmail.com?subject=${encodeURIComponent(d.get('subject'))}&body=${encodeURIComponent(body)}`;
});

$('#year').textContent = new Date().getFullYear();

// Liquid glass: a soft highlight tracks the pointer across each card
$$('.card').forEach((card) => {
  const sheen = document.createElement('span');
  sheen.className = 'sheen';
  sheen.setAttribute('aria-hidden', 'true');
  card.append(sheen);
  card.addEventListener('pointermove', (e) => {
    const box = card.getBoundingClientRect();
    card.style.setProperty('--x', `${e.clientX - box.left}px`);
    card.style.setProperty('--y', `${e.clientY - box.top}px`);
  });
});
