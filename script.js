const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', open);
});
document.querySelectorAll('.nav a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
}), { threshold: .12 });
document.querySelectorAll('.reveal').forEach(item => observer.observe(item));
const stats = document.querySelector('.stats');
const animateCount = element => {
  const target = Number(element.dataset.count);
  const startedAt = performance.now();
  const duration = 1250;
  const tick = now => {
    const progress = Math.min((now - startedAt) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 4);
    element.firstChild.nodeValue = `${Math.round(target * eased)}`;
    if (progress < 1) requestAnimationFrame(tick);
  };
  element.firstChild.nodeValue = '0';
  requestAnimationFrame(tick);
};
const statsObserver = new IntersectionObserver(entries => entries.forEach(entry => {
  if (!entry.isIntersecting) return;
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) entry.target.querySelectorAll('.count').forEach(animateCount);
  else entry.target.querySelectorAll('.count').forEach(count => { count.firstChild.nodeValue = count.dataset.count; });
  statsObserver.unobserve(entry.target);
}), { threshold: .45 });
statsObserver.observe(stats);
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav a');
const navObserver = new IntersectionObserver(entries => entries.forEach(entry => {
  if (!entry.isIntersecting) return;
  navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
}), { rootMargin: '-35% 0px -55% 0px' });
sections.forEach(section => navObserver.observe(section));
const art = document.querySelector('.hero-art');
const globe = document.querySelector('.orb-one');
const mascot = document.querySelector('.kenny-mascot');
const tiltControl = document.querySelector('.tilt-control');
const moveMascot = (x, y) => {
  mascot.style.setProperty('--mascot-x', `${x * 13}px`);
  mascot.style.setProperty('--mascot-y', `${y * 10}px`);
  mascot.style.setProperty('--mascot-tilt', `${x * 4}deg`);
};
art.addEventListener('pointermove', event => {
  const box = art.getBoundingClientRect();
  const x = (event.clientX - box.left) / box.width - .5;
  const y = (event.clientY - box.top) / box.height - .5;
  globe.style.translate = `${x * 10}px ${y * 10}px`;
  globe.style.setProperty('--light-x', `${35 + x * 26}%`);
  globe.style.setProperty('--light-y', `${28 + y * 22}%`);
  moveMascot(x, y);
});
art.addEventListener('pointerleave', () => { globe.style.translate = '0 0'; globe.style.removeProperty('--light-x'); globe.style.removeProperty('--light-y'); moveMascot(0, 0); });
const enableTilt = () => {
  window.addEventListener('deviceorientation', event => moveMascot(Math.max(-1, Math.min(1, (event.gamma || 0) / 28)), Math.max(-1, Math.min(1, (event.beta || 0) / 38))));
  tiltControl.textContent = 'Tilt enabled ✓';
  tiltControl.disabled = true;
};
tiltControl.addEventListener('click', async () => {
  if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
    if (await DeviceOrientationEvent.requestPermission() === 'granted') enableTilt();
  } else enableTilt();
});
const darkPlanet = document.querySelector('.orb-two');
const lightPlanet = document.querySelector('.orb-three');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reducedMotion) {
  const orbit = time => {
    const blackAngle = time * .00057 + Math.sin(time * .000285) * .09;
    const whiteAngle = -time * .00082 + Math.PI + Math.sin(time * .00041) * .07;
    const movePlanet = (planet, angle, radiusX, radiusY, minScale, maxScale) => {
      const depth = (Math.sin(angle) + 1) / 2;
      const x = Math.cos(angle) * radiusX;
      const y = Math.sin(angle) * radiusY;
      const scale = minScale + (maxScale - minScale) * depth;
      planet.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
      planet.style.zIndex = Math.round(depth * 3);
      planet.style.opacity = .72 + depth * .28;
    };
    movePlanet(darkPlanet, blackAngle, 124, 84, .62, 1.05);
    movePlanet(lightPlanet, whiteAngle, 106, 72, .55, 1);
    requestAnimationFrame(orbit);
  };
  requestAnimationFrame(orbit);
}
const progress = document.querySelector('.scroll-progress');
const topButton = document.querySelector('.back-to-top');
window.addEventListener('scroll', () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = `scaleX(${window.scrollY / scrollable})`;
  topButton.classList.toggle('show', window.scrollY > 520);
}, { passive: true });
topButton.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
document.querySelectorAll('.button').forEach(button => {
  button.addEventListener('pointermove', event => {
    const box = button.getBoundingClientRect();
    button.style.translate = `${(event.clientX - box.left - box.width / 2) * .08}px ${(event.clientY - box.top - box.height / 2) * .08}px`;
  });
  button.addEventListener('pointerleave', () => { button.style.translate = '0 0'; });
});
document.querySelectorAll('.service-card, .education-card').forEach(card => {
  card.addEventListener('pointermove', event => {
    const box = card.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - .5;
    const y = (event.clientY - box.top) / box.height - .5;
    card.style.transform = `perspective(700px) rotateY(${x * 5}deg) rotateX(${y * -4}deg) translateY(-6px)`;
  });
  card.addEventListener('pointerleave', () => { card.style.transform = ''; });
});
const glow = document.querySelector('.cursor-glow');
window.addEventListener('pointermove', event => { glow.style.opacity = '1'; glow.style.left = `${event.clientX}px`; glow.style.top = `${event.clientY}px`; });
document.getElementById('year').textContent = new Date().getFullYear();
