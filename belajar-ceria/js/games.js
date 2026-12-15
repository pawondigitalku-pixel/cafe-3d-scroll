/* Belajar Ceria: game hub + flashcards */
'use strict';
(() => {
const { $, $$, esc, store, shuffle, say, ui, route, head, confetti, iconC, NM } = BC;

/* ---------- hub illustrations (400x210) ---------- */
const ART = {
 coding: () => `<svg viewBox="0 0 400 210" aria-hidden="true">
  ${[0,1,2,3,4].map(c=>[0,1].map(r=>`<rect x="${60+c*58}" y="${70+r*58}" width="52" height="52" rx="10" fill="#fff" opacity=".7"/>`).join('')).join('')}
  <path d="M112 96h104" stroke="#3D7BF7" stroke-width="5" stroke-dasharray="2 12" stroke-linecap="round"/>
  ${iconC('robot',62,52,62)}${iconC('bintang',236,74,50)}${iconC('batu',178,132,44)}${iconC('semak',290,130,48)}
  <g transform="translate(300 24)"><rect width="76" height="36" rx="10" fill="#3D7BF7"/><path d="M18 18h22M33 11l8 7-8 7" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M52 11v14" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g></svg>`,
 cerita: () => `<svg viewBox="0 0 400 210" aria-hidden="true">
  <path d="M70 176c40-14 90-14 130 4 40-18 90-18 130-4V60c-40-14-90-14-130 4-40-18-90-18-130-4z" fill="#fff" stroke="#2b2b2b" stroke-width="4" stroke-linejoin="round"/>
  <path d="M200 64v116" stroke="#2b2b2b" stroke-width="4"/>
  ${iconC('roket',104,66,72)}${iconC('bulan',240,70,50)}${iconC('bintang',296,92,30)}${iconC('bintang',262,128,24)}${iconC('awan',30,20,64)}${iconC('bintang',336,22,34)}</svg>`,
 anatomi: () => `<svg viewBox="0 0 400 210" aria-hidden="true">
  <circle cx="200" cy="118" r="70" fill="#F6C7A8" stroke="#2b2b2b" stroke-width="4"/>
  <path d="M132 104c4-50 46-66 74-62 36 4 64 22 62 62-18-16-40-26-62-24-26 2-48 10-74 24z" fill="#5B3A29" stroke="#2b2b2b" stroke-width="4" stroke-linejoin="round"/>
  <circle cx="128" cy="124" r="14" fill="#F6C7A8" stroke="#2b2b2b" stroke-width="4"/><circle cx="272" cy="124" r="14" fill="#F6C7A8" stroke="#2b2b2b" stroke-width="4"/>
  <circle cx="176" cy="120" r="7" fill="#2b2b2b"/><circle cx="224" cy="120" r="7" fill="#2b2b2b"/>
  <path d="M194 136q6 8 12 0" stroke="#2b2b2b" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M178 154q22 18 44 0" fill="#fff" stroke="#2b2b2b" stroke-width="4" stroke-linejoin="round"/>
  <circle cx="160" cy="146" r="9" fill="#F2668B" opacity=".5"/><circle cx="240" cy="146" r="9" fill="#F2668B" opacity=".5"/>
  <g fill="none" stroke="#F2668B" stroke-width="3"><circle cx="128" cy="124" r="26" stroke-dasharray="5 6"/><path d="M98 124H46"/></g><rect x="14" y="110" width="40" height="28" rx="8" fill="#F2668B"/><path d="M24 124h20" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
  ${iconC('hati',318,40,50,['#F2668B'])}</svg>`,
 mewarnai: () => `<svg viewBox="0 0 400 210" aria-hidden="true">
  ${iconC('bunga',150,40,120,['#5fbf6a','#fff','#FF8FAB','#fff','#FF8FAB','#fff','#FFC23D'])}${iconC('kupu',58,40,70,['#fff','#5a4a8a'])}
  ${[['#FF6B4A',290],['#FFC23D',314],['#3D7BF7',338]].map(([c,x],i)=>`<g transform="translate(${x} ${60+i*6}) rotate(${-14+i*10})"><rect width="20" height="110" rx="5" fill="${c}" stroke="#2b2b2b" stroke-width="3.5"/><path d="M0 0l10-24 10 24z" fill="#F6D7B0" stroke="#2b2b2b" stroke-width="3.5" stroke-linejoin="round"/><path d="M6.5-14l3.5-10 3.5 10z" fill="${c}"/></g>`).join('')}</svg>`
};
const GAMEINFO = [
 ['coding', 'Coding', 'Robot, warna angka, kode rahasia, salin pola', '#3D7BF7', 'var(--sky-soft)', () => { const d = store.get('code', 0); return d ? `Robot: ${d} dari 10 level` : '4 permainan' }],
 ['cerita', 'Buku Cerita', 'Lima cerita bergambar yang bisa dibacakan', '#E3A008', 'var(--sun-soft)', () => '5 buku'],
 ['anatomi', 'Tubuhku', 'Kenali bagian tubuh dan organ', '#F2668B', 'var(--pink-soft)', () => '18 bagian'],
 ['mewarnai', 'Mewarnai', 'Ketuk gambar, tuang warna', '#13A38E', 'var(--teal-soft)', () => '9 gambar']
];
const hello = () => { const h = new Date().getHours(); return h < 11 ? 'Selamat pagi!' : h < 15 ? 'Selamat siang!' : h < 18 ? 'Selamat sore!' : 'Selamat malam!' };

route('permainan', {
 render(v) {
  v.innerHTML = `<div class="hub-hello"><div><h1>${hello()} Mau main apa?</h1><p>Pilih satu permainan. Semua bisa dimainkan tanpa internet.</p></div></div>
  <div class="hub">${GAMEINFO.map(([id, t, d, c, soft, tag]) => `<a class="gcard" href="#${id}" style="--c:${c};--c-soft:${soft}">
   <span class="art">${ART[id]()}</span><span class="tag">${esc(tag())}</span>
   <span class="meta"><span><h2>${t}</h2><p>${d}</p></span><span class="go">${ui('play')}</span></span></a>`).join('')}</div>
  <div class="hub-more">
   <a class="mini" href="#kartu" style="--c-soft:var(--coral-soft)"><span class="ma">${'<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="14" y="20" width="56" height="70" rx="10" fill="#fff" stroke="#2b2b2b" stroke-width="5" transform="rotate(-10 42 55)"/><rect x="32" y="12" width="56" height="70" rx="10" fill="#FF6B4A" stroke="#2b2b2b" stroke-width="5"/><text x="60" y="62" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="38" fill="#fff">A</text></svg>'}</span>
    <span><h3>Kartu belajar &amp; tebak gambar</h3><p>Huruf, angka, warna, bentuk, benda</p></span></a>
   <a class="mini" href="#worksheet" style="--c-soft:var(--surface-2)"><span class="ma">${ui('sheet')}</span>
    <span><h3>Untuk orang tua: buat worksheet</h3><p>Buku latihan PDF siap cetak, dibantu asisten AI</p></span></a>
  </div>
  <p class="powered hub-by">Powered by <b>Pawon Digitalku</b></p>`;
  $$('.mini .ma .ico', v).forEach(s => s.style.cssText = 'width:34px;height:34px');
 }
});

/* ---------- flashcards + guessing game ---------- */
const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LW = {A:['Apel','apel'],B:['Bola','bola'],C:['Ceri','ceri'],D:['Dadu'],E:['Ember'],F:['Foto'],G:['Gajah'],H:['Hati','hati'],I:['Ikan','ikan'],J:['Jeruk','jeruk'],K:['Kucing','kucing'],L:['Lampu'],M:['Mobil','mobil'],N:['Nanas'],O:['Ombak'],P:['Pisang','pisang'],Q:[''],R:['Rumah','rumah'],S:['Siput','siput'],T:['Topi'],U:['Ular'],V:['Vas'],W:['Wortel','wortel'],X:['Xilofon'],Y:['Yoyo'],Z:['Zebra']};
const NUM = ['satu','dua','tiga','empat','lima','enam','tujuh','delapan','sembilan','sepuluh'];
const COLS = [['Merah','#E5484D'],['Biru','#3D7BF7'],['Kuning','#FFC23D'],['Hijau','#2BB24C'],['Oranye','#FF8A1F'],['Ungu','#8D5BE8'],['Merah muda','#F2668B'],['Cokelat','#8B5A2B'],['Hitam','#2b2b2b'],['Putih','#ffffff']];
const SHAPES = [['Lingkaran','<circle cx="50" cy="50" r="40"/>'],['Segitiga','<path d="M50 10L92 86H8Z"/>'],['Persegi','<rect x="14" y="14" width="72" height="72" rx="4"/>'],['Persegi panjang','<rect x="6" y="26" width="88" height="48" rx="4"/>'],['Bintang',`<path d="${BC.star(50,52,44,19)}"/>`],['Hati','<path d="M50 86C20 63 8 46 14 31C20 16 42 15 50 31C58 15 80 16 86 31C92 46 80 63 50 86Z"/>'],['Oval','<ellipse cx="50" cy="50" rx="44" ry="30"/>'],['Belah ketupat','<path d="M50 6L90 50L50 94L10 50Z"/>']];
const SC = ['#FF6B4A','#3D7BF7','#FFC23D','#13A38E','#8D5BE8','#F2668B','#FF8A1F','#2BB24C'];
const OBJ = Object.keys(NM);
const svg100 = inner => `<svg viewBox="0 0 100 100" aria-hidden="true">${inner}</svg>`;
const ic = (k, fills) => svg100(iconC(k, 6, 6, 88, fills));

const TOPICS = {
 huruf: { n: 'Huruf', len: 26, card(i) { const L = ABC[i], [w, k] = LW[L]; return { vis: `<span class="glyph" style="--c:${SC[i % SC.length]}">${L}<small style="font-size:.5em">${L.toLowerCase()}</small></span>`, word: w ? `${k ? `<svg viewBox="0 0 100 100" style="width:1.1em;height:1.1em;vertical-align:-.2em">${iconC(k, 4, 4, 92)}</svg> ` : ''}${L} untuk ${w}` : `Huruf ${L}`, speak: w ? `${L}. ${L} untuk ${w}` : `Huruf ${L}` } } },
 angka: { n: 'Angka', len: 10, card(i) { const n = i + 1, per = n > 5 ? 5 : n, rows = Math.ceil(n / 5), s = 90 / Math.max(per, 3.4); let g = ''; for (let j = 0; j < n; j++) g += iconC('bintang', 50 - per * s / 2 + (j % 5) * s, 50 - rows * s / 2 + Math.floor(j / 5) * s, s * .92, ['#FFC23D']); return { vis: `<span class="glyph" style="--c:${SC[i % SC.length]};margin-right:12px">${n}</span>${svg100(g)}`, word: NUM[i].replace(/^./, c => c.toUpperCase()), speak: `${n}. ${NUM[i]}` } } },
 warna: { n: 'Warna', len: COLS.length, card(i) { const [w, c] = COLS[i]; return { vis: svg100(`<path d="M50 8C78 8 94 28 92 52C90 80 70 94 48 92C22 90 6 72 8 48C10 24 26 8 50 8Z" fill="${c}" stroke="#2b2b2b" stroke-width="4"/><ellipse cx="34" cy="32" rx="10" ry="6" fill="#fff" opacity=".4" transform="rotate(-30 34 32)"/>`), word: w, speak: `Warna ${w.toLowerCase()}` } } },
 bentuk: { n: 'Bentuk', len: SHAPES.length, card(i) { const [w, d] = SHAPES[i]; return { vis: svg100(`<g fill="${SC[i % SC.length]}" stroke="#2b2b2b" stroke-width="4" stroke-linejoin="round">${d}</g>`), word: w, speak: w } } },
 benda: { n: 'Benda & hewan', len: OBJ.length, card(i) { const k = OBJ[i], w = NM[k][0]; return { vis: ic(k), word: w.replace(/^./, c => c.toUpperCase()), speak: w } } },
 tebak: { n: 'Tebak gambar' }
};
let topic = 'huruf', idx = 0, streak = 0;

function renderCard(v) {
 const T = TOPICS[topic], c = T.card(idx);
 const box = $('.kbody', v);
 box.innerHTML = `<div class="stage"><button class="icon-btn" data-k="-1" aria-label="Sebelumnya">${ui('back')}</button>
  <div class="big pop" role="button" tabindex="0" aria-label="Dengarkan ${esc(c.speak)}"><div class="vis">${c.vis}</div><div class="word">${c.word}</div><div class="hint">Ketuk kartu untuk mendengar · ${idx + 1} dari ${T.len}</div></div>
  <button class="icon-btn" data-k="1" aria-label="Berikutnya">${ui('next')}</button></div>`;
 const big = $('.big', box), speak = () => say(c.speak);
 big.onclick = speak; big.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); speak() } };
 $$('[data-k]', box).forEach(b => b.onclick = () => { idx = (idx + +b.dataset.k + T.len) % T.len; renderCard(v); say(TOPICS[topic].card(idx).speak) });
}
function renderQuiz(v) {
 const pick = shuffle(OBJ).slice(0, 3), ans = pick[Math.floor(Math.random() * 3)], w = NM[ans][0];
 const box = $('.kbody', v);
 box.innerHTML = `<div class="quiz"><div class="q"><span>Mana <b>${esc(w)}</b>?</span><button class="btn soft sm" id="qa">${ui('sound')}Dengar lagi</button></div>
  <div class="opts">${pick.map(k => `<button class="opt" data-id="${k}" aria-label="${esc(NM[k][0])}">${ic(k)}</button>`).join('')}</div>
  <p class="streak">${streak ? `Benar ${streak} kali berturut-turut` : 'Ketuk gambar yang tepat'}</p></div>`;
 const ask = () => say(`Mana ${w}?`); ask(); $('#qa').onclick = ask;
 $('.opts', box).onclick = e => {
  const b = e.target.closest('.opt'); if (!b) return;
  if (b.dataset.id === ans) { b.classList.add('right'); streak++; confetti(); say(`Hebat! Itu ${w}`); setTimeout(() => renderQuiz(v), 1300) }
  else { streak = 0; b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); say('Coba lagi ya') }
 };
}
route('kartu', {
 render(v) {
  v.innerHTML = head('Kartu belajar', 'Ketuk kartu untuk mendengar suaranya') + `<div class="chips topics" role="toolbar" aria-label="Pilih topik">${Object.entries(TOPICS).map(([k, t]) => `<button class="chip" data-t="${k}" aria-pressed="${k === topic}">${t.n}</button>`).join('')}</div><div class="kbody"></div>`;
  $('.topics', v).onclick = e => { const b = e.target.closest('[data-t]'); if (!b) return; topic = b.dataset.t; idx = 0; $$('[data-t]', v).forEach(x => x.setAttribute('aria-pressed', x === b)); draw() };
  const draw = () => topic === 'tebak' ? renderQuiz(v) : renderCard(v);
  draw();
 }
});
})();
