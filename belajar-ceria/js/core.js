/* Belajar Ceria: core (helpers, voice, router, parental gate, install) */
'use strict';
(() => {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store = {
 get(k, d) { try { const v = localStorage.getItem('bc_' + k); return v ? JSON.parse(v) : d } catch { return d } },
 set(k, v) { try { localStorage.setItem('bc_' + k, JSON.stringify(v)) } catch {} }
};
const shuffle = (a, r = Math.random) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a };
const wait = ms => new Promise(r => setTimeout(r, ms));

/* claude capabilities (null outside Claude) */
const caps = {};
const cap = name => caps[name] || (caps[name] = (async () => { try { return window.claude && window.claude.use ? await window.claude.use(name) : null } catch { return null } })());

/* ---------- voice ---------- */
let voice = null, muted = store.get('muted', false);
function pickVoice() { try { const vs = speechSynthesis.getVoices(); voice = vs.find(v => /^id(-|_|$)/i.test(v.lang)) || null } catch {} }
try { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice } catch {}
function say(text, o = {}) {
 if (muted) { o.onend && setTimeout(o.onend, 0); return null }
 try {
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'id-ID'; if (voice) u.voice = voice; u.rate = o.rate || .9; u.pitch = 1.1;
  if (o.onboundary) u.onboundary = o.onboundary;
  if (o.onend) { u.onend = o.onend; u.onerror = o.onend }
  speechSynthesis.speak(u); return u;
 } catch { o.onend && o.onend(); return null }
}
function hush() { try { speechSynthesis.cancel() } catch {} }

/* ---------- UI icons (24px line set) ---------- */
const UI = {
 play:'<path d="M5 4l14 8-14 8z" fill="currentColor" stroke="none"/>',
 games:'<rect x="2.5" y="7" width="19" height="11" rx="5.5"/><path d="M7 10.5v4M5 12.5h4"/><circle cx="16" cy="11" r="1" fill="currentColor"/><circle cx="18" cy="14" r="1" fill="currentColor"/>',
 sheet:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
 back:'<path d="M15 5l-7 7 7 7"/>',
 next:'<path d="M9 5l7 7-7 7"/>',
 sound:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12"/>',
 mute:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l5 6M22 9l-5 6"/>',
 install:'<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
 undo:'<path d="M9 7L4 12l5 5"/><path d="M4 12h10a6 6 0 010 12"/>',
 trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"/>',
 save:'<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
 send:'<path d="M4 12l16-8-6 16-2-7z"/>',
 spark:'<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',
 check:'<path d="M5 12l5 5 9-10"/>',
 lock:'<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 018 0v3"/>',
 close:'<path d="M6 6l12 12M18 6L6 18"/>',
 reset:'<path d="M4 12a8 8 0 108-8H8"/><path d="M8 1v6h6" transform="translate(-2 0)"/>',
 erase:'<path d="M16 4l5 5-10 10H6l-3-3z"/><path d="M11 19h10"/>',
 book:'<path d="M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1z"/><path d="M12 6v14"/>'
};
const ui = (n, cls = '') => `<svg class="ico ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${UI[n]}</svg>`;

/* ---------- router ---------- */
const routes = {};
let current = null;
const GAMES = ['permainan', 'coding', 'cerita', 'anatomi', 'mewarnai', 'kartu'];
function route(name, def) { routes[name] = def }
let gateOk = false; try { gateOk = sessionStorage.getItem('bc_gate') === '1' } catch {}
function show(name) {
 if (!routes[name]) name = 'permainan';
 if (name === 'worksheet' && !gateOk) { openGate(); name = current && current !== 'worksheet' ? current : 'permainan'; if (location.hash.slice(1) !== name) history.replaceState(null, '', '#' + name) }
 if (current && routes[current] && routes[current].leave) routes[current].leave();
 hush();
 current = name;
 const v = $('#view');
 v.innerHTML = '';
 v.dataset.route = name;
 routes[name].render(v);
 const nav = name === 'worksheet' ? 'worksheet' : 'permainan';
 $$('[data-nav]').forEach(a => a.setAttribute('aria-current', a.dataset.nav === nav ? 'page' : 'false'));
 v.focus({ preventScroll: true });
 window.scrollTo(0, 0);
}
function onHash() { show(location.hash.slice(1) || 'permainan') }
const go = name => { if (location.hash.slice(1) === name) show(name); else location.hash = name };

/* screen header used by every game */
const head = (title, sub, actions = '') => `<header class="screen-head"><a class="icon-btn" href="#permainan" aria-label="Kembali ke menu permainan">${ui('back')}</a><div class="sh-text"><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ''}</div><div class="sh-act">${actions}</div></header>`;

/* ---------- parental gate ---------- */
let gAns = 0;
function openGate() {
 const d = $('#gate'), a = 6 + Math.floor(Math.random() * 4), b = 3 + Math.floor(Math.random() * 5); gAns = a * b;
 $('#gq').textContent = `${a} × ${b}`;
 const opts = shuffle([gAns, gAns + a, gAns - b, gAns + b + 1, gAns - a + 2, gAns + 7].filter((v, i, s) => s.indexOf(v) === i).slice(0, 6));
 $('#gk').innerHTML = opts.map(v => `<button class="key" data-v="${v}">${v}</button>`).join('');
 $('#gmsg').textContent = '';
 try { if (!d.open) d.showModal() } catch { d.setAttribute('open', '') }
}
function initGate() {
 $('#gk').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (+b.dataset.v === gAns) { gateOk = true; try { sessionStorage.setItem('bc_gate', '1') } catch {} $('#gate').close(); go('worksheet') }
  else { openGate(); $('#gmsg').textContent = 'Belum tepat. Coba soal yang baru.' }
 });
 $('#gx').addEventListener('click', () => $('#gate').close());
}

