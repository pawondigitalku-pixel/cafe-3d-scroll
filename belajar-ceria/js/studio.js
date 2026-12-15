/* Belajar Ceria: worksheet studio + AI assistant */
'use strict';
(() => {
const { $, $$, esc, cap, ui, route, icon } = BC;
const S = BC.ws, P = S.P, { COLORS, CNAME, MOTIF, AGES, THEMES, TYPES, ORDER, BASEW, ABC } = S;

/* worksheet previews use Baloo 2: register it once from the embedded copy */
if (BC.FONT_B64) { const st = document.createElement('style'); st.textContent = `@font-face{font-family:'Baloo 2';font-weight:400 800;src:url(data:font/woff2;base64,${BC.FONT_B64}) format('woff2')}`; document.head.append(st) }

const total = () => ORDER.reduce((s, k) => s + (P.counts[k] || 0), 0);
const clampCounts = () => ORDER.forEach(k => P.counts[k] = Math.max(0, Math.min(60, Math.round(P.counts[k] || 0))));
let book = null, pdfBlob = null, busy = false, tmr = 0, V = null;
const NUMS = [[0, 'Sesuai usia'], [5, '1–5'], [10, '1–10'], [20, '1–20']];

/* ---------- layout ---------- */
function render(v) {
 V = v;
 v.innerHTML = `<div class="studio-head"><div><h1>Studio Worksheet</h1><p>Susun buku latihan PDF siap cetak, atau satu lembar untuk Figma dan Canva.</p></div>
  <div class="seg" id="mode" role="group" aria-label="Jenis hasil"><button data-v="paket">Buku PDF</button><button data-v="satu">Satu lembar</button></div></div>
 <div class="studio"><div class="studio-col">
  <section class="agent" aria-label="Asisten worksheet">
   <div class="agent-h"><span class="av">${ui('spark')}</span><div><h3>Asisten worksheet</h3><p>Ceritakan buku yang kamu mau</p></div><span class="pill" id="aiPill">Memeriksa…</span></div>
   <div class="log" id="log" aria-live="polite"></div>
   <div class="sugg" id="sugg">${['Buku 40 halaman tema hewan untuk anak 4 tahun', 'Fokus huruf B, D, P untuk usia 5', 'Buat versi hemat tinta', 'Tambah labirin dan berhitung', 'Buatkan PDF sekarang'].map(s => `<button>${s}</button>`).join('')}</div>
   <form class="ask" id="askF"><textarea id="askT" rows="1" placeholder="Contoh: buku 60 halaman tema buah, banyak berhitung, bahasa Inggris" aria-label="Tulis permintaan untuk asisten"></textarea><button class="icon-btn" id="askB" aria-label="Kirim">${ui('send')}</button></form>
  </section>
  <section class="card"><h3><span class="n">1</span>Anak &amp; tema</h3><div class="stack">
   <div><span class="lbl">Usia</span><div class="seg" id="age"></div></div>
   <div><span class="lbl">Tema gambar</span><div class="chips" id="theme"></div></div>
   <label class="field">Huruf yang dilatih <small>Kosongkan untuk A–Z. Contoh: B D P</small><input type="text" id="fLet" maxlength="40" autocomplete="off"></label>
   <div><span class="lbl">Angka yang dilatih</span><div class="seg" id="numMax"></div></div>
  </div></section>
  <section class="card" id="stIsi"><h3><span class="n">2</span>Isi buku <small id="tot"></small></h3>
   <div class="counts" id="counts"></div>
   <div style="margin-top:12px"><span class="lbl">Isi cepat</span><div class="seg" id="preset"><button data-v="30">30 hal.</button><button data-v="60">60 hal.</button><button data-v="100">100 hal.</button></div></div>
  </section>
  <section class="card"><h3><span class="n" id="n3">3</span>Tampilan</h3><div class="stack">
   <div><span class="lbl">Bahasa</span><div class="seg" id="lang"><button data-v="id">Indonesia</button><button data-v="en">English</button></div></div>
   <div><span class="lbl">Warna halaman</span><div class="swatches" id="color"></div></div>
   <div><span class="lbl">Motif latar</span><div class="seg" id="motif"></div></div>
   <label class="check"><input type="checkbox" id="fName"> Baris nama &amp; tanggal di tiap halaman</label>
  </div></section>
  <section class="card" id="stCover"><h3><span class="n">4</span>Cover &amp; toko</h3><div class="stack">
   <label class="field">Judul cover<input type="text" id="fTitle" maxlength="40"></label>
   <label class="field">Nama penerbit atau toko <small>Opsional. Tampil di cover dan kaki halaman.</small><input type="text" id="fShop" maxlength="40"></label>
   <div><span class="lbl">Gaya cover</span><div class="seg" id="cstyle"><button data-v="ceria">Ceria</button><button data-v="pastel">Pastel</button><button data-v="garis">Bisa diwarnai</button></div></div>
   <label class="field">Gambar cover sendiri <small>Opsional. JPG, PNG, atau WebP.</small><input type="file" id="fImg" accept="image/png,image/jpeg,image/webp"></label>
   <button class="btn ghost sm" id="bImgX" hidden>${ui('trash')}Hapus gambar cover</button>
   <label class="check"><input type="checkbox" id="fKey"> Sertakan kunci jawaban</label>
  </div></section>
 </div>
 <div>
  <div id="outPaket">
   <div class="outbar"><div class="sum" id="sum"></div>
    <button class="btn ghost sm" id="bReseed">${ui('reset')}Acak isi</button>
    <button class="btn" id="bBuild">${ui('sheet')}Buat PDF</button><button class="btn teal" id="bSave" hidden>${ui('save')}Simpan PDF</button>
    <div class="progress" id="prog" hidden><div></div></div><p class="msg" id="pmsg" role="status" style="flex-basis:100%"></p></div>
   <div class="thumbs" id="grid"></div>
  </div>
  <div id="outSatu" hidden>
   <div class="card" style="margin-bottom:14px"><div class="stack">
    <div class="chips" id="stype"></div>
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
     <div class="vari"><button class="icon-btn" id="vPrev" aria-label="Variasi sebelumnya">${ui('back')}</button><b id="vLab"></b><button class="icon-btn" id="vNext" aria-label="Variasi berikutnya">${ui('next')}</button></div>
     <div class="exp"><button class="btn sm" id="bFigma">Salin ke Figma</button><button class="btn sm" id="bCanva">Salin ke Canva</button><button class="btn ghost sm" id="bPng">${ui('save')}PNG</button><button class="btn ghost sm" id="bSvg">${ui('save')}SVG</button></div>
    </div><p class="msg" id="smsg" role="status"></p></div></div>
   <div class="paper" id="paper"></div>
  </div>
 </div></div>`;
 wire(); renderControls(); refresh(true); initAgent();
}

function renderControls() {
 $$('#mode button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === P.mode));
 $('#age').innerHTML = AGES.map((a, i) => `<button data-v="${i}" aria-pressed="${i === P.age}">${a[0]}</button>`).join('');
 $('#theme').innerHTML = Object.entries(THEMES).map(([k, t]) => `<button class="chip" data-v="${k}" aria-pressed="${k === P.theme}"><svg viewBox="0 0 100 100" aria-hidden="true">${icon(k === 'campur' ? 'bintang' : t.ic[0], 8, 8, 84, false, '#fff')}</svg>${t.n[0]}</button>`).join('');
 if (document.activeElement !== $('#fLet')) $('#fLet').value = P.letters || '';
 $('#numMax').innerHTML = NUMS.map(([n, l]) => `<button data-v="${n}" aria-pressed="${(P.numMax || 0) === n}">${l}</button>`).join('');
 $('#tot').textContent = `${total()} halaman latihan`;
 $('#counts').innerHTML = ORDER.map(k => `<div class="crow"><b>${TYPES[k].n[0]}</b><span class="stepper"><button data-k="${k}" data-d="-1" aria-label="Kurangi ${TYPES[k].n[0]}">−</button><output>${P.counts[k] || 0}</output><button data-k="${k}" data-d="1" aria-label="Tambah ${TYPES[k].n[0]}">+</button></span></div>`).join('');
 $$('#lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === P.lang));
 $('#color').innerHTML = Object.entries(COLORS).map(([k, c]) => `<button data-v="${k}" aria-pressed="${k === P.color}" aria-label="${CNAME[k]}" title="${CNAME[k]}" style="--c:${c[0]}"></button>`).join('');
 $('#motif').innerHTML = Object.entries(MOTIF).map(([k, n]) => `<button data-v="${k}" aria-pressed="${k === P.motif}">${n}</button>`).join('');
 $$('#cstyle button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === P.cstyle));
 if (document.activeElement !== $('#fTitle')) $('#fTitle').value = P.title;
 $('#fTitle').placeholder = S.defTitle();
 if (document.activeElement !== $('#fShop')) $('#fShop').value = P.shop;
 $('#fKey').checked = P.key; $('#fName').checked = P.name; $('#bImgX').hidden = !S.getCoverImg();
 const paket = P.mode === 'paket';
 $('#stIsi').hidden = !paket; $('#stCover').hidden = !paket; $('#outPaket').hidden = !paket; $('#outSatu').hidden = paket;
 $('#n3').textContent = paket ? '3' : '2';
 $('#stype').innerHTML = ORDER.map(k => `<button class="chip" data-v="${k}" aria-pressed="${k === P.st}">${TYPES[k].n[0]}</button>`).join('');
}
function refresh(now) {
 S.save(); pdfBlob = null; const sv = $('#bSave'); if (sv) sv.hidden = true;
 clearTimeout(tmr); tmr = setTimeout(() => { if (!V || !V.isConnected) return; P.mode === 'paket' ? renderBook() : renderSingle() }, now ? 0 : 220);
}
function renderBook() {
 book = S.buildBook();
 $('#sum').innerHTML = `${book.total} halaman <small>${book.ws} latihan · cover · halaman nama · daftar isi${book.keys ? ` · ${book.keys} kunci jawaban` : ''}</small>`;
 $('#grid').innerHTML = book.pages.map((p, i) => `<button class="th" data-i="${i}" aria-label="Perbesar halaman ${esc(p.lab)}"><span class="pv">${p.svg}</span><span>${esc(p.lab)}</span></button>`).join('');
 $('#bBuild').disabled = !book.ws;
 $('#pmsg').textContent = book.ws ? '' : 'Tambahkan minimal satu halaman latihan.';
}
const singleSvg = () => S.pageFor(P.st, P.si, 0, P.seed * 7919 + P.si * 104729 + ORDER.indexOf(P.st)).svg;
function renderSingle() {
 const t = P.st, LS = S.letterSet(), max = S.numMax(P.age);
 $('#vLab').textContent = t === 'huruf' ? `Huruf ${LS[P.si % LS.length]}` : t === 'angka' ? `Angka ${P.si % max + 1}` : `Variasi ${P.si + 1}`;
 $('#paper').innerHTML = singleSvg();
}

/* ---------- events ---------- */
function wire() {
 const on = (sel, fn) => $(sel).addEventListener('click', e => { const b = e.target.closest('button'); if (b && b.dataset.v !== undefined || b && b.dataset.k) fn(b) });
 on('#mode', b => { P.mode = b.dataset.v; renderControls(); refresh(true) });
 on('#age', b => setAge(+b.dataset.v));
 on('#theme', b => { P.theme = b.dataset.v; renderControls(); refresh(true) });
 on('#numMax', b => { P.numMax = +b.dataset.v; renderControls(); refresh(true) });
 on('#counts', b => { const k = b.dataset.k; P.counts[k] = Math.max(0, Math.min(60, (P.counts[k] || 0) + +b.dataset.d)); renderControls(); refresh() });
 on('#preset', b => { P.counts = S.distribute(+b.dataset.v, total() ? P.counts : BASEW[P.age]); renderControls(); refresh(true) });
 on('#lang', b => { P.lang = b.dataset.v; renderControls(); refresh(true) });
 on('#color', b => { P.color = b.dataset.v; renderControls(); refresh(true) });
 on('#motif', b => { P.motif = b.dataset.v; renderControls(); refresh(true) });
 on('#cstyle', b => { P.cstyle = b.dataset.v; renderControls(); refresh(true) });
 on('#stype', b => { P.st = b.dataset.v; P.si = 0; renderControls(); refresh(true) });
 $('#fLet').oninput = e => { P.letters = e.target.value; P.si = 0; refresh() };
 $('#fTitle').oninput = e => { P.title = e.target.value; refresh() };
 $('#fShop').oninput = e => { P.shop = e.target.value; refresh() };
 $('#fKey').onchange = e => { P.key = e.target.checked; refresh(true) };
 $('#fName').onchange = e => { P.name = e.target.checked; refresh(true) };
 $('#fImg').onchange = e => {
  const fl = e.target.files[0]; if (!fl) return;
  if (fl.size > 8e6) { $('#pmsg').textContent = 'Gambar terlalu besar (maksimal 8 MB).'; return }
  const rd = new FileReader(); rd.onload = () => { const img = new Image(); img.onload = () => { const c = document.createElement('canvas'), s = Math.min(1, 1400 / Math.max(img.width, img.height)); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); S.setCoverImg(c.toDataURL('image/jpeg', .9)); renderControls(); refresh(true) }; img.src = rd.result }; rd.readAsDataURL(fl);
 };
 $('#bImgX').onclick = () => { S.setCoverImg(null); $('#fImg').value = ''; renderControls(); refresh(true) };
 $('#bReseed').onclick = () => { P.seed = Math.floor(Math.random() * 1e6); refresh(true) };
 $('#vPrev').onclick = () => { P.si = Math.max(0, P.si - 1); refresh(true) };
 $('#vNext').onclick = () => { P.si++; refresh(true) };
 $('#grid').onclick = e => { const b = e.target.closest('.th'); if (!b || !book) return; $('#zpaper').innerHTML = book.pages[+b.dataset.i].svg; try { $('#zoom').showModal() } catch {} };
 $('#zx').onclick = () => $('#zoom').close();
 $('#bBuild').onclick = () => buildPdf();
 $('#bSave').onclick = () => { if (pdfBlob) S.saveFile(S.slug() + '.pdf', pdfBlob, $('#pmsg')) };
 const sm = $('#smsg');
 $('#bSvg').onclick = () => S.saveFile(`worksheet-${P.st}.svg`, new Blob([singleSvg()], { type: 'image/svg+xml' }), sm);
 $('#bPng').onclick = async () => { try { S.saveFile(`worksheet-${P.st}.png`, await S.toBlob(await S.raster(singleSvg(), 2480), 'image/png'), sm) } catch { sm.textContent = 'PNG belum bisa dibuat.' } };
 $('#bFigma').onclick = async () => { try { await navigator.clipboard.writeText(singleSvg()); sm.textContent = 'Tersalin. Buka Figma, lalu tempel (Ctrl/⌘+V).' } catch { sm.textContent = 'Browser menolak menyalin. Pakai tombol SVG, lalu seret filenya ke Figma.' } };
 $('#bCanva').onclick = async () => { try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': S.raster(singleSvg(), 2480).then(c => S.toBlob(c, 'image/png')) })]); sm.textContent = 'Gambar tersalin. Tempel di desain Canva (Ctrl/⌘+V).' } catch { sm.textContent = 'Browser menolak menyalin gambar. Pakai tombol PNG, lalu unggah ke Canva.' } };
}
function setAge(i) { const old = P.age; P.age = i; if (old !== i) P.counts = S.distribute(total() || 100, BASEW[i]); P.si = 0; renderControls(); refresh(true) }

async function buildPdf() {
 if (busy) return 'Sedang membuat PDF.';
 if (P.mode !== 'paket') { P.mode = 'paket'; renderControls() }
 book = S.buildBook(); if (!book.ws) return 'Belum ada halaman latihan.';
 busy = true; $('#bBuild').disabled = true; const pm = $('#pmsg'), bar = $('#prog'); bar.hidden = false; pm.classList.remove('ok');
 try {
  pm.textContent = 'Menyiapkan pembuat PDF…';
  await S.loadScript('https://cdn.jsdelivr.net/npm/jspdf@4.2.1/dist/jspdf.umd.min.js');
  const { W, H } = S, pages = book.pages, doc = new window.jspdf.jsPDF({ unit: 'pt', format: [W, H], compress: true }), n = pages.length;
  for (let k = 0; k < n; k++) {
   pm.textContent = `Menyusun halaman ${k + 1} dari ${n}…`; bar.firstElementChild.style.width = ((k + 1) / n * 100).toFixed(1) + '%';
   const c = await S.raster(pages[k].svg, 1240); if (k) doc.addPage([W, H]); doc.addImage(c.toDataURL('image/jpeg', .9), 'JPEG', 0, 0, W, H, undefined, 'FAST'); await new Promise(r => setTimeout(r, 0));
  }
  pdfBlob = doc.output('blob'); pm.textContent = `PDF ${n} halaman siap (${(pdfBlob.size / 1048576).toFixed(1)} MB). Tekan Simpan PDF.`; pm.classList.add('ok'); $('#bSave').hidden = false;
  return `PDF ${n} halaman selesai dibuat. Pengguna perlu menekan tombol Simpan PDF.`;
 } catch { pm.textContent = 'Gagal membuat PDF. Periksa koneksi internet, lalu coba lagi.'; return 'Gagal membuat PDF (pembuat PDF tidak termuat).' }
 finally { busy = false; const b = $('#bBuild'); if (b) b.disabled = false; bar.hidden = true }
}

/* ---------- AI assistant ---------- */
const chat = [];   // {who:'me'|'ai', text}
let aiMode = null; // 'live' | 'offline'
const log = () => $('#log');
function bubble(who, text) { const d = document.createElement('div'); d.className = 'bub ' + who; d.textContent = text; log().append(d); log().scrollTop = 1e6; return d }
let pending = null; // the AI bubble being written; tool lines go above it
function actLine(text) { const d = document.createElement('div'); d.className = 'act'; d.innerHTML = ui('check') + esc(text); if (pending && pending.isConnected) log().insertBefore(d, pending); else log().append(d); log().scrollTop = 1e6 }
function setPill() { const p = $('#aiPill'); if (!p) return; p.textContent = aiMode === 'live' ? 'AI aktif' : 'Mode offline'; p.classList.toggle('live', aiMode === 'live'); p.title = aiMode === 'live' ? 'Asisten memakai Claude' : 'Asisten membaca kata kunci tanpa AI' }

async function initAgent() {
 for (const c of chat) bubble(c.who, c.text);
 if (!chat.length) bubble('ai', 'Halo! Tulis buku seperti apa yang kamu butuhkan: usia anak, tema, jumlah halaman, atau jenis latihan. Aku yang atur pengaturannya.');
 if (aiMode === null) aiMode = (await cap('sample')) ? 'live' : 'offline';
 setPill();
 $('#sugg').onclick = e => { const b = e.target.closest('button'); if (b) send(b.textContent) };
 const ta = $('#askT');
 $('#askF').onsubmit = e => { e.preventDefault(); send(ta.value) };
 ta.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(ta.value) } };
 ta.oninput = () => { ta.style.height = 'auto'; ta.style.height = Math.min(140, ta.scrollHeight) + 'px' };
}
let thinking = false;
async function send(text) {
 text = String(text || '').trim(); if (!text || thinking) return;
 $('#askT').value = ''; $('#askT').style.height = '';
 bubble('me', text); chat.push({ who: 'me', text });
 thinking = true; $('#askB').disabled = true;
 try { aiMode === 'live' ? await askAI(text) : offline(text) }
 finally { thinking = false; const b = $('#askB'); if (b) b.disabled = false }
}

const AGE_YEARS = ['2–3 tahun', '4 tahun', '5 tahun'];
function stateObj() {
 return { mode: P.mode === 'paket' ? 'buku PDF' : 'satu lembar', usia: AGE_YEARS[P.age], tema: P.theme, bahasa: P.lang, warna_halaman: P.color, motif: P.motif, gaya_cover: P.cstyle,
  judul_cover: P.title || S.defTitle(), toko: P.shop, kunci_jawaban: P.key, baris_nama: P.name, huruf: P.letters || 'A–Z', angka_maks: P.numMax || 'sesuai usia',
  halaman_per_jenis: Object.fromEntries(ORDER.map(k => [k, P.counts[k] || 0])), total_halaman_latihan: total(), jenis_lembar_tunggal: P.st };
}
const TYPE_DESC = ORDER.map(k => `${k} = ${TYPES[k].n[0]}`).join('; ');
const SYS = `Kamu adalah asisten di studio worksheet "Belajar Ceria". Kamu membantu orang tua dan guru menyusun buku latihan (worksheet) PDF untuk anak usia 2–5 tahun.
Aturan:
- Ubah pengaturan HANYA dengan memanggil tool. Jangan mengaku sudah mengubah sesuatu tanpa memanggil tool.
- Jenis halaman (kunci untuk set_page_counts): ${TYPE_DESC}.
- Tema: ${Object.entries(THEMES).map(([k, t]) => `${k} (${t.n[0]})`).join(', ')}.
- Batas: tiap jenis 0–60 halaman, total halaman latihan 1–300. Untuk usia 2–3 tahun hindari penjumlahan (tambah).
- Panggil build_pdf hanya jika pengguna jelas meminta PDF, unduh, atau cetak sekarang.
- Setelah selesai, balas dalam bahasa Indonesia yang hangat dan singkat (paling banyak 3 kalimat): sebutkan apa yang diubah dan satu saran langkah berikutnya. Tanpa markdown, tanpa emoji, tanpa daftar.
- Jika permintaan tidak berhubungan dengan worksheet anak atau tidak pantas untuk anak, tolak dengan sopan dan tawarkan bantuan worksheet.`;

const tools = [
 { name: 'get_state', description: 'Baca pengaturan studio worksheet saat ini.', inputSchema: { type: 'object', properties: {} }, execute: async () => stateObj() },
 { name: 'update_book', description: 'Ubah pengaturan buku. Isi hanya kolom yang ingin diubah.', inputSchema: { type: 'object', properties: {
   age_years: { type: 'integer', minimum: 2, maximum: 5, description: 'Usia anak dalam tahun' },
   theme: { type: 'string', enum: Object.keys(THEMES) },
   language: { type: 'string', enum: ['id', 'en'] },
   page_color: { type: 'string', enum: Object.keys(COLORS), description: 'abu = hemat tinta' },
   motif: { type: 'string', enum: Object.keys(MOTIF) },
   cover_style: { type: 'string', enum: ['ceria', 'pastel', 'garis'], description: 'garis = cover bisa diwarnai, hemat tinta' },
   cover_title: { type: 'string', maxLength: 40 }, shop_name: { type: 'string', maxLength: 40 },
   answer_key: { type: 'boolean' }, name_line: { type: 'boolean' },
   letters: { type: 'string', description: 'Huruf yang dilatih, mis. "BDP". String kosong = A–Z.' },
   number_max: { type: 'integer', enum: [0, 5, 10, 20], description: '0 = sesuai usia' } } },
  execute: async a => {
   const ch = [];
   if (a.age_years != null) { const i = a.age_years <= 3 ? 0 : a.age_years === 4 ? 1 : 2; if (i !== P.age) { P.age = i; P.counts = S.distribute(total() || 100, BASEW[i]) } ch.push('usia ' + AGE_YEARS[i]) }
   if (a.theme && THEMES[a.theme]) { P.theme = a.theme; ch.push('tema ' + THEMES[a.theme].n[0].toLowerCase()) }
   if (a.language === 'id' || a.language === 'en') { P.lang = a.language; ch.push(a.language === 'en' ? 'bahasa Inggris' : 'bahasa Indonesia') }
   if (a.page_color && COLORS[a.page_color]) { P.color = a.page_color; ch.push('warna ' + CNAME[a.page_color].toLowerCase()) }
   if (a.motif && MOTIF[a.motif]) { P.motif = a.motif; ch.push('motif ' + MOTIF[a.motif].toLowerCase()) }
   if (['ceria', 'pastel', 'garis'].includes(a.cover_style)) { P.cstyle = a.cover_style; ch.push('cover ' + (a.cover_style === 'garis' ? 'bisa diwarnai' : a.cover_style)) }
   if (typeof a.cover_title === 'string') { P.title = a.cover_title.slice(0, 40); ch.push('judul cover') }
   if (typeof a.shop_name === 'string') { P.shop = a.shop_name.slice(0, 40); ch.push('nama toko') }
   if (typeof a.answer_key === 'boolean') { P.key = a.answer_key; ch.push(a.answer_key ? 'pakai kunci jawaban' : 'tanpa kunci jawaban') }
   if (typeof a.name_line === 'boolean') { P.name = a.name_line; ch.push(a.name_line ? 'baris nama aktif' : 'tanpa baris nama') }
   if (typeof a.letters === 'string') { P.letters = a.letters.toUpperCase().replace(/[^A-Z]/g, '').split('').join(' '); ch.push('huruf ' + (P.letters || 'A–Z')) }
   if ([0, 5, 10, 20].includes(a.number_max)) { P.numMax = a.number_max; ch.push(a.number_max ? 'angka 1–' + a.number_max : 'angka sesuai usia') }
   apply(); if (ch.length) actLine('Diubah: ' + ch.join(', '));
   return { ok: true, diubah: ch, state: stateObj() };
  } },
 { name: 'set_page_counts', description: 'Atur jumlah halaman per jenis. Pakai "counts" untuk angka pasti per jenis, atau "total" (dengan "emphasize" opsional) untuk membagi otomatis sesuai usia.', inputSchema: { type: 'object', properties: {
   counts: { type: 'object', properties: Object.fromEntries(ORDER.map(k => [k, { type: 'integer', minimum: 0, maximum: 60 }])), description: 'Jenis yang tidak disebut tetap seperti sekarang.' },
   total: { type: 'integer', minimum: 1, maximum: 300 },
   emphasize: { type: 'array', items: { type: 'string', enum: ORDER }, description: 'Jenis yang diperbanyak saat membagi total.' } } },
  execute: async a => {
   if (a.total) { const w = Object.assign({}, BASEW[P.age]); (a.emphasize || []).forEach(k => { if (k in w) w[k] = Math.max(2, w[k]) * 3 }); P.counts = S.distribute(Math.min(300, a.total), w) }
   if (a.counts) for (const k of ORDER) if (a.counts[k] != null) P.counts[k] = a.counts[k];
   clampCounts(); P.mode = 'paket'; apply(); actLine(`Isi buku: ${total()} halaman latihan`);
   return { ok: true, total_halaman_latihan: total(), halaman_per_jenis: { ...P.counts } };
  } },
 { name: 'preview_summary', description: 'Ringkasan buku yang akan dibuat: jumlah halaman total, daftar isi.', inputSchema: { type: 'object', properties: {} },
  execute: async () => { const b = S.buildBook(); return { total_halaman: b.total, latihan: b.ws, kunci_jawaban: b.keys, isi: ORDER.filter(k => P.counts[k]).map(k => `${TYPES[k].n[0]}: ${P.counts[k]}`) } } },
 { name: 'switch_mode', description: 'Ganti hasil: buku PDF (paket) atau satu lembar untuk Figma/Canva.', inputSchema: { type: 'object', properties: { mode: { type: 'string', enum: ['paket', 'satu'] }, sheet_type: { type: 'string', enum: ORDER } }, required: ['mode'] },
  execute: async a => { P.mode = a.mode === 'satu' ? 'satu' : 'paket'; if (a.sheet_type && TYPES[a.sheet_type]) { P.st = a.sheet_type; P.si = 0 } apply(); actLine(P.mode === 'paket' ? 'Mode buku PDF' : `Mode satu lembar: ${TYPES[P.st].n[0]}`); return { ok: true } } },
 { name: 'build_pdf', description: 'Buat file PDF dari buku saat ini. Setelah selesai pengguna menekan tombol Simpan PDF.', inputSchema: { type: 'object', properties: {} },
  execute: async () => { actLine('Membuat PDF…'); const r = await buildPdf(); return { hasil: r } } }
];
function apply() { if (V && V.isConnected) { renderControls(); refresh(true) } else S.save() }

async function askAI(text) {
 const sample = await cap('sample');
 const out = bubble('ai typing', ''); pending = out;
 let acc = '';
 const convo = chat.slice(-10, -1).map(c => `${c.who === 'me' ? 'Pengguna' : 'Asisten'}: ${c.text}`).join('\n');
 const input = `${SYS}\n\nPengaturan saat ini (JSON):\n${JSON.stringify(stateObj())}\n\n${convo ? `Percakapan sebelumnya:\n${convo}\n\n` : ''}Permintaan baru dari pengguna:\n${text}`;
 try {
  const r = await sample(input, { tools, cache: false, onText: ({ text: t }) => { if (typeof t !== 'string') return; acc = t.startsWith(acc) ? t : acc + t; out.textContent = acc; log().scrollTop = 1e6 } });
  const final = (r && r.text) || acc || 'Sudah kuatur. Lihat pratinjaunya di sebelah kanan.';
  out.textContent = final; chat.push({ who: 'ai', text: final });
 } catch (e) {
  const code = e && e.code;
  if (code === 'not_granted') { aiMode = 'offline'; setPill(); out.remove(); offline(text, 'Asisten AI tidak diizinkan di sini, jadi aku pakai mode offline. ') }
  else { out.textContent = code === 'rate_limited' ? 'Asisten sedang sibuk. Coba lagi sebentar lagi, ya.' : 'Maaf, asisten belum bisa menjawab. Coba lagi, atau atur sendiri lewat panel di bawah.'; chat.push({ who: 'ai', text: out.textContent }) }
 } finally { out.classList.remove('typing'); pending = null }
}

/* offline: keyword reader, no network */
function offline(text, prefix = '') {
 const s = text.toLowerCase(), ch = [];
 const a = s.match(/(\d)\s*(?:-|–|sampai|s\/d)?\s*(\d)?\s*(?:th\b|thn|tahun|year)/); if (a) { const y = +(a[2] || a[1]), i = y <= 3 ? 0 : y === 4 ? 1 : 2; if (i !== P.age) { P.age = i; P.counts = S.distribute(total() || 100, BASEW[i]) } ch.push('usia ' + AGE_YEARS[i]) }
 const TH = [['hewan', /hewan|binatang|laut|animal|ikan|kucing|serangga/], ['buah', /buah|sayur|makan|fruit|veg/], ['kendaraan', /kendaraan|mobil|transport|pesawat|kapal|vehicle/], ['alam', /alam|langit|cuaca|tanaman|bunga|nature|sky/], ['mainan', /mainan|rumah|benda|toy|home/], ['campur', /campur|semua tema|mix/]];
 for (const [k, re] of TH) if (re.test(s)) { P.theme = k; ch.push('tema ' + THEMES[k].n[0].toLowerCase()); break }
 if (/inggris|english/.test(s)) { P.lang = 'en'; ch.push('bahasa Inggris') } else if (/bahasa indonesia/.test(s)) { P.lang = 'id'; ch.push('bahasa Indonesia') }
 if (/hemat tinta|hitam putih|grayscale|abu/.test(s)) { P.color = 'abu'; P.motif = 'polos'; P.cstyle = 'garis'; ch.push('versi hemat tinta') }
 const lm = s.match(/huruf\s+((?:[a-z](?:\s*,\s*|\s+dan\s+|\s+)){0,12}[a-z])\b/); if (lm) { const L = lm[1].toUpperCase().replace(/DAN/g, '').replace(/[^A-Z]/g, ''); if (L.length && L.length <= 12) { P.letters = L.split('').join(' '); ch.push('huruf ' + P.letters) } }
 const nm = s.match(/angka\s*(?:1\s*(?:-|–|sampai)\s*)?(5|10|20)\b/); if (nm) { P.numMax = +nm[1]; ch.push('angka 1–' + nm[1]) }
 const tm = s.match(/(\d{1,3})\s*(?:hal|halaman|lembar|page)/);
 const KW = { huruf: /huruf|menulis|alfabet|abjad|letter/, angka: /angka|bilangan|number/, hitung: /hitung|matematika|count/, tambah: /jumlah|tambah|penjumlahan|addition/, warna: /mewarnai|coloring/, labirin: /labirin|maze/, garis: /garis|motorik/, cocok: /cocok|pasang|bayangan|match/, pola: /pola|pattern/, beda: /beda|odd/ };
 const hits = Object.keys(KW).filter(k => KW[k].test(s) && !(k === 'huruf' && lm) && !(k === 'angka' && nm));
 if (tm || hits.length) { const w = Object.assign({}, BASEW[P.age]); hits.forEach(k => w[k] = Math.max(2, w[k]) * 3); const tot = tm ? Math.max(1, Math.min(300, +tm[1])) : total() || 60; P.counts = S.distribute(tot, w); clampCounts(); P.mode = 'paket'; ch.push(`${total()} halaman latihan${hits.length ? ' (' + hits.map(k => TYPES[k].n[0].toLowerCase()).join(', ') + ' diperbanyak)' : ''}`) }
 const wantPdf = /\bpdf\b|unduh|cetak|download/.test(s) && /buat|bikin|sekarang|unduh|cetak|download/.test(s);
 apply(); if (ch.length) actLine('Diubah: ' + ch.join(', '));
 let reply = prefix + (ch.length ? 'Sudah kuatur. Cek pratinjau di sebelah kanan, lalu ubah detailnya kalau perlu.' : 'Aku belum menangkap maksudnya. Di mode offline aku membaca kata kunci: usia (mis. 4 tahun), tema, jumlah halaman, huruf, angka, labirin, berhitung, mewarnai, bahasa Inggris, hemat tinta, atau "buat PDF".');
 if (wantPdf) { reply += ' PDF sedang dibuat.'; buildPdf() }
 bubble('ai', reply); chat.push({ who: 'ai', text: reply });
}

route('worksheet', { render, leave() { V = null; clearTimeout(tmr) } });
})();
