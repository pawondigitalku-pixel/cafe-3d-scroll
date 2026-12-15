/* Belajar Ceria: Coding Robot (sequence programming for ages 3-5) */
'use strict';
(() => {
const { $, $$, store, say, ui, route, head, confetti, wait, iconC } = BC;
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

function render(v) {
 const done = store.get('code', 0); lv = Math.min(lv, done, LEVELS.length - 1);
 v.innerHTML = head('Coding Robot', 'Susun panah supaya robot sampai ke bintang', `<button class="btn soft sm" id="cHelp">${ui('sound')}Petunjuk</button>`) +
 `<div class="code-wrap"><div><div class="board" id="board"><div class="cells" id="cells"></div><div class="bot" id="bot"></div></div></div>
  <div class="panel">
   <div class="goal">${'<svg viewBox="0 0 100 100" aria-hidden="true">' + iconC('bintang', 4, 4, 92) + '</svg>'}<span id="goalT"></span></div>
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
route('coding', { render(v) { gen++; running = false; render(v) }, leave() { gen++; running = false } });
BC.CODE_LEVELS = LEVELS;
})();
