{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const P = Object.fromEntries(PROJECTS.map(p => [p.id, p]));
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- drawings ---------- */
const D = '#0a3032', W = '#fffaf3';
const rows = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const tickAt = (x, y, k) => `<g class="a1 a${k}"><circle cx="${x}" cy="${y}" r="13" fill="${D}"/><path d="M${x - 6} ${y}l4 5 8-9" fill="none" stroke="${W}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const ART = {
  doc: () => `<g transform="rotate(-5 200 130)"><rect x="104" y="26" width="192" height="250" rx="10" fill="${D}" opacity=".18" transform="translate(12 12)"/><rect x="104" y="26" width="192" height="250" rx="10" fill="${W}"/>${rows(8, i => `<rect x="126" y="${52 + i * 23}" width="${[120, 146, 92, 138, 110, 146, 84, 128][i]}" height="8" rx="4" fill="${i % 3 == 1 ? '#ff8a63' : '#c9d8d3'}"/>`)}</g>${tickAt(318, 72, 1)}${tickAt(326, 128, 2)}${tickAt(334, 184, 3)}`,
  sieve: () => `${rows(26, i => `<circle ${calm ? '' : `class="fall" style="animation-delay:-${(i * .37 % 4).toFixed(2)}s"`} cx="${40 + i * 73 % 320}" cy="${62 + i * 31 % 50}" r="8" fill="${i % 9 == 4 ? '#e2492a' : '#c9a92e'}"/>`)}<path d="M20 150H380" stroke="${D}" stroke-width="7" stroke-linecap="round" stroke-dasharray="26 15"/><circle cx="150" cy="196" r="13" fill="#e2492a"/><circle cx="238" cy="210" r="13" fill="#e2492a"/>`,
  approve: () => rows(3, i => `<rect x="${62 + i * 16}" y="${34 + i * 66}" width="262" height="52" rx="14" fill="${W}"/><rect x="${84 + i * 16}" y="${50 + i * 66}" width="${[130, 96, 118][i]}" height="8" rx="4" fill="${D}"/><rect x="${84 + i * 16}" y="${65 + i * 66}" width="${[84, 128, 70][i]}" height="7" rx="3.5" fill="#a5c9bb"/><circle cx="${298 + i * 16}" cy="${60 + i * 66}" r="13" fill="none" stroke="${D}" stroke-width="2.5"/>${tickAt(298 + i * 16, 60 + i * 66, i + 1)}`),
  cite: () => `<g stroke="${D}" stroke-width="2.5" fill="none">${[[70, 52], [330, 44], [348, 150], [52, 160]].map(([x, y]) => `<path class="dr" pathLength="1" d="M200 112L${x} ${y}"/>`).join('')}</g>${[[70, 52], [330, 44], [348, 150], [52, 160]].map(([x, y]) => `<rect x="${x - 32}" y="${y - 22}" width="64" height="44" rx="8" fill="${W}"/><path d="M${x - 20} ${y - 7}h40M${x - 20} ${y + 6}h26" stroke="#7fb5a2" stroke-width="5" stroke-linecap="round"/>`).join('')}<path d="M132 74h136a18 18 0 0 1 18 18v44a18 18 0 0 1-18 18h-86l-30 26v-26h-20a18 18 0 0 1-18-18V92a18 18 0 0 1 18-18z" fill="${D}"/><path d="M142 102h112M142 124h74" stroke="${W}" stroke-width="8" stroke-linecap="round"/>`,
  chat: () => `<path d="M64 40h170a18 18 0 0 1 18 18v34a18 18 0 0 1-18 18H96l-26 22V110h-6a18 18 0 0 1-18-18V58a18 18 0 0 1 18-18z" fill="${W}"/><path d="M76 66h140M76 85h92" stroke="#cdb64a" stroke-width="8" stroke-linecap="round"/><g class="a1 a2"><path d="M182 134h150a18 18 0 0 1 18 18v34a18 18 0 0 1-18 18h-6v22l-26-22H182a18 18 0 0 1-18-18v-34a18 18 0 0 1 18-18z" fill="${D}"/><circle cx="222" cy="169" r="8" fill="${W}"/><circle cx="257" cy="169" r="8" fill="${W}"/><circle cx="292" cy="169" r="8" fill="${W}"/></g>`,
  forecast: () => `${rows(9, i => `<rect x="${36 + i * 25}" y="${206 - [44, 62, 52, 80, 70, 96, 88, 112, 104][i]}" width="17" height="${[44, 62, 52, 80, 70, 96, 88, 112, 104][i]}" rx="5" fill="${W}"/>`)}<path class="dr" pathLength="1" d="M44 154C110 130 170 116 244 92S330 50 366 36" fill="none" stroke="${D}" stroke-width="6" stroke-linecap="round"/><path d="M24 208H376" stroke="${D}" stroke-width="4" stroke-linecap="round"/>`,
  balance: () => `<path d="M36 214H364" stroke="${D}" stroke-width="5" stroke-linecap="round"/><rect x="66" y="58" width="44" height="156" rx="8" fill="${D}"/><rect x="118" y="52" width="44" height="162" rx="8" fill="${W}"/><rect x="238" y="196" width="44" height="18" rx="6" fill="${D}"/><rect x="290" y="52" width="44" height="162" rx="8" fill="${W}"/><g font-size="19" font-weight="600" text-anchor="middle" fill="${D}"><text x="114" y="238">Quality</text><text x="286" y="238">Cost</text></g>`,
  chain: () => `<path class="dr" pathLength="1" d="M62 170L154 96 246 170 338 96" fill="none" stroke="${D}" stroke-width="5"/>${rows(4, i => `<circle cx="${62 + i * 92}" cy="${i % 2 ? 96 : 170}" r="33" fill="${i == 3 ? D : W}"/>`)}<circle cx="62" cy="168" r="12" fill="none" stroke="${D}" stroke-width="4"/><path d="M71 177l9 9" stroke="${D}" stroke-width="5" stroke-linecap="round"/><path d="M143 108V98M154 108V86M165 108V78" stroke="${D}" stroke-width="6" stroke-linecap="round"/><path d="M234 160h24M234 171h24M234 182h14" stroke="${D}" stroke-width="5" stroke-linecap="round"/><path d="M325 97l9 10 17-20" fill="none" stroke="${W}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
  river: () => `<rect width="400" height="300" fill="#8fce9f"/><path d="M-20 60C90 40 120 150 210 140S330 200 430 170" fill="none" stroke="#5fb0a6" stroke-width="52" opacity=".45"/><path d="M-20 92C80 84 130 196 220 176S330 236 430 214" fill="none" stroke="#2f8f9d" stroke-width="44"/>${rows(6, i => `<path d="M${40 + i * 62} ${64 + i * 18}l-8 74" stroke="${W}" stroke-width="3" stroke-dasharray="6 6"/>`)}`
};
const art = (p, cover) => p.img ? `<img src="./assets/images/${p.img}" alt="" loading="lazy" width="600" height="450">` : `<svg viewBox="${p.art === 'river' ? '0 0 400 300' : cover ? '-20 0 440 270' : '10 14 380 230'}" preserveAspectRatio="xMidYMid ${p.art === 'river' ? 'slice' : 'meet'}" aria-hidden="true" ${cover ? `class="t-${p.tone}"` : ''}>${ART[p.art]()}</svg>`;

