/* Belajar Ceria: worksheet engine (A4 SVG pages, book assembly, raster/PDF helpers) */
'use strict';
(() => {
const {ICONS,NM,ASYM,icon,star,PAST,INK,store,esc,shuffle}=BC;
const FONT_B64=BC.FONT_B64||'';
const W=595,H=842,FF=`'Baloo 2','Comic Sans MS',sans-serif`;
const f1=n=>Math.round(n*10)/10;
const COLORS={ungu:['#7c5cff','#efeaff'],biru:['#2f80ed','#e4efff'],hijau:['#1f9d63','#e2f5ea'],oranye:['#f57c00','#fff0de'],pink:['#ec4f87','#ffe6ef'],abu:['#6b6b6b','#efefef']};
const CNAME={ungu:'Ungu',biru:'Biru',hijau:'Hijau',oranye:'Oranye',pink:'Merah muda',abu:'Abu-abu (hemat tinta)'};
const MOTIF={polos:'Polos',titik:'Titik',garis:'Garis',bintang:'Bintang',gelombang:'Gelombang'};
const AGES=[['Usia 2–3','2–3','2–3'],['Usia 4','4','4'],['Usia 5','5','5']];
const THEMES={hewan:{n:['Hewan','Animals'],ic:['ikan','kucing','burung','kupu','siput','kura']},buah:{n:['Buah & sayur','Fruits & veggies'],ic:['apel','pisang','jeruk','wortel','ceri','anggur']},kendaraan:{n:['Kendaraan','Vehicles'],ic:['mobil','bus','perahu','pesawat','sepeda','roket']},alam:{n:['Alam & langit','Nature & sky'],ic:['matahari','bintang','bunga','pohon','awan','bulan']},mainan:{n:['Rumah & mainan','Home & toys'],ic:['rumah','bola','hati','balon','payung','cangkir']},campur:{n:['Campur semua','Mixed'],ic:Object.keys(NM)}};
const TYPES={
 huruf:{n:['Menebalkan Huruf','Letter Tracing']},
 angka:{n:['Menebalkan Angka','Number Tracing']},
 garis:{n:['Ikuti Garis','Trace the Lines'],ins:['Tebalkan garis dari kiri ke kanan.','Trace each line from left to right.']},
 hitung:{n:['Berhitung','Counting']},
 tambah:{n:['Penjumlahan','Addition'],ins:['Hitung semua gambar, lalu tulis jumlahnya.','Count all the pictures, then write the total.']},
 cocok:{n:['Cocokkan Bayangan','Match the Shadow'],ins:['Tarik garis ke bayangan yang sama.','Draw a line to the matching shadow.']},
 warna:{n:['Mewarnai','Coloring'],ins:['Warnai gambar dengan rapi.','Color the picture neatly.']},
 labirin:{n:['Labirin','Maze']},
 pola:{n:['Lanjutkan Pola','Complete the Pattern'],ins:['Apa gambar berikutnya? Gambar di kotak.','What comes next? Draw it in the box.']},
 beda:{n:['Cari yang Berbeda','Spot the Odd One'],ins:['Lingkari satu gambar yang berbeda.','Circle the one that is different.']},
 kodewarna:{n:['Coding Warna','Color Coding']},
 warnaangka:{n:['Warnai Sesuai Angka','Color by Number']},
 salinpola:{n:['Salin Pola','Copy the Pattern']},
 arahpanah:{n:['Coding Arah Panah','Arrow Coding']},
 kodehuruf:{n:['Kode Rahasia','Secret Code']}
};
const ORDER=Object.keys(TYPES);
const BASEW=[{garis:3,warna:3,cocok:2,hitung:2,beda:2,labirin:1,huruf:1,angka:1,pola:1,tambah:0,kodewarna:1,warnaangka:1,salinpola:1,arahpanah:0,kodehuruf:0},{garis:2,huruf:3,angka:2,hitung:2,cocok:1,warna:2,labirin:1,pola:1,beda:1,tambah:0,kodewarna:1,warnaangka:1,salinpola:1,arahpanah:1,kodehuruf:0},{huruf:3,angka:2,hitung:2,tambah:2,garis:1,cocok:1,warna:1,labirin:1,pola:1,beda:1,kodewarna:1,warnaangka:1,salinpola:1,arahpanah:1,kodehuruf:1}];
const ABC='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const WORDS={id:['APEL','BOLA','CERI','DADU','EMBER','FOTO','GAJAH','HATI','IKAN','JERUK','KUCING','LAMPU','MOBIL','NANAS','OMBAK','PISANG','','RUMAH','SAPI','TOPI','ULAR','VAS','WORTEL','XILOFON','YOYO','ZEBRA'],
 en:['APPLE','BALL','CAT','DOG','EGG','FISH','GOAT','HAT','IGLOO','JAM','KITE','LION','MOON','NEST','OWL','PIG','QUEEN','ROBOT','SUN','TREE','UMBRELLA','VAN','WHALE','XYLOPHONE','YOYO','ZOO']};
const NUMW={id:['SATU','DUA','TIGA','EMPAT','LIMA','ENAM','TUJUH','DELAPAN','SEMBILAN','SEPULUH','SEBELAS','DUA BELAS','TIGA BELAS','EMPAT BELAS','LIMA BELAS','ENAM BELAS','TUJUH BELAS','DELAPAN BELAS','SEMBILAN BELAS','DUA PULUH'],
 en:['ONE','TWO','THREE','FOUR','FIVE','SIX','SEVEN','EIGHT','NINE','TEN','ELEVEN','TWELVE','THIRTEEN','FOURTEEN','FIFTEEN','SIXTEEN','SEVENTEEN','EIGHTEEN','NINETEEN','TWENTY']};
const CW=[['merah','red','#e63946'],['biru','blue','#2f6fe4'],['kuning','yellow','#ffc400'],['hijau','green','#2bb24c'],['oranye','orange','#ff8a1f'],['ungu','purple','#8e44c9'],['cokelat','brown','#8b5a2b']];

function rng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

const P=Object.assign({mode:'paket',age:1,theme:'hewan',lang:'id',color:'ungu',motif:'titik',cstyle:'ceria',title:'',shop:'',key:true,name:true,seed:11,counts:null,st:'huruf',si:0,letters:'',numMax:0},store.get('pk',{}));
const letterSet=()=>{const s=[...new Set(String(P.letters||'').toUpperCase().replace(/[^A-Z]/g,''))];return s.length?s:ABC.split('')};
const numMax=age=>P.numMax||[5,10,20][age];
let coverImg=null;
const tr=(a,b)=>P.lang==='en'?b:a;
const L=()=>P.lang==='en'?1:0;
const themeIc=()=>THEMES[P.theme].ic;
const nm=k=>NM[k][L()];

function distribute(total,weights){const ks=ORDER.filter(k=>weights[k]>0),sum=ks.reduce((s,k)=>s+weights[k],0)||1,c={};ORDER.forEach(k=>c[k]=0);
 let used=0;ks.forEach(k=>{c[k]=Math.floor(total*weights[k]/sum);used+=c[k]});
 const byW=ks.slice().sort((a,b)=>weights[b]-weights[a]);let i=0;while(used<total&&byW.length){c[byW[i%byW.length]]++;used++;i++}return c}
if(!P.counts)P.counts=distribute(100,BASEW[P.age]);

/* ---- svg helpers ---- */
const tx=(x,y,s,fs,a={})=>`<text x="${f1(x)}" y="${f1(y)}" font-size="${f1(fs)}" font-weight="${a.w||700}" text-anchor="${a.anc||'start'}" font-family="${FF}" ${a.dash?`fill="none" stroke="#a8a8a8" stroke-width="${a.sw||1.6}" stroke-dasharray="${a.da||'4 3.5'}" stroke-linejoin="round"`:`fill="${a.fill||INK}"`}>${esc(s)}</text>`;
function motifDefs(ac,id,col){const c=col||ac;
 const m={titik:`<circle cx="9" cy="9" r="2.4" fill="${c}" opacity=".35"/>`,garis:`<path d="M0 18L18 0" stroke="${c}" stroke-width="2" opacity=".28"/>`,bintang:`<path d="${star(9,9,5.5,2.4)}" fill="${c}" opacity=".35"/>`,gelombang:`<path d="M0 9Q4.5 3 9 9T18 9" fill="none" stroke="${c}" stroke-width="2" opacity=".3"/>`}[P.motif];
 return m?`<pattern id="${id}" width="18" height="18" patternUnits="userSpaceOnUse">${m}</pattern>`:''}
function svgDoc(inner,defs=''){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><defs>${defs}</defs><rect width="${W}" height="${H}" fill="#fff"/>${inner}</svg>`}
function frame(o,body){const[ac,tint]=COLORS[P.color];
 let s=`<rect x="12" y="12" width="${W-24}" height="${H-24}" rx="26" fill="${tint}"/>`+(P.motif!=='polos'?`<rect x="12" y="12" width="${W-24}" height="${H-24}" rx="26" fill="url(#mt)"/>`:'')+
 `<rect x="30" y="50" width="${W-60}" height="${H-92}" rx="20" fill="#fff" stroke="${ac}" stroke-width="2.5"/>`;
 if(o.label){const pw=o.label.length*7.4+30;s+=`<rect x="46" y="64" width="${f1(pw)}" height="26" rx="13" fill="${ac}"/>`+tx(46+pw/2,82,o.label,13.5,{anc:'middle',fill:'#fff'})}
 if(o.no)s+=`<circle cx="${W-62}" cy="77" r="15" fill="${tint}" stroke="${ac}" stroke-width="2"/>`+tx(W-62,82.5,o.no,13,{anc:'middle',fill:ac,w:800});
 if(o.title)s+=tx(W/2,128,o.title,o.title.length>26?23:27,{anc:'middle',w:800});
 if(o.name&&P.name)s+=tx(48,160,tr('Nama','Name')+':',14,{w:600})+`<path d="M94 162H330" stroke="${INK}" stroke-width="1.3"/>`+tx(350,160,tr('Tanggal','Date')+':',14,{w:600})+`<path d="M${tr(412,392)} 162H${W-48}" stroke="${INK}" stroke-width="1.3"/>`;
 if(o.ins)s+=tx(W/2,o.name&&P.name?188:166,o.ins,14.5,{anc:'middle',w:600,fill:'#555'});
 if(P.shop)s+=tx(42,H-20,P.shop,11,{fill:ac,w:700});
 s+=tx(W-42,H-20,'Belajar Ceria',10,{anc:'end',fill:ac,w:600});
 return svgDoc(s+body,motifDefs(ac,'mt'))}
function box(){return P.name?{x:46,y:204,w:503,h:584}:{x:46,y:182,w:503,h:606}}

/* ---- generators: each returns {title,ins,body,ans} ---- */
function traceRow(s,x,y,w,fs,solid){
 const yt=y-fs*.68,ym=y-fs*.34;
 let g=`<path d="M${x} ${f1(yt)}H${x+w}M${x} ${f1(y)}H${x+w}" stroke="#c5cfe8" stroke-width="1.3"/><path d="M${x} ${f1(ym)}H${x+w}" stroke="#d9dff0" stroke-width="1.1" stroke-dasharray="5 5"/>`;
 const cw=s.length*fs*.6+fs*.42,n=Math.max(1,Math.floor(w/cw));
 for(let j=0;j<n;j++){const cx=x+cw*j+cw/2;g+=tx(cx,y,s,fs,j<solid?{anc:'middle',w:700}:{anc:'middle',w:700,dash:1,sw:fs>50?1.8:1.4,da:fs>50?'5 4':'3.5 3'})}
 return g}
const fitFs=(s,w,max,copies)=>Math.min(max,w/copies/(s.length*.6+.42));
const GEN={
 huruf(c){const B=box(),LS=letterSet(),Lt=LS[c.i%LS.length],wd=WORDS[P.lang][ABC.indexOf(Lt)],[ac]=COLORS[P.color];let b='';
  b+=tx(B.x+6,B.y+62,Lt+Lt.toLowerCase(),74,{w:800,fill:ac});
  if(wd)b+=tx(B.x+150,B.y+36,tr(`${Lt} untuk`,`${Lt} is for`),16,{w:600,fill:'#666'})+tx(B.x+150,B.y+66,wd.charAt(0)+wd.slice(1).toLowerCase(),32,{w:800});
  const rows=c.age===0?[[Lt,84],[Lt,84],[Lt,84]]:wd?[[Lt,60],[Lt.toLowerCase(),60],[Lt,60],[wd,fitFs(wd,B.w,46,2)]]:[[Lt,60],[Lt.toLowerCase(),60],[Lt,60],[Lt.toLowerCase(),60]];
  const top=B.y+96,rh=(B.h-96)/rows.length;
  rows.forEach(([s,fs],k)=>b+=traceRow(s,B.x,top+rh*k+rh*.72,B.w,fs,1));
  return{title:tr(`Menebalkan Huruf ${Lt}`,`Trace the Letter ${Lt}`),body:b}},
 angka(c){const B=box(),max=numMax(c.age),n=c.i%max+1,[ac]=COLORS[P.color],ic=themeIc()[c.i%themeIc().length];let b='';
  b+=tx(B.x+6,B.y+66,String(n),78,{w:800,fill:ac});
  const sz=n>10?24:30,per=10;for(let j=0;j<n;j++)b+=icon(ic,B.x+130+(j%per)*(sz+5),B.y+8+Math.floor(j/per)*(sz+6)+(n>10?0:16),sz);
  const wd=NUMW[P.lang][n-1];
  const rows=c.age===0?[[String(n),84],[String(n),84],[String(n),84]]:[[String(n),62],[String(n),62],[String(n),62],[wd,fitFs(wd,B.w,44,2)]];
  const top=B.y+96,rh=(B.h-96)/rows.length;
  rows.forEach(([s,fs],k)=>b+=traceRow(s,B.x,top+rh*k+rh*.72,B.w,fs,1));
  return{title:tr(`Menebalkan Angka ${n}`,`Trace the Number ${n}`),body:b}},
 garis(c){const B=box(),PAT=['lurus','gelombang','zigzag','tangga','gunung','lengkung','spiral'],np=[3,5,7][c.age],rows=c.age===0?4:5,rh=B.h/rows,ics=themeIc();let b='';
  for(let k=0;k<rows;k++){const kd=PAT[(c.i*rows+k)%np],y=B.y+rh*k+rh/2,x0=B.x+70,x1=B.x+B.w-70;let d=`M${x0} ${f1(y)}`;
   if(kd==='lurus')d+=`L${x1} ${f1(y)}`;
   if(kd==='gelombang')for(let x=x0;x<x1-1;x+=60)d+=`Q${x+15} ${f1(y-28)} ${x+30} ${f1(y)}T${x+60} ${f1(y)}`;
   if(kd==='zigzag')for(let x=x0,j=0;x<x1-1;x+=30,j++)d+=`L${x+30} ${f1(y+(j%2?20:-20))}`;
   if(kd==='tangga')for(let x=x0,j=0;x<x1-1;x+=45,j++){const yy=f1(y+(j%2?-18:18));d+=`L${x} ${yy}L${Math.min(x+45,x1)} ${yy}`}
   if(kd==='gunung')for(let x=x0;x<x1-1;x+=60)d+=`L${x+30} ${f1(y-26)}L${x+60} ${f1(y)}`;
   if(kd==='lengkung')for(let x=x0;x<x1-1;x+=72)d+=`C${x} ${f1(y-48)} ${x+72} ${f1(y-48)} ${x+72} ${f1(y)}`;
   if(kd==='spiral')for(let x=x0;x<x1-1;x+=48)d+=`C${x+40} ${f1(y)} ${x+40} ${f1(y-34)} ${x+24} ${f1(y-34)}C${x+8} ${f1(y-34)} ${x+8} ${f1(y)} ${x+48} ${f1(y)}`;
   const a=ics[Math.floor(c.r()*ics.length)],z=ics[Math.floor(c.r()*ics.length)];
   b+=icon(a,B.x+4,y-28,56)+`<circle cx="${x0}" cy="${f1(y)}" r="5" fill="${INK}"/><path d="${d}" fill="none" stroke="#9a9a9a" stroke-width="${c.age===0?4:3}" stroke-dasharray="7 6" stroke-linecap="round"/>`+icon(z,x1+12,y-28,56)}
  return{title:tr('Ikuti Garis','Trace the Lines'),ins:TYPES.garis.ins[L()],body:b}},
 hitung(c){const B=box(),rows=[3,4,5][c.age],max=[3,5,10][c.age],rh=B.h/rows,ics=themeIc(),ans=[];let b='';
  for(let k=0;k<rows;k++){const n=1+Math.floor(c.r()*max),y=B.y+rh*k,ic=ics[Math.floor(c.r()*ics.length)],sz=n>5?36:Math.min(56,rh*.5);ans.push(n);
   b+=`<rect x="${B.x}" y="${f1(y+6)}" width="${B.w}" height="${f1(rh-12)}" rx="16" fill="none" stroke="#dfe5f3" stroke-width="2"/>`;
   for(let j=0;j<n;j++){const cx=B.x+16+(j%5)*(sz+6),cy=y+(n>5?rh/2-sz-3+Math.floor(j/5)*(sz+6):rh/2-sz/2);b+=icon(ic,cx,cy,sz)}
   if(c.age<2){const o=shuffle([n,...shuffle([...Array(max+1).keys()].slice(1).filter(v=>v!==n),c.r).slice(0,2)],c.r);
    o.forEach((v,j)=>b+=`<circle cx="${B.x+B.w-150+j*58}" cy="${f1(y+rh/2)}" r="23" fill="none" stroke="#c5cfe8" stroke-width="2"/>`+tx(B.x+B.w-150+j*58,y+rh/2+11,String(v),30,{anc:'middle'}))}
   else b+=`<rect x="${B.x+B.w-90}" y="${f1(y+rh/2-30)}" width="72" height="60" rx="12" fill="none" stroke="${INK}" stroke-width="2.5"/>`}
  return{title:tr('Berhitung','Counting'),ins:c.age<2?tr('Hitung, lalu lingkari angka yang benar.','Count, then circle the right number.'):tr('Hitung, lalu tulis angkanya di kotak.','Count, then write the number in the box.'),body:b,ans:ans.join(', ')}},
 tambah(c){const B=box(),rows=4,rh=B.h/rows,ics=themeIc(),ans=[],cap=c.age===2?5:3;let b='';
  for(let k=0;k<rows;k++){const a=1+Math.floor(c.r()*cap),d=1+Math.floor(c.r()*cap),y=B.y+rh*k+rh/2,ic=ics[Math.floor(c.r()*ics.length)],sz=30;ans.push(`${a}+${d}=${a+d}`);
   b+=`<rect x="${B.x}" y="${f1(y-rh/2+8)}" width="${B.w}" height="${f1(rh-16)}" rx="16" fill="none" stroke="#dfe5f3" stroke-width="2"/>`;
   for(let j=0;j<a;j++)b+=icon(ic,B.x+14+(j%3)*(sz+4),y-sz-2+Math.floor(j/3)*(sz+4)+(a>3?0:sz/2),sz);
   b+=tx(B.x+140,y+12,'+',36,{anc:'middle',w:800});
   for(let j=0;j<d;j++)b+=icon(ic,B.x+170+(j%3)*(sz+4),y-sz-2+Math.floor(j/3)*(sz+4)+(d>3?0:sz/2),sz);
   b+=tx(B.x+300,y+12,'=',36,{anc:'middle',w:800})+`<rect x="${B.x+330}" y="${f1(y-30)}" width="70" height="60" rx="12" fill="none" stroke="${INK}" stroke-width="2.5"/>`+tx(B.x+B.w-14,y+8,`${a} + ${d}`,20,{anc:'end',fill:'#999',w:600})}
  return{title:tr('Penjumlahan','Addition'),ins:TYPES.tambah.ins[L()],body:b,ans:ans.join(', ')}},
 cocok(c){const B=box(),n=[3,4,5][c.age],ks=shuffle(themeIc(),c.r).slice(0,n),rs=shuffle(ks,c.r),rh=B.h/n,sz=Math.min(96,rh*.72);let b='';
  ks.forEach((k,i)=>{const y=B.y+rh*i+rh/2;b+=icon(k,B.x+20,y-sz/2,sz)+`<circle cx="${f1(B.x+40+sz)}" cy="${f1(y)}" r="6" fill="${INK}"/>`});
  rs.forEach((k,i)=>{const y=B.y+rh*i+rh/2;b+=`<circle cx="${f1(B.x+B.w-40-sz)}" cy="${f1(y)}" r="6" fill="${INK}"/>`+icon(k,B.x+B.w-20-sz,y-sz/2,sz,true)});
  return{title:tr('Cocokkan Bayangan','Match the Shadow'),ins:TYPES.cocok.ins[L()],body:b,ans:ks.map((k,i)=>`${i+1}→${rs.indexOf(k)+1}`).join(', ')}},
 warna(c){const B=box(),n=[1,2,4][c.age],ks=shuffle(themeIc(),c.r).slice(0,n),cols=shuffle(CW,c.r);let b='';
  ks.forEach((k,i)=>{let x,y,w,h;if(n===1){x=B.x;y=B.y;w=B.w;h=B.h}else if(n===2){x=B.x;y=B.y+i*B.h/2;w=B.w;h=B.h/2}else{x=B.x+(i%2)*B.w/2;y=B.y+Math.floor(i/2)*B.h/2;w=B.w/2;h=B.h/2}
   const sz=Math.min(w,h-(n>1?46:20))-16;b+=icon(k,x+w/2-sz/2,y+8,sz);
   if(n>1)b+=`<circle cx="${f1(x+w/2-50)}" cy="${f1(y+sz+30)}" r="11" fill="${cols[i][2]}" stroke="${INK}" stroke-width="1.5"/>`+tx(x+w/2-32,y+sz+38,cols[i][L()],20)});
  return{title:tr('Mewarnai','Coloring'),ins:n>1?tr('Warnai sesuai warna di bawah gambar.','Use the color shown under each picture.'):TYPES.warna.ins[L()],body:b}},
 labirin(c){const B=box(),[cols,rows]=[[4,5],[6,8],[8,11]][c.age],ics=themeIc(),a=ics[c.i%ics.length],z=ics[(c.i+1+Math.floor(c.r()*(ics.length-1)))%ics.length];
  const cs=Math.min((B.w-150)/cols,(B.h-40)/rows),ox=B.x+(B.w-cs*cols)/2,oy=B.y+(B.h-cs*rows)/2,m=maze(cols,rows,c.r);
  const b=`<path d="${mazeD(m,ox,oy,cs)}" stroke="${INK}" stroke-width="${c.age===0?6:4.5}" stroke-linecap="round" fill="none"/>`+icon(a,ox-66,oy+cs/2-28,56)+icon(z,ox+cs*cols+10,oy+cs*(rows-.5)-28,56)+
   tx(ox-38,oy-10,tr('Mulai','Start'),14,{anc:'middle'})+tx(ox+cs*cols+38,oy+cs*rows+22,tr('Selesai','Finish'),14,{anc:'middle'});
  return{title:tr('Labirin','Maze'),ins:tr(`Bantu ${nm(a)} menuju ${nm(z)}.`,`Help the ${nm(a)} get to the ${nm(z)}.`),body:b,ans:{maze:m,cols,rows}}},
 pola(c){const B=box(),rows=4,rh=B.h/rows,shapes=[['AB'],['AB','AAB','ABB'],['ABC','AABB','ABB','ABC']][c.age],ans=[];let b='';
  for(let k=0;k<rows;k++){const pat=shapes[Math.floor(c.r()*shapes.length)],pk=shuffle(themeIc(),c.r).slice(0,3),seq=[];while(seq.length<8)for(const ch of pat)seq.push(pk['ABC'.indexOf(ch)]);
   const y=B.y+rh*k+rh/2,cs=Math.min(56,(B.w-14)/8-6);
   b+=`<rect x="${B.x}" y="${f1(y-rh/2+8)}" width="${B.w}" height="${f1(rh-16)}" rx="16" fill="none" stroke="#dfe5f3" stroke-width="2"/>`;
   seq.slice(0,8).forEach((ic,j)=>{const x=B.x+10+j*(cs+6.5);b+=j<6?icon(ic,x,y-cs/2,cs):`<rect x="${f1(x)}" y="${f1(y-cs/2)}" width="${f1(cs)}" height="${f1(cs)}" rx="10" fill="none" stroke="#9a9a9a" stroke-width="2.5" stroke-dasharray="6 5"/>`});
   ans.push(seq.slice(6,8).map(nm).join(' + '))}
  return{title:tr('Lanjutkan Pola','Complete the Pattern'),ins:TYPES.pola.ins[L()],body:b,ans:ans.map((a,i)=>`${i+1}) ${a}`).join('; ')}},
 beda(c){const B=box(),rows=4,n=[3,4,5][c.age],rh=B.h/rows,ics=themeIc(),ans=[];let b='';
  for(let k=0;k<rows;k++){const base=ics[Math.floor(c.r()*ics.length)],odd=Math.floor(c.r()*n),mirror=c.age===2&&ASYM.includes(base),other=shuffle(ics.filter(v=>v!==base),c.r)[0],y=B.y+rh*k+rh/2,sz=Math.min(84,rh*.66,(B.w-40)/n-14);ans.push(odd+1);
   b+=`<rect x="${B.x}" y="${f1(y-rh/2+8)}" width="${B.w}" height="${f1(rh-16)}" rx="16" fill="none" stroke="#dfe5f3" stroke-width="2"/>`;
   for(let j=0;j<n;j++){const x=B.x+(B.w-n*(sz+14))/2+j*(sz+14)+7;b+=j===odd?(mirror?icon(base,x,y-sz/2,sz,false,null,true):icon(other,x,y-sz/2,sz)):icon(base,x,y-sz/2,sz)}}
  return{title:tr('Cari yang Berbeda','Spot the Odd One'),ins:TYPES.beda.ins[L()],body:b,ans:ans.map((a,i)=>`${i+1}) ${tr('ke-','#')}${a}`).join(', ')}}
};

/* ---- coding & color-by-number generators ---- */
const CC={merah:['Merah','Red','#e63946'],biru:['Biru','Blue','#2f6fe4'],kuning:['Kuning','Yellow','#ffc400'],hijau:['Hijau','Green','#2bb24c'],oranye:['Oranye','Orange','#ff8a1f'],ungu:['Ungu','Purple','#8e44c9'],pink:['Merah muda','Pink','#ff7eb6'],coklat:['Cokelat','Brown','#8b5a2b'],langit:['Biru muda','Light blue','#9fd3ff'],hitam:['Hitam','Black','#333333']};
const PIX=[
 {n:['Hati','Heart'],m:{R:'merah','.':'langit'},g:['.RR..RR.','RRRRRRRR','RRRRRRRR','RRRRRRRR','.RRRRRR.','..RRRR..','...RR...','........']},
 {n:['Apel','Apple'],m:{R:'merah',G:'hijau',C:'coklat','.':'kuning'},g:['...C.G..','...CGG..','.RRRRRR.','RRRRRRRR','RRRRRRRR','RRRRRRRR','.RRRRRR.','..RR.RR.']},
 {n:['Ikan','Fish'],m:{O:'oranye',K:'hitam','.':'langit'},g:['........','..OOO..O','.OOOOOOO','OKOOOOOO','OOOOOOOO','.OOOOOOO','..OOO..O','........']},
 {n:['Bintang','Star'],m:{Y:'kuning','.':'biru'},g:['...YY...','...YY...','YYYYYYYY','.YYYYYY.','..YYYY..','.YYYYYY.','.YY..YY.','YY....YY']},
 {n:['Rumah','House'],m:{R:'merah',Y:'kuning',B:'biru',C:'coklat','.':'langit'},g:['...RR...','..RRRR..','.RRRRRR.','RRRRRRRR','.YYYYYY.','.YBYYBY.','.YYCCYY.','.YYCCYY.']},
 {n:['Bunga','Flower'],m:{P:'pink',Y:'kuning',G:'hijau','.':'langit'},g:['..PPP...','.PPYPP..','..PPP...','...G....','...G.GG.','.GGG.G..','...G....','...G....']},
 {n:['Kupu-kupu','Butterfly'],m:{U:'ungu',K:'hitam',P:'pink','.':'kuning'},g:['UU....UU','UPU..UPU','UUUKKUUU','.UUKKUU.','..UKKU..','.UUKKUU.','UPU..UPU','UU....UU']},
 {n:['Mobil','Car'],m:{B:'biru',L:'langit',K:'hitam','.':'hijau'},g:['........','..BBBB..','.BLLLLB.','BBBBBBBB','BBBBBBBB','BKKBBKKB','.KK..KK.','........']}
];
const badge=(x,y,n,r=11,fill='#fff')=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${fill}" stroke="${INK}" stroke-width="1.6"/>`+tx(x,y+r*.42,String(n),r*1.15,{anc:'middle',w:800});
function keyRow(B,items,y){/* items: [[num,label,hex]] */const w=B.w/items.length;let s='';
 items.forEach(([n,l,c],i)=>{const cx=B.x+w*i+w/2;s+=`<circle cx="${f1(cx-34)}" cy="${f1(y)}" r="14" fill="${c}" stroke="${INK}" stroke-width="1.6"/>`+tx(cx-34,y+5.5,String(n),15,{anc:'middle',w:800,fill:c==='#333333'||c==='#2f6fe4'||c==='#8e44c9'?'#fff':INK})+tx(cx-14,y+5.5,l,items.length>4?12.5:14.5,{w:700})});
 return s}
