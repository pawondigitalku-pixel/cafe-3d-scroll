/* Belajar Ceria: shared line-art library (100x100 icons) */
'use strict';
window.BC = window.BC || {};
(() => {
const star = (cx, cy, R, r) => { let p = ''; for (let i = 0; i < 10; i++) { const a = Math.PI / 5 * i - Math.PI / 2, q = i % 2 ? r : R; p += (i ? 'L' : 'M') + (cx + q * Math.cos(a)).toFixed(1) + ' ' + (cy + q * Math.sin(a)).toFixed(1) } return p + 'Z' };
const N = 'fill="none"';
const ICONS = {
 apel:`<path d="M50 28C30 14 10 30 14 55C18 80 36 92 50 86C64 92 82 80 86 55C90 30 70 14 50 28Z"/><path d="M50 28Q52 14 58 8" ${N}/><path d="M53 18Q68 6 78 14Q66 24 53 18Z"/>`,
 bintang:`<path d="${star(50,52,44,19)}"/>`,
 ikan:`<path d="M12 50Q44 16 76 50Q44 84 12 50Z"/><path d="M74 50L95 30L95 70Z"/><circle cx="30" cy="46" r="4" class="k"/>`,
 bola:`<circle cx="50" cy="50" r="38"/><path d="M12 50Q50 32 88 50M50 12Q32 50 50 88" ${N}/>`,
 bunga:`<path d="M50 60V96M50 82Q66 70 74 78Q64 90 50 86"/>`+[0,72,144,216,288].map(a=>`<circle cx="${(50+20*Math.sin(a*Math.PI/180)).toFixed(1)}" cy="${(36-20*Math.cos(a*Math.PI/180)).toFixed(1)}" r="13"/>`).join('')+'<circle cx="50" cy="36" r="10"/>',
 rumah:'<path d="M16 50L50 18L84 50Z"/><rect x="24" y="50" width="52" height="42"/><rect x="43" y="66" width="14" height="26"/>',
 matahari:[0,45,90,135,180,225,270,315].map(a=>{const r=a*Math.PI/180;return`<path d="M${(50+31*Math.cos(r)).toFixed(1)} ${(50+31*Math.sin(r)).toFixed(1)}L${(50+45*Math.cos(r)).toFixed(1)} ${(50+45*Math.sin(r)).toFixed(1)}"/>`}).join('')+'<circle cx="50" cy="50" r="22"/>',
 hati:'<path d="M50 86C20 63 8 46 14 31C20 16 42 15 50 31C58 15 80 16 86 31C92 46 80 63 50 86Z"/>',
 mobil:'<path d="M10 66V52L22 50L32 32H66L78 50L90 54V66Z"/><path d="M36 37H48V50H28ZM54 37H64L72 50H54Z"/><circle cx="30" cy="68" r="10"/><circle cx="72" cy="68" r="10"/>',
 kucing:`<path d="M22 42L24 12L44 28Q50 26 56 28L76 12L78 42Q84 84 50 86Q16 84 22 42Z"/><circle cx="38" cy="52" r="4" class="k"/><circle cx="62" cy="52" r="4" class="k"/><path d="M45 62L50 66L55 62M50 66V72M32 64H10M32 70L12 78M68 64H90M68 70L88 78" ${N}/>`,
 burung:`<path d="M18 62Q20 36 48 36Q58 20 72 26Q80 30 80 40L94 44L80 49Q78 76 50 80Q24 80 18 62Z"/><path d="M32 58Q46 50 58 62Q46 72 32 58Z"/><circle cx="70" cy="37" r="3" class="k"/><path d="M44 80V92M56 80V92" ${N}/>`,
 kupu:`<path d="M50 44Q30 12 14 24Q6 44 48 52ZM50 44Q70 12 86 24Q94 44 52 52ZM48 54Q18 60 24 80Q38 88 50 62ZM52 54Q82 60 76 80Q62 88 50 62Z"/><path d="M50 30V82" stroke-width="6"/><path d="M50 30Q44 16 36 14M50 30Q56 16 64 14" ${N}/>`,
 siput:`<path d="M8 82H84Q94 82 92 70L88 56L82 72H64Z"/><circle cx="46" cy="56" r="26"/><path d="M46 56m-15 0a15 15 0 1 1 15 15a8 8 0 1 1 8-8" ${N}/><path d="M88 58L82 40M90 58L96 42" ${N}/>`,
 kura:`<path d="M80 56Q96 52 96 62Q94 70 82 66Z"/><path d="M26 62L22 80H36L38 62ZM62 62L64 80H78L74 62Z"/><path d="M14 66Q18 28 50 28Q82 28 86 66Z"/><path d="M36 32L42 66M64 32L58 66M20 50H80" ${N}/>`,
 pisang:`<path d="M20 28Q14 78 62 86Q86 86 92 74Q60 76 42 56Q28 40 32 24Z"/><path d="M32 24L28 12L38 16Z"/>`,
 jeruk:`<circle cx="50" cy="56" r="34"/><path d="M50 22Q52 14 58 10" ${N}/><path d="M53 22Q66 8 78 16Q66 28 53 22Z"/><circle cx="40" cy="48" r="2" class="k"/><circle cx="60" cy="62" r="2" class="k"/><circle cx="46" cy="72" r="2" class="k"/>`,
 wortel:`<path d="M50 36Q42 14 30 10M52 36Q56 12 70 6M54 38Q72 22 86 24" ${N}/><path d="M28 34L76 40L40 94Z"/><path d="M38 52L52 54M42 66L56 64M44 80L52 80" ${N}/>`,
 ceri:`<path d="M32 56Q40 28 62 14M68 60Q66 32 62 14" ${N}/><path d="M62 14Q80 4 90 16Q76 24 62 14Z"/><circle cx="32" cy="70" r="16"/><circle cx="68" cy="74" r="16"/>`,
 anggur:`<path d="M50 24V10M50 18Q64 6 76 12Q66 22 52 18" ${N}/>`+[[40,32],[60,32],[30,48],[50,48],[70,48],[40,64],[60,64],[50,80]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="11"/>`).join(''),
 bus:'<rect x="8" y="20" width="84" height="56" rx="10"/><path d="M14 28H32V48H14ZM38 28H58V48H38ZM64 28H86V48H64Z"/><path d="M8 56H92"/><circle cx="28" cy="78" r="9"/><circle cx="72" cy="78" r="9"/>',
 perahu:'<path d="M50 60V10L82 54H50"/><path d="M46 20L20 54H46Z"/><path d="M6 60H94L80 84H20Z"/>',
 pesawat:'<path d="M40 44L56 12H66L58 44ZM40 56L56 88H66L58 56ZM14 44L8 26H18L26 44Z"/><path d="M6 50Q6 42 16 42H72Q94 42 96 50Q94 58 72 58H16Q6 58 6 50Z"/>',
 sepeda:`<circle cx="24" cy="66" r="18"/><circle cx="76" cy="66" r="18"/><path d="M24 66L40 38H70L76 66M40 38L52 66L70 38M52 66H24M34 30H46M70 38L66 26H78" ${N}/>`,
 roket:'<path d="M30 50L14 72L32 66ZM70 50L86 72L68 66Z"/><path d="M38 62L42 86L50 76L58 86L62 62Z"/><path d="M50 6Q74 26 70 64H30Q26 26 50 6Z"/><circle cx="50" cy="38" r="9"/>',
 pohon:'<rect x="42" y="58" width="16" height="36"/><path d="M50 6Q82 10 84 38Q88 64 58 64H42Q12 64 16 38Q18 10 50 6Z"/>',
 awan:'<path d="M22 76Q4 76 6 60Q8 44 26 46Q28 24 50 24Q70 24 74 42Q94 40 94 58Q94 76 76 76Z"/>',
 bulan:'<path d="M64 8Q30 18 30 50Q30 82 64 92Q30 100 14 72Q0 40 26 18Q42 6 64 8Z"/>',
 balon:`<path d="M50 80Q42 88 52 96" ${N}/><path d="M45 72L55 72L50 80Z"/><path d="M50 8Q80 8 80 40Q80 66 50 74Q20 66 20 40Q20 8 50 8Z"/>`,
 payung:`<path d="M50 48V84Q50 94 41 94Q32 94 32 86" ${N}/><path d="M8 50Q12 12 50 10Q88 12 92 50Q81 42 71 50Q61 42 50 50Q39 42 29 50Q19 42 8 50Z"/>`,
 cangkir:`<path d="M70 38Q92 38 90 54Q88 68 70 66" ${N} stroke-width="6"/><path d="M16 28H72V64Q72 86 44 86Q16 86 16 64Z"/><path d="M32 8Q26 16 34 22M48 6Q42 14 50 20" ${N}/>`,
 /* app-only art (not used as worksheet theme words) */
 robot:`<path d="M50 30V16" ${N}/><circle cx="50" cy="12" r="6"/><rect x="12" y="44" width="10" height="18" rx="4"/><rect x="78" y="44" width="10" height="18" rx="4"/><rect x="32" y="72" width="12" height="16" rx="4"/><rect x="56" y="72" width="12" height="16" rx="4"/><rect x="20" y="28" width="60" height="48" rx="14"/><rect x="30" y="38" width="40" height="22" rx="8"/><circle cx="41" cy="49" r="4" class="k"/><circle cx="59" cy="49" r="4" class="k"/><path d="M42 67H58" ${N}/>`,
 batu:`<path d="M10 82Q8 58 28 48Q38 26 62 32Q88 36 90 62Q94 82 80 84Z"/><path d="M40 54Q48 48 58 52M64 66Q70 62 76 66" ${N}/>`,
 semak:`<path d="M8 84Q4 64 22 62Q20 42 40 44Q46 26 64 34Q82 34 80 54Q96 58 92 84Z"/><path d="M34 70Q40 64 46 70M58 58Q64 52 70 58" ${N}/>`
};
const NM={ikan:['ikan','fish'],kucing:['kucing','cat'],burung:['burung','bird'],kupu:['kupu-kupu','butterfly'],siput:['siput','snail'],kura:['kura-kura','turtle'],apel:['apel','apple'],pisang:['pisang','banana'],jeruk:['jeruk','orange'],wortel:['wortel','carrot'],ceri:['ceri','cherry'],anggur:['anggur','grapes'],mobil:['mobil','car'],bus:['bus','bus'],perahu:['perahu','boat'],pesawat:['pesawat','plane'],sepeda:['sepeda','bike'],roket:['roket','rocket'],matahari:['matahari','sun'],bintang:['bintang','star'],bunga:['bunga','flower'],pohon:['pohon','tree'],awan:['awan','cloud'],bulan:['bulan','moon'],rumah:['rumah','house'],bola:['bola','ball'],hati:['hati','heart'],balon:['balon','balloon'],payung:['payung','umbrella'],cangkir:['cangkir','cup']};
const ASYM=['ikan','burung','siput','kura','pisang','wortel','ceri','mobil','perahu','pesawat','sepeda','bulan','payung','cangkir','apel','kupu'];
const INK='#2b2b2b';
/* icon(key, x, y, size, shadow, fill, flip, strokeWidthOverride) */
function icon(k,x,y,s,shadow,fill,flip,sw){const f=shadow?INK:(fill||'#fff');const tf=flip?`translate(${(x+s).toFixed(1)} ${y.toFixed(1)}) scale(${-s/100} ${s/100})`:`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s/100})`;
 return`<g transform="${tf}" fill="${f}" stroke="${INK}" stroke-width="${(sw||Math.min(9,320/s)).toFixed(2)}" stroke-linejoin="round" stroke-linecap="round">${ICONS[k].replace(/class="k"/g,`fill="${shadow?'#fff':INK}"`)}</g>`}
const PAST=['#ffd166','#ff8fab','#8ecae6','#95d5b2','#cdb4db','#ffb703','#a0c4ff','#f4a261'];
/* default illustration colours: one fill per shape, in drawing order (shapes with their own fill are skipped) */
const DEFC={kucing:['#ffb15c'],burung:['#6cc3ff','#3d8bf7'],ikan:['#ff9f43','#ff9f43'],kupu:['#c18cff','#5a4a8a'],siput:['#c9e47a','#f4a261'],kura:['#9bd77f','#9bd77f','#4caf7a'],
 apel:['#ff5a5f','#5fbf6a'],pisang:['#ffd84d','#a0703c'],jeruk:['#ff9f1c','#5fbf6a'],wortel:['#ff8a3d'],ceri:['#5fbf6a','#e63946','#e63946'],anggur:['#9b6bd8'],
 mobil:['#ff5a5f','#cfeaff','#4a4f63','#4a4f63'],bus:['#ffc23d','#cfeaff','#ffc23d','#4a4f63','#4a4f63'],perahu:['#ffffff','#ffe08a','#ff7a59'],pesawat:['#9ec9ff','#ffffff'],sepeda:['#ffffff','#ffffff'],roket:['#ff5a5f','#ffc23d','#f1f4ff','#8ecae6'],
 pohon:['#a0703c','#5fbf6a'],awan:['#ffffff'],bulan:['#ffe08a'],matahari:['#ffc23d'],bintang:['#ffd84d'],bunga:['#5fbf6a','#ff8fab','#ff8fab','#ff8fab','#ff8fab','#ff8fab','#ffd166'],
 rumah:['#ff7a59','#ffe2b8','#a0703c'],bola:['#ff5a5f'],hati:['#ff6b81'],balon:['#ff5a5f','#ff5a5f'],payung:['#8d5be8'],cangkir:['#ffffff'],
 robot:['#ff6b4a','#9fb3c8','#9fb3c8','#9fb3c8','#9fb3c8','#cfd9e6','#f4f8fd'],batu:['#b8b2a7'],semak:['#6cc070']};
/* coloured icon: each shape gets its own fill */
function iconC(k,x,y,s,fills,flip,sw){const fl=fills||DEFC[k]||['#fff'];let i=0;
 const body=ICONS[k].replace(/<(path|circle|rect|ellipse)\b([^>]*?)\/>/g,(m,t,a)=>/fill=|class="k"/.test(a)?m:`<${t}${a} fill="${fl[Math.min(i++,fl.length-1)]}"/>`).replace(/class="k"/g,`fill="${INK}"`);
 const tf=flip?`translate(${(x+s).toFixed(1)} ${y.toFixed(1)}) scale(${-s/100} ${s/100})`:`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s/100})`;
 return`<g transform="${tf}" stroke="${INK}" stroke-width="${(sw||Math.min(9,320/s)).toFixed(2)}" stroke-linejoin="round" stroke-linecap="round">${body}</g>`}
Object.assign(BC,{star,ICONS,NM,ASYM,icon,iconC,DEFC,PAST,INK});
})();
