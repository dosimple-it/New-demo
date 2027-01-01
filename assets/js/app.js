(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches, fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const track = (name, p) => { if (typeof window.gtag === 'function') window.gtag('event', name, p); };

/* ---------- opened from a folder on a computer: browsers do not pick index.html by themselves there ---------- */
if (location.protocol === 'file:') for (const a of $$('a[href]')) {
  const h = a.getAttribute('href'); if (/^[a-z]+:|^#/i.test(h)) continue;
  const [path, hash] = h.split('#'); if (path === '' || path.endsWith('/')) a.setAttribute('href', path + 'index.html' + (hash ? '#' + hash : ''));
}

const load = src => new Promise((ok, no) => { const t = document.createElement('script'); t.src = src; t.onload = ok; t.onerror = no; document.head.append(t); });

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
    el.classList.add('loading'); $('.set', el).insertBefore(c, $('.plaques', el));
    try {
      await load(src); if (name === 'campus') await load($('#app').getAttribute('data-campus-src'));
      const { mount } = window.DhyvenScene, big = matchMedia('(min-width: 801px)');
      /* the still picture without its moving parts goes under the live layer */
      const img = $('img', el), plate = new Image(); plate.src = img.dataset.plate; await plate.decode();
      const s = mount(c, name, { reduced, force: q, onLost: () => { el.classList.remove('live'); c.remove(); },
        onAnchors: links.length ? a => { if (big.matches) a.forEach(([x, y], i) => { links[i].style.left = x.toFixed(2) + '%'; links[i].style.top = y.toFixed(2) + '%'; }); } : null });
      if (!s) { c.remove(); el.classList.add('still'); return; }
      img.removeAttribute('srcset'); img.src = plate.src; el.classList.add('live');
      links.forEach((l, i) => { for (const e of ['pointerenter', 'focus']) l.addEventListener(e, () => s.setHover([0, 1, 2, 3][i])); for (const e of ['pointerleave', 'blur']) l.addEventListener(e, () => s.setHover(-1)); });
    } catch (e) { c.remove(); el.classList.add('still'); } finally { el.classList.remove('loading'); }
  };
  if (el) { const go = () => ('requestIdleCallback' in window ? requestIdleCallback(start, { timeout: 1200 }) : setTimeout(start, 200)); document.readyState === 'complete' ? go() : addEventListener('load', go, { once: true }); }
}

/* ---------- process line draws with the scroll ---------- */
if (!reduced) for (const p of $$('.path')) {
  const run = $('.run', p); let on = false;
  const upd = () => { const r = p.getBoundingClientRect(); run.style.setProperty('--p', Math.max(.02, Math.min(1, (innerHeight * .92 - r.top) / (innerHeight * .55))).toFixed(3)); };
  new IntersectionObserver(([e]) => { if (e.isIntersecting && !on) { on = true; addEventListener('scroll', upd, { passive: true }); } else if (!e.isIntersecting && on) { on = false; removeEventListener('scroll', upd); } upd(); }).observe(p);
}

/* ---------- sections arrive as you scroll; anything already on screen is left alone ---------- */
if (!reduced && 'IntersectionObserver' in window) {
  const sets = ['.about-grid > *', '.tile', '.why dl > div', '.path li', '.shots, .client-grid > div:last-child', '.show-top, .demo', '.openings-grid > *', '.post', '.reviews-grid > *', '.svc > div', '.need-grid > *', '.kid-list li', '.office-grid > *', '.mv-grid > *', '.form-grid > *'];
  const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; io.unobserve(e.target); e.target.classList.add('in'); }), { rootMargin: '0px 0px -8% 0px' });
  for (const q of sets) $$(q).forEach((el, i) => { if (el.getBoundingClientRect().top < innerHeight) return; el.style.setProperty('--i', i % 5); el.classList.add('rise'); io.observe(el); });
  const cta = $('.cta'); if (cta && cta.getBoundingClientRect().top > innerHeight) { cta.classList.add('rise-gold'); new IntersectionObserver(([e], o) => { if (e.isIntersecting) { cta.classList.add('in'); o.disconnect(); } }, { threshold: .35 }).observe(cta); }
}

/* ---------- card tilt ---------- */
if (fine && !reduced) for (const t of $$('[data-tilt]')) {
  t.addEventListener('pointermove', e => { const r = t.getBoundingClientRect(); t.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * (+t.dataset.tilt || 9) + 'deg'); t.style.setProperty('--rx', ((e.clientY - r.top) / r.height - .5) * -(+t.dataset.tilt || 9) + 'deg'); });
  t.addEventListener('pointerleave', () => { t.style.removeProperty('--rx'); t.style.removeProperty('--ry'); });
}

