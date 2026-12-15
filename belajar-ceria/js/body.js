/* Belajar Ceria: Tubuhku (body parts, inner organs, quiz) */
'use strict';
(() => {
const { $, $$, shuffle, say, ui, route, head, confetti } = BC;
const SK = '#F6C7A8', K = '#2b2b2b', O = `stroke="${K}" stroke-width="4" stroke-linejoin="round"`;
const PARTS = {
 rambut: ['Rambut', 'Rambut melindungi kepala dari panas matahari. Rambut tumbuh sedikit demi sedikit setiap hari.'],
 mata: ['Mata', 'Mata untuk melihat. Kita berkedip berkali-kali setiap menit supaya mata tetap basah.'],
 telinga: ['Telinga', 'Telinga untuk mendengar suara. Telinga juga membantu kita tetap seimbang.'],
 hidung: ['Hidung', 'Hidung untuk mencium bau dan untuk bernapas.'],
 mulut: ['Mulut', 'Mulut untuk makan, minum, dan berbicara. Di dalamnya ada gigi dan lidah.'],
 leher: ['Leher', 'Leher menyangga kepala, jadi kepala bisa menengok ke kiri dan ke kanan.'],
 bahu: ['Bahu', 'Bahu menyambungkan lengan dengan badan, jadi lengan bisa diputar.'],
 tangan: ['Tangan', 'Tangan untuk memegang, menulis, dan bertepuk. Setiap tangan punya lima jari.'],
 perut: ['Perut', 'Di dalam perut ada lambung dan usus yang mengolah makanan.'],
 lutut: ['Lutut', 'Lutut membuat kaki bisa ditekuk saat kita berjalan, melompat, dan duduk.'],
 kaki: ['Kaki', 'Kaki untuk berdiri, berjalan, dan berlari. Setiap kaki punya lima jari.']
};
const ORGANS = {
 otak: ['Otak', 'Otak ada di dalam kepala. Otak membantu kita berpikir, mengingat, dan bergerak.'],
 paru: ['Paru-paru', 'Paru-paru ada dua. Saat kita menarik napas, paru-paru mengembang berisi udara.'],
 jantung: ['Jantung', 'Jantung memompa darah ke seluruh tubuh. Jantung berdetak terus, siang dan malam.'],
 lambung: ['Lambung', 'Lambung seperti kantong yang mencerna makanan yang kita telan.'],
 usus: ['Usus', 'Usus itu panjang dan berkelok-kelok. Usus menyerap sari makanan untuk tubuh.']
};
const limb = (d, w, c) => `<path d="${d}" stroke="${K}" stroke-width="${w + 8}" stroke-linecap="round" fill="none"/><path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`;
const zone = (id, name, shapes, cls = '') => `<g data-p="${id}" class="${cls}" tabindex="0" role="button" aria-label="${name}">${shapes.replace(/<(circle|ellipse|rect|path)/g, '<$1 class="hl"')}</g>`;

const FIG = `<svg viewBox="0 0 400 610" aria-label="Gambar anak. Sentuh bagian tubuhnya.">
<defs><style>.hl{fill:rgb(242 102 139/.22);stroke:#F2668B;stroke-width:4}</style></defs>
<!-- arms -->${limb('M142 252L102 372', 26, SK)}${limb('M258 252L298 372', 26, SK)}
<circle cx="98" cy="384" r="19" fill="${SK}" ${O}/><circle cx="302" cy="384" r="19" fill="${SK}" ${O}/>
<!-- legs -->
<rect x="146" y="430" width="38" height="132" rx="14" fill="${SK}" ${O}/><rect x="216" y="430" width="38" height="132" rx="14" fill="${SK}" ${O}/>
<path d="M154 506q11 6 22 0M224 506q11 6 22 0" stroke="${K}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".55"/>
<ellipse cx="158" cy="570" rx="38" ry="18" fill="#FF6B4A" ${O}/><ellipse cx="242" cy="570" rx="38" ry="18" fill="#FF6B4A" ${O}/>
<path d="M126 566h30M244 566h30" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
<!-- shorts + shirt -->
<path d="M128 380H272L280 454H208L200 420L192 454H120Z" fill="#FFC23D" ${O}/>
<g class="shirt"><path d="M140 236Q200 220 260 236L274 390Q200 402 126 390Z" fill="#3D7BF7" ${O}/>
${limb('M142 250L130 290', 30, '#3D7BF7')}${limb('M258 250L270 290', 30, '#3D7BF7')}
<path d="M140 236Q200 220 260 236L274 390Q200 402 126 390Z" fill="#3D7BF7"/><path d="M176 232q24 18 48 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
<circle cx="200" cy="350" r="3" fill="${K}" opacity=".5"/></g>
<!-- neck + head -->
<rect x="182" y="194" width="36" height="42" rx="8" fill="${SK}" ${O}/>
<circle cx="124" cy="136" r="17" fill="${SK}" ${O}/><circle cx="276" cy="136" r="17" fill="${SK}" ${O}/>
<circle cx="200" cy="128" r="76" fill="${SK}" ${O}/>
<g class="shirt"><path d="M124 122Q122 44 200 42Q280 44 278 124Q262 92 232 84Q214 104 178 96Q150 92 124 122Z" fill="#5B3A29" ${O}/></g>
<circle cx="172" cy="132" r="9" fill="${K}"/><circle cx="228" cy="132" r="9" fill="${K}"/><circle cx="175" cy="129" r="3" fill="#fff"/><circle cx="231" cy="129" r="3" fill="#fff"/>
<path d="M195 148q5 10 10 0" stroke="${K}" stroke-width="4" fill="none" stroke-linecap="round"/>
<path d="M180 170q20 22 40 0z" fill="#fff" ${O}/><path d="M188 178q12 8 24 0" fill="#F2668B" opacity=".7"/>
<circle cx="154" cy="160" r="10" fill="#F2668B" opacity=".35"/><circle cx="246" cy="160" r="10" fill="#F2668B" opacity=".35"/>
<!-- organs (inside mode) -->
<g class="organs">
 <path d="M148 104q-6-42 40-46q14-12 30 0q46 2 36 46q6 28-26 28h-56q-30 0-24-28z" fill="#F7A1B5" ${O}/><path d="M168 86q10 10 0 20M196 70q10 14 0 26q-8 10 4 22M228 84q-10 10 0 22" stroke="${K}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>
 <path d="M190 262q-44-6-46 46q0 28 16 30q30 0 30-30z" fill="#F48FA8" ${O}/><path d="M210 262q44-6 46 46q0 28-16 30q-30 0-30-30z" fill="#F48FA8" ${O}/>
 <path d="M216 306c-16-12-22-20-18-28 4-8 14-8 18 0 4-8 14-8 18 0 4 8-2 16-18 28z" fill="#E5484D" ${O}/>
 <path d="M206 338q40-8 44 14q2 22-34 20q-18 0-14-14q4-10-6-14z" fill="#F6A36B" ${O}/>
 <path d="M162 384q4-14 18-6t18 0 18 0 18 0 14 6q-2 14-16 8t-18 0-18 0-18 0-16-8" fill="#F4B183" ${O}/>
</g>
<!-- touch zones: big first, small last -->
${zone('perut', 'Perut', '<ellipse cx="200" cy="342" rx="54" ry="34"/>', 'outer')}
${zone('bahu', 'Bahu', '<circle cx="142" cy="250" r="24"/><circle cx="258" cy="250" r="24"/>', 'outer')}
${zone('tangan', 'Tangan', '<circle cx="98" cy="384" r="28"/><circle cx="302" cy="384" r="28"/>', 'outer')}
${zone('lutut', 'Lutut', '<circle cx="165" cy="504" r="22"/><circle cx="235" cy="504" r="22"/>', 'outer')}
${zone('kaki', 'Kaki', '<ellipse cx="158" cy="568" rx="46" ry="26"/><ellipse cx="242" cy="568" rx="46" ry="26"/>', 'outer')}
${zone('leher', 'Leher', '<rect x="176" y="200" width="48" height="34" rx="10"/>', 'outer')}
${zone('rambut', 'Rambut', '<path d="M124 122Q122 44 200 42Q280 44 278 124Q262 92 232 84Q214 104 178 96Q150 92 124 122Z"/>', 'outer')}
${zone('telinga', 'Telinga', '<circle cx="124" cy="136" r="22"/><circle cx="276" cy="136" r="22"/>', 'outer')}
${zone('mata', 'Mata', '<circle cx="172" cy="132" r="17"/><circle cx="228" cy="132" r="17"/>', 'outer')}
${zone('hidung', 'Hidung', '<circle cx="200" cy="151" r="13"/>', 'outer')}
${zone('mulut', 'Mulut', '<ellipse cx="200" cy="178" rx="28" ry="15"/>', 'outer')}
<g class="organ-zones">
${zone('otak', 'Otak', '<path d="M148 104q-6-42 40-46q14-12 30 0q46 2 36 46q6 28-26 28h-56q-30 0-24-28z"/>', 'inner')}
${zone('paru', 'Paru-paru', '<path d="M190 262q-44-6-46 46q0 28 16 30q30 0 30-30z"/><path d="M210 262q44-6 46 46q0 28-16 30q-30 0-30-30z"/>', 'inner')}
${zone('lambung', 'Lambung', '<path d="M206 338q40-8 44 14q2 22-34 20q-18 0-14-14q4-10-6-14z"/>', 'inner')}
${zone('usus', 'Usus', '<path d="M158 386q4-18 20-10t20 0 20 0 20 0 18 8q-2 18-20 10t-18 0-20 0-20 0-20-8z"/>', 'inner')}
${zone('jantung', 'Jantung', '<path d="M216 306c-16-12-22-20-18-28 4-8 14-8 18 0 4-8 14-8 18 0 4 8-2 16-18 28z"/>', 'inner')}
</g></svg>`;

let mode = 'luar', quiz = null, gen = 0;
const ALL = { ...PARTS, ...ORGANS };
function render(v) {
 v.innerHTML = head('Tubuhku', 'Sentuh bagian tubuh untuk mengenalnya') +
 `<div class="anat"><div class="figure" id="fig">${FIG}</div>
  <div class="info"><div class="seg" id="amode" role="group" aria-label="Pilih mode">${[['luar', 'Bagian luar'], ['dalam', 'Organ dalam'], ['tebak', 'Tebak']].map(([k, n]) => `<button data-m="${k}" aria-pressed="${k === mode}">${n}</button>`).join('')}</div>
  <div class="info-card" id="card" aria-live="polite"></div></div></div>`;
 $('#amode').onclick = e => { const b = e.target.closest('[data-m]'); if (!b) return; mode = b.dataset.m; $$('[data-m]', v).forEach(x => x.setAttribute('aria-pressed', x === b)); setMode() };
 const fig = $('#fig');
 const pick = el => { const g = el.closest('[data-p]'); if (g) tap(g.dataset.p, g) };
 fig.addEventListener('click', e => pick(e.target));
 fig.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('[data-p]')) { e.preventDefault(); pick(e.target) } });
 setMode();
}
function setMode() {
 const fig = $('#fig'), inside = mode === 'dalam';
 fig.classList.toggle('inside', inside);
 $$('.inner', fig).forEach(g => { g.style.display = inside ? '' : 'none' });
 $$('.outer', fig).forEach(g => { g.style.display = inside ? 'none' : '' });
 $$('[data-p]', fig).forEach(g => g.classList.remove('on'));
 quiz = null;
 if (mode === 'tebak') return nextQ();
 $('#card').innerHTML = `<h2>${inside ? 'Di dalam tubuh' : 'Ayo kenali tubuhmu'}</h2><p class="hint">${inside ? 'Bajunya jadi tembus pandang. Sentuh otak, paru-paru, jantung, lambung, atau usus.' : 'Sentuh rambut, mata, telinga, hidung, mulut, leher, bahu, tangan, perut, lutut, atau kaki.'}</p>`;
 say(inside ? 'Sekarang kita lihat ke dalam tubuh.' : 'Sentuh bagian tubuh untuk mengenalnya.');
}
function tap(id, g) {
 $$('[data-p]').forEach(x => x.classList.toggle('on', x === g));
 if (quiz) return answer(id, g);
 const [n, f] = ALL[id];
 $('#card').innerHTML = `<h2>${n}</h2><p>${f}</p><div><button class="btn soft sm" id="again">${ui('sound')}Dengarkan lagi</button></div>`;
 const speak = () => say(`${n}. ${f}`); speak(); $('#again').onclick = speak;
}
function nextQ() {
 if (!quiz) quiz = { list: shuffle(Object.keys(PARTS)).slice(0, 5), i: 0, ok: [] };
 const tok = ++gen;
 $$('[data-p]').forEach(x => x.classList.remove('on'));
 if (quiz.i >= quiz.list.length) {
  const n = quiz.ok.filter(Boolean).length;
  $('#card').innerHTML = `<h2>Selesai!</h2><p>Kamu benar ${n} dari ${quiz.list.length}.</p>${score()}<div><button class="btn" id="re">${ui('reset')}Main lagi</button></div>`;
  if (n >= 4) confetti(); say(`Selesai! Kamu benar ${n} dari ${quiz.list.length}.`);
  $('#re').onclick = () => { quiz = null; nextQ() }; return;
 }
 const id = quiz.list[quiz.i], n = PARTS[id][0];
 $('#card').innerHTML = `<p class="quiz-q">Sentuh <b>${n.toLowerCase()}</b>!</p>${score()}<p class="hint" id="qh">Soal ${quiz.i + 1} dari ${quiz.list.length}</p><div><button class="btn soft sm" id="again">${ui('sound')}Dengar lagi</button></div>`;
 const ask = () => say(`Sentuh ${n.toLowerCase()}!`); setTimeout(() => { if (tok === gen) ask() }, 200); $('#again').onclick = ask;
 quiz.tries = 0;
}
const score = () => `<div class="score">${quiz.list.map((_, i) => `<i class="${quiz.ok[i] ? 'ok' : ''}"></i>`).join('')}</div>`;
function answer(id, g) {
 const want = quiz.list[quiz.i];
 if (id === want) { quiz.ok[quiz.i] = quiz.tries === 0; quiz.i++; say(`Betul! Itu ${PARTS[id][0].toLowerCase()}.`); const tok = gen; setTimeout(() => { if (tok === gen && quiz) nextQ() }, 1300) }
 else { quiz.tries++; const h = $('#qh'); if (h) h.textContent = `Itu ${ALL[id][0].toLowerCase()}. Coba lagi, ya.`; say(`Itu ${ALL[id][0].toLowerCase()}. Coba lagi.`); g.classList.remove('on') }
}
route('anatomi', { render(v) { gen++; render(v) }, leave() { gen++; quiz = null } });
})();