/* ---------- work and projects ---------- */
$('tiles').innerHTML = PROJECTS.filter(p => p.kind === 'work').map(p => `<button type="button" class="tile t-${p.tone}" data-open="${p.id}">${art(p)}<small>${esc(p.org)}, ${esc(p.when)}</small><h3>${esc(p.name)}</h3><p>${esc(p.line)}</p></button>`).join('');
const own = PROJECTS.filter(p => p.kind === 'own'), cats = ['All', ...new Set(own.map(p => p.cat))];
function cards(cat) {
  $('filters').innerHTML = cats.map(c => `<button type="button" data-cat="${c}" aria-pressed="${c === cat}">${c}</button>`).join('');
  $('cards').innerHTML = own.filter(p => cat === 'All' || p.cat === cat).map(p => `<button type="button" class="card" data-open="${p.id}"><span class="pic">${art(p, true)}</span><h3>${esc(p.name)}</h3><p>${esc(p.line)}</p></button>`).join('');
}
cards('All');
$('filters').onclick = e => { const b = e.target.closest('[data-cat]'); if (b) { cards(b.dataset.cat); $('filters').querySelector(`[data-cat="${b.dataset.cat}"]`).focus({ preventScroll: true }); } };

/* ---------- skills ---------- */
$('pick').innerHTML = Object.entries(SKILLS).map(([k, s]) => `<button type="button" data-skill="${k}">${s[0]}</button>`).join('');
function skill(k) {
  for (const b of $('pick').children) b.setAttribute('aria-pressed', b.dataset.skill === k);
  $('proof').innerHTML = `<p>${esc(SKILLS[k][1])}</p><ul>${PROJECTS.filter(p => p.skills.includes(k)).map(p => `<li><button type="button" data-open="${p.id}"><b>${esc(p.name)}</b><em>${esc(p.org)}</em><span>${esc(p.line)}</span></button></li>`).join('')}</ul>`;
}
skill('eval');
$('pick').onclick = e => { const b = e.target.closest('[data-skill]'); if (b) skill(b.dataset.skill); };

