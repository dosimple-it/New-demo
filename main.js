const list = document.getElementById('client-list');
CLIENTS.forEach(c => {
  const el = document.createElement(c.url ? 'a' : 'div');
  el.className = 'card client tilt';
  if (c.url) { el.href = c.url; el.target = '_blank'; el.rel = 'noopener'; }
  const mark = document.createElement(c.logo ? 'img' : 'span');
  if (c.logo) { mark.src = c.logo; mark.alt = ''; } else mark.textContent = c.name.charAt(0);
  const name = document.createElement('h3'); name.textContent = c.name;
  el.append(mark, name); list.append(el);
});

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!calm && matchMedia('(hover: hover)').matches) {
  document.querySelectorAll('.tilt').forEach(el => {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      el.style.transform = `perspective(800px) rotateX(${-y*10}deg) rotateY(${x*12}deg) translateY(-6px)`;
    });
    el.addEventListener('pointerleave', () => el.style.transform = '');
  });
}
if (!calm && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: .1 });
  document.querySelectorAll('.reveal').forEach(s => { s.classList.add('wait'); io.observe(s); });
}

const menu = document.getElementById('menu'), nav = document.getElementById('nav');
menu.onclick = () => menu.setAttribute('aria-expanded', nav.classList.toggle('open'));
nav.onclick = () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded', false); };

document.getElementById('form').addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const text = `Hi Dhyven Solutions,\nName: ${f.get('name')}\nPhone: ${f.get('phone')}\nInterested in: ${f.get('interest')}\nMessage: ${f.get('message')}`;
  window.open('https://wa.me/919344573850?text=' + encodeURIComponent(text), '_blank', 'noopener');
});
