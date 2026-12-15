/* Belajar Ceria: tap-to-fill coloring book */
'use strict';
(() => {
const { $, $$, store, say, ui, route, head, confetti, icon, INK } = BC;
const GROUND = {
 hill: `<path d="M0 470Q200 420 400 456T800 446V600H0Z" stroke="${INK}" stroke-width="4"/>`,
 sea: `<path d="M0 330q50-18 100 0t100 0 100 0 100 0 100 0 100 0 100 0 100 0V600H0Z" stroke="${INK}" stroke-width="4"/><path d="M0 540Q400 500 800 540V600H0Z" stroke="${INK}" stroke-width="4"/>`,
 table: `<path d="M0 470H800V600H0Z" stroke="${INK}" stroke-width="4"/><path d="M0 470H800" stroke="${INK}" stroke-width="4"/>`,
 floor: `<path d="M0 500H800V600H0Z" stroke="${INK}" stroke-width="4"/>`
};
/* [name, ground, items[icon,x,y,size,flip]] */
const PAGES = [
 ['Kebun', 'hill', [['matahari', 620, 30, 130], ['awan', 60, 40, 170], ['pohon', 470, 170, 270], ['kupu', 290, 150, 110], ['bunga', 110, 330, 150], ['bunga', 280, 370, 120]], ['hills', 'tufts']],
 ['Laut', 'sea', [['matahari', 630, 20, 120], ['awan', 40, 40, 160], ['perahu', 290, 110, 240], ['ikan', 110, 380, 120], ['ikan', 560, 400, 110, 1]]],
 ['Rumahku', 'hill', [['awan', 380, 40, 170], ['matahari', 660, 30, 100], ['rumah', 70, 220, 250], ['pohon', 560, 180, 220], ['mobil', 380, 420, 150]], ['fence', 'stones', 'tufts']],
 ['Malam', 'hill', [['bulan', 60, 40, 150], ['bintang', 290, 50, 70], ['bintang', 460, 120, 56], ['bintang', 640, 50, 80], ['rumah', 230, 250, 230], ['roket', 580, 220, 190]], ['hills']],
 ['Taman', 'hill', [['balon', 70, 50, 150], ['balon', 200, 90, 120], ['awan', 520, 50, 170], ['semak', 600, 330, 160], ['kucing', 360, 300, 190], ['bola', 160, 420, 110]], ['fence', 'tufts']],
 ['Buah', 'table', [['ceri', 140, 160, 130], ['wortel', 520, 150, 140], ['apel', 60, 330, 150], ['pisang', 230, 330, 150], ['jeruk', 400, 330, 150], ['anggur', 580, 300, 170]]],
 ['Hewan', 'hill', [['kupu', 180, 70, 120], ['pohon', 540, 160, 250], ['burung', 620, 120, 90, 1], ['kura', 50, 360, 190], ['siput', 330, 410, 130]], ['hills', 'tufts']],
 ['Energi', 'hill', [['kucing', 420, 400, 130]], ['tufts']],
 ['Pesta', 'floor', [['balon', 50, 50, 150], ['balon', 190, 30, 130], ['balon', 620, 50, 140], ['hati', 380, 90, 120], ['cangkir', 300, 340, 170], ['bintang', 540, 330, 150]]]
];
const PAL = ['#E5484D', '#FF8A1F', '#FFC23D', '#9BD77F', '#2BB24C', '#13A38E', '#8ECAE6', '#3D7BF7', '#8D5BE8', '#F2668B', '#F6C7A8', '#8B5A2B', '#9AA0A6', '#2b2b2b'];
const PALN = ['merah', 'oranye', 'kuning', 'hijau muda', 'hijau', 'hijau tosca', 'biru muda', 'biru', 'ungu', 'merah muda', 'krem', 'cokelat', 'abu-abu', 'hitam'];
let cur = 0, col = PAL[2], fills = {}, undo = [];

/* extra scenery, like the printable coloring sheets: back hills, grass, stepping stones, fence */
const ST = `stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"`;
const DECO = {
 hills: `<path d="M0 450Q120 330 280 420Q420 320 560 410Q680 350 800 400V480H0Z" fill="#fff" ${ST}/>`,
 tufts: [[40, 560], [330, 540], [470, 585], [720, 545], [600, 590]].map(([x, y]) => `<path d="M${x} ${y}l-9-18M${x} ${y}l0-22M${x} ${y}l9-18M${x + 14} ${y}l-5-13M${x + 14} ${y}l5-13" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`).join(''),
 stones: [[190, 488, 26, 10], [222, 518, 30, 12], [196, 552, 34, 13], [240, 586, 40, 14]].map(([x, y, rx, ry]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" ${ST}/>`).join(''),
 fence: `<rect x="540" y="418" width="260" height="12" fill="#fff" ${ST}/><rect x="540" y="452" width="260" height="12" fill="#fff" ${ST}/>` + [0, 1, 2, 3, 4, 5].map(i => { const x = 552 + i * 42; return `<path d="M${x} 480V404L${x + 13} 390L${x + 26} 404V480Z" fill="#fff" ${ST}/>` }).join('')
};
/* turn a flat colour illustration into line art */
const lineArt = s => s.replace(/<(path|rect|circle|ellipse)([^>]*?)(\/?)>/g, (m, tag, a, sl) => {
 a = a.replace(/fill="#[0-9A-Fa-f]{6}"/, 'fill="#fff"').replace(/stroke="#[0-9A-Fa-f]{6}"/, `stroke="${INK}"`).replace(/ opacity="[^"]*"/, '');
 if (!/stroke=/.test(a) && /fill="#fff"/.test(a)) a += ` stroke="${INK}" stroke-width="3.5"`;
 return `<${tag}${a}${sl}>`;
});
function energyArt() {
 const F = BC.FLAT; if (!F) return '';
 return lineArt(F.sun(130, 110, 44) + F.cloud(500, 50, .8) + F.pole(650, 500, 300) + F.wire(594, 234, 706, 234, 26) + F.wire(706, 234, 820, 250, 20) + F.wire(594, 234, 330, 300, 40) + F.house(60, 225, .9));
}
function pageSvg(p, sheet = true) {
 const [name, g, items, deco = []] = PAGES[p];
 const art = `<rect width="800" height="600" fill="#fff"/><g fill="#fff"><rect x="0" y="0" width="800" height="600" data-bg="1"/>${deco.includes('hills') ? DECO.hills : ''}${GROUND[g]}</g>` +
  deco.filter(d => d !== 'hills').map(d => DECO[d]).join('') + (name === 'Energi' ? energyArt() : '') +
  items.map(([k, x, y, s, f]) => icon(k, x, y, s, false, '#fff', !!f, Math.min(6, 420 / s))).join('');
 if (!sheet) return `<svg viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg">${art}<rect x="2" y="2" width="796" height="596" fill="none" stroke="${INK}" stroke-width="4" rx="6"/></svg>`;
 const hand = `font-family="'Patrick Hand SC','Patrick Hand',sans-serif" fill="${INK}"`;
 return `<svg viewBox="0 0 800 700" xmlns="http://www.w3.org/2000/svg"><rect width="800" height="700" fill="#fff"/>
  <rect x="24" y="16" width="752" height="40" rx="8" fill="none" stroke="${INK}" stroke-width="2.5"/>
  <text x="40" y="43" ${hand} font-size="21">Nama: ............................................</text><text x="500" y="43" ${hand} font-size="21">Kelas: ......................</text>
  <text x="400" y="96" text-anchor="middle" ${hand} font-size="38" stroke="${INK}" stroke-width="1.2">AYO MEWARNAI: ${name.toUpperCase()}</text>
  <svg x="24" y="110" width="752" height="564" viewBox="0 0 800 600">${art}</svg>
  <rect x="24" y="110" width="752" height="564" fill="none" stroke="${INK}" stroke-width="4" rx="6"/></svg>`;
}
/* turn every closed white shape into a fill zone */
function mount(host, p, saved, sheet = true) {
 host.innerHTML = pageSvg(p, sheet);
 const svg = host.firstElementChild; let i = 0;
 $$('path,circle,rect,ellipse', svg).forEach(el => {
  const f = el.getAttribute('fill');
  if (f === 'none' || f === INK || (f === '#fff' && el.parentNode === svg)) return;
  el.classList.add('fz'); el.dataset.i = i;
  if (saved[i]) el.style.fill = saved[i];
  i++;
 });
 return svg;
}
const key = p => 'col_' + p;

function render(v) {
 fills = store.get(key(cur), {}); undo = [];
 v.innerHTML = head('Mewarnai', 'Pilih warna, lalu ketuk bagian gambar') +
 `<div class="pages" id="pgs" role="toolbar" aria-label="Pilih gambar">${PAGES.map((p, i) => `<button class="pg" data-p="${i}" aria-current="${i === cur}" aria-label="Gambar ${p[0]}"><span class="pv"></span><span>${p[0]}</span></button>`).join('')}</div>
 <div class="color-wrap" style="margin-top:12px"><div class="canvas" id="cv"></div>
  <div class="panel"><h3>Warna</h3><div class="pal" id="pal">${PAL.map((c, i) => `<button class="sw" style="--c:${c}" data-c="${c}" aria-label="${PALN[i]}" aria-pressed="${c === col}"></button>`).join('')}<button class="sw eraser" data-c="#ffffff" aria-label="Penghapus" aria-pressed="${col === '#ffffff'}">${ui('erase')}</button></div>
  <div class="tools"><button class="btn soft" id="un">${ui('undo')}Batal</button><button class="btn soft" id="cl">${ui('trash')}Bersihkan</button></div>
  <button class="btn teal" id="sv">${ui('save')}Simpan gambar</button><p class="msg" id="cmsg" role="status"></p></div></div>`;
 $$('.pg', v).forEach(b => mount($('.pv', b), +b.dataset.p, store.get(key(+b.dataset.p), {}), false));
 const svg = mount($('#cv'), cur, fills);
 svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', `Gambar ${PAGES[cur][0]} untuk diwarnai`);
 svg.addEventListener('click', e => {
  const z = e.target.closest('.fz'); if (!z) return;
  const i = z.dataset.i, prev = fills[i] || '#ffffff';
  if (prev === col) return;
  undo.push([i, prev]); if (undo.length > 80) undo.shift();
  paint(z, i, col);
 });
 $('#pal').onclick = e => { const b = e.target.closest('.sw'); if (!b) return; col = b.dataset.c; $$('.sw', v).forEach(x => x.setAttribute('aria-pressed', x === b)); say(b.getAttribute('aria-label'), { rate: 1.05 }) };
 $('#un').onclick = () => { const u = undo.pop(); if (!u) return; const z = $(`.fz[data-i="${u[0]}"]`, $('#cv')); if (z) paint(z, u[0], u[1]) };
 $('#cl').onclick = () => { if (!Object.keys(fills).length) return; fills = {}; undo = []; store.set(key(cur), fills); render(v) };
 $('#pgs').onclick = e => { const b = e.target.closest('.pg'); if (!b) return; cur = +b.dataset.p; render(v) };
 $('#sv').onclick = () => save($('#cv svg'));
}
function paint(z, i, c) {
 z.style.fill = c === '#ffffff' ? '' : c;
 if (c === '#ffffff') delete fills[i]; else fills[i] = c;
 store.set(key(cur), fills);
 const th = $(`.pg[data-p="${cur}"] .fz[data-i="${i}"]`); if (th) th.style.fill = z.style.fill;
 const total = $$('#cv .fz').length, done = Object.keys(fills).length;
 if (done === Math.ceil(total * .7) && c !== '#ffffff') { confetti(); say('Wah, gambarnya makin cantik!') }
}
async function save(svg) {
 const m = $('#cmsg'); m.textContent = 'Menyiapkan gambar…';
 try {
  const s = new XMLSerializer().serializeToString(svg), url = URL.createObjectURL(new Blob([s], { type: 'image/svg+xml' }));
  const img = new Image(); await new Promise((r, j) => { img.onload = r; img.onerror = j; img.src = url });
  const c = document.createElement('canvas'); c.width = 1600; c.height = 1400; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 1600, 1400); x.drawImage(img, 0, 0, 1600, 1400); URL.revokeObjectURL(url);
  const blob = await new Promise((r, j) => c.toBlob(b => b ? r(b) : j(), 'image/png'));
  await BC.ws.saveFile(`mewarnai-${PAGES[cur][0].toLowerCase()}.png`, blob, m);
 } catch { m.textContent = 'Gambar belum bisa disimpan di sini.' }
}
route('mewarnai', { render });
})();