const ARW={u:'M0 7V-7M-6-1l6-6 6 6',d:'M0-7V7M-6 1l6 6 6-6',l:'M7 0H-7M-1-6l-6 6 6 6',r:'M-7 0H7M1-6l6 6-6 6'};
const arrowBox=(x,y,k,s=30)=>`<rect x="${f1(x)}" y="${f1(y)}" width="${s}" height="${s}" rx="7" fill="#fff" stroke="${INK}" stroke-width="1.6"/><path transform="translate(${f1(x+s/2)} ${f1(y+s/2)}) scale(${(s/30).toFixed(2)})" d="${ARW[k]}" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
const CODEW={id:[['BOLA','BUKU','IKAN','MATA','KAKI','TOPI','ROTI','SUSU','KUDA','BAJU','SAPI','MEJA','BUAH','RODA','NASI','PENA'],['KUCING','RUMAH','BUNGA','LAMPU','PISANG','JERUK','MOBIL','BURUNG','KURSI','BINTANG']],
 en:[['BALL','BOOK','FISH','CAKE','TREE','MILK','DUCK','FROG','STAR','MOON','BIRD','SHOE'],['APPLE','HOUSE','TRAIN','BREAD','CLOUD','HORSE','TIGER','LEMON']]};
Object.assign(GEN,{
 kodewarna(c){const B=box(),nc=[2,3,4][c.age],n=[4,6,9][c.age],cols=shuffle(['merah','biru','kuning','hijau','oranye','ungu','pink'],c.r).slice(0,nc),ics=themeIc();let b='';
  b+=`<rect x="${B.x}" y="${B.y}" width="${B.w}" height="56" rx="16" fill="none" stroke="#dfe5f3" stroke-width="2"/>`+keyRow(B,cols.map((k,i)=>[i+1,CC[k][L()],CC[k][2]]),B.y+28);
  const per=n===4?2:3,rowsN=Math.ceil(n/per),cw=B.w/per,ch=(B.h-76)/rowsN,sz=Math.min(cw,ch)-52;
  for(let j=0;j<n;j++){const x=B.x+(j%per)*cw,y=B.y+76+Math.floor(j/per)*ch,k=ics[(j+c.i)%ics.length],code=1+Math.floor(c.r()*nc);
   b+=icon(k,x+cw/2-sz/2,y+6,sz)+badge(x+cw/2,y+sz+26,code,15)}
  return{title:tr('Coding Warna','Color Coding'),ins:tr('Warnai tiap gambar sesuai kode warnanya.','Color each picture using its color code.'),body:b}},
 warnaangka(c){const B=box(),A=PIX[(c.i+Math.floor(c.r()*PIX.length))%PIX.length],chars=[...new Set(A.g.join(''))],num=Object.fromEntries(chars.map((ch,i)=>[ch,i+1]));let b='';
  const items=chars.map(ch=>[num[ch],CC[A.m[ch]][L()],CC[A.m[ch]][2]]);
  b+=`<rect x="${B.x}" y="${B.y}" width="${B.w}" height="${items.length>4?92:56}" rx="16" fill="none" stroke="#dfe5f3" stroke-width="2"/>`;
  if(items.length>4){b+=keyRow(B,items.slice(0,3),B.y+28)+keyRow(B,items.slice(3),B.y+64)}else b+=keyRow(B,items,B.y+28);
  const top=B.y+(items.length>4?108:72),cs=Math.min((B.w-20)/8,(B.h-(top-B.y)-10)/8),ox=B.x+(B.w-cs*8)/2;
  A.g.forEach((row,yy)=>[...row].forEach((ch,xx)=>{const x=ox+xx*cs,y=top+yy*cs;b+=`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(cs)}" height="${f1(cs)}" fill="#fff" stroke="${INK}" stroke-width="1.3"/>`+tx(x+cs/2,y+cs/2+6,String(num[ch]),17,{anc:'middle',w:700,fill:'#777'})}));
  return{title:tr('Warnai Sesuai Angka','Color by Number'),ins:tr(`Warnai kotak sesuai angkanya. Gambar apa yang muncul?`,`Color each square by its number. What picture appears?`),body:b,ans:A.n[L()]}},
 salinpola(c){const B=box(),g=[3,4,5][c.age],pairs=[3,3,4][c.age],[ac]=COLORS[P.color],rh=B.h/pairs,cs=Math.min((rh-26)/g,(B.w/2-60)/g);let b='';
  for(let k=0;k<pairs;k++){const y=B.y+k*rh+(rh-cs*g)/2,lx=B.x+B.w/4-cs*g/2,rx=B.x+B.w*3/4-cs*g/2;
   const on=[];for(let q=0;q<g*g;q++)on.push(c.r()<(c.age===0?.34:.42));if(!on.some(Boolean))on[0]=true;
   for(let q=0;q<g*g;q++){const xx=q%g,yy=Math.floor(q/g);
    b+=`<rect x="${f1(lx+xx*cs)}" y="${f1(y+yy*cs)}" width="${f1(cs)}" height="${f1(cs)}" fill="${on[q]?ac:'#fff'}" stroke="${INK}" stroke-width="1.5"/>`+`<rect x="${f1(rx+xx*cs)}" y="${f1(y+yy*cs)}" width="${f1(cs)}" height="${f1(cs)}" fill="#fff" stroke="${INK}" stroke-width="1.5"/>`}
   b+=`<path d="M${f1(B.x+B.w/2-22)} ${f1(y+cs*g/2)}H${f1(B.x+B.w/2+18)}M${f1(B.x+B.w/2+8)} ${f1(y+cs*g/2-10)}l10 10-10 10" fill="none" stroke="#9a9a9a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`}
  return{title:tr('Salin Pola','Copy the Pattern'),ins:tr('Warnai kotak di kanan sama persis dengan pola di kiri.','Color the right grid to match the left one.'),body:b}},
 arahpanah(c){const B=box(),g=c.age===2?5:4,len=c.age===2?[5,7]:[3,4],ncode=3,ics=shuffle(themeIc(),c.r);let b='',tries=0;
  const start=[g-1,0],used=new Set([start+'']),codes=[],place={};
  while(codes.length<ncode&&tries++<400){let p=start.slice(),seq=[],seen=new Set([p+'']);const L0=len[0]+Math.floor(c.r()*(len[1]-len[0]+1));
   for(let s=0;s<L0;s++){const opts=[['u',-1,0],['d',1,0],['l',0,-1],['r',0,1]].filter(([,dy,dx])=>{const y=p[0]+dy,x=p[1]+dx;return y>=0&&x>=0&&y<g&&x<g&&!seen.has([y,x]+'')});if(!opts.length)break;const[k,dy,dx]=opts[Math.floor(c.r()*opts.length)];p=[p[0]+dy,p[1]+dx];seen.add(p+'');seq.push(k)}
   if(seq.length<len[0]||used.has(p+''))continue;used.add(p+'');place[p+'']=ics[codes.length];codes.push({seq,end:p})}
  let di=codes.length;for(let q=0;q<g*g&&di<Math.min(ics.length,codes.length+2);q++){const yy=Math.floor(c.r()*g),xx=Math.floor(c.r()*g);if(!used.has([yy,xx]+'')){used.add([yy,xx]+'');place[[yy,xx]+'']=ics[di++]}}
  const cs=Math.min(64,(B.h*.52)/g),ox=B.x+(B.w-cs*g)/2,oy=B.y+8;
  for(let yy=0;yy<g;yy++)for(let xx=0;xx<g;xx++){const x=ox+xx*cs,y=oy+yy*cs,k=place[[yy,xx]+''];b+=`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(cs)}" height="${f1(cs)}" fill="#fff" stroke="${INK}" stroke-width="1.5"/>`+(k?icon(k,x+cs*.12,y+cs*.12,cs*.76):'')}
  b+=`<path d="${star(ox+cs/2,oy+(g-.5)*cs+2,cs*.34,cs*.15)}" fill="#ffc400" stroke="${INK}" stroke-width="1.6"/>`;
  const ty=oy+cs*g+30,rh=(B.y+B.h-ty)/ncode,as=Math.min(30,(B.w-200)/7-6);
  codes.forEach((cd,i)=>{const y=ty+i*rh;b+=tx(B.x+4,y+as/2+6,tr(`Kode ${i+1}`,`Code ${i+1}`),15,{w:800});cd.seq.forEach((k,j)=>b+=arrowBox(B.x+78+j*(as+6),y,k,as));
   b+=`<rect x="${f1(B.x+B.w-110)}" y="${f1(y-8)}" width="104" height="${as+16}" rx="12" fill="none" stroke="#9a9a9a" stroke-width="2" stroke-dasharray="6 5"/>`});
  return{title:tr('Coding Arah Panah','Arrow Coding'),ins:tr('Mulai dari bintang, ikuti panah. Gambar yang kamu temukan di kotak.','Start at the star and follow the arrows. Draw what you find in the box.'),body:b,ans:codes.map((cd,i)=>`${i+1}) ${nm(place[cd.end+''])}`).join(', ')}},
 kodehuruf(c){const B=box(),pool=CODEW[P.lang][c.age===2?1:0].concat(c.age===2?CODEW[P.lang][0]:[]),nw=c.age===2?4:3,words=[],letters=new Set();
  for(const w of shuffle(pool,c.r)){const nl=new Set([...letters,...w]);if(nl.size>10)continue;words.push(w);w.split('').forEach(ch=>letters.add(ch));if(words.length>=nw)break}
  const keyL=shuffle([...letters],c.r),num=Object.fromEntries(keyL.map((ch,i)=>[ch,i+1])),[ac,tint]=COLORS[P.color],kw=Math.min(46,B.w/keyL.length);let b='';
  const kx=B.x+(B.w-kw*keyL.length)/2;keyL.forEach((ch,i)=>{const x=kx+i*kw;b+=`<rect x="${f1(x)}" y="${B.y}" width="${f1(kw)}" height="36" fill="${tint}" stroke="${INK}" stroke-width="1.5"/><rect x="${f1(x)}" y="${B.y+36}" width="${f1(kw)}" height="40" fill="#fff" stroke="${INK}" stroke-width="1.5"/>`+tx(x+kw/2,B.y+24,String(i+1),17,{anc:'middle',w:800,fill:ac})+tx(x+kw/2,B.y+65,ch,22,{anc:'middle',w:800})});
  const top=B.y+110,rh=(B.h-110)/words.length,ml=Math.max(...words.map(w=>w.length)),bs=Math.min(40,(B.w/2-36)/ml-5);
  words.forEach((w,i)=>{const y=top+i*rh+rh/2-bs;[...w].forEach((ch,j)=>{const x=B.x+j*(bs+5);b+=`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(bs)}" height="${f1(bs)}" rx="8" fill="${tint}" stroke="${INK}" stroke-width="1.4"/>`+tx(x+bs/2,y+bs/2+7,String(num[ch]),19,{anc:'middle',w:800})});
   const ax=B.x+B.w/2+10;b+=tx(B.x+B.w/2-12,y+bs/2+8,'=',24,{anc:'middle',w:800});[...w].forEach((_,j)=>b+=`<rect x="${f1(ax+j*(bs+5))}" y="${f1(y)}" width="${f1(bs)}" height="${f1(bs)}" rx="8" fill="#fff" stroke="${INK}" stroke-width="1.4"/>`)});
  return{title:tr('Kode Rahasia','Secret Code'),ins:tr('Ganti tiap angka dengan hurufnya. Kata apa itu?','Swap each number for its letter. What is the word?'),body:b,ans:words.join(', ')}}
});

