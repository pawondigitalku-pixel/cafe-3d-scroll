/* Belajar Ceria: picture-book reader with read-aloud and word highlighting */
'use strict';
(() => {
const { $, $$, esc, store, say, hush, ui, route, head, confetti, iconC } = BC;
const W = '#ffffff', RED = ['#E5484D'];
const F = BC.FLAT, N = F.C;
const ground = (b, f) => `<path d="M0 360C120 300 260 300 400 350C520 300 680 296 800 340V500H0Z" fill="${b}"/><path d="M0 420C260 390 520 440 800 410V500H0Z" fill="${f}"/><path d="M0 420C260 390 520 440 800 410" fill="none" stroke="${N.ink}" stroke-width="3.5" stroke-linecap="round"/>`;
const BG = {
 day: `<rect width="800" height="500" fill="${N.sky}"/>` + ground(N.te, N.te2),
 rain: `<rect width="800" height="500" fill="#B9CFD3"/>` + ground('#1F7F6E', '#6FAF8B') + `<g stroke="#5E8B9A" stroke-width="4" stroke-linecap="round">${Array.from({ length: 40 }, (_, i) => `<path d="M${(i * 97) % 800} ${(i * 53) % 330}l-8 18"/>`).join('')}</g>`,
 night: `<rect width="800" height="500" fill="${N.ink}"/>${dots(26, 330, N.cl)}` + ground('#14695C', '#2E8A6F'),
 space: `<rect width="800" height="500" fill="#082C46"/>${dots(60, 500, N.cl)}`,
 sea: `<rect width="800" height="140" fill="${N.sky}"/><rect y="130" width="800" height="370" fill="#3E9AB0"/><path d="M0 132q50-14 100 0t100 0 100 0 100 0 100 0 100 0 100 0 100 0" fill="none" stroke="${N.ink}" stroke-width="3.5"/><path d="M0 440C200 410 500 460 800 430V500H0Z" fill="${N.mu}"/><path d="M0 440C200 410 500 460 800 430" fill="none" stroke="${N.ink}" stroke-width="3.5"/>`
};
function dots(n, h, c) { let s = ''; for (let i = 0; i < n; i++) s += `<circle cx="${(i * 137.5) % 800}" cy="${(i * 71.3) % h}" r="${1.5 + (i % 3)}" fill="${c}" opacity=".8"/>`; return s }
const bub = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" fill-opacity=".35" stroke="#fff" stroke-width="3"/>`;
const RAINBOW = `<defs><linearGradient id="rb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#E5484D"/><stop offset=".25" stop-color="#FF8A1F"/><stop offset=".45" stop-color="#FFC23D"/><stop offset=".65" stop-color="#2BB24C"/><stop offset=".85" stop-color="#3D7BF7"/><stop offset="1" stop-color="#8D5BE8"/></linearGradient></defs>`;

/* item: [icon, x, y, size, fills?, flip?] */
const BOOKS = [
 { id: 'energi', t: 'Hemat Energi di Rumah', d: 'Dari matahari sampai lampu di kamar kita', flat: true, pages: F.ENERGY.map(([t, f]) => ['flat', t, f]) },
 { id: 'kiko', t: 'Kiko dan Bola Merah', d: 'Kucing kecil mencari bolanya yang hilang', pages: [
  ['day', 'Ini Kiko, si kucing oranye. Kiko punya bola merah.', [['kucing', 250, 210, 190], ['bola', 480, 320, 100, RED]]],
  ['day', 'Kiko menendang bola. Bola menggelinding jauh sekali!', [['kucing', 90, 240, 160], ['bola', 600, 360, 64, RED]], '<g stroke="#2b2b2b" stroke-width="5" stroke-linecap="round" opacity=".5"><path d="M480 380h80M500 400h60M490 360h50"/></g>'],
  ['day', 'Kiko mencari bola di dekat pohon. Tidak ada!', [['pohon', 430, 90, 280], ['kucing', 190, 270, 150]]],
  ['day', 'Burung kecil bernyanyi, “Lihat di balik semak!”', [['pohon', 40, 100, 260], ['burung', 150, 120, 90], ['bola', 590, 300, 70, RED], ['semak', 460, 280, 200], ['kucing', 260, 300, 130, null, true]]],
  ['day', 'Hore, bolanya ketemu! Kiko bilang terima kasih kepada burung.', [['kucing', 200, 230, 170], ['bola', 400, 340, 84, RED], ['burung', 520, 150, 100, null, true], ['hati', 400, 160, 60, ['#F2668B']]]]
 ] },
 { id: 'siput', t: 'Siput yang Sabar', d: 'Pelan-pelan, asal sampai', pages: [
  ['day', 'Siput kecil ingin melihat bunga di ujung taman.', [['bunga', 600, 210, 160], ['siput', 80, 330, 130]]],
  ['day', 'Siput berjalan pelan, pelan, pelan sekali.', [['semak', 520, 280, 190], ['siput', 250, 330, 130]], '<g fill="#2b2b2b" opacity=".35"><circle cx="150" cy="440" r="5"/><circle cx="190" cy="440" r="5"/><circle cx="230" cy="440" r="5"/></g>'],
  ['rain', 'Hujan turun. Siput berteduh di bawah payung.', [['awan', 60, 20, 200, ['#E8EEF6']], ['awan', 520, 40, 220, ['#E8EEF6']], ['payung', 290, 150, 210, ['#F2668B']], ['siput', 330, 330, 120]]],
  ['day', 'Matahari bersinar lagi. Siput terus berjalan.', [['matahari', 600, 20, 150], ['awan', 80, 50, 150], ['siput', 400, 330, 130]]],
  ['day', 'Akhirnya siput sampai. Bunganya cantik sekali! Sabar itu hebat.', [['bunga', 450, 200, 170], ['bunga', 610, 240, 140, ['#5fbf6a', '#FFC23D', '#FFC23D', '#FFC23D', '#FFC23D', '#FFC23D', '#E5484D']], ['bunga', 330, 250, 130, ['#5fbf6a', '#8ecae6', '#8ecae6', '#8ecae6', '#8ecae6', '#8ecae6', '#fff']], ['siput', 120, 330, 130]]]
 ] },
 { id: 'roket', t: 'Roket Kecil', d: 'Terbang menyapa bulan dan bintang', pages: [
  ['day', 'Roket kecil siap terbang. Tiga, dua, satu, meluncur!', [['rumah', 590, 230, 150], ['roket', 290, 130, 220]]],
  ['day', 'Roket naik melewati awan putih.', [['awan', 60, 70, 200], ['awan', 500, 240, 220], ['roket', 320, 60, 190]]],
  ['space', 'Langit jadi gelap. Ada banyak bintang berkelip.', [['bintang', 90, 70, 60], ['bintang', 620, 60, 70], ['bintang', 640, 300, 50], ['bintang', 120, 320, 46], ['bintang', 470, 380, 40], ['roket', 320, 120, 200]]],
  ['space', 'Roket menyapa bulan. “Halo, Bulan!”', [['bulan', 470, 70, 260], ['bintang', 90, 60, 44], ['roket', 150, 170, 170]]],
  ['night', 'Waktunya pulang. Selamat tidur, roket kecil.', [['bulan', 70, 30, 120], ['bintang', 620, 50, 50], ['rumah', 280, 200, 210, ['#FF7A59', '#FFE08A', '#A0703C']], ['roket', 560, 220, 130]]]
 ] },
 { id: 'ikan', t: 'Ikan Mencari Warna', d: 'Ikan putih ingin punya warna', pages: [
  ['sea', 'Di laut biru, ada ikan kecil berwarna putih.', [['ikan', 300, 210, 190, [W, W]]], bub(540, 230, 14) + bub(560, 190, 9) + bub(580, 160, 6)],
  ['sea', '“Aku ingin punya warna,” kata ikan kecil.', [['ikan', 190, 230, 160, [W, W]]], bub(420, 200, 34) + bub(470, 150, 20) + bub(500, 116, 12)],
  ['sea', 'Kura-kura hijau berkata, “Hijau itu warna daun.”', [['kura', 400, 250, 210], ['ikan', 140, 190, 130, [W, W]]]],
  ['sea', 'Matahari kuning bersinar di atas laut.', [['matahari', 580, -20, 150], ['perahu', 150, -10, 150], ['ikan', 380, 260, 140, [W, W], true]]],
  ['sea', 'Ikan memilih semua warna. Sekarang ia ikan pelangi!', [['kura', 520, 290, 170], ['ikan', 160, 190, 220, ['url(#rb)', '#8D5BE8']]], RAINBOW + bub(470, 200, 16) + bub(500, 160, 10)]
 ] }
];
const ink = str => str.split(BC.INK).join(N.ink);
function sceneSvg(P, aria = 'role="img"') {
 const [bg, , items, extra = ''] = P;
 if (bg === 'flat') return `<svg viewBox="0 0 800 500" ${aria}>${F.DEFS}${items()}</svg>`;
 const defs = extra.startsWith('<defs') ? extra : '', after = defs ? '' : extra;
 return `<svg viewBox="0 0 800 500" ${aria}>${F.DEFS}${defs}${BG[bg]}${F.art(ink(items.map(([k, x, y, s, f, fl]) => iconC(k, x, y, s, f || undefined, fl)).join('') + after))}</svg>`;
}
/* book cover: big hand-lettered title over a small version of the first scene */
function coverSvg(b, aria = 'role="img"') {
 const P = b.pages[0];
 let art;
 if (b.flat) art = F.energyCover();
 else { const [bg, , items, extra = ''] = P; art = BG[bg] + F.art(`<g transform="translate(90 120) scale(.78)">${ink(items.map(([k, x, y, s, f, fl]) => iconC(k, x, y, s, f || undefined, fl)).join('') + (extra.startsWith('<defs') ? '' : extra))}</g>`) + (extra.startsWith('<defs') ? extra : '') }
 const dark = ['night', 'space'].includes(P[0]), words = b.t.toUpperCase().split(' '), half = Math.ceil(words.length / 2);
 const l1 = words.slice(0, half).join(' '), l2 = words.slice(half).join(' ');
 const col = dark ? N.cl : N.ink;
 return `<svg viewBox="0 0 800 500" ${aria}>${F.DEFS}${art}<g font-family="'Patrick Hand SC','Patrick Hand',cursive" text-anchor="middle" fill="${col}" stroke="${col}" stroke-width="2.4" paint-order="stroke"><text x="400" y="104" font-size="${l1.length > 12 ? 74 : 92}">${esc(l1)}</text><text x="400" y="164" font-size="52">${esc(l2)}</text></g></svg>`;
}
let book = null, pg = 0, auto = store.get('autoread', true), gen = 0;

function shelf(v) {
 book = null; gen++; hush();
 v.innerHTML = head('Buku Cerita', 'Pilih buku. Ceritanya bisa dibacakan.') + `<div class="shelf">${BOOKS.map((b, i) => `<button class="book" data-b="${i}"><span>${coverSvg(b, 'aria-hidden="true"')}</span><span class="bt"><h2>${b.t}</h2><p>${b.d} · ${b.pages.length} halaman</p></span></button>`).join('')}</div>`;
 $('.shelf', v).onclick = e => { const b = e.target.closest('.book'); if (!b) return; book = BOOKS[+b.dataset.b]; pg = -1; reader(v) };
}
function reader(v) {
 const tok = ++gen;
 if (pg >= book.pages.length) return theEnd(v);
 const cover = pg < 0, P = cover ? null : book.pages[pg], text = cover ? book.t + '.' : P[1];
 let pos = 0; const words = text.split(' ').map(w => { const s = pos; pos += w.length + 1; return `<span class="w" data-s="${s}">${esc(w)}</span>` }).join(' ');
 v.innerHTML = head(book.t, cover ? 'Sampul' : `Halaman ${pg + 1} dari ${book.pages.length}`, `<button class="btn ghost sm" id="toShelf">${ui('book')}Rak buku</button>`) +
 `<div class="reader"><div class="scene turn${cover ? ' cover' : ''}" aria-label="${esc(text)}">${cover ? coverSvg(book) : sceneSvg(P)}</div>
  <p class="story-text" id="st">${words}</p>
  <div class="reader-bar"><button class="icon-btn" id="pv" aria-label="Halaman sebelumnya" ${pg >= 0 ? '' : 'disabled'}>${ui('back')}</button>
   <button class="btn" id="rd">${ui('sound')}Bacakan</button>
   <button class="icon-btn" id="nx" aria-label="Halaman berikutnya">${ui('next')}</button></div>
  <div class="dots">${book.pages.map((_, i) => `<i class="${i === pg ? 'on' : ''}"></i>`).join('')}</div>
  <div class="auto-row"><label class="check"><input type="checkbox" id="au" ${auto ? 'checked' : ''}> Bacakan otomatis dan lanjut sendiri</label></div></div>`;
 const spans = $$('.w', v);
 const read = () => {
  spans.forEach(s => s.classList.remove('on'));
  const u = say(text, {
   rate: .85,
   onboundary: e => { if (tok !== gen) return; const ci = e.charIndex; let cur = null; spans.forEach(s => { if (+s.dataset.s <= ci) cur = s }); spans.forEach(s => s.classList.toggle('on', s === cur)) },
   onend: () => { if (tok !== gen) return; spans.forEach(s => s.classList.remove('on')); if (auto && u) setTimeout(() => { if (tok === gen) { pg++; reader(v) } }, 1100) }
  });
 };
 $('#rd').onclick = read;
 $('#pv').onclick = () => { if (pg >= 0) { pg--; reader(v) } };
 $('#nx').onclick = () => { pg++; reader(v) };
 $('#toShelf').onclick = () => shelf(v);
 $('#au').onchange = e => { auto = e.target.checked; store.set('autoread', auto); if (auto) read(); else hush() };
 if (auto) setTimeout(() => { if (tok === gen) read() }, 450);
}
function theEnd(v) {
 hush(); confetti();
 v.innerHTML = head(book.t, 'Selesai') + `<div class="the-end"><div class="scene" style="max-width:560px;margin:auto">${sceneSvg(book.pages[book.pages.length - 1])}</div><h2>Tamat</h2><p class="muted">Kamu sudah membaca sampai habis. Hebat!</p>
  <div class="row"><button class="btn" id="again">${ui('reset')}Baca lagi</button><button class="btn ghost" id="other">${ui('book')}Pilih buku lain</button></div></div>`;
 say('Tamat. Kamu hebat sudah membaca sampai habis!');
 $('#again').onclick = () => { pg = -1; reader(v) };
 $('#other').onclick = () => shelf(v);
}
route('cerita', { render(v) { gen++; book ? reader(v) : shelf(v) }, leave() { gen++ } });
})();