/* ---------- project story ---------- */
const box = $('story'); let back = null;
function story(id) {
  const p = P[id]; if (!p) return;
  const i = PROJECTS.indexOf(p), n = PROJECTS.length, prev = PROJECTS[(i + n - 1) % n], next = PROJECTS[(i + 1) % n];
  $('s-body').innerHTML = `<div class="s-top t-${p.tone || 'mint'}">${art(p, true)}<button type="button" id="s-close" aria-label="Close"><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 3l14 14M17 3L3 17" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg></button></div>
  <div class="s-in"><p>${esc(p.org)}${p.when ? ', ' + esc(p.when) : ''}</p><h2 id="s-title">${esc(p.name)}</h2>
  <h3>The problem</h3><p>${esc(p.problem)}</p><h3>${p.kind === 'work' ? 'What I did' : 'How it works'}</h3><ul class="how">${p.how.map(h => `<li>${esc(h)}</li>`).join('')}</ul>
  <h3>The result</h3><p>${esc(p.result)}</p>${p.part ? `<h3>My part</h3><p>${esc(p.part)}</p>` : ''}
  <h3>Skills it shows</h3><div class="s-skills">${p.skills.map(k => `<button type="button" data-goskill="${k}">${SKILLS[k][0]}</button>`).join('')}</div>
  ${p.links.length ? `<div class="s-links">${p.links.map(l => `<a class="btn" href="${esc(l[1])}" target="_blank" rel="noopener">${esc(l[0])}</a>`).join('')}</div>` : ''}
  <div class="s-next"><button type="button" data-open="${prev.id}">Previous</button><button type="button" data-open="${next.id}">Next: ${esc(next.name)}</button></div></div>`;
  if (!box.open) { back = document.activeElement; box.showModal(); document.documentElement.style.overflow = 'hidden'; }
  box.scrollTop = 0; $('s-close').focus({ preventScroll: true });
  try { history.replaceState(null, '', '#' + id); } catch (e) {}
}
box.addEventListener('close', () => { document.documentElement.style.overflow = ''; try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} if (back && back.isConnected) back.focus({ preventScroll: true }); });
document.addEventListener('click', e => {
  if (e.target === box || e.target.closest('#s-close')) return box.close();
  const s = e.target.closest('[data-goskill]'); if (s) { back = null; box.close(); skill(s.dataset.goskill); $('skills').scrollIntoView(); return; }
  const o = e.target.closest('[data-open]'); if (o) story(o.dataset.open);
});