/* maze */
function maze(cols,rows,r){const c=[...Array(rows)].map(()=>[...Array(cols)].map(()=>({n:1,e:1,s:1,w:1,v:0})));const st=[[0,0]];c[0][0].v=1;
 while(st.length){const[cy,cx]=st[st.length-1],nb=[[-1,0,'n','s'],[0,1,'e','w'],[1,0,'s','n'],[0,-1,'w','e']].map(([dy,dx,a,o])=>[cy+dy,cx+dx,a,o]).filter(([y,x])=>y>=0&&x>=0&&y<rows&&x<cols&&!c[y][x].v);
  if(!nb.length){st.pop();continue}const[y,x,a,o]=nb[Math.floor(r()*nb.length)];c[cy][cx][a]=0;c[y][x][o]=0;c[y][x].v=1;st.push([y,x])}
 c[0][0].w=0;c[rows-1][cols-1].e=0;return c}
function mazeD(c,ox,oy,cs){let p='';const rows=c.length,cols=c[0].length;c.forEach((row,y)=>row.forEach((q,x)=>{const X=f1(ox+x*cs),Y=f1(oy+y*cs),s=f1(cs);if(q.n)p+=`M${X} ${Y}h${s}`;if(q.w)p+=`M${X} ${Y}v${s}`;if(y===rows-1&&q.s)p+=`M${X} ${f1(oy+(y+1)*cs)}h${s}`;if(x===cols-1&&q.e)p+=`M${f1(ox+(x+1)*cs)} ${Y}v${s}`}));return p}
function mazeSol(c){const rows=c.length,cols=c[0].length,prev={},q=[[0,0]],seen=new Set(['0,0']);
 while(q.length){const[y,x]=q.shift();if(y===rows-1&&x===cols-1)break;for(const[dy,dx,w]of[[-1,0,'n'],[1,0,'s'],[0,1,'e'],[0,-1,'w']]){const ny=y+dy,nx=x+dx;if(ny<0||nx<0||ny>=rows||nx>=cols||c[y][x][w])continue;const k=ny+','+nx;if(seen.has(k))continue;seen.add(k);prev[k]=[y,x];q.push([ny,nx])}}
 const path=[];let cur=[rows-1,cols-1];while(cur){path.unshift(cur);cur=prev[cur[0]+','+cur[1]]}return path}

