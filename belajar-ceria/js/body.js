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
 otak: ['Otak', 'Otak ada di dalam kepala dan punya dua belahan, kiri dan kanan. Otak membantu kita berpikir, mengingat, dan bergerak.'],
 paru: ['Paru-paru', 'Paru-paru ada dua, kanan dan kiri. Saat kita menarik napas, udara masuk lewat tenggorokan dan paru-paru mengembang.'],
 jantung: ['Jantung', 'Jantung sebesar kepalan tanganmu, letaknya agak ke kiri. Jantung memompa darah ke seluruh tubuh, siang dan malam.'],
 hati: ['Hati', 'Hati ada di perut sebelah kanan, di bawah paru-paru. Hati membersihkan darah dan menyimpan tenaga dari makanan.'],
 lambung: ['Lambung', 'Lambung bentuknya seperti huruf J. Lambung mengaduk dan mencerna makanan yang kita telan.'],
 usushalus: ['Usus halus', 'Usus halus sangat panjang dan berkelok-kelok. Di sini sari makanan diserap masuk ke darah.'],
 ususbesar: ['Usus besar', 'Usus besar mengelilingi usus halus seperti bingkai. Usus besar menyerap air dari sisa makanan.']
};
const limb = (d, w, c) => `<path d="${d}" stroke="${K}" stroke-width="${w + 8}" stroke-linecap="round" fill="none"/><path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`;
const zone = (id, name, shapes, cls = '') => `<g data-p="${id}" class="${cls}" tabindex="0" role="button" aria-label="${name}">${shapes.replace(/<(circle|ellipse|rect|path)/g, '<$1 class="hl"')}</g>`;

/* organ shapes (front view, the child's right is on the viewer's left) */
const ORG = {
 brain: 'M200 56C176 46 142 56 138 86C136 106 152 116 172 114L200 112L228 114C248 116 264 106 262 86C258 56 224 46 200 56Z',
 lungR: 'M188 258C170 246 142 256 136 292C130 330 132 358 144 368C158 376 176 370 190 360C194 330 194 286 188 258Z',
 lungL: 'M212 258C230 246 258 256 264 292C270 330 268 358 256 368C246 374 232 372 222 364C230 352 226 338 214 334C212 312 214 284 212 258Z',
 heart: 'M192 318C188 302 202 294 214 300C224 290 242 296 240 314C242 334 236 350 240 362C226 358 206 350 198 338C192 332 192 324 192 318Z',
 liver: 'M134 376C162 364 214 366 242 376C236 390 218 398 198 402C172 408 148 406 136 398C130 390 130 382 134 376Z',
 stomach: 'M222 372C238 364 264 368 268 388C272 412 254 430 230 430C216 430 206 422 208 412C210 404 220 404 228 408C240 412 250 404 248 390C246 380 234 376 222 378Z',
 colon: 'M168 472C150 472 146 462 146 450V424Q146 414 158 414H244Q256 414 256 424V458Q256 470 244 472Q228 474 214 470',
 small: 'M174 427H226Q233 427 233 432Q233 437 226 437H176Q169 437 169 442Q169 447 176 447H226Q233 447 233 452Q233 457 226 457H178Q170 457 170 462'
};
const tube = (d, w, c) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="${w + 6}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const ln = (d, w = 2.5, o = .55) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="${w}" stroke-linecap="round" opacity="${o}"/>`;
const TORSO = 'M126 232Q200 214 274 232L288 470Q200 484 112 470Z';

