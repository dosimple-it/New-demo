const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches, fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const track = (name, p) => { if (typeof window.gtag === 'function') window.gtag('event', name, p); };

/* ---------- navigation ---------- */
{
  const burger = $('.burger'), nav = $('#nav'), btn = $('.mega-btn'), mega = $('#mega'), li = $('.has-mega'), wide = matchMedia('(min-width: 1001px)');
  const setMega = o => { btn.setAttribute('aria-expanded', o); mega.classList.toggle('open', o); };
  const setNav = o => { burger.setAttribute('aria-expanded', o); nav.classList.toggle('open', o); document.body.style.overflow = o ? 'hidden' : ''; };
  let t, byHover = 0;
  btn.addEventListener('click', () => { if (Date.now() - byHover < 350) return; setMega(btn.getAttribute('aria-expanded') !== 'true'); });
  if (fine) {
    li.addEventListener('pointerenter', () => { if (!wide.matches) return; clearTimeout(t); t = setTimeout(() => { if (!mega.classList.contains('open')) { byHover = Date.now(); setMega(true); } }, 90); });
    li.addEventListener('pointerleave', () => { if (!wide.matches) return; clearTimeout(t); t = setTimeout(() => setMega(false), 220); });
  }
  li.addEventListener('focusout', e => { if (wide.matches && e.relatedTarget && !li.contains(e.relatedTarget)) setMega(false); });
  document.addEventListener('click', e => { if (wide.matches && !li.contains(e.target)) setMega(false); });
  document.addEventListener('keydown', e => { if (e.key !== 'Escape') return; if (mega.classList.contains('open')) { setMega(false); btn.focus(); } else if (nav.classList.contains('open')) { setNav(false); burger.focus(); } });
  burger.addEventListener('click', () => setNav(burger.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', e => { if (e.target.closest('a')) { setNav(false); setMega(false); } });
  wide.addEventListener('change', () => { setNav(false); setMega(false); });
}

/* ---------- 3D stage: the picture stays if WebGL2 is missing, slow or fails ---------- */
{
  const el = $('.stage'), src = $('#app').getAttribute('data-scene-src');
  const start = async () => {
    const q = window.__force3d;
    if (navigator.connection?.saveData && !q) return;
    const c = document.createElement('canvas'), name = el.dataset.scene, links = $$('.plaques a', el); c.setAttribute('aria-hidden', 'true');
    el.classList.add('loading'); el.insertBefore(c, $('.plaques', el));
    try {
      const { mount } = await import(new URL(src, location.href).href), big = matchMedia('(min-width: 801px)');
      const s = mount(c, name, { reduced, force: q, onLost: () => { el.classList.remove('live'); c.remove(); },
        onAnchors: links.length ? a => { if (big.matches) a.forEach(([x, y], i) => { links[i].style.left = x.toFixed(2) + '%'; links[i].style.top = y.toFixed(2) + '%'; }); } : null });
      if (!s) { c.remove(); return; }
      el.classList.add('live');
      links.forEach((l, i) => { for (const e of ['pointerenter', 'focus']) l.addEventListener(e, () => s.setHover(i)); for (const e of ['pointerleave', 'blur']) l.addEventListener(e, () => s.setHover(-1)); });
    } catch (e) { c.remove(); } finally { el.classList.remove('loading'); }
  };
  if (el) { const go = () => ('requestIdleCallback' in window ? requestIdleCallback(start, { timeout: 1200 }) : setTimeout(start, 200)); document.readyState === 'complete' ? go() : addEventListener('load', go, { once: true }); }
}

/* ---------- process line draws with the scroll ---------- */
if (!reduced) for (const p of $$('.path')) {
  const run = $('.run', p); let on = false;
  const upd = () => { const r = p.getBoundingClientRect(); run.style.setProperty('--p', Math.max(.02, Math.min(1, (innerHeight * .92 - r.top) / (innerHeight * .55))).toFixed(3)); };
  new IntersectionObserver(([e]) => { if (e.isIntersecting && !on) { on = true; addEventListener('scroll', upd, { passive: true }); } else if (!e.isIntersecting && on) { on = false; removeEventListener('scroll', upd); } upd(); }).observe(p);
}

/* ---------- card tilt ---------- */
if (fine && !reduced) for (const t of $$('[data-tilt]')) {
  t.addEventListener('pointermove', e => { const r = t.getBoundingClientRect(); t.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 9 + 'deg'); t.style.setProperty('--rx', ((e.clientY - r.top) / r.height - .5) * -9 + 'deg'); });
  t.addEventListener('pointerleave', () => { t.style.removeProperty('--rx'); t.style.removeProperty('--ry'); });
}

/* ---------- responsive website demo ---------- */
{
  const frame = $('#frame'), r = $('#width'), out = $('#width-o');
  if (frame) {
    const upd = () => { const max = frame.parentElement.clientWidth, w = Math.round(Math.min(320, max) + (max - Math.min(320, max)) * r.value / 100), n = w < 520 ? 'Phone' : w < 840 ? 'Tablet' : 'Laptop'; frame.style.setProperty('--w', w + 'px'); out.value = n; r.setAttribute('aria-valuetext', n); };
    r.addEventListener('input', upd); addEventListener('resize', upd); upd();
    $$('.tabs button').forEach(b => b.addEventListener('click', () => { $$('.tabs button').forEach(x => x.setAttribute('aria-pressed', x === b)); $$('[data-panel]').forEach(p => { p.hidden = p.dataset.panel !== b.dataset.con; }); }));
  }
}

/* ---------- article filter ---------- */
$$('.filter button').forEach(b => b.addEventListener('click', () => { $$('.filter button').forEach(x => x.setAttribute('aria-pressed', x === b)); $$('.post[data-cat]').forEach(p => { p.hidden = !!b.dataset.cat && p.dataset.cat !== b.dataset.cat; }); }));

/* ---------- enquiry forms: validate, then open WhatsApp or email with the message ready ---------- */
const WA = '919344573850', MAIL = 'dhyvencareers@gmail.com';
const check = i => {
  const v = i.value.trim(), l = i.labels[0].firstChild.textContent.trim().toLowerCase();
  if (i.required && !v) return i.type === 'number' ? 'Enter the number of openings.' : `Enter ${/^(full name|phone)$/.test(l) ? 'your ' + l : l === 'company' ? 'your company name' : 'the ' + l}.`;
  if (v && i.type === 'tel' && !/^(\+?91|0)?[6-9]\d{9}$/.test(v.replace(/[\s()-]/g, ''))) return 'Enter a 10-digit Indian mobile number, for example 98765 43210.';
  if (v && i.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'Enter an email address in the format name@example.com.';
  if (v && i.type === 'number' && !(Number.isInteger(+v) && +v > 0)) return 'Enter a whole number, 1 or more.';
  return '';
};
const show = (i, m) => { const e = document.getElementById(i.id + '-e'); if (!e) return; e.textContent = m; e.hidden = !m; const h = document.getElementById(i.id + '-h') ? i.id + '-h ' : ''; if (m) { i.setAttribute('aria-invalid', 'true'); i.setAttribute('aria-describedby', h + e.id); } else { i.removeAttribute('aria-invalid'); h ? i.setAttribute('aria-describedby', h.trim()) : i.removeAttribute('aria-describedby'); } };
for (const form of $$('.form')) {
  const status = $('.status', form), fields = () => $$('input, select, textarea', form);
  // Clear errors while typing, not on blur: a blur-time layout shift would swallow the click on the send button.
  form.addEventListener('input', e => { if (e.target.getAttribute?.('aria-invalid')) show(e.target, check(e.target)); });
  form.addEventListener('submit', e => {
    e.preventDefault(); let first = null;
    for (const i of fields()) { if (i.tagName === 'SELECT') continue; const m = check(i); show(i, m); if (m && !first) first = i; }
    status.classList.toggle('bad', !!first);
    if (first) { status.textContent = 'Some details need fixing. Check the fields marked in red.'; first.focus(); return; }
    const kind = form.dataset.kind, text = [`Hi Dhyven Solutions, this is a ${kind.toLowerCase()} from your website.`, '', ...fields().filter(i => i.value.trim()).map(i => `${i.name}: ${i.value.trim()}`)].join('\n') + (kind.startsWith('Candidate') ? '\n\nI will attach my resume to this message.' : '');
    const mail = e.submitter?.value === 'email', url = mail ? `mailto:${MAIL}?subject=${encodeURIComponent(kind + ' from the website')}&body=${encodeURIComponent(text)}` : `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;
    const a = document.createElement('a'); a.href = url; a.textContent = mail ? 'Open the email again' : 'Open WhatsApp again'; if (!mail) { a.target = '_blank'; a.rel = 'noopener'; }
    status.replaceChildren(`Your message is ready in ${mail ? 'your email app' : 'WhatsApp'}. ${kind.startsWith('Candidate') ? 'Attach your resume and press' : 'Press'} send there to finish. `, a);
    a.cloneNode(true).click(); track('generate_lead', { form: kind, method: mail ? 'email' : 'whatsapp' });
  });
}
document.addEventListener('click', e => { const a = e.target.closest?.('a[href^="https://wa.me"], a[href^="mailto:"]'); if (a && a.isConnected) track('contact_click', { link: a.href.startsWith('mailto') ? 'email' : 'whatsapp' }); });