/* ---- special pages ---- */
function wrap(s,n){const out=[];let line='';for(const w of String(s).split(/\s+/)){if((line+' '+w).trim().length>n&&line){out.push(line);line=w}else line=(line+' '+w).trim()}if(line)out.push(line);return out}
function defTitle(){return tr('Buku Aktivitas ','Activity Book: ')+THEMES[P.theme].n[L()]}
function coverSvg(total,pw){const[ac,tint]=COLORS[P.color],st=P.cstyle,bg=st==='ceria'?ac:st==='pastel'?tint:'#fff',ink=st==='ceria'?'#fff':ac;
 const title=P.title||defTitle(),lines=wrap(title,15).slice(0,3),fs=lines.length>2?40:48;
 let s=`<rect width="${W}" height="${H}" fill="${bg}"/>`+(P.motif!=='polos'?`<rect width="${W}" height="${H}" fill="url(#mc)"/>`:'')+(st==='garis'?`<rect x="18" y="18" width="${W-36}" height="${H-36}" rx="28" fill="none" stroke="${ac}" stroke-width="4"/>`:'');
 if(P.shop)s+=tx(W/2,66,P.shop,18,{anc:'middle',fill:ink,w:800});
 const th=lines.length*fs*1.05+70;s+=`<rect x="52" y="92" width="${W-104}" height="${f1(th)}" rx="34" fill="#fff" stroke="${st==='ceria'?'none':ac}" stroke-width="3"/>`;
 lines.forEach((l,i)=>s+=tx(W/2,92+44+fs*.8+i*fs*1.05,l,fs,{anc:'middle',w:800,fill:st==='ceria'?ac:INK}));
 const ab=tr(`Usia ${AGES[P.age][1]} tahun`,`Ages ${AGES[P.age][2]}`),aw=ab.length*9+40;
 s+=`<rect x="${f1(W/2-aw/2)}" y="${f1(92+th-18)}" width="${f1(aw)}" height="36" rx="18" fill="${st==='ceria'?'#ffd23f':ac}"/>`+tx(W/2,92+th+6,ab,17,{anc:'middle',fill:st==='ceria'?'#1b2a5c':'#fff',w:800});
 const iy=92+th+40,ih=H-iy-130;
 if(coverImg)s+=`<clipPath id="cc"><rect x="60" y="${f1(iy)}" width="${W-120}" height="${f1(ih)}" rx="30"/></clipPath><image href="${coverImg}" x="60" y="${f1(iy)}" width="${W-120}" height="${f1(ih)}" preserveAspectRatio="xMidYMid slice" clip-path="url(#cc)"/><rect x="60" y="${f1(iy)}" width="${W-120}" height="${f1(ih)}" rx="30" fill="none" stroke="#fff" stroke-width="6"/>`;
 else{const ics=THEMES[P.theme].ic.slice(0,7),fill=i=>st==='garis'?'#fff':PAST[i%PAST.length],cx=W/2,cy=iy+ih/2,big=Math.min(230,ih*.62);
  s+=`<circle cx="${cx}" cy="${f1(cy)}" r="${f1(big*.72)}" fill="${st==='ceria'?'#ffffff33':'#ffffffaa'}"/>`;
  s+=icon(ics[0],cx-big/2,cy-big/2,big,false,fill(0));
  ics.slice(1).forEach((k,i)=>{const a=Math.PI*2*i/6-Math.PI/2+.5,R=Math.min(ih*.42,210),sz=Math.min(86,ih*.24);s+=icon(k,cx+R*1.15*Math.cos(a)-sz/2,cy+R*Math.sin(a)-sz/2,sz,false,fill(i+1))})}
 const bl=tr(`${pw} halaman latihan`,`${pw} practice pages`)+(P.key?tr(' + kunci jawaban',' + answer key'):''),bw=bl.length*8.6+44;
 s+=`<rect x="${f1(W/2-bw/2)}" y="${H-104}" width="${f1(bw)}" height="44" rx="22" fill="#fff" stroke="${ac}" stroke-width="2.5"/>`+tx(W/2,H-75,bl,18,{anc:'middle',fill:ac,w:800});
 s+=tx(W/2,H-34,tr(`${total} halaman`,`${total} pages`),13,{anc:'middle',fill:ink,w:600});
 return svgDoc(s,motifDefs(ac,'mc',st==='ceria'?'#fff':ac))}
