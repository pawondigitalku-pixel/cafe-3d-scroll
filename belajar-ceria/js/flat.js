/* Belajar Ceria: flat hand-drawn illustration kit (navy line, warm flat colour).
   Used by the opening screen and the story books. Canvas 800 x 500. */
'use strict';
(() => {
const C = { sky: '#CFE7E8', ink: '#0B3B5C', or: '#D9722A', mu: '#E8B443', te: '#218C7A', te2: '#7DBE98', cr: '#F4ECDD', cl: '#FDFBF2', skin: '#F2C29B', glow: '#FFE7A3' };
const L = (d, w = 4) => `<path d="${d}" fill="none" stroke="${C.ink}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const tf = (x, y, s, inner) => `<g transform="translate(${x} ${y}) scale(${s})">${inner}</g>`;
/* hand-drawn wobble: one shared filter, harmless when defined many times */
const DEFS = `<defs><filter id="hd" x="-4%" y="-4%" width="108%" height="108%"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="2.4"/></filter></defs>`;

const sky = (c = C.sky) => `<rect width="800" height="500" fill="${c}"/>`;
function sun(x, y, r = 46, rays = true) {
 let s = '';
 if (rays) for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + .1, r1 = r + 14, r2 = r + 40; s += `<path d="M${(x + Math.cos(a) * r1).toFixed(1)} ${(y + Math.sin(a) * r1).toFixed(1)}L${(x + Math.cos(a) * r2).toFixed(1)} ${(y + Math.sin(a) * r2).toFixed(1)}" stroke="${C.mu}" stroke-width="5" stroke-linecap="round"/>` }
 return s + `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.mu}" stroke="${C.ink}" stroke-width="5"/>`;
}
const cloud = (x, y, s = 1, f = C.cl) => tf(x, y, s, `<path d="M0 70C0 44 30 30 48 44C52 16 88 4 104 30C118 -6 178 -8 190 34C198 6 250 -2 268 30C290 26 304 48 304 70Z" fill="${f}"/>`);
function hills(y = 330, back = C.te, front = C.te2) {
 return `<path d="M0 ${y + 40}C90 ${y - 50} 200 ${y - 40} 290 ${y + 20}C360 ${y - 40} 430 ${y - 60} 520 ${y}C600 ${y - 70} 720 ${y - 60} 800 ${y + 10}V500H0Z" fill="${back}"/>` +
  `<path d="M0 ${y + 90}C200 ${y + 60} 420 ${y + 100} 800 ${y + 70}V500H0Z" fill="${front}"/>` + L(`M0 ${y + 90}C200 ${y + 60} 420 ${y + 100} 800 ${y + 70}`, 3.5);
}
/* house: local 300 x 270 */
function house(x, y, s = 1, o = {}) {
 const win = o.light ? C.glow : C.cr;
 let g = `<path d="M24 108H276V270H24Z" fill="${C.mu}"/>` + L('M24 108V270M276 108V270');
 g += `<path d="M0 112L46 18H254L300 112Z" fill="${C.or}"/>` + L('M0 112L46 18H254L300 112Z');
 if (o.solar !== false) {
  const P = [[62, 30], [238, 30], [262, 100], [38, 100]];
  g += `<path d="M${P.map(p => p.join(' ')).join('L')}Z" fill="${C.cr}"/>`;
  for (let i = 1; i < 3; i++) { const t = i / 3, y1 = 30 + 70 * t, xa = 62 - 24 * t, xb = 238 + 24 * t; g += L(`M${xa} ${y1}H${xb}`, 3) }
  for (let i = 1; i < 6; i++) { const t = i / 6; g += L(`M${62 + 176 * t} 30L${38 + 224 * t} 100`, 3) }
  g += L(`M${P.map(p => p.join(' ')).join('L')}Z`, 3.5);
  if (o.shine) g += `<g stroke="${C.mu}" stroke-width="4" stroke-linecap="round" stroke-dasharray="4 10"><path d="M150 -60L150 20M90 -50L110 18M210 -50L190 18"/></g>`;
 }
 [[48, 140], [196, 140]].forEach(([wx, wy]) => { g += `<rect x="${wx}" y="${wy}" width="58" height="52" fill="${win}"/>` + L(`M${wx} ${wy}h58v52h-58zM${wx + 29} ${wy}v52`, 3.5) });
 g += `<rect x="126" y="176" width="46" height="94" fill="${C.or}"/>` + L('M126 270V176H172V270', 3.5) + `<circle cx="162" cy="226" r="3.5" fill="${C.ink}"/>`;
 return tf(x, y, s, g);
}
/* power pole: base at (x, y) */
const pole = (x, y, h = 260) => `<rect x="${x - 8}" y="${y - h}" width="16" height="${h}" rx="7" fill="${C.or}"/><rect x="${x - 56}" y="${y - h + 34}" width="112" height="12" rx="2" fill="${C.or}"/>` + L(`M${x - 8} ${y - h + 52}h16`, 3);
const wire = (x1, y1, x2, y2, sag = 40) => L(`M${x1} ${y1}Q${(x1 + x2) / 2} ${Math.max(y1, y2) + sag} ${x2} ${y2}`, 3.5);
const bolt = (x, y, s = 1) => tf(x, y, s, `<path d="M14 0L0 26H12L6 46L28 16H15L22 0Z" fill="${C.mu}" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/>`);
/* child: local 100 x 200, feet at bottom */
function kid(x, y, s = 1, o = {}) {
 const shirt = o.shirt || C.or, hair = o.hair || C.ink;
 const armR = o.pose === 'point' ? 'M70 84Q90 66 98 40' : o.pose === 'up' ? 'M70 82Q86 60 92 34' : 'M70 84Q84 104 80 124';
 const armL = o.pose === 'up' ? 'M30 82Q14 60 8 34' : 'M30 84Q16 104 20 124';
 let g = L(armR, 9).replace(C.ink, C.skin) + L(armL, 9).replace(C.ink, C.skin);
 g += `<rect x="31" y="124" width="16" height="56" rx="6" fill="${C.ink}"/><rect x="53" y="124" width="16" height="56" rx="6" fill="${C.ink}"/>`;
 g += `<path d="M26 182h24v10H22zM50 182h24l4 10H50z" fill="${C.or}" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/>`;
 g += `<path d="M28 74Q50 64 72 74L74 130H26Z" fill="${shirt}" stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round"/>`;
 g += `<circle cx="50" cy="40" r="27" fill="${C.skin}" stroke="${C.ink}" stroke-width="3.5"/>`;
 g += o.girl ? `<path d="M22 44C18 10 82 8 78 44C78 26 60 20 50 24C40 18 24 26 22 44ZM18 40q-8 26 8 34M82 40q8 26-8 34" fill="${hair}" stroke="${hair}" stroke-width="4" stroke-linejoin="round"/>` : `<path d="M21 44C14 2 86 2 79 44C76 24 60 20 50 27C40 20 26 26 21 44Z" fill="${hair}"/>`;
 g += `<circle cx="40" cy="44" r="3.4" fill="${C.ink}"/><circle cx="60" cy="44" r="3.4" fill="${C.ink}"/>` + L('M41 54q9 8 18 0', 3) + `<circle cx="33" cy="53" r="4" fill="#E8907A" opacity=".55"/><circle cx="67" cy="53" r="4" fill="#E8907A" opacity=".55"/>`;
 return tf(x, y, s, o.flip ? `<g transform="translate(100 0) scale(-1 1)">${g}</g>` : g);
}
/* room for indoor pages */
function room(on = true) {
 const wall = on ? C.cr : '#B9C6C9', fl = on ? C.or : '#9A6A4A';
 return `<rect width="800" height="500" fill="${wall}"/><rect y="400" width="800" height="100" fill="${fl}"/>` + L('M0 400H800', 4) +
  `<g stroke="${C.ink}" stroke-width="2.5" opacity=".4">${[120, 300, 480, 660].map(x => `<path d="M${x} 400l-30 100"/>`).join('')}</g>`;
}
const winView = (x, y, night) => `<rect x="${x}" y="${y}" width="150" height="120" fill="${night ? '#1E4A6B' : C.sky}"/>` + (night ? `<circle cx="${x + 110}" cy="${y + 34}" r="16" fill="${C.cl}"/>` : `<circle cx="${x + 108}" cy="${y + 38}" r="18" fill="${C.mu}"/>`) + `<path d="M${x} ${y + 120}q40-34 80-10q40-28 70 0z" fill="${C.te}"/>` + L(`M${x} ${y}h150v120h-150zM${x + 75} ${y}v120M${x} ${y + 60}h150`, 4);
function lamp(x, y, on = true) {
 return L(`M${x} 0V${y - 26}`, 4) + (on ? `<circle cx="${x}" cy="${y + 10}" r="62" fill="${C.glow}" opacity=".55"/>` : '') +
  `<path d="M${x - 34} ${y + 6}Q${x} ${y - 46} ${x + 34} ${y + 6}Z" fill="${C.te}" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>` +
  `<circle cx="${x}" cy="${y + 14}" r="12" fill="${on ? C.mu : '#D7D2C6'}" stroke="${C.ink}" stroke-width="3.5"/>`;
}
function fan(x, y, s = 1) {
 let g = `<rect x="42" y="96" width="16" height="96" fill="${C.cr}" stroke="${C.ink}" stroke-width="3.5"/><path d="M20 192h60l-6 14H26z" fill="${C.te}" stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round"/>`;
 g += `<circle cx="50" cy="56" r="50" fill="#fff" fill-opacity=".5" stroke="${C.ink}" stroke-width="3.5"/>`;
 for (let i = 0; i < 3; i++) g += `<path d="M50 56C42 30 52 14 64 18C74 24 66 44 50 56Z" fill="${C.mu}" stroke="${C.ink}" stroke-width="3" transform="rotate(${i * 120} 50 56)"/>`;
 g += `<circle cx="50" cy="56" r="7" fill="${C.or}" stroke="${C.ink}" stroke-width="3"/>`;
 return tf(x, y, s, g);
}
function fridge(x, y, s = 1) {
 return tf(x, y, s, `<rect x="0" y="0" width="120" height="230" rx="12" fill="#E3EEF0" stroke="${C.ink}" stroke-width="4"/>` + L('M0 84H120M16 30v30M16 106v44', 4) + `<circle cx="80" cy="40" r="10" fill="${C.or}"/><rect x="66" y="120" width="34" height="24" rx="4" fill="${C.mu}"/>`);
}
function swtch(x, y, on) {
 return `<rect x="${x}" y="${y}" width="64" height="92" rx="10" fill="#fff" stroke="${C.ink}" stroke-width="4"/><rect x="${x + 18}" y="${y + 16}" width="28" height="60" rx="6" fill="${C.cr}" stroke="${C.ink}" stroke-width="3"/><rect x="${x + 22}" y="${y + (on ? 20 : 46)}" width="20" height="26" rx="4" fill="${on ? C.mu : C.te}" stroke="${C.ink}" stroke-width="3"/>`;
}
function earth(x, y, r = 120) {
 return `<circle cx="${x}" cy="${y}" r="${r}" fill="#5AA9C8" stroke="${C.ink}" stroke-width="5"/>` +
  `<path d="M${x - r * .7} ${y - r * .5}c30-20 70-10 80 20s-30 40-50 60-50 10-60-20 10-40 30-60zM${x + r * .2} ${y - r * .8}c40 0 70 30 60 60s-40 20-60 40-40-20-30-50 10-50 30-50zM${x - r * .25} ${y + r * .72}c30-12 70-8 84 8-24 16-60 20-84-8z" fill="${C.te}" stroke="${C.ink}" stroke-width="3.5"/>` +
  `<circle cx="${x - 36}" cy="${y - 6}" r="9" fill="${C.ink}"/><circle cx="${x + 36}" cy="${y - 6}" r="9" fill="${C.ink}"/>` + L(`M${x - 34} ${y + 28}q34 30 68 0`, 6) +
  `<circle cx="${x - 66}" cy="${y + 22}" r="13" fill="#F08A8A" opacity=".6"/><circle cx="${x + 66}" cy="${y + 22}" r="13" fill="#F08A8A" opacity=".6"/>`;
}
const heart = (x, y, s = 1, f = '#E2685A') => tf(x, y, s, `<path d="M20 36C-6 18 2 -4 20 8C38 -4 46 18 20 36Z" fill="${f}" stroke="${C.ink}" stroke-width="3"/>`);
const art = inner => `<g filter="url(#hd)">${inner}</g>`;