/* ---------- living graph ---------- */
const G = $('graph'), cv = G.querySelector('canvas'), cx = cv.getContext('2d');
let W0 = 0, H0 = 0, small = false, nodes = [], edges = [], focus = null, pin = null, raf = 0, seen = true, t = 0, col = {};
const colours = () => { const s = getComputedStyle(document.documentElement); col = { edge: s.getPropertyValue('--edge').trim(), hot: s.getPropertyValue('--yellow').trim() }; };
function build() {
  const r = G.getBoundingClientRect(); W0 = r.width; H0 = r.height; small = innerWidth <= 820;
  const dpr = Math.min(2, devicePixelRatio || 1); cv.width = W0 * dpr; cv.height = H0 * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); colours();
  G.querySelectorAll('.node').forEach(n => n.remove());
  const cxm = small ? W0 / 2 : W0 * .715, cym = small ? H0 / 2 : H0 * .455;
  const R0 = Math.min(small ? W0 * .42 : W0 * .25, H0 * .44) * .9;
  const ps = PROJECTS.filter(p => p.kind === 'work' || !small), sk = small ? ['eval', 'rag', 'agents', 'cv', 'ml'] : Object.keys(SKILLS);
  const mk = (id, type, label, size, colour, i, n, rad) => { const a = i / n * 6.283 + (type === 'skill' ? .3 : rad < R0 ? .5 : 0); return { id, type, label, size, colour, home: rad, x: cxm + Math.cos(a) * rad, y: cym + Math.sin(a) * rad * .8, vx: 0, vy: 0, ph: i * 1.7 }; };
  const R = Math.min(small ? W0 * .42 : W0 * .25, H0 * .44);
  nodes = [{ id: 'me', type: 'me', label: 'Anayna', size: small ? 124 : 210, x: cxm, y: cym, vx: 0, vy: 0, ph: 0 },
    ...ps.map((p, i) => mk(p.id, 'project', p.short, p.kind === 'work' ? (small ? 38 : 46) : 26, p.kind === 'work' ? 'coral' : 'yellow', i, ps.length, R * (p.kind === 'work' ? .72 : 1))),
    ...sk.map((k, i) => mk(k, 'skill', SKILLS[k][0], 15, 'mint', i, sk.length, R * .95))];
  const by = Object.fromEntries(nodes.map(n => [n.id, n]));
  edges = []; for (const p of ps) { if (p.kind === 'work') edges.push([by.me, by[p.id]]); for (const s of p.skills) if (by[s]) edges.push([by[p.id], by[s]]); }
  for (const n of nodes) {
    const b = document.createElement(n.type === 'me' ? 'div' : 'button'); if (n.type !== 'me') b.type = 'button';
    b.className = 'node ' + n.type; b.innerHTML = `<i ${n.type === 'me' ? '' : `style="width:${n.size}px;height:${n.size}px;background:var(--${n.colour})"`}></i>${n.type === 'me' ? '' : `<span>${esc(n.label)}</span>`}`;
    if (n.type === 'me') { b.setAttribute('role', 'img'); b.setAttribute('aria-label', 'Portrait of Anayna Singh'); }
    n.el = b; G.append(b); wire(n);
  }
  n0 = { cxm, cym }; for (let i = 0; i < 420; i++) step(1); draw();
}
let n0 = {};
const near = n => new Set([n, ...edges.filter(e => e.includes(n)).flat()]);
function light(n) { focus = n; const s = n && n.type !== 'me' ? near(n) : null; for (const m of nodes) { m.el.classList.toggle('off', !!s && !s.has(m) && m.type !== 'me'); m.el.classList.toggle('on', m === n); } if (!raf) draw(); }
function hint(n) { const h = $('hint'); if (n.type === 'skill') { const c = PROJECTS.filter(p => p.skills.includes(n.id)); h.textContent = `${n.label}: ${c.slice(0, 4).map(p => p.short).join(', ')}${c.length > 4 ? ` and ${c.length - 4} more` : ''}. See them all under Skills.`; } }
let locked = null;
function wire(n) {
  let sx, sy, moved = false;
  n.el.addEventListener('pointerdown', e => { if (e.button) return; if (small && e.pointerType === 'touch' && n.type === 'me') return; sx = e.clientX; sy = e.clientY; moved = false; pin = n; n.el.setPointerCapture(e.pointerId); });
  n.el.addEventListener('pointermove', e => { if (pin !== n) return; if (Math.hypot(e.clientX - sx, e.clientY - sy) > 6) moved = true; if (moved) { const r = G.getBoundingClientRect(); n.x = e.clientX - r.left; n.y = e.clientY - r.top; n.vx = n.vy = 0; if (calm) { for (let i = 0; i < 4; i++) step(1); draw(); } } });
  const up = () => { if (pin === n) pin = null; }; n.el.addEventListener('pointerup', up); n.el.addEventListener('pointercancel', up);
  n.el.addEventListener('pointerenter', () => { if (!pin) light(n); }); n.el.addEventListener('pointerleave', () => { if (!pin) light(locked); });
  n.el.addEventListener('focus', () => light(n)); n.el.addEventListener('blur', () => light(locked));
  if (n.type !== 'me') n.el.addEventListener('click', e => { if (moved) { moved = false; e.stopPropagation(); return; } if (n.type === 'project') story(n.id); else { locked = locked === n ? null : n; light(locked || n); hint(n); skill(n.id); } });
}
function step(k) {
  t += .016 * k; const hw = small ? 50 : 66;
  for (let i = 0; i < nodes.length; i++) { const a = nodes[i];
    for (let j = i + 1; j < nodes.length; j++) { const b = nodes[j]; let dx = a.x - b.x, dy = (a.y - b.y) * 1.15; const d = Math.hypot(dx, dy) || 1, min = a.type === 'me' ? a.size / 2 + (small ? 78 : 88) : (small ? 92 : 122); if (d < min) { const f = (min - d) / d * .09; dx *= f; dy *= f; a.vx += dx; a.vy += dy; b.vx -= dx; b.vy -= dy; } } }
  for (const [a, b] of edges) { const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, f = (d - (a.type === 'me' ? (small ? Math.min(W0 * .33, 220) : 215) : (small ? Math.min(W0 * .36, 230) : 190))) / d * .0007; a.vx += dx * f; a.vy += dy * f; b.vx -= dx * f; b.vy -= dy * f; }
  const L = small ? hw : W0 * .46, Rr = W0 - hw, T = 34, B = H0 - (small ? 56 : 112);
  for (const n of nodes) {
    const g = n.type === 'me' ? .012 : .0001; n.vx += (n0.cxm - n.x) * g; n.vy += (n0.cym - n.y) * g;
    if (!calm) { n.vx += Math.sin(t * .7 + n.ph) * .012; n.vy += Math.cos(t * .6 + n.ph * 1.3) * .012; }
    if (n.x < L) n.vx += (L - n.x) * .02; if (n.x > Rr) n.vx += (Rr - n.x) * .06; if (n.y < T) n.vy += (T - n.y) * .06; if (n.y > B) n.vy += (B - n.y) * .06;
    n.vx *= .88; n.vy *= .88; if (n.type === 'me' && n !== pin) { n.vx *= .3; n.vy *= .3; n.x += (n0.cxm - n.x) * .08; n.y += (n0.cym - n.y) * .08; } if (n !== pin) { n.x += n.vx; n.y += n.vy; }
  }
}
function draw() {
  cx.clearRect(0, 0, W0, H0);
  for (const [a, b] of edges) { const on = focus && focus.type !== 'me' && (a === focus || b === focus); cx.globalAlpha = on ? 1 : focus && focus.type !== 'me' ? .16 : .6; cx.strokeStyle = on ? col.hot : col.edge; cx.lineWidth = on ? 2.5 : 1.2; cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(b.x, b.y); cx.stroke(); }
  cx.globalAlpha = 1; for (const n of nodes) n.el.style.transform = `translate(${n.x.toFixed(1)}px,${(n.y - n.size / 2).toFixed(1)}px)`;
}
function loop() { step(1); draw(); raf = seen && !document.hidden ? requestAnimationFrame(loop) : 0; }
const go = () => { if (!calm && !raf && seen && !document.hidden) raf = requestAnimationFrame(loop); };
build(); go();
new IntersectionObserver(e => { seen = e[0].isIntersecting; go(); }).observe(G);
document.addEventListener('visibilitychange', go);
let lastW = innerWidth, wait; addEventListener('resize', () => { if (innerWidth === lastW && small) return; lastW = innerWidth; clearTimeout(wait); wait = setTimeout(build, 180); });