function ownerSvg(no){const[ac]=COLORS[P.color],ics=THEMES[P.theme].ic;let b=tx(W/2,300,tr('Buku ini milik','This book belongs to'),34,{anc:'middle',w:800,fill:ac})+
 `<rect x="80" y="330" width="${W-160}" height="90" rx="24" fill="none" stroke="${ac}" stroke-width="3" stroke-dasharray="10 8"/>`+
 tx(110,500,tr('Usia','Age')+':',20)+`<path d="M170 502H280" stroke="${INK}" stroke-width="1.5"/>`+tx(310,500,tr('Kelas','Class')+':',20)+`<path d="M380 502H${W-110}" stroke="${INK}" stroke-width="1.5"/>`+
 tx(W/2,580,tr('Gambar dirimu di sini','Draw yourself here'),16,{anc:'middle',fill:'#777',w:600})+`<rect x="${W/2-110}" y="595" width="220" height="160" rx="22" fill="none" stroke="#c5cfe8" stroke-width="2.5"/>`;
 ics.slice(0,4).forEach((k,i)=>b+=icon(k,[70,W-150,70,W-150][i],[110,110,620,620][i],80));
 return frame({no},b)}
function tocSvg(rows,no){const[ac,tint]=COLORS[P.color];let b='';const top=200,rh=Math.min(52,560/Math.max(1,rows.length));
 rows.forEach((r,i)=>{const y=top+i*rh;b+=`<rect x="60" y="${f1(y)}" width="${W-120}" height="${f1(rh-8)}" rx="14" fill="${i%2?'#fff':tint}"/>`+tx(80,y+rh/2+2,r[0],18,{w:700})+tx(W-80,y+rh/2+2,r[1],18,{anc:'end',w:800,fill:ac})});
 return frame({label:tr('Daftar Isi','Contents'),title:tr('Daftar Isi','Contents'),no},b)}