/* ---------- responsive website demo ---------- */
{
  const frame = $('#frame'), r = $('#width'), out = $('#width-o');
  if (frame) {
    const upd = () => { const max = frame.parentElement.clientWidth, w = Math.round(Math.min(320, max) + (max - Math.min(320, max)) * r.value / 100), n = w < 520 ? 'Phone' : w < 840 ? 'Tablet' : 'Laptop'; frame.style.setProperty('--w', w + 'px'); out.value = n; r.setAttribute('aria-valuetext', n); };
    r.addEventListener('input', upd); addEventListener('resize', upd); upd();
    /* show once how the layout changes, unless the visitor takes the slider first */
    let touched = reduced; for (const e of ['pointerdown', 'keydown']) r.addEventListener(e, () => { touched = true; });
    new IntersectionObserver(([e], o) => { if (!e.isIntersecting) return; o.disconnect(); const t0 = performance.now() + 700;
      const step = now => { if (touched) return; const t = (now - t0) / 4200; if (t > 0) { r.value = 50 + 50 * Math.cos(Math.min(1, t) * Math.PI * 2); upd(); } if (t < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); }, { threshold: .6 }).observe(frame);
    $$('.tabs button').forEach(b => b.addEventListener('click', () => { $$('.tabs button').forEach(x => x.setAttribute('aria-pressed', x === b)); $$('[data-panel]').forEach(p => { p.hidden = p.dataset.panel !== b.dataset.con; }); }));
  }
}

/* ---------- vacancies: read from vacancies.js, the one file the office edits ---------- */
const parseJobs = text => {
  const keys = { title: 'title', company: 'company', location: 'location', type: 'type', experience: 'experience', salary: 'salary', openings: 'openings', posted: 'posted', sample: 'sample', 'last date': 'last', details: 'details' };
  const jobs = []; let job = null, inDetails = false;
  const date = s => { const m = /^(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{4})$/.exec(s || ''); if (!m) return null; const d = new Date(+m[3], m[2] - 1, +m[1], 23, 59, 59); return d.getMonth() === m[2] - 1 ? d : null; };
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim(); if (!line || /^(start|end)$/i.test(line)) continue;
    const m = /^([a-z ]+?)\s*[:：]\s*(.*)$/i.exec(line), k = m && keys[m[1].toLowerCase()];
    if (k === 'title') { job = { title: m[2], details: [] }; jobs.push(job); inDetails = false; }
    else if (!job) continue;
    else if (k === 'details') { inDetails = true; if (m[2]) job.details.push(m[2]); }
    else if (k) { job[k] = m[2]; inDetails = false; }
    else job.details.push(line.replace(/^[-*•]\s*/, ''));
  }
  const now = new Date();
  return jobs.filter(j => j.title && !(date(j.last) && date(j.last) < now)).map(j => ({ ...j, lastDate: date(j.last), postedDate: date(j.posted) }));
};
{
  const boxes = $$('[data-vacancies]'), src = $('#app').getAttribute('data-jobs-src');
  /* a new address every five minutes, so an edited list is not hidden by the browser cache */
  if (boxes.length) load(src + (location.protocol === 'file:' ? '' : '?t=' + Math.floor(Date.now() / 3e5))).then(() => {
    const jobs = parseJobs(String(window.VACANCIES || '')); if (!jobs.length) return;
    const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; };
    const fmt = d => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
    for (const box of boxes) {
      for (const j of jobs.slice(0, +box.dataset.vacancies)) {
        const a = el('article', 'job'), facts = el('dl', 'facts'); if (/^(yes|y|ஆம்)/i.test(j.sample || '')) a.append(el('p', 'tag-sample', 'Sample listing, not a real vacancy'));
        a.append(el('h3', '', j.title), el('p', 'cat', [j.company, j.location].filter(Boolean).join(', ')));
        for (const [n, v] of [['Type', j.type], ['Experience', j.experience], ['Salary', j.salary], ['Openings', j.openings], ['Apply by', j.lastDate ? fmt(j.lastDate) : j.last]]) if (v) { const d = el('div'); d.append(el('dt', '', n), el('dd', '', v)); facts.append(d); }
        if (facts.children.length) a.append(facts);
        if (j.details.length) { const u = el('ul'); j.details.forEach(x => u.append(el('li', '', x))); a.append(u); }
        if (/^(yes|y|ஆம்)/i.test(j.sample || '')) { box.append(a); continue; }
        const b = el('a', 'btn wa', 'Apply on WhatsApp'); b.href = 'https://wa.me/919344573850?text=' + encodeURIComponent(`Hi Dhyven Solutions, I would like to apply for ${j.title}${j.company ? ' at ' + j.company : ''}${j.location ? ', ' + j.location : ''}. I will attach my resume here.`); b.rel = 'noopener'; b.setAttribute('aria-label', `Apply for ${j.title} on WhatsApp`); a.append(b); box.append(a);
      }
      $$('.no-jobs', box.parentElement).forEach(x => { x.hidden = true; }); $$('.has-jobs', box.parentElement).forEach(x => { x.hidden = false; });
    }
    /* Google job listing data, only on the openings page and only for complete, dated entries */
    const full = jobs.filter(j => j.company && j.location && j.postedDate && !j.sample);
    if (+boxes[0].dataset.vacancies > 3 && full.length) {
      const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`, s = el('script'); s.type = 'application/ld+json';
      const type = t => /part/i.test(t) ? 'PART_TIME' : /contract/i.test(t) ? 'CONTRACTOR' : /intern/i.test(t) ? 'INTERN' : /temp/i.test(t) ? 'TEMPORARY' : 'FULL_TIME';
      s.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': full.map(j => ({ '@type': 'JobPosting', title: j.title, description: [j.title, j.experience && 'Experience: ' + j.experience, j.salary && 'Salary: ' + j.salary, ...j.details].filter(Boolean).join('. '), datePosted: iso(j.postedDate), ...(j.lastDate && { validThrough: iso(j.lastDate) + 'T23:59:59+05:30' }), ...(j.type && { employmentType: type(j.type) }), hiringOrganization: { '@type': 'Organization', name: j.company }, jobLocation: { '@type': 'Place', address: { '@type': 'PostalAddress', addressLocality: j.location, addressRegion: 'Tamil Nadu', addressCountry: 'IN' } } })) }); document.head.append(s);
    }
  }).catch(() => {});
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
})();