/* the energy book (original story in the style of the reference cover) */
const ENERGY = [
 ['Matahari memberi kita cahaya dan panas setiap hari.', () => sky() + art(sun(250, 170, 70) + cloud(520, 70, .9) + hills(330) + kid(470, 260, 1, { pose: 'up' }) + kid(580, 270, .95, { girl: true, shirt: C.te, flip: true }))],
 ['Panel surya di atap menangkap sinar matahari.', () => sky() + art(sun(640, 90, 48) + cloud(40, 40, .7) + hills(340) + house(230, 190, 1.05, { shine: true }))],
 ['Listrik mengalir lewat kabel menuju rumah kita.', () => sky() + art(cloud(470, 40, .8) + hills(330) + pole(560, 440, 290) + pole(720, 440, 290) + wire(504, 196, 616, 196, 30) + wire(616, 196, 776, 196, 30) + wire(776, 196, 820, 210, 10) + wire(504, 196, 300, 290, 40) + house(20, 230, .9) + bolt(380, 250, .9) + bolt(570, 206, .8) + bolt(690, 208, .8))],
 ['Listrik menyalakan lampu, kipas, dan kulkas.', () => room(true) + art(winView(80, 120) + lamp(400, 140) + fan(170, 210, 1) + fridge(600, 172) + kid(390, 210, .95, { girl: true, shirt: C.te }))],
 ['Kalau tidak dipakai, matikan lampunya, ya!', () => room(false) + art(winView(80, 120, true) + lamp(560, 150, false) + swtch(360, 210, false) + kid(250, 210, .95, { pose: 'point' }))],
 ['Hemat energi, bumi pun tersenyum!', () => sky() + art(sun(140, 120, 44) + cloud(560, 50, .7) + hills(380) + earth(400, 250, 130) + heart(560, 140, 1.4) + heart(210, 260, 1.1, C.mu) + kid(60, 300, .9, { pose: 'up' }) + kid(650, 300, .9, { girl: true, pose: 'up', shirt: C.te }))]
];
const energyCover = () => sky() + art(sun(150, 300, 38) + cloud(560, 230, .8) + hills(380) + pole(640, 500, 210) + wire(588, 330, 700, 330, 24) + wire(588, 330, 470, 380, 30) + house(160, 330, .78));
/* opening screen scene: wide, 1200 x 700 */
function splashScene() {
 return `<svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${DEFS}<rect width="1200" height="700" fill="${C.sky}"/>` +
  art(sun(170, 150, 56) + cloud(840, 90, 1) + cloud(80, 300, .55) +
  `<g transform="translate(0 200)">${hills(340).replace('V500H0Z', 'V600H0Z').replace('V500H0Z', 'V600H0Z')}</g>`.replace(/800/g, '1200') +
  pole(1010, 700, 320) + wire(954, 414, 1066, 414, 28) + wire(1066, 414, 1220, 430, 20) + wire(954, 414, 760, 520, 40) +
  house(470, 410, 1.05) + kid(250, 480, 1.05, { pose: 'up' }) + kid(830, 490, 1, { girl: true, shirt: C.te, flip: true }) +
  `<g font-family="'Patrick Hand SC','Patrick Hand',cursive" font-size="64" text-anchor="middle" stroke="${C.ink}" stroke-width="3" paint-order="stroke"><text x="110" y="560" fill="${C.mu}" transform="rotate(-12 110 560)">A</text><text x="1120" y="250" fill="${C.or}" transform="rotate(10 1120 250)">1</text><text x="320" y="340" fill="${C.te}" transform="rotate(-8 320 340)">B</text><text x="890" y="380" fill="${C.mu}" transform="rotate(12 890 380)">2</text></g>`) + `</svg>`;
}
BC.FLAT = { C, DEFS, sky, sun, cloud, hills, house, pole, wire, bolt, kid, room, lamp, fan, fridge, earth, heart, art, ENERGY, energyCover, splashScene };