function keySvg(cards,no){const[ac,tint]=COLORS[P.color],x0=46,y0=150,cw=(W-92-20)/3,ch=(H-92-y0+50-30)/4;let b='';
 cards.forEach((p,i)=>{const x=x0+(i%3)*(cw+10),y=y0+Math.floor(i/3)*(ch+8);
  b+=`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(cw)}" height="${f1(ch)}" rx="14" fill="none" stroke="${tint}" stroke-width="2.5"/>`+tx(x+10,y+22,`${tr('Hal.','p.')} ${p.no} · ${TYPES[p.t].n[L()]}`,11.5,{fill:ac,w:800});
  if(p.ans.maze){const{maze:m,cols,rows}=p.ans,cs=Math.min((cw-24)/(cols+1),(ch-40)/rows),ox=x+(cw-cs*cols)/2,oy=y+32;
   const pts=mazeSol(m).map(([yy,xx])=>`L${f1(ox+(xx+.5)*cs)} ${f1(oy+(yy+.5)*cs)}`).join('');
   b+=`<path d="${mazeD(m,ox,oy,cs)}" stroke="${INK}" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M${f1(ox-cs*.5)} ${f1(oy+cs*.5)}${pts}L${f1(ox+cs*(cols+.5))} ${f1(oy+cs*(rows-.5))}" stroke="#e63946" stroke-width="2.4" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`}
  else wrap(p.ans,19).slice(0,7).forEach((l,j)=>b+=tx(x+10,y+46+j*17,l,13.5,{w:600}))});
 return frame({label:tr('Kunci Jawaban','Answer Key'),title:tr('Kunci Jawaban','Answer Key'),no},b)}

