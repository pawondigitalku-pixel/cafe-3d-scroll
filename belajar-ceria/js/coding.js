/* Belajar Ceria: Coding Robot (sequence programming for ages 3-5) */
'use strict';
(() => {
const { $, $$, store, say, ui, route, head, confetti, wait, iconC, shuffle } = BC;
/* R robot, S star, # rock, T bush */
const LEVELS = [
 ['.....', '.....', 'R..S.', '.....', '.....'],
 ['..R..', '.....', '.....', '..S..', '.....'],
 ['R....', '.....', '.....', '...S.', '.....'],
 ['.....', '..T..', 'R.#.S', '.....', '.....'],
 ['....S', '.###.', 'R....', '.....', '..T..'],
 ['..#..', 'R.#.S', '..#..', '.....', 'T....'],
 ['R#S..', '.#...', '.#.#.', '...#.', 'T....'],
 ['R#...', '.#.#.', '.#.#.', '...#S', 'T....'],
 ['S....', '###..', '.....', '..###', '....R'],
 ['R....', '####.', '.....', '.####', 'S....']
];
const DIR = { u: [-1, 0, 'atas'], d: [1, 0, 'bawah'], l: [0, -1, 'kiri'], r: [0, 1, 'kanan'] };
const ARW = { u: 'M12 19V5M5 12l7-7 7 7', d: 'M12 5v14M5 12l7 7 7-7', l: 'M19 12H5M12 5l-7 7 7 7', r: 'M5 12h14M12 5l7 7-7 7' };
const arrow = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ARW[k]}"/></svg>`;
const MAX = 14;
let lv = 0, prog = [], running = false, gen = 0;

function find(L, ch) { for (let r = 0; r < 5; r++) { const c = L[r].indexOf(ch); if (c >= 0) return [r, c] } }
const blocked = (L, r, c) => r < 0 || c < 0 || r > 4 || c > 4 || L[r][c] === '#' || L[r][c] === 'T';

function robot(v) {
 const done = store.get('code', 0); lv = Math.min(lv, done, LEVELS.length - 1);
 v.innerHTML = `<div class="code-wrap"><div><div class="board" id="board"><div class="cells" id="cells"></div><div class="bot" id="bot"></div></div></div>
  <div class="panel">
   <div class="goal">${'<svg viewBox="0 0 100 100" aria-hidden="true">' + iconC('bintang', 4, 4, 92) + '</svg>'}<span id="goalT" style="flex:1"></span><button class="icon-btn" id="cHelp" aria-label="Dengarkan petunjuk">${ui('sound')}</button></div>
   <div><h3>Pilih langkah</h3><div class="cmds" style="margin-top:8px">${['u', 'd', 'l', 'r'].map(k => `<button class="cmd" data-c="${k}" aria-label="Langkah ke ${DIR[k][2]}">${arrow(k)}</button>`).join('')}</div></div>
   <div><h3>Program robot <span class="muted" id="cnt" style="font:700 13.5px var(--fb)"></span></h3><div class="prog-strip" id="strip" style="margin-top:8px" aria-live="polite"></div></div>
   <div class="run-row"><button class="btn teal" id="run">${ui('play')}Jalankan</button><button class="icon-btn" id="undo" aria-label="Hapus langkah terakhir">${ui('undo')}</button><button class="icon-btn" id="clr" aria-label="Hapus semua langkah">${ui('trash')}</button></div>
   <p class="msg" id="cmsg" role="status"></p>
   <div><h3 style="margin-bottom:8px">Level</h3><div class="levels" id="lvls"></div></div>
  </div></div>`;
 $('.cmds', v).onclick = e => { const b = e.target.closest('[data-c]'); if (!b || running) return; if (prog.length >= MAX) { msg(`Maksimal ${MAX} langkah.`); return } prog.push(b.dataset.c); say(DIR[b.dataset.c][2], { rate: 1.1 }); paintProg() };
 $('#strip').onclick = e => { const b = e.target.closest('.ptile'); if (!b || running) return; prog.splice(+b.dataset.i, 1); paintProg() };
 $('#undo').onclick = () => { if (!running) { prog.pop(); paintProg() } };
 $('#clr').onclick = () => { if (!running) { prog = []; paintProg() } };
 $('#run').onclick = run;
 $('#cHelp').onclick = () => say('Ketuk panah untuk menyusun langkah. Lalu tekan jalankan. Hindari batu dan semak, ya.');
 $('#lvls').onclick = e => { const b = e.target.closest('.lv'); if (!b || b.disabled || running) return; lv = +b.dataset.l; prog = []; draw() };
 draw();
}
function draw() {
 const L = LEVELS[lv], done = store.get('code', 0);
 $('#board').classList.remove('win');
 $('#cells').innerHTML = L.join('').split('').map(ch => `<div class="cell">${ch === '#' ? sv(iconC('batu', 4, 8, 92)) : ch === 'T' ? sv(iconC('semak', 4, 6, 92)) : ch === 'S' ? sv(iconC('bintang', 6, 6, 88)) : ''}</div>`).join('');
 $('#bot').innerHTML = sv(iconC('robot', 4, 2, 92));
 place(find(L, 'R'), false);
 $('#goalT').textContent = `Level ${lv + 1}: bawa robot ke bintang`;
 $('#lvls').innerHTML = LEVELS.map((_, i) => `<button class="lv ${i < done ? 'done' : ''}" data-l="${i}" aria-current="${i === lv}" ${i > done ? 'disabled aria-label="Level terkunci"' : `aria-label="Level ${i + 1}"`}>${i > done ? ui('lock') : i + 1}</button>`).join('');
 paintProg(); msg('');
}
const sv = s => `<svg viewBox="0 0 100 100" aria-hidden="true">${s}</svg>`;
function place([r, c], face) {
 const b = $('#bot'); b.style.transform = `translate(calc(${c} * (100% + 6px)), calc(${r} * (100% + 6px)))`;
 if (face !== false) b.firstElementChild.style.transform = face === 'l' ? 'scaleX(-1)' : '';
}
function paintProg(now = -1, bad = -1) {
 $('#strip').innerHTML = prog.map((k, i) => `<button class="ptile ${i === now ? 'now' : ''} ${i === bad ? 'bad' : ''}" data-i="${i}" aria-label="Langkah ${i + 1}: ${DIR[k][2]}. Ketuk untuk menghapus">${arrow(k)}</button>`).join('');
 $('#cnt').textContent = prog.length ? `${prog.length}/${MAX}` : '';
 $('#run').disabled = !prog.length || running;
}
const msg = (t, ok) => { const m = $('#cmsg'); if (m) { m.textContent = t; m.classList.toggle('ok', !!ok) } };

async function run() {
 if (running || !prog.length) return;
 running = true; $('#run').disabled = true; msg(''); const tok = gen;
 const L = LEVELS[lv]; let [r, c] = find(L, 'R'); const start = [r, c];
 for (let i = 0; i < prog.length; i++) {
  if (tok !== gen) return;
  const [dr, dc] = DIR[prog[i]], nr = r + dr, nc = c + dc;
  paintProg(i);
  if (blocked(L, nr, nc)) {
   const out = nr < 0 || nc < 0 || nr > 4 || nc > 4;
   const b = $('#bot'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump');
   paintProg(-1, i); msg(out ? `Langkah ${i + 1} keluar dari papan.` : `Ups, langkah ${i + 1} menabrak ${L[nr][nc] === '#' ? 'batu' : 'semak'}.`);
   say(out ? 'Ups, robot hampir jatuh. Coba ubah langkahnya.' : 'Ups, ada halangan. Coba ubah langkahnya.');
   await wait(1300); if (tok !== gen) return; place(start, 'r'); running = false; paintProg(); return;
  }
  r = nr; c = nc; place([r, c], prog[i] === 'l' ? 'l' : prog[i] === 'r' ? 'r' : undefined);
  await wait(430);
  if (L[r][c] === 'S') {
   paintProg(); $('#board').classList.add('win'); confetti();
   const done = store.get('code', 0); if (lv + 1 > done) store.set('code', lv + 1);
   msg(lv < LEVELS.length - 1 ? 'Hore! Robot dapat bintang.' : 'Hebat! Semua level selesai.', true);
   say(lv < LEVELS.length - 1 ? 'Hore! Robot dapat bintang!' : 'Hebat sekali! Semua level selesai!');
   await wait(1500); if (tok !== gen) return; running = false;
   if (lv < LEVELS.length - 1) { lv++; prog = []; draw() } else draw();
   return;
  }
 }
 if (tok !== gen) return;
 msg('Belum sampai bintang. Tambah langkah lagi, ya.'); say('Belum sampai. Tambah langkah lagi, ya.');
 await wait(1200); if (tok !== gen) return; place(start, 'r'); running = false; paintProg();
}
/* ---------- coding modes (from PAUD coding worksheets) ---------- */
const MODES = [['robot', 'Jalan Robot'], ['warna', 'Warna Angka'], ['rahasia', 'Kode Rahasia'], ['pola', 'Salin Pola']];
const SUB = { robot: 'Susun panah supaya robot sampai ke bintang', warna: 'Ikuti kode angka, warnai kotaknya', rahasia: 'Pecahkan kode angka jadi kata', pola: 'Warnai kotak sama persis seperti contoh' };
let mode = store.get('codemode', 'robot'); if (!SUB[mode]) mode = 'robot';
function render(v) {
 v.innerHTML = head('Coding', SUB[mode]) + `<div class="seg cmodes" id="cmodes" role="group" aria-label="Pilih permainan coding">${MODES.map(([k, n]) => `<button data-m="${k}" aria-pressed="${k === mode}">${n}</button>`).join('')}</div><div id="cbody"></div>`;
 $('#cmodes').onclick = e => { const b = e.target.closest('[data-m]'); if (!b || b.dataset.m === mode) return; gen++; running = false; mode = b.dataset.m; store.set('codemode', mode); render(v) };
 ({ robot, warna: modeWarna, rahasia: modeRahasia, pola: modePola })[mode]($('#cbody'));
}
const nudge = el => { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake') };

/* color by number, on an 8x8 pixel picture */
function modeWarna(box) {
 const { PIX, CC } = BC.ws; let ai = store.get('code_w', 0) % PIX.length;
 const draw = () => {
  const A = PIX[ai], chars = [...new Set(A.g.join(''))], num = Object.fromEntries(chars.map((c, i) => [c, i + 1])), key = chars.map(c => CC[A.m[c]]);
  let sel = 1, left = 64;
  box.innerHTML = `<div class="code-wrap"><div><div class="pix" id="pix">${A.g.join('').split('').map((c, i) => `<button class="px" data-i="${i}" data-n="${num[c]}" aria-label="Kotak nomor ${num[c]}">${num[c]}</button>`).join('')}</div></div>
   <div class="panel"><h3>Kode warna</h3><div class="ckey" id="ckey">${key.map((c, i) => `<button class="ck" data-n="${i + 1}" aria-pressed="${i === 0}" style="--c:${c[2]}"><b>${i + 1}</b><span>${c[0]}</span></button>`).join('')}</div>
   <p class="msg" id="wmsg" role="status">Pilih angka, lalu ketuk kotak yang angkanya sama.</p>
   <div class="run-row"><button class="btn teal" id="wfill">${ui('check')}Warnai semua angka ${'<span id="wsel">1</span>'}</button><button class="btn soft" id="wnext">${ui('next')}Gambar lain</button></div></div></div>`;
  const paint = c => { c.style.background = key[+c.dataset.n - 1][2]; c.classList.add('done'); left-- };
  const finish = () => { if (left) return; confetti(); const m = $('#wmsg'); m.textContent = `Hebat! Gambarnya: ${A.n[0]}.`; m.classList.add('ok'); say(`Hebat! Ternyata gambar ${A.n[0].toLowerCase()}!`); store.set('code_w', ai + 1) };
  $('#ckey').onclick = e => { const b = e.target.closest('.ck'); if (!b) return; sel = +b.dataset.n; $('#wsel').textContent = sel; $$('.ck', box).forEach(x => x.setAttribute('aria-pressed', x === b)); say(`Angka ${sel}, ${key[sel - 1][0].toLowerCase()}`, { rate: 1.05 }) };
  $('#pix').onclick = e => {
   const c = e.target.closest('.px'); if (!c || c.classList.contains('done')) return;
   if (+c.dataset.n !== sel) { nudge(c); $('#wmsg').textContent = `Kotak ini nomor ${c.dataset.n}. Pilih warna nomor ${c.dataset.n} dulu, ya.`; return }
   paint(c); finish();
  };
  $('#wfill').onclick = () => { $$(`.px[data-n="${sel}"]:not(.done)`, box).forEach(paint); finish() };
  $('#wnext').onclick = () => { ai = (ai + 1) % PIX.length; store.set('code_w', ai); draw() };
 };
 draw();
}

/* secret code: numbers to letters */
const WICON = { BOLA: 'bola', IKAN: 'ikan', RUMAH: 'rumah', BUNGA: 'bunga', KUCING: 'kucing', PISANG: 'pisang', JERUK: 'jeruk', MOBIL: 'mobil', BURUNG: 'burung', BINTANG: 'bintang' };
function modeRahasia(box) {
 const words = [...BC.ws.CODEW.id[0], ...BC.ws.CODEW.id[1]]; let wi = store.get('code_r', 0) % words.length;
 const draw = () => {
  const w = words[wi], extra = shuffle('ABDEIKLMNOPRSTU'.split('').filter(c => !w.includes(c))).slice(0, 3),
   keyL = shuffle([...new Set([...w, ...extra])]), num = Object.fromEntries(keyL.map((c, i) => [c, i + 1]));
  let pos = 0;
  box.innerHTML = `<div class="secret"><h3>Kunci kode</h3>
   <div class="skey" id="skey">${keyL.map(c => `<button class="sk" data-c="${c}" aria-label="Huruf ${c}, angka ${num[c]}"><i>${num[c]}</i><b>${c}</b></button>`).join('')}</div>
   <h3>Kata rahasia</h3>
   <div class="scode">${[...w].map((c, i) => `<div class="sslot ${i === 0 ? 'now' : ''}" data-i="${i}"><i>${num[c]}</i><b></b></div>`).join('')}</div>
   <div class="sres" id="sres"></div>
   <p class="msg" id="rmsg" role="status">Lihat angka di kotak kuning. Cari angka itu di kunci, lalu ketuk hurufnya.</p>
   <div class="run-row"><button class="btn soft" id="rnext">${ui('next')}Kode lain</button></div></div>`;
  $('#skey').onclick = e => {
   const b = e.target.closest('.sk'); if (!b || pos >= w.length) return;
   const slot = $(`.sslot[data-i="${pos}"]`, box), m = $('#rmsg');
   if (b.dataset.c !== w[pos]) { nudge(slot); m.textContent = `Angka ${num[w[pos]]} itu huruf apa? Lihat kuncinya lagi.`; return }
   slot.querySelector('b').textContent = w[pos]; slot.classList.replace('now', 'done'); say(w[pos].toLowerCase(), { rate: 1.1 }); pos++;
   const nx = $(`.sslot[data-i="${pos}"]`, box); if (nx) nx.classList.add('now'); m.textContent = '';
   if (pos === w.length) { confetti(); const k = WICON[w]; $('#sres').innerHTML = k ? `<svg viewBox="0 0 100 100" aria-hidden="true">${iconC(k, 6, 6, 88)}</svg>` : ''; m.textContent = `Kodenya terpecahkan: ${w}!`; m.classList.add('ok'); say(`Hore! Kata rahasianya ${w.toLowerCase()}!`); store.set('code_r', wi + 1) }
  };
  $('#rnext').onclick = () => { wi = (wi + 1) % words.length; store.set('code_r', wi); draw() };
 };
 draw();
}

/* copy the pattern */
function modePola(box) {
 let lvP = store.get('code_p', 0);
 const draw = () => {
  const g = lvP < 3 ? 3 : lvP < 7 ? 4 : 5, cells = g * g, col = ['#FF6B4A', '#3D7BF7', '#13A38E', '#8D5BE8', '#F2668B'][lvP % 5];
  const target = Array.from({ length: cells }, () => Math.random() < .42); if (target.filter(Boolean).length < 2) { target[0] = true; target[cells - 1] = true }
  const mine = Array(cells).fill(false);
  const grid = (id, btn) => `<div class="pgrid" id="${id}" style="--g:${g}">${target.map((on, i) => btn ? `<button class="pc" data-i="${i}" aria-label="Kotak ${i + 1}" aria-pressed="false"></button>` : `<span class="pc ${on ? 'on' : ''}"></span>`).join('')}</div>`;
  box.innerHTML = `<div class="copy" style="--pc:${col}"><div><h3>Contoh</h3>${grid('pT')}</div><svg class="copy-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg><div><h3>Punyamu</h3>${grid('pM', 1)}</div></div>
   <p class="msg" id="pmsg" role="status" style="text-align:center">Level ${lvP + 1}. Ketuk kotak supaya sama dengan contoh.</p><div class="run-row" style="justify-content:center"><button class="btn soft" id="pnew">${ui('reset')}Pola lain</button></div>`;
  $('#pM').onclick = e => {
   const b = e.target.closest('.pc'); if (!b) return; const i = +b.dataset.i; mine[i] = !mine[i]; b.classList.toggle('on', mine[i]); b.setAttribute('aria-pressed', mine[i]);
   if (mine.every((m, j) => m === target[j])) { const tok = gen; confetti(); say('Sama persis! Hebat!'); const m = $('#pmsg'); m.textContent = 'Sama persis!'; m.classList.add('ok'); lvP++; store.set('code_p', lvP); setTimeout(() => { if (tok === gen) draw() }, 1500) }
  };
  $('#pnew').onclick = draw;
 };
 draw();
}

route('coding', { render(v) { gen++; running = false; render(v) }, leave() { gen++; running = false } });
BC.CODE_LEVELS = LEVELS;
})();