const FIG = `<svg viewBox="0 0 400 670" aria-label="Gambar anak. Sentuh bagian tubuhnya.">
<defs><style>.hl{fill:rgb(242 102 139/.22);stroke:#F2668B;stroke-width:4}</style></defs>
<!-- arms -->${limb('M136 250L94 404', 26, SK)}${limb('M264 250L306 404', 26, SK)}
<circle cx="92" cy="420" r="19" fill="${SK}" ${O}/><circle cx="308" cy="420" r="19" fill="${SK}" ${O}/>
<!-- legs -->
<rect x="140" y="520" width="38" height="110" rx="14" fill="${SK}" ${O}/><rect x="222" y="520" width="38" height="110" rx="14" fill="${SK}" ${O}/>
<path d="M148 578q11 6 22 0M230 578q11 6 22 0" stroke="${K}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".55"/>
<ellipse cx="152" cy="638" rx="38" ry="18" fill="#FF6B4A" ${O}/><ellipse cx="248" cy="638" rx="38" ry="18" fill="#FF6B4A" ${O}/>
<path d="M120 634h30M250 634h30" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
<!-- shorts -->
<g class="shirt"><path d="M114 462H286L294 540H214L200 500L186 540H106Z" fill="#FFC23D" ${O}/></g>
<!-- body cavity, only seen inside -->
<path class="cavity" d="${TORSO}" fill="#FBE1D3" ${O}/>
<!-- shirt -->
<g class="shirt"><path d="${TORSO}" fill="#3D7BF7" ${O}/>
${limb('M138 250L126 292', 30, '#3D7BF7')}${limb('M262 250L274 292', 30, '#3D7BF7')}
<path d="${TORSO}" fill="#3D7BF7"/><path d="M176 230q24 18 48 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
<circle cx="200" cy="410" r="3" fill="${K}" opacity=".5"/></g>
<!-- neck + head -->
<rect x="182" y="194" width="36" height="42" rx="8" fill="${SK}" ${O}/>
<circle cx="124" cy="136" r="17" fill="${SK}" ${O}/><circle cx="276" cy="136" r="17" fill="${SK}" ${O}/>
<circle cx="200" cy="128" r="76" fill="${SK}" ${O}/>
<g class="shirt"><path d="M124 122Q122 44 200 42Q280 44 278 124Q262 92 232 84Q214 104 178 96Q150 92 124 122Z" fill="#5B3A29" ${O}/></g>
<circle cx="172" cy="136" r="9" fill="${K}"/><circle cx="228" cy="136" r="9" fill="${K}"/><circle cx="175" cy="133" r="3" fill="#fff"/><circle cx="231" cy="133" r="3" fill="#fff"/>
<path d="M195 152q5 10 10 0" stroke="${K}" stroke-width="4" fill="none" stroke-linecap="round"/>
<path d="M180 172q20 22 40 0z" fill="#fff" ${O}/><path d="M188 180q12 8 24 0" fill="#F2668B" opacity=".7"/>
<circle cx="154" cy="162" r="10" fill="#F2668B" opacity=".35"/><circle cx="246" cy="162" r="10" fill="#F2668B" opacity=".35"/>
<!-- organs (inside mode) -->
<g class="organs">
 <!-- brain: two hemispheres, folds (gyri) -->
 <path d="${ORG.brain}" fill="#F4AFC0" ${O}/>
 ${ln('M200 57V112', 3, .8)}
 ${ln('M150 92q8-12 18-4t16-8M146 76q12-14 24-10M158 104q8-8 18-2t20-6M176 66q8 10 0 18t6 14M188 62q-6 12 4 18')}
 ${ln('M250 92q-8-12-18-4t-16-8M254 76q-12-14-24-10M242 104q-8-8-18-2t-20-6M224 66q-8 10 0 18t-6 14M212 62q6 12-4 18')}
 <!-- windpipe with rings, bronchi, food pipe -->
 ${tube('M204 262L222 376', 4, '#F2B8A2')}
 ${tube('M200 196V262M200 262L180 284M200 262L220 284', 9, '#E9EEF2')}
 ${ln('M195 206h10M195 216h10M195 226h10M195 236h10M195 246h10', 2, .55)}
 <!-- lungs: right has 3 lobes, left has 2 lobes and a notch for the heart -->
 <path d="${ORG.lungR}" fill="#F29CA5" ${O}/><path d="${ORG.lungL}" fill="#F29CA5" ${O}/>
 ${ln('M138 316Q160 312 178 318M186 290Q164 326 146 364')}${ln('M216 300Q240 326 256 362')}
 ${ln('M182 284L168 300M182 284L174 312M218 284L232 300M218 284L228 314', 2, .4)}
 <!-- heart: tilted to the left, with big blood vessels -->
 <rect x="188" y="276" width="10" height="34" rx="4" fill="#5B7FC7" ${O.replace('4', '3')}/>
 ${tube('M206 302C204 282 214 274 224 276C234 278 238 288 236 304', 8, '#D9473F')}
 <path d="${ORG.heart}" fill="#D9473F" ${O}/>
 ${tube('M214 304C220 292 230 290 240 292', 6, '#5B7FC7')}
 ${ln('M214 306Q216 332 232 356', 3, .6)}${ln('M200 330Q212 340 220 336', 2.5, .45)}
 <!-- liver + gallbladder -->
 <path d="${ORG.liver}" fill="#A9493B" ${O}/>${ln('M196 370Q194 386 198 402', 2.5, .5)}
 <ellipse cx="176" cy="404" rx="6" ry="8" fill="#6FA95A" stroke="${K}" stroke-width="3"/>
 <!-- stomach (J shape) -->
 <path d="${ORG.stomach}" fill="#F3A57A" ${O}/>${ln('M236 382Q258 392 252 414', 2.5, .4)}
 <!-- large intestine frame with pouches -->
 ${tube(ORG.colon, 14, '#E09A63')}
 <path d="${ORG.colon}" fill="none" stroke="${K}" stroke-width="14" stroke-dasharray="1.6 9" opacity=".45"/>
 ${tube('M146 466Q140 476 146 482', 4, '#E09A63')}
 <!-- small intestine coils -->
 ${tube(ORG.small, 5, '#F7BFA7')}
</g>
<!-- touch zones: big first, small last -->
${zone('perut', 'Perut', '<ellipse cx="200" cy="410" rx="60" ry="40"/>', 'outer')}
${zone('bahu', 'Bahu', '<circle cx="138" cy="248" r="24"/><circle cx="262" cy="248" r="24"/>', 'outer')}
${zone('tangan', 'Tangan', '<circle cx="92" cy="420" r="28"/><circle cx="308" cy="420" r="28"/>', 'outer')}
${zone('lutut', 'Lutut', '<circle cx="159" cy="576" r="22"/><circle cx="241" cy="576" r="22"/>', 'outer')}
${zone('kaki', 'Kaki', '<ellipse cx="152" cy="636" rx="46" ry="26"/><ellipse cx="248" cy="636" rx="46" ry="26"/>', 'outer')}
${zone('leher', 'Leher', '<rect x="176" y="198" width="48" height="34" rx="10"/>', 'outer')}
${zone('rambut', 'Rambut', '<path d="M124 122Q122 44 200 42Q280 44 278 124Q262 92 232 84Q214 104 178 96Q150 92 124 122Z"/>', 'outer')}
${zone('telinga', 'Telinga', '<circle cx="124" cy="136" r="22"/><circle cx="276" cy="136" r="22"/>', 'outer')}
${zone('mata', 'Mata', '<circle cx="172" cy="136" r="17"/><circle cx="228" cy="136" r="17"/>', 'outer')}
${zone('hidung', 'Hidung', '<circle cx="200" cy="155" r="13"/>', 'outer')}
${zone('mulut', 'Mulut', '<ellipse cx="200" cy="180" rx="28" ry="15"/>', 'outer')}
<g class="organ-zones">
${zone('ususbesar', 'Usus besar', `<path d="${ORG.colon}" style="fill:none;stroke-width:22;stroke:rgb(242 102 139/.55)"/>`, 'inner')}
${zone('usushalus', 'Usus halus', '<rect x="162" y="424" width="78" height="42" rx="10"/>', 'inner')}
${zone('otak', 'Otak', `<path d="${ORG.brain}"/>`, 'inner')}
${zone('paru', 'Paru-paru', `<path d="${ORG.lungR}"/><path d="${ORG.lungL}"/>`, 'inner')}
${zone('hati', 'Hati', `<path d="${ORG.liver}"/>`, 'inner')}
${zone('lambung', 'Lambung', `<path d="${ORG.stomach}"/>`, 'inner')}
${zone('jantung', 'Jantung', `<path d="${ORG.heart}"/>`, 'inner')}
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
 $('#card').innerHTML = `<h2>${inside ? 'Di dalam tubuh' : 'Ayo kenali tubuhmu'}</h2><p class="hint">${inside ? 'Bajunya jadi tembus pandang. Sentuh otak, paru-paru, jantung, hati, lambung, usus halus, atau usus besar.' : 'Sentuh rambut, mata, telinga, hidung, mulut, leher, bahu, tangan, perut, lutut, atau kaki.'}</p>`;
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