/* ---- book ---- */
function pageFor(t,i,no,seed){const g=GEN[t]({i,r:rng(seed),age:P.age});return{svg:frame({label:TYPES[t].n[L()],title:g.title,ins:g.ins,name:true,no},g.body),ans:g.ans}}
function buildBook(){
 const ws=[];let no=4;
 ORDER.forEach(t=>{for(let i=0;i<(P.counts[t]||0);i++)ws.push({t,i,no:no++})});
 ws.forEach(p=>Object.assign(p,pageFor(p.t,p.i,p.no,P.seed*7919+p.no*104729)));
 const cards=P.key?ws.filter(p=>p.ans):[],keys=[];for(let i=0;i<cards.length;i+=12)keys.push(cards.slice(i,i+12));
 const total=3+ws.length+keys.length;
 const toc=ORDER.filter(t=>P.counts[t]>0).map(t=>{const ps=ws.filter(p=>p.t===t);return[TYPES[t].n[L()],ps.length>1?`${ps[0].no}–${ps[ps.length-1].no}`:String(ps[0].no)]});
 if(keys.length)toc.push([tr('Kunci Jawaban','Answer Key'),keys.length>1?`${no}–${no+keys.length-1}`:String(no)]);
 const pages=[{svg:coverSvg(total,ws.length),lab:'Cover'},{svg:ownerSvg(2),lab:'2'},{svg:tocSvg(toc,3),lab:'3'},...ws.map(p=>({svg:p.svg,lab:String(p.no)})),...keys.map((k,j)=>({svg:keySvg(k,no+j),lab:String(no+j)}))];
 return{pages,ws:ws.length,keys:keys.length,total}}