/* ---------- opening screen ---------- */
function splash() {
 if (sessionStorage.getItem('bc_intro') === '1' || location.hash === '#worksheet') return;
 const el = document.createElement('div');
 el.className = 'splash'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-labelledby', 'spT');
 el.innerHTML = `<div class="sp-art">${splashScene()}</div>
  <div class="sp-copy"><svg class="sp-logo" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="18" fill="#FF6B4A"/><circle cx="23" cy="27" r="4.5" fill="#fff"/><circle cx="41" cy="27" r="4.5" fill="#fff"/><path d="M20 39q12 11 24 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>
   <h1 id="spT">Belajar Ceria</h1><p>Bermain, membaca, dan berkarya untuk anak 1 sampai 5 tahun</p>
   <button class="btn sp-go" id="spGo">Mulai main</button>
   <button class="sp-par" id="spPar">Untuk orang tua: buat worksheet</button></div>
  <p class="sp-by">Powered by <b>Pawon Digitalku</b></p>`;
 document.body.appendChild(el); document.body.classList.add('has-splash');
 const close = to => { sessionStorage.setItem('bc_intro', '1'); el.classList.add('out'); document.body.classList.remove('has-splash'); setTimeout(() => el.remove(), 450); if (to) location.hash = to; else document.getElementById('view')?.focus() };
 el.querySelector('#spGo').onclick = () => { close(); BC.say?.('Halo! Ayo kita bermain dan belajar!') };
 el.querySelector('#spPar').onclick = () => close('#worksheet');
 setTimeout(() => el.querySelector('#spGo').focus(), 60);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', splash); else splash();
})();