/* ---------- theme, menu, contact ---------- */
$('theme').onclick = () => { const r = document.documentElement, now = r.dataset.theme || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'), nx = now === 'dark' ? 'light' : 'dark'; r.dataset.theme = nx; try { localStorage.setItem('theme', nx); } catch (e) {} colours(); if (!raf) draw(); };
matchMedia('(prefers-color-scheme: light)').addEventListener('change', () => { colours(); if (!raf) draw(); });
const menu = [...document.querySelectorAll('nav a')], spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const id = e.target.id === 'projects' ? 'work' : e.target.id; menu.forEach(a => a.setAttribute('aria-current', a.hash === '#' + id)); } }), { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('section').forEach(s => spy.observe(s));
$('copy').onclick = async () => { try { await navigator.clipboard.writeText('anaynasingh8@gmail.com'); $('copy').textContent = 'Copied'; } catch (e) { $('copy').textContent = 'Select and copy it'; } setTimeout(() => $('copy').textContent = 'Copy', 2200); };
const lib = () => window.emailjs ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@3.12.1/dist/email.min.js'; s.onload = ok; s.onerror = no; document.head.append(s); });
$('form').onsubmit = async e => { e.preventDefault(); const f = e.target, b = f.querySelector('button'); b.disabled = true; b.textContent = 'Sending\u2026'; $('sent').textContent = '';
  try { await lib(); emailjs.init('88GS7osqky4Laa-jB'); await emailjs.send('anaynasingh8', 'template_zojsmrb', { from_name: f.fullname.value, from_email: f.email.value, message: f.message.value, to_email: 'anaynasingh8@gmail.com' }); f.reset(); $('sent').textContent = 'Sent. Thank you, I will reply soon.'; }
  catch (err) { $('sent').textContent = "That didn't send. Please email me at anaynasingh8@gmail.com instead."; }
  b.disabled = false; b.textContent = 'Send message'; };
if (P[location.hash.slice(1)]) story(location.hash.slice(1));
}