const FONTCSS=FONT_B64?`<style>@font-face{font-family:'Baloo 2';font-weight:400 800;src:url(data:font/woff2;base64,${FONT_B64}) format('woff2')}</style>`:'';
function raster(svg,width){return new Promise((res,rej)=>{const s=svg.replace('<defs>','<defs>'+FONTCSS),url=URL.createObjectURL(new Blob([s],{type:'image/svg+xml'})),img=new Image();
 img.onload=async()=>{try{await img.decode?.()}catch{}const c=document.createElement('canvas');c.width=width;c.height=Math.round(width*H/W);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(url);res(c)};
 img.onerror=e=>{URL.revokeObjectURL(url);rej(e)};img.src=url})}
const toBlob=(c,t,q)=>new Promise((r,j)=>c.toBlob(b=>b?r(b):j(new Error('blob')),t,q));
async function saveFile(filename,blob,msgEl){const dl=await BC.cap('downloads');
 if(dl){try{await dl.save({filename,data:blob});msgEl.textContent='Tersimpan: '+filename}catch{msgEl.textContent='Penyimpanan dibatalkan atau tidak diizinkan.'}return}
 try{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=filename;document.body.append(a);a.click();a.remove();msgEl.textContent='Mengunduh '+filename}catch{msgEl.textContent='Unduhan tidak tersedia di sini.'}}
function loadScript(src){return new Promise((r,j)=>{if(window.jspdf)return r();const s=document.createElement('script');s.src=src;s.onload=r;s.onerror=()=>j(new Error('load'));document.head.append(s)})}
const slug=()=>(P.title||defTitle()).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'worksheet';
Object.assign(BC.ws={},{PIX,CC,CODEW,W,H,COLORS,CNAME,MOTIF,AGES,THEMES,TYPES,ORDER,BASEW,ABC,P,distribute,frame,GEN,pageFor,buildBook,defTitle,raster,toBlob,saveFile,loadScript,slug,rng,letterSet,numMax,
 setCoverImg:v=>{coverImg=v},getCoverImg:()=>coverImg,save:()=>store.set('pk',P)});
})();