/* ---------- install ---------- */
let pwaPrompt = null;
async function initInstall() {
 const btns = $$('[data-install]');
 const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
 if (standalone) { btns.forEach(b => b.hidden = true); return }
 window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); pwaPrompt = e });
 btns.forEach(b => b.addEventListener('click', async () => {
  if (pwaPrompt) { pwaPrompt.prompt(); try { await pwaPrompt.userChoice } catch {} pwaPrompt = null; return }
  const d = await cap('desktop');
  try {
   if (d && d.install) { const st = await d.install.state(); if (st === 'available') { await d.install.request(); return } if (st === 'installed' && d.install.open) { d.install.open(); return } }
  } catch {}
  try { $('#installDlg').showModal() } catch {}
 }));
 $('#installX').addEventListener('click', () => $('#installDlg').close());
 if ('serviceWorker' in navigator && location.protocol === 'https:' && window.self === window.top) {
  try { await navigator.serviceWorker.register('sw.js') } catch {}
 }
}

/* ---------- confetti ---------- */
function confetti(host) {
 if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
 const box = document.createElement('div'); box.className = 'confetti';
 const cols = ['#ff6b4a', '#ffc23d', '#13a38e', '#3d7bf7', '#8d5be8', '#f2668b'];
 for (let i = 0; i < 36; i++) { const s = document.createElement('i'); s.style.cssText = `--x:${(Math.random() * 2 - 1) * 180}px;--y:${-120 - Math.random() * 160}px;--r:${Math.random() * 720}deg;background:${cols[i % cols.length]};left:50%;animation-delay:${Math.random() * .12}s`; box.append(s) }
 (host || document.body).append(box); setTimeout(() => box.remove(), 1400);
}

/* ---------- mute ---------- */
function initMute() {
 const paint = () => $$('[data-mute]').forEach(b => { b.innerHTML = ui(muted ? 'mute' : 'sound') + `<span>${muted ? 'Suara mati' : 'Suara aktif'}</span>`; b.setAttribute('aria-pressed', String(!muted)) });
 paint();
 $$('[data-mute]').forEach(b => b.addEventListener('click', () => { muted = !muted; store.set('muted', muted); if (muted) hush(); paint() }));
}

Object.assign(BC, { $, $$, esc, store, shuffle, wait, cap, say, hush, ui, route, go, head, confetti, openGate });

document.addEventListener('DOMContentLoaded', () => {
 $$('[data-ui]').forEach(el => el.insertAdjacentHTML('afterbegin', ui(el.dataset.ui)));
 initGate(); initMute(); initInstall();
 window.addEventListener('hashchange', onHash);
 onHash();
 cap('ui');
});
})();
