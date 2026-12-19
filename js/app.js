
// ═══ STANDAR PERMENKES 2/2020 ═══
const TBU_L_M2SD=[46.1,50.8,54.4,57.3,59.7,61.7,63.3,64.8,66.2,67.5,68.7,69.9,71.0,72.1,73.1,74.1,75.0,76.0,76.9,77.7,78.6,79.4,80.2,81.0,81.7,82.5,83.3,84.1,84.8,85.5,86.1,86.7,87.3,87.9,88.5,89.1,89.7,90.3,90.9,91.4,92.0,92.5,93.0,93.5,94.0,94.5,95.1,95.6,96.1,96.6,97.1,97.6,98.1,98.6,99.1,99.6,100.2,100.7,101.2,101.7,102.3];
const TBU_L_M3SD=[44.2,48.9,52.4,55.3,57.6,59.6,61.2,62.7,64.0,65.2,66.4,67.6,68.6,69.6,70.6,71.6,72.5,73.3,74.2,75.0,75.8,76.5,77.2,78.0,78.7,79.3,79.9,80.5,81.1,81.7,82.3,82.8,83.4,83.9,84.4,84.9,85.5,86.0,86.5,87.0,87.5,88.0,88.4,88.9,89.4,89.8,90.3,90.7,91.2,91.6,92.1,92.5,93.0,93.4,93.9,94.3,94.7,95.2,95.6,96.1,96.6];
const TBU_P_M2SD=[45.4,49.8,53.0,55.6,57.8,59.6,61.2,62.7,64.0,65.3,66.5,67.7,68.9,70.0,71.0,72.0,73.0,74.0,74.9,75.8,76.7,77.5,78.4,79.2,80.0,80.8,81.5,82.2,82.9,83.6,84.3,84.9,85.6,86.2,86.8,87.4,88.0,88.6,89.2,89.8,90.4,91.0,91.6,92.2,92.8,93.4,94.0,94.6,95.2,95.8,96.4,97.0,97.6,98.2,98.8,99.4,100.0,100.7,101.3,101.9,102.6];
const TBU_P_M3SD=[43.6,47.8,51.0,53.5,55.6,57.4,58.9,60.3,61.7,62.9,64.1,65.2,66.3,67.3,68.3,69.3,70.2,71.1,72.0,72.8,73.7,74.5,75.2,76.0,76.7,77.5,78.1,78.8,79.5,80.1,80.7,81.3,81.9,82.5,83.1,83.6,84.2,84.7,85.3,85.8,86.3,86.8,87.4,87.9,88.4,88.9,89.3,89.8,90.3,90.7,91.2,91.7,92.1,92.6,93.0,93.4,93.9,94.3,94.7,95.2,95.6];
const BBU_L_M2SD=[2.5,3.4,4.3,5.0,5.6,6.0,6.4,6.7,6.9,7.1,7.4,7.6,7.7,7.9,8.1,8.3,8.4,8.6,8.8,8.9,9.1,9.2,9.4,9.5,9.7,9.8,10.0,10.1,10.2,10.4,10.5,10.7,10.8,10.9,11.0,11.2,11.3,11.4,11.5,11.6,11.8,11.9,12.0,12.1,12.2,12.4,12.5,12.6,12.7,12.8,12.9,13.1,13.2,13.3,13.4,13.5,13.6,13.7,13.8,14.0,14.1];
const BBU_L_M3SD=[2.1,2.9,3.8,4.4,4.9,5.3,5.7,5.9,6.2,6.4,6.6,6.8,6.9,7.1,7.2,7.4,7.5,7.7,7.8,8.0,8.1,8.2,8.4,8.5,8.6,8.8,8.9,9.0,9.1,9.2,9.4,9.5,9.6,9.7,9.8,9.9,10.0,10.1,10.2,10.3,10.4,10.5,10.6,10.7,10.8,10.9,11.0,11.1,11.2,11.3,11.4,11.5,11.6,11.7,11.8,11.9,12.0,12.1,12.2,12.3,12.4];
const BBU_P_M2SD=[2.4,3.2,3.9,4.5,5.0,5.4,5.7,6.0,6.3,6.5,6.7,6.9,7.0,7.2,7.4,7.6,7.7,7.9,8.1,8.2,8.4,8.6,8.7,8.9,9.0,9.2,9.4,9.5,9.7,9.8,10.0,10.1,10.3,10.4,10.5,10.7,10.8,10.9,11.1,11.2,11.3,11.5,11.6,11.7,11.8,12.0,12.1,12.2,12.3,12.4,12.6,12.7,12.8,12.9,13.0,13.2,13.3,13.4,13.5,13.6,13.7];
const BBU_P_M3SD=[2.0,2.7,3.4,4.0,4.4,4.8,5.1,5.3,5.6,5.8,5.9,6.1,6.3,6.4,6.6,6.7,6.9,7.0,7.2,7.3,7.5,7.6,7.8,7.9,8.1,8.2,8.4,8.5,8.6,8.8,8.9,9.0,9.1,9.3,9.4,9.5,9.6,9.7,9.8,9.9,10.1,10.2,10.3,10.4,10.5,10.6,10.7,10.8,10.9,11.0,11.1,11.2,11.3,11.4,11.5,11.6,11.7,11.8,11.9,12.0,12.1];

function normJK(jk){return String(jk||'L').trim().toUpperCase().startsWith('P')?'P':'L';}
function getTBU(u,jk){const idx=Math.min(60,u),k=normJK(jk);return{m2:(k==='P'?TBU_P_M2SD:TBU_L_M2SD)[idx],m3:(k==='P'?TBU_P_M3SD:TBU_L_M3SD)[idx]};}
function getBBU(u,jk){const idx=Math.min(60,u),k=normJK(jk);return{m2:(k==='P'?BBU_P_M2SD:BBU_L_M2SD)[idx],m3:(k==='P'?BBU_P_M3SD:BBU_L_M3SD)[idx]};}
function statusTBU(tb,u,jk){const r=getTBU(u,jk),v=parseNum(tb);if(!r.m2||v==null||isNaN(v)||v<=0)return{l:'—',cls:'badge-neutral',skor:0};if(v<r.m3)return{l:'Sangat Pendek',cls:'badge-severe',skor:-3};if(v<r.m2)return{l:'Pendek (Stunted)',cls:'badge-danger',skor:-2};return{l:'Normal',cls:'badge-ok',skor:0};}
function statusBBU(bb,u,jk){const r=getBBU(u,jk),v=parseNum(bb);if(!r.m2||v==null||isNaN(v)||v<=0)return{l:'—',cls:'badge-neutral'};if(v<r.m3)return{l:'BB Sangat Kurang',cls:'badge-severe'};if(v<r.m2)return{l:'BB Kurang',cls:'badge-danger'};return{l:'BB Normal',cls:'badge-ok'};}
function evalStunting(b){
  const lat=latestRiwayat(b.riwayatBB||[]);
  const rawTb=lat?.tb!=null&&lat.tb!==''?lat.tb:b.tb;
  const tb=parseNum(rawTb);
  if(tb==null||isNaN(tb)||tb<=0)return{stunted:false,severe:false};
  const tglU=lat?tglRiwayat(lat):'';
  const u=Math.min(60,tglU?hitungUsiaBulan(b.tglLahir,tglU):hitungUsia(b.tglLahir));
  const r=getTBU(u,b.jk||'L');
  return{stunted:Boolean(r.m2&&tb<r.m2),severe:Boolean(r.m3&&tb<r.m3)};
}
function cekStunting(b){return evalStunting(b).stunted;}
function cekSangatPendek(b){return evalStunting(b).severe;}

// ═══ JADWAL IMUNISASI (BERURUTAN SESUAI USIA) ═══
const IMUN_STAGES=[
  {stage:'Usia 0–24 Jam',items:[{jenis:'HB-0',label:'Hepatitis B (HB-0)'}]},
  {stage:'Usia 1 Bulan',items:[{jenis:'BCG',label:'BCG'},{jenis:'OPV-1',label:'OPV 1 (Polio Tetes)'}]},
  {stage:'Usia 2 Bulan',items:[{jenis:'DPT-HB-Hib 1',label:'DPT-HB-Hib 1'},{jenis:'OPV-2',label:'OPV 2'},{jenis:'PCV-1',label:'PCV 1'},{jenis:'RV-1',label:'Rotavirus 1 (RV1)'}]},
  {stage:'Usia 3 Bulan',items:[{jenis:'DPT-HB-Hib 2',label:'DPT-HB-Hib 2'},{jenis:'OPV-3',label:'OPV 3'},{jenis:'PCV-2',label:'PCV 2'},{jenis:'RV-2',label:'Rotavirus 2 (RV2)'}]},
  {stage:'Usia 4 Bulan',items:[{jenis:'DPT-HB-Hib 3',label:'DPT-HB-Hib 3'},{jenis:'OPV-4',label:'OPV 4'},{jenis:'IPV-1',label:'IPV 1'},{jenis:'RV-3',label:'Rotavirus 3 (RV3)'}]},
  {stage:'Usia 9 Bulan',items:[{jenis:'MR-1',label:'Campak-Rubella 1 (MR-1)'},{jenis:'IPV-2',label:'IPV 2'}]},
  {stage:'Usia 12 Bulan',items:[{jenis:'PCV-3',label:'PCV 3'}]},
  {stage:'Usia 18 Bulan',items:[{jenis:'DPT-HB-Hib 4',label:'DPT-HB-Hib 4 (Booster)'},{jenis:'MR-2',label:'Campak-Rubella 2 / MR Booster'}]},
];
const ALL_IMUN=IMUN_STAGES.flatMap(s=>s.items);

// ═══ DATA STORE ═══
const SK='dapindu_v1';
window.SK=SK;

// Helper proteksi session storage dari ekstensi / snooping (Mitigasi Celah 3)
function secureSaveSession(key, data) {
  try {
    const json = JSON.stringify(data);
    const encoded = btoa(encodeURIComponent(json));
    sessionStorage.setItem(key, encoded);
  } catch(e) {}
}
window.secureSaveSession = secureSaveSession;

function secureLoadSession(key) {
  try {
    const raw = sessionStorage.getItem(key);
    if (!raw) return null;
    const decoded = decodeURIComponent(atob(raw));
    return JSON.parse(decoded);
  } catch(e) {
    try { return JSON.parse(sessionStorage.getItem(key)); } catch(err) { return null; }
  }
}
window.secureLoadSession = secureLoadSession;

let db={konfig:{namaPosyandu:'Posyandu Ceria',desa:'Desa Lestari',kec:'Kec. Bahagia',kab:'Kab. Sehat'},balita:[],lansia:[],imunisasi:[],ibuHamil:[]};
let _applyingRemote=false; // Flag untuk prevent infinite loop saat Firebase update

// Firebase bridge — set by firebase-module.js after init
window._fbReady=false;
window._fbSave=null; // async (data) => {}
window._fbListen=null; // (onData) => unsubscribe

function setSyncStatus(state,label){
  const el=document.getElementById('syncStatus');
  const dot=el?.querySelector('.sync-dot');
  const lbl=document.getElementById('syncLabel');
  if(!el)return;
  el.className='sync-indicator '+state;
  if(dot)dot.className='sync-dot'+(state==='syncing'?' pulse':'');
  if(lbl)lbl.textContent=label;
  el.setAttribute('aria-label',label);
  el.title=label;
  const det=document.getElementById('fbStatusDetail');
  if(det)det.textContent=label;
}
window.setSyncStatus=setSyncStatus;

function escapeCopyText(value){
  return String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}
function tombolSalin(value,label){
  const text=String(value??'').trim();
  if(!text)return '';
  return `<button type="button" class="copy-btn" title="Salin ${label}" aria-label="Salin ${label}" data-copy="${encodeURIComponent(text)}" onclick="salinData(this,event)"><i class="ri-file-copy-line"></i></button>`;
}
function nilaiSalin(value,label){
  const text=String(value??'');
  const nameClass=label.startsWith('Nama ')?' copy-name-text':'';
  return `<span class="copy-value"><span class="copy-value-text${nameClass}">${escapeCopyText(text||'—')}</span>${tombolSalin(text,label)}</span>`;
}
async function salinData(button,event){
  event?.stopPropagation();
  const text=decodeURIComponent(button.dataset.copy||'');
  if(!text)return;
  try{
    if(navigator.clipboard?.writeText&&window.isSecureContext){
      await navigator.clipboard.writeText(text);
    }else{
      const field=document.createElement('textarea');
      field.value=text;
      field.setAttribute('readonly','');
      field.style.position='fixed';
      field.style.opacity='0';
      document.body.appendChild(field);
      field.select();
      let copied=false;
      try{copied=document.execCommand('copy');}finally{field.remove();}
      if(!copied)throw new Error('Clipboard copy was not available');
    }
    button.innerHTML='<i class="ri-check-line"></i>';
    setTimeout(()=>{if(button.isConnected)button.innerHTML='<i class="ri-file-copy-line"></i>';},1000);
    toast('Data berhasil disalin','success');
  }catch(error){
    console.error('[DAPINDU] Gagal menyalin data:',error);
    toast('Gagal menyalin data ke clipboard','error');
  }
}

function saveDB(){
  if(_applyingRemote) return; // Jangan save ke Firebase saat apply remote data
  // Simpan ke sessionStorage dengan proteksi encoding (Mitigasi Celah 3)
  secureSaveSession(SK,db);
  // Push ke Firebase jika tersedia
  if(window._fbSave){
    // Buat deep copy agar tidak ada referensi yang berubah saat async
    const snapshot=JSON.parse(JSON.stringify(db));
    window._fbSave(snapshot).catch(e=>{
      console.warn('[DAPINDU] saveDB firebase error:',e);
      setSyncStatus('offline','Offline — data lokal');
    });
  }
}

function loadDB(){
  console.log('[DEBUG] loadDB called');
  // Bersihkan data lama di localStorage jika masih tersisa
  try { localStorage.removeItem(SK); } catch(e){}
  let hasSavedSession=false;
  try{const r=secureLoadSession(SK);if(r){hasSavedSession=true;db={...db,...r};}}catch(e){}
  ['imunisasi','balita','lansia','ibuHamil'].forEach(k=>{if(!Array.isArray(db[k]))db[k]=[];});
  if(!db.konfig)db.konfig={namaPosyandu:'Posyandu Ceria',desa:'Desa Lestari',kec:'Kec. Bahagia',kab:'Kab. Sehat'};
  if(!hasSavedSession&&db.balita.length===0){
    db.balita=[
      {id:'b1',nama:'Aisyah Nur Fadila',namaIbu:'Siti Rohani',namaAyah:'Budi Santoso',tglLahir:'2023-06-15',jk:'P',posyandu:'Posyandu Panda',bb:7.2,tb:67,lk:44,lla:13,alamat:'Jl. Melati No.12',nik:'',kk:'',nikIbu:'',nikAyah:'',anakKe:1,riwayatBB:[{tanggal:'2024-06-15',bulan:'2024-06',bb:7.2,tb:67,lk:44,lla:13}]},
      {id:'b2',nama:'Bima Sakti Wijaya',namaIbu:'Dewi Rahayu',namaAyah:'Hendra W',tglLahir:'2022-11-20',jk:'L',posyandu:'Posyandu Kanguru',bb:11.5,tb:82,lk:47,lla:15,alamat:'Jl. Anggrek No.5',nik:'',kk:'',nikIbu:'',nikAyah:'',anakKe:2,riwayatBB:[{tanggal:'2024-01-20',bulan:'2024-01',bb:10.8,tb:79,lk:46,lla:14},{tanggal:'2024-06-20',bulan:'2024-06',bb:11.5,tb:82,lk:47,lla:15}]},
      {id:'b3',nama:'Cahaya Putri Lestari',namaIbu:'Nur Aini',namaAyah:'Sugeng P',tglLahir:'2023-12-01',jk:'P',posyandu:'Posyandu Panda',bb:5.8,tb:60,lk:38,lla:11,alamat:'Jl. Kenanga No.8',nik:'',kk:'',nikIbu:'',nikAyah:'',anakKe:1,riwayatBB:[{tanggal:'2024-06-10',bulan:'2024-06',bb:5.8,tb:60,lk:38,lla:11}]},
    ];
    db.imunisasi=[
      {id:'i1',balitaId:'b1',jenis:'HB-0',tanggal:'2023-06-15'},{id:'i2',balitaId:'b1',jenis:'BCG',tanggal:'2023-07-15'},
      {id:'i3',balitaId:'b1',jenis:'DPT-HB-Hib 1',tanggal:'2023-08-15'},{id:'i4',balitaId:'b1',jenis:'DPT-HB-Hib 2',tanggal:'2023-09-15'},
      {id:'i5',balitaId:'b2',jenis:'HB-0',tanggal:'2022-11-20'},{id:'i6',balitaId:'b2',jenis:'BCG',tanggal:'2022-12-20'},
      {id:'i7',balitaId:'b2',jenis:'DPT-HB-Hib 1',tanggal:'2023-01-20'},{id:'i8',balitaId:'b2',jenis:'DPT-HB-Hib 2',tanggal:'2023-02-20'},
      {id:'i9',balitaId:'b2',jenis:'DPT-HB-Hib 3',tanggal:'2023-03-20'},{id:'i10',balitaId:'b2',jenis:'MR-1',tanggal:'2023-08-20'},
    ];
    db.lansia=[
      {id:'l1',nama:'Sutini Wahyuni',tglLahir:'1958-03-10',alamat:'Jl. Cempaka No.3',nik:'',kk:'',td:'130/85',gula:118,asamUrat:5.2,kolesterol:190,riwayat:'Hipertensi ringan',riwayatPemeriksaan:[{tanggal:'2024-01-15',bulan:'2024-01',td:'128/82',gula:115,asamUrat:5.0,kolesterol:185},{tanggal:'2024-06-18',bulan:'2024-06',td:'130/85',gula:118,asamUrat:5.2,kolesterol:190}]},
      {id:'l2',nama:'Raharjo Santoso',tglLahir:'1952-07-25',alamat:'Jl. Mangga No.11',nik:'',kk:'',td:'148/92',gula:165,asamUrat:7.8,kolesterol:240,riwayat:'Diabetes tipe 2, Hiperurisemia',riwayatPemeriksaan:[{tanggal:'2024-01-20',bulan:'2024-01',td:'145/90',gula:158,asamUrat:7.2,kolesterol:235},{tanggal:'2024-06-22',bulan:'2024-06',td:'148/92',gula:165,asamUrat:7.8,kolesterol:240}]},
    ];
    saveDB();
  }
  migrateRiwayatTanggal();
}
loadDB();
window.db=db;

// ═══ HELPERS ═══
function todayISO(){const n=new Date();return `${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}-${String(n.getDate()).padStart(2,'0')}`;}
function tglRiwayat(r){if(!r)return'';if(r.tanggal)return normalizeTglPencatatan(r.tanggal)||r.tanggal;if(r.bulan)return normalizeTglPencatatan(r.bulan)||r.bulan+'-15';return'';}
function bulanRiwayat(r){const t=tglRiwayat(r);return t?t.slice(0,7):(r.bulan||'');}
function normalizeTglPencatatan(tgl){
  if(!tgl)return'';
  const s=String(tgl).trim();
  if(/^\d{4}-\d{2}-\d{2}$/.test(s))return s;
  if(/^\d{4}-\d{2}$/.test(s))return s+'-15';
  return parseTglInput(s)||'';
}
function hitungUsiaBulan(tglLahir,tglUkur){
  if(!tglLahir||!tglUkur)return 0;
  const nl=normalizeTglPencatatan(tglLahir);
  const nt=normalizeTglPencatatan(tglUkur);
  if(!nl||!nt)return 0;
  const l=new Date(nl+'T00:00:00');
  const t=new Date(nt+'T00:00:00');
  if(isNaN(l.getTime())||isNaN(t.getTime())||t<l)return 0;
  let months=(t.getFullYear()-l.getFullYear())*12+(t.getMonth()-l.getMonth());
  if(t.getDate()<l.getDate())months--;
  return Math.max(0,Math.min(60,months));
}
function sortRiwayatAsc(arr){return[...arr].sort((a,z)=>tglRiwayat(a).localeCompare(tglRiwayat(z)));}
function latestRiwayat(arr){const s=sortRiwayatAsc(arr||[]);return s.length?s[s.length-1]:null;}
function latestLansiaField(rp,key){
  const sorted=sortRiwayatAsc(rp||[]).slice().reverse();
  const hit=sorted.find(r=>r[key]!=null&&r[key]!=='');
  return hit?hit[key]:null;
}
function syncLansiaSnapshot(l){
  if(!l)return l;
  const rp=l.riwayatPemeriksaan||[];
  const td=latestLansiaField(rp,'td');
  const gula=latestLansiaField(rp,'gula');
  const au=latestLansiaField(rp,'asamUrat');
  const kol=latestLansiaField(rp,'kolesterol');
  if(td)l.td=td;else delete l.td;
  if(gula!=null)l.gula=gula;else delete l.gula;
  if(au!=null)l.asamUrat=au;else delete l.asamUrat;
  if(kol!=null)l.kolesterol=kol;else delete l.kolesterol;
  return l;
}
function makeRiwayatEntry(tanggal,data){const t=normalizeTglPencatatan(tanggal);return{...data,tanggal:t,bulan:t.slice(0,7)};}
function validateTglPencatatan(tgl,tglLahir){
  const t=normalizeTglPencatatan(tgl);
  if(!t)return'Format tanggal tidak valid';
  const u=new Date(t+'T00:00:00'),now=new Date();now.setHours(0,0,0,0);
  if(u>now)return'Tanggal tidak boleh di masa depan';
  if(tglLahir){const l=new Date(tglLahir+'T00:00:00');if(u<l)return'Tanggal pemeriksaan harus setelah tanggal lahir';}
  return null;
}
function migrateRiwayatTanggal(){
  db.balita.forEach(b=>(b.riwayatBB||[]).forEach(r=>{if(!r.tanggal&&r.bulan)r.tanggal=r.bulan+'-15';if(r.tanggal&&!r.bulan)r.bulan=r.tanggal.slice(0,7);}));
  db.lansia.forEach(l=>{
    (l.riwayatPemeriksaan||[]).forEach(r=>{if(!r.tanggal&&r.bulan)r.tanggal=r.bulan+'-15';if(r.tanggal&&!r.bulan)r.bulan=r.tanggal.slice(0,7);});
    syncLansiaSnapshot(l);
  });
}
function hitungUsia(tgl){return hitungUsiaBulan(tgl,todayISO());}
function hitungUsiaDetail(tgl){
  const lahir=new Date(tgl);
  const sekarang=new Date();
  let bulan=sekarang.getMonth()-lahir.getMonth();
  let hari=sekarang.getDate()-lahir.getDate();
  let tahun=sekarang.getFullYear()-lahir.getFullYear();
  if(hari<0){bulan--;hari+=new Date(sekarang.getFullYear(),sekarang.getMonth(),0).getDate();}
  if(bulan<0){tahun--;bulan+=12;}
  if(tahun>0)return `${tahun} tahun ${bulan} bulan ${hari} hari`;
  if(bulan>0)return `${bulan} bulan ${hari} hari`;
  return `${hari} hari`;
}
function hitungUsiaThn(tgl){const l=new Date(tgl),n=new Date();let y=n.getFullYear()-l.getFullYear();if(n.getMonth()<l.getMonth()||(n.getMonth()===l.getMonth()&&n.getDate()<l.getDate()))y--;return Math.max(0,y);}
function hitungUsiaAtDate(tglLahir,tglTarget){return hitungUsiaBulan(tglLahir,tglTarget);}
function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,7);}
function fmt(d){return d?new Date(d).toLocaleDateString('id-ID',{day:'2-digit',month:'short',year:'numeric'}):'-';}
function fmtBulan(ym){if(!ym)return'—';const[y,m]=ym.split('-');const nm=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];return (nm[parseInt(m)-1]||m)+' '+y;}
// Format desimal koma (Indonesian locale)
function fmtDes(n,d=1){if(n==null||isNaN(n))return'—';return Number(n).toLocaleString('id-ID',{minimumFractionDigits:0,maximumFractionDigits:d});}
// Format tanggal: yyyy-mm-dd -> dd/mm/yyyy
function fmtTglDisplay(yyyymmdd){
  if(!yyyymmdd)return'';
  const[yyyy,mm,dd]=yyyymmdd.split('-');
  return`${dd}/${mm}/${yyyy}`;
}
// Parse tanggal: dd/mm/yyyy atau dd-mm-yyyy atau yyyy-mm-dd -> yyyy-mm-dd
function parseTglInput(ddmmyyyy){
  if(!ddmmyyyy)return'';
  const s=String(ddmmyyyy).trim();
  if(/^\d{4}-\d{2}-\d{2}$/.test(s))return s;
  const parts=s.includes('/')?s.split('/'):s.split('-');
  if(parts.length!==3)return'';
  const[dd,mm,yyyy]=parts;
  if(!dd||!mm||!yyyy||yyyy.length!==4)return'';
  return`${yyyy}-${String(mm).padStart(2,'0')}-${String(dd).padStart(2,'0')}`;
}
// Parse input value that may use comma as decimal separator
function parseNum(v){if(v===''||v==null)return null;return parseFloat(String(v).replace(',','.'));}

function toast(msg,type='success'){
  const c=document.getElementById('toastC'),t=document.createElement('div');
  t.className=`toast ${type}`;
  t.innerHTML=`<i class="ri-${type==='success'?'checkbox-circle':'error-warning'}-line" style="color:${type==='success'?'var(--mint)':'var(--coral)'}"></i>${msg}`;
  c.appendChild(t);
  setTimeout(()=>{t.style.opacity='0';t.style.transform='translateX(30px)';t.style.transition='.3s';setTimeout(()=>t.remove(),300);},3000);
}
function openModal(id){document.getElementById(id).classList.add('open');}
function closeModal(id){document.getElementById(id).classList.remove('open');}
function toggleSidebar(){const sb=document.getElementById('sidebar'),ov=document.getElementById('sov');sb.classList.toggle('open');ov.style.display=sb.classList.contains('open')?'block':'none';}

// STATUS HELPERS
function statusTD(td){
  if(!td)return{l:'—',cls:'badge-neutral',color:'#94a3b8'};
  const[s,d]=td.split('/').map(Number);
  if(isNaN(s)||isNaN(d))return{l:td,cls:'badge-neutral',color:'#94a3b8'};
  if(s>=180||d>=120)return{l:'Krisis Hipertensi',cls:'badge-severe',color:'#7f1d1d'};
  if(s>=160||d>=100)return{l:'Hipertensi Derajat 2',cls:'badge-danger',color:'#ef4444'};
  if(s>=140||d>=90)return{l:'Hipertensi Derajat 1',cls:'badge-warn',color:'#f59e0b'};
  if(s>=130||d>=80)return{l:'Pra-Hipertensi',cls:'badge-warn',color:'#eab308'};
  if(s<90)return{l:'Hipotensi',cls:'badge-warn',color:'#60a5fa'};
  return{l:'Normal',cls:'badge-ok',color:'#22c55e'};
}
// BB/U lengkap: tambah +1SD (risiko lebih) dan +2SD (lebih), +3SD (obesitas)
const BBU_L_P1SD=[3.9,5.1,6.3,7.2,7.8,8.4,8.8,9.2,9.6,9.9,10.2,10.5,10.8,11.0,11.3,11.5,11.7,12.0,12.2,12.5,12.7,12.9,13.2,13.4,13.6,13.9,14.1,14.3,14.5,14.8,15.0,15.2,15.4,15.6,15.8,16.0,16.4,16.4,16.6,16.8,17.0,17.2,17.4,17.6,17.8,18.0,18.2,18.4,18.6,18.8,19.0,19.2,19.4,19.6,19.6,20.0,20.2,20.4,20.6,20.8,21.0];
const BBU_P_P1SD=[3.7,4.8,5.8,6.6,7.3,7.8,8.2,8.6,9.0,9.3,9.6,9.9,10.1,10.4,10.6,10.9,11.1,11.4,11.6,11.8,12.1,12.3,12.5,12.8,13.0,13.3,13.5,13.7,14.0,14.2,14.4,14.7,14.9,15.1,15.4,15.6,16.0,16.0,16.3,16.5,16.7,16.9,17.2,17.4,17.6,17.8,18.1,18.3,18.5,18.8,19.0,19.2,19.4,19.7,20.1,20.1,20.3,20.6,20.8,21.0,21.2];
function statusBBULengkap(bb,u,jk){
  const v=parseNum(bb);
  if(v==null||isNaN(v))return{l:'—',cls:'badge-neutral'};
  const idx=Math.min(60,u),k=normJK(jk);
  const m2=(k==='P'?BBU_P_M2SD:BBU_L_M2SD)[idx];
  const m3=(k==='P'?BBU_P_M3SD:BBU_L_M3SD)[idx];
  const p1=(k==='P'?BBU_P_P1SD:BBU_L_P1SD)[idx];
  if(v<m3)return{l:'BB Sangat Kurang',cls:'badge-severe'};
  if(v<m2)return{l:'BB Kurang',cls:'badge-danger'};
  if(p1&&v>p1)return{l:'Risiko Gizi Lebih / Obesitas',cls:'badge-danger'};
  return{l:'BB Normal',cls:'badge-ok'};
}

function statusGula(g){
  if(g==null)return{l:'—',cls:'badge-neutral',color:'#94a3b8'};
  if(g>=200)return{l:'Diabetes (≥200)',cls:'badge-danger',color:'#ef4444'};
  if(g>=140)return{l:'Pra-Diabetes',cls:'badge-warn',color:'#f59e0b'};
  if(g<70)return{l:'Hipoglikemia (<70)',cls:'badge-danger',color:'#7c3aed'};
  if(g<80)return{l:'Gula Rendah',cls:'badge-warn',color:'#6d28d9'};
  return{l:'Normal (80-139)',cls:'badge-ok',color:'#22c55e'};
}
function statusAU(au){if(au==null)return{l:'—',cls:'badge-neutral',color:'#94a3b8'};if(au>7)return{l:'Tinggi (risiko Gout)',cls:'badge-danger',color:'#ef4444'};if(au>6)return{l:'Batas Atas',cls:'badge-warn',color:'#f59e0b'};if(au<2.5)return{l:'Rendah',cls:'badge-warn',color:'#6d28d9'};return{l:'Normal (2,5–6)',cls:'badge-ok',color:'#22c55e'};}
function statusKol(k){if(k==null)return{l:'—',cls:'badge-neutral',color:'#94a3b8'};if(k>=240)return{l:'Tinggi (≥240)',cls:'badge-danger',color:'#ef4444'};if(k>=200)return{l:'Batas (200-239)',cls:'badge-warn',color:'#f59e0b'};return{l:'Normal',cls:'badge-ok',color:'#22c55e'};}
function overallLansia(l){
  const ss=[statusTD(l.td),statusGula(l.gula),statusAU(l.asamUrat),statusKol(l.kolesterol)];
  if(ss.some(s=>s.cls==='badge-severe'||s.cls==='badge-danger'))return{l:'Perlu Perhatian',cls:'badge-danger'};
  if(ss.some(s=>s.cls==='badge-warn'))return{l:'Pantau',cls:'badge-warn'};
  if(ss.every(s=>s.cls==='badge-neutral'))return{l:'Belum Diperiksa',cls:'badge-neutral'};
  return{l:'Baik',cls:'badge-ok'};
}

// ═══ NAVIGATION ═══
function closeQuickAddMenu(returnFocus=false){
  const menu=document.getElementById('quickAddMenu');
  if(!menu)return;
  menu.classList.remove('open');
  menu.setAttribute('aria-hidden','true');
  menu.inert=true;
  document.querySelectorAll('#quickAddToggle,.page-add-btn').forEach(button=>button.setAttribute('aria-expanded','false'));
  if(returnFocus&&_quickAddAnchor)_quickAddAnchor.focus();
  _quickAddAnchor=null;
}
let _quickAddAnchor=null;
function toggleQuickAddMenu(anchor){
  const menu=document.getElementById('quickAddMenu');
  if(!menu||!anchor)return;
  if(menu.classList.contains('open')&&_quickAddAnchor===anchor){closeQuickAddMenu();return;}
  closeMobileFab();
  closeQuickAddMenu();
  _quickAddAnchor=anchor;
  menu.classList.add('open');
  menu.setAttribute('aria-hidden','false');
  menu.inert=false;
  anchor.setAttribute('aria-expanded','true');
  const rect=anchor.getBoundingClientRect(),width=menu.offsetWidth||230,height=menu.offsetHeight||166;
  menu.style.left=`${Math.max(10,Math.min(rect.right-width,window.innerWidth-width-10))}px`;
  menu.style.top=`${Math.max(10,Math.min(rect.bottom+9,window.innerHeight-height-10))}px`;
}
function closeMobileFab(returnFocus=false){
  const fab=document.getElementById('mobileFab');
  const button=document.getElementById('mobileFabTrigger');
  const menu=document.getElementById('mobileFabMenu');
  if(!fab||!button||!menu)return;
  fab.classList.remove('open');
  button.setAttribute('aria-expanded','false');
  menu.setAttribute('aria-hidden','true');
  menu.inert=true;
  if(returnFocus)button.focus();
}
function toggleMobileFab(){
  const fab=document.getElementById('mobileFab');
  const button=document.getElementById('mobileFabTrigger');
  const menu=document.getElementById('mobileFabMenu');
  if(!fab||!button||!menu)return;
  closeQuickAddMenu();
  const opening=fab.classList.toggle('open');
  button.setAttribute('aria-expanded',String(opening));
  menu.setAttribute('aria-hidden',String(!opening));
  menu.inert=!opening;
}
document.addEventListener('click',event=>{
  const fab=document.getElementById('mobileFab');
  if(fab?.classList.contains('open')&&!fab.contains(event.target))closeMobileFab();
  const quickMenu=document.getElementById('quickAddMenu');
  if(quickMenu?.classList.contains('open')&&!quickMenu.contains(event.target)&&!event.target.closest('#quickAddToggle,.page-add-btn'))closeQuickAddMenu();
});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&document.getElementById('mobileFab')?.classList.contains('open'))closeMobileFab(true);
  if(event.key==='Escape'&&document.getElementById('quickAddMenu')?.classList.contains('open'))closeQuickAddMenu(true);
});
function toggleMobileMore(){
  const menu=document.getElementById('mobileMoreMenu');
  const button=document.querySelector('.mobile-more-toggle');
  if(!menu||!button)return;
  const opening=menu.classList.toggle('open');
  button.setAttribute('aria-expanded',String(opening));
}
function showPage(page){
  console.log('[DEBUG] showPage called with:', page);
  closeMobileFab();
  closeQuickAddMenu();
  document.body.classList.toggle('report-no-quick-add',page==='laporan');
  document.getElementById('appTopbar')?.setAttribute('data-page',page);
  document.querySelectorAll('.nav-item').forEach(n=>n.classList.toggle('active',n.dataset.page===page));
  // sync bottom nav
  document.querySelectorAll('.bnav-item').forEach(n=>n.classList.toggle('active',n.dataset.page===page||(n.classList.contains('mobile-more-toggle')&&['pengguna','konfig','imunisasi','laporan'].includes(page))));
  const mobileMore=document.getElementById('mobileMoreMenu');
  const mobileMoreButton=document.querySelector('.mobile-more-toggle');
  mobileMore?.classList.remove('open');
  mobileMoreButton?.setAttribute('aria-expanded','false');
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById('page-'+page).classList.add('active');
  const map={dashboard:'Dashboard',balita:'Data Balita',imunisasi:'Imunisasi',ibuHamil:'Data Ibu Hamil',lansia:'Data Lansia',laporan:'Laporan & Ekspor',konfig:'Konfigurasi',pengguna:'Manajemen Pengguna'};
  const sub={dashboard:'Ringkasan Data Posyandu',balita:'Pencatatan & Pertumbuhan Balita',imunisasi:'Pencatatan Imunisasi Balita',ibuHamil:'Pemantauan Kehamilan & Kunjungan ANC',lansia:'Pemeriksaan Kesehatan Lansia',laporan:'Ekspor PDF Laporan',konfig:'Pengaturan Identitas Posyandu',pengguna:'Kelola Akun & Role Pengguna'};
  document.getElementById('tbTitle').textContent=map[page]||page;
  document.getElementById('tbMeta').textContent=sub[page]||'';
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sov').style.display='none';
  // Guard: halaman admin-only tidak bisa diakses role non-admin
  const adminPages = ['pengguna', 'konfig'];
  if (adminPages.includes(page) && window._currentUserRole && window._currentUserRole !== 'admin') {
    showPage('dashboard');
    return;
  }

  if(page==='dashboard')renderDashboard();
  if(page==='balita')renderBalita();
  if(page==='ibuHamil')renderIbuHamil(true);
  if(page==='lansia')renderLansia();
  if(page==='imunisasi'){renderImunForm();renderRiwayatImun();renderImunFollowups();}
  if(page==='laporan')renderLaporan();
  if(page==='konfig')renderKonfig();
  if(page==='pengguna')renderPengguna();
}
document.querySelectorAll('.nav-item').forEach(el=>el.addEventListener('click',()=>showPage(el.dataset.page)));

// FULLSCREEN
function toggleFullscreen(){
  const icon=document.getElementById('fsIcon');
  if(!document.fullscreenElement){
    document.documentElement.requestFullscreen().catch(()=>{});
    icon.className='ri-fullscreen-exit-line';
  } else {
    document.exitFullscreen();
    icon.className='ri-fullscreen-line';
  }
}
document.addEventListener('fullscreenchange',()=>{
  const icon=document.getElementById('fsIcon');
  if(icon)icon.className=document.fullscreenElement?'ri-fullscreen-exit-line':'ri-fullscreen-line';
});

// ═══ DASHBOARD ═══
let _dc={};
function getLast12Months(){const m=[],n=new Date();for(let i=11;i>=0;i--){const d=new Date(n.getFullYear(),n.getMonth()-i,1);m.push(`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`);}return m;}
function balitaSudahDiukur(b){
  const lat=latestRiwayat(b.riwayatBB||[]);
  const tb=lat?.tb!=null&&lat.tb!==''?lat.tb:b.tb;
  const value=parseNum(tb);
  return value!=null&&!isNaN(value)&&value>0;
}

function renderDashboard(){
  const role=window._currentUserRole||'kader',isBidan=role==='bidan',isAdmin=role==='admin';
  const jB=db.balita.length,jL=db.lansia.length;
  const stList=db.balita.filter(b=>cekStunting(b));
  const lRisiko=db.lansia.filter(l=>overallLansia(l).cls==='badge-danger').length;
  const lPantau=db.lansia.filter(l=>overallLansia(l).cls==='badge-warn').length;
  const now=new Date(),nowYM=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}`;
  const bBulanIni=db.balita.filter(b=>(b.riwayatBB||[]).some(r=>bulanRiwayat(r)===nowYM)).length;
  const lBulanIni=db.lansia.filter(l=>(l.riwayatPemeriksaan||[]).some(r=>bulanRiwayat(r)===nowYM)).length;
  const bumil=db.ibuHamil||[];
  const bumilBulanIni=bumil.reduce((n,i)=>n+(i.riwayatANC||[]).filter(r=>String(r.tanggal||'').startsWith(nowYM)&&r.jenisCatatan==='pengukuran-bulanan').length,0);
  const bumilPending=bumil.reduce((n,i)=>n+(i.riwayatANC||[]).filter(catatanKaderPerluTinjauan).length,0);
  const bumilFlags=getBumilDashboardAlerts();
  const stTerukur=db.balita.filter(balitaSudahDiukur).length;
  const stPct=stTerukur>0?Math.round(stList.length/stTerukur*100):0;
  const stPctLabel=stTerukur>0?`${stPct}% terukur`:'Belum diukur';

  const adminStatCards=`
    <div class="stat-card teal admin-domain-stat" onclick="showPage('balita')" style="cursor:pointer"><div class="stat-head"><div class="stat-icon-box teal"><i class="ri-emotion-line"></i></div><span class="stat-pill">${bBulanIni} diukur bulan ini</span></div><div class="stat-label">Balita</div><div class="stat-val">${jB}<span class="stat-unit"> terdaftar</span></div><div class="admin-stat-detail"><span class="admin-detail-dot coral"></span><span><strong>${stList.length}</strong> potensi stunting</span><i class="ri-arrow-right-s-line"></i></div></div>
    <div class="stat-card mint admin-domain-stat" onclick="showPage('ibuHamil')" style="cursor:pointer"><div class="stat-head"><div class="stat-icon-box mint"><i class="ri-parent-line"></i></div><span class="stat-pill">${bumilBulanIni} ukur bulan ini</span></div><div class="stat-label">Ibu Hamil</div><div class="stat-val">${bumil.length}<span class="stat-unit"> terdaftar</span></div><div class="admin-stat-detail"><span class="admin-detail-dot ${bumilFlags.length?'coral':'mint'}"></span><span><strong>${bumilPending}</strong> catatan kader · <strong>${bumilFlags.length}</strong> ibu dengan penanda</span><i class="ri-arrow-right-s-line"></i></div></div>
    <div class="stat-card amber admin-domain-stat" onclick="showPage('lansia')" style="cursor:pointer"><div class="stat-head"><div class="stat-icon-box amber"><i class="ri-user-star-line"></i></div><span class="stat-pill">${lBulanIni} periksa bulan ini</span></div><div class="stat-label">Lansia</div><div class="stat-val">${jL}<span class="stat-unit"> terdaftar</span></div><div class="admin-stat-detail"><span class="admin-detail-dot ${lRisiko?'coral':'mint'}"></span><span><strong>${lRisiko}</strong> perlu perhatian · ${lPantau} dipantau</span><i class="ri-arrow-right-s-line"></i></div></div>`;
  const standardStatCards=`
    <div class="stat-card teal" onclick="showPage('balita')" style="cursor:pointer">
      <div class="stat-head">
        <div class="stat-icon-box teal"><i class="ri-emotion-line"></i></div>
        <span class="stat-pill">${bBulanIni} diukur bln ini</span>
      </div>
      <div class="stat-label">Balita Terdaftar</div>
      <div class="stat-val">${jB}<span class="stat-unit"> anak</span></div>
    </div>
    <div class="stat-card mint" onclick="showPage('ibuHamil')" style="cursor:pointer">
      <div class="stat-head">
        <div class="stat-icon-box mint"><i class="ri-parent-line"></i></div>
        <span class="stat-pill">${bumilBulanIni} pengukuran bln ini</span>
      </div>
      <div class="stat-label">Ibu Hamil Terdaftar</div>
      <div class="stat-val">${bumil.length}<span class="stat-unit"> orang</span></div>
    </div>
    ${!isBidan?`<div class="stat-card mint" onclick="showPage('lansia')" style="cursor:pointer"><div class="stat-head"><div class="stat-icon-box mint"><i class="ri-parent-line"></i></div><span class="stat-pill">${lBulanIni} periksa bln ini</span></div><div class="stat-label">Lansia Terdaftar</div><div class="stat-val">${jL}<span class="stat-unit"> orang</span></div></div>`:''}
    ${role==='admin'||isBidan?`<div class="stat-card purple" onclick="showPage('ibuHamil')" style="cursor:pointer"><div class="stat-head"><div class="stat-icon-box ${bumilPending?'coral':'mint'}"><i class="ri-file-search-line"></i></div><span class="stat-pill ${bumilPending?'warn':'ok'}">menunggu tinjauan</span></div><div class="stat-label">Catatan Kader</div><div class="stat-val">${bumilPending}<span class="stat-unit"> catatan</span></div></div><div class="stat-card amber" onclick="showPage('ibuHamil')" style="cursor:pointer"><div class="stat-head"><div class="stat-icon-box ${bumilFlags.length?'coral':'mint'}"><i class="ri-heart-pulse-line"></i></div><span class="stat-pill">penanda klinis</span></div><div class="stat-label">Perlu Ditinjau</div><div class="stat-val">${bumilFlags.length}<span class="stat-unit"> ibu</span></div></div>`:''}
    ${isAdmin?`<div class="stat-card purple" onclick="showPage('balita')" style="cursor:pointer">
      <div class="stat-head">
        <div class="stat-icon-box ${stList.length>0?'coral':'mint'}"><i class="ri-ruler-2-line"></i></div>
        <span class="stat-pill ${stList.length>0?'warn':stTerukur>0?'ok':''}">${stPctLabel}</span>
      </div>
      <div class="stat-label">Potensi Stunting</div>
      <div class="stat-val">${stList.length}<span class="stat-unit"> anak</span></div>
    </div>
    <div class="stat-card purple" onclick="showPage('lansia')" style="cursor:pointer">
      <div class="stat-head"><div class="stat-icon-box ${lRisiko>0?'coral':'amber'}"><i class="ri-heart-pulse-line"></i></div><span class="stat-pill ${lRisiko>0?'warn':''}">${lPantau} dipantau</span></div>
      <div class="stat-label">Lansia Perlu Perhatian</div><div class="stat-val">${lRisiko}<span class="stat-unit"> orang</span></div>
    </div>`:''}`;
  const statCards=isAdmin?adminStatCards:standardStatCards;
  document.getElementById('statsGrid').innerHTML=statCards;

  const setVisible=(id,visible)=>{const el=document.getElementById(id);if(el)el.style.display=visible?'':'none';};
  setVisible('dashPriorityHeader',isAdmin);setVisible('dashGeneralHealthGrid',true);setVisible('dashStuntingCard',isAdmin);setVisible('dashLansiaHealthCard',isAdmin);
  setVisible('dashboardQuickVisitCard',!isBidan);setVisible('dashBalitaTrendCard',!isBidan);setVisible('dashLansiaTrendCard',!isBidan);
  setVisible('dashBumilTrendCard',true);
  ['all','balita','lansia'].forEach(k=>setVisible('filterKunj_'+k,!isBidan));
  if(isBidan)_kunjFilter='ibuHamil';
  const welcome=document.getElementById('dashboardRoleWelcome');
  if(welcome){
    const dateLabel=new Intl.DateTimeFormat('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(now);
    welcome.innerHTML=isAdmin?`<div class="dashboard-welcome-head"><div><div class="dashboard-welcome-title">Ringkasan seluruh layanan</div><div class="dashboard-welcome-sub">Pantau aktivitas dan prioritas Posyandu dari satu tempat.</div></div><span class="dashboard-date"><i class="ri-calendar-line"></i>${dateLabel}</span></div>`:`<div class="dashboard-welcome-title">${isBidan?'Ruang kerja Bidan Desa':'Ruang kerja Kader Posyandu'}</div><div class="dashboard-welcome-sub">${isBidan?'Fokus pada pemantauan kehamilan, pemeriksaan ANC, dan tinjauan catatan kader.':'Fokus pada pencatatan rutin Balita, pengukuran bulanan Ibu Hamil, dan Lansia.'}</div>`;
  }
  const domainGrid=document.getElementById('dashGeneralHealthGrid');
  if(domainGrid)domainGrid.style.gridTemplateColumns=isAdmin?'repeat(3,minmax(0,1fr))':'minmax(0,1fr)';
  renderRoleDashboardTasks(role,{bumil,bumilPending,bumilFlags,nowYM});

  const bBadge=document.getElementById('dashBalitaBulanIni');
  if(bBadge)bBadge.textContent=`Bulan ini: ${bBulanIni} anak`;
  const lBadge=document.getElementById('dashLansiaBulanIni');
  if(lBadge)lBadge.textContent=`Bulan ini: ${lBulanIni} orang`;
  const bChartTitle=document.getElementById('dashBumilTrendTitle');
  if(bChartTitle)bChartTitle.textContent=isBidan?'Kunjungan ANC Ibu Hamil':'Pencatatan Ibu Hamil';
  const bChartSub=document.getElementById('dashBumilTrendSub');
  if(bChartSub)bChartSub.textContent=isBidan?'Rekap kunjungan ANC, tidak termasuk pengukuran kader':'Rekap peserta dengan pengukuran bulanan atau kunjungan ANC';
  const bChartCount=bumil.filter(i=>(i.riwayatANC||[]).some(r=>bulanRiwayat(r)===nowYM&&( !isBidan||r.jenisCatatan!=='pengukuran-bulanan'))).length;
  const bChartBadge=document.getElementById('dashBumilBulanIni');if(bChartBadge)bChartBadge.textContent=`Bulan ini: ${bChartCount} ibu`;

  // init quick input
  updateQPeserta();
  const qTgl=document.getElementById('qTgl');
  if(qTgl&&!qTgl.value)qTgl.value=todayISO();

  if(isBidan){const title=document.querySelector('#dashboardLatestCard .card-title');if(title)title.innerHTML='<i class="ri-history-line"></i>Catatan ANC Terakhir';const sub=document.querySelector('#dashboardLatestCard .card-sub');if(sub)sub.textContent='Riwayat pemeriksaan ibu hamil untuk ditinjau.';}
  else{const title=document.querySelector('#dashboardLatestCard .card-title');if(title)title.innerHTML='<i class="ri-history-line"></i>8 Pencatatan Terakhir';const sub=document.querySelector('#dashboardLatestCard .card-sub');if(sub)sub.textContent='Riwayat pengukuran dan kunjungan terbaru untuk seluruh peserta.';}
  if(isBidan)setFilterKunj('ibuHamil');else renderKunjunganTerakhir();
  renderDashboardCharts();
  renderStuntingCard('stuntingInfografis');
  renderLansiaHealthCard('lansiaHealthInfografis');
  renderIbuHamilDashboard();
}

function getBumilDashboardAlerts(){
  return (db.ibuHamil||[]).map(ibu=>{
    const records=ibu.riwayatANC||[];
    const latestFor=key=>records.filter(r=>r[key]!=null&&r[key]!=='').sort((a,b)=>String(b.tanggal||'').localeCompare(String(a.tanggal||'')))[0];
    const lila=latestFor('lila'),hb=latestFor('hb'),td=latestFor('td'),flags=[];
    if(lila&&Number(lila.lila)<23.5)flags.push('LILA di bawah 23,5 cm');
    if(hb&&Number(hb.hb)<11)flags.push('Hb di bawah 11 g/dL');
    if(td&&bpPerluKonfirmasi(td.td))flags.push('Tekanan darah perlu evaluasi (≥140/90)');
    return {ibu,flags};
  }).filter(x=>x.flags.length);
}
function renderRoleDashboardTasks(role,context){
  const card=document.getElementById('roleDashboardTasks'),el=document.getElementById('roleDashboardTaskContent');if(!card||!el)return;
  const {bumil,bumilPending,bumilFlags,nowYM}=context;
  const monthDue=(db.balita||[]).filter(b=>!(b.riwayatBB||[]).some(r=>bulanRiwayat(r)===nowYM)).length;
  const bumilDue=bumil.filter(i=>!(i.riwayatANC||[]).some(r=>r.jenisCatatan==='pengukuran-bulanan'&&String(r.tanggal||'').startsWith(nowYM))).length;
  const lansiaDue=(db.lansia||[]).filter(i=>!(i.riwayatPemeriksaan||[]).some(r=>bulanRiwayat(r)===nowYM)).length;
  const items=role==='admin'?[['Balita belum diukur bulan ini',monthDue,'balita'],['Ibu Hamil belum diukur BB/LILA',bumilDue,'ibuHamil'],['Catatan ANC kader perlu tinjauan',bumilPending,'ibuHamil'],['Lansia belum diperiksa bulan ini',lansiaDue,'lansia'],['Penanda ANC untuk ditinjau',bumilFlags.length,'ibuHamil']]:role==='bidan'?[['Catatan kader menunggu tinjauan',bumilPending,'ibuHamil'],['Penanda klinis untuk ditinjau',bumilFlags.length,'ibuHamil']]:[['Balita belum diukur bulan ini',monthDue,'balita'],['Ibu Hamil belum diukur BB/LILA',bumilDue,'ibuHamil'],['Lansia belum diperiksa bulan ini',lansiaDue,'lansia']];
  el.innerHTML=`<div class="dashboard-task-head"><div><div class="card-title">${role==='bidan'?'Tinjauan & Tindak Lanjut':role==='admin'?'Ringkasan Tindak Lanjut':'Pencatatan Bulan Ini'}</div><div class="card-sub">${role==='bidan'?'Penanda adalah indikator untuk ditinjau, bukan diagnosis.':'Daftar ringkas peserta yang mungkin masih memerlukan pencatatan bulan ini.'}</div></div></div><div class="dashboard-task-grid">${items.map(([label,count,page])=>`<button type="button" class="dashboard-task-item" onclick="showPage('${page}')"><strong>${count}</strong><span>${label}</span><i class="ri-arrow-right-s-line"></i></button>`).join('')}</div>${role==='bidan'&&bumilFlags.length?`<div class="dash-priority-list">${bumilFlags.slice(0,3).map(({ibu,flags})=>`<button type="button" class="dash-priority-item" onclick="detailIbuHamil('${ibu.id}')"><span class="dash-priority-name">${escapeCopyText(ibu.nama)}</span><span class="dash-priority-status">${escapeCopyText(flags.join(' · '))}</span><i class="ri-arrow-right-s-line"></i></button>`).join('')}</div>`:''}`;
}

function renderDashboardCharts(){
  const range=document.getElementById('dashTrendRange')?.value==='6'?6:12;
  const months=getLast12Months().slice(-range);
  const labels=months.map(fmtBulan);
  const charts=[
    {id:'dashBalitaChart',emptyId:'dashBalitaEmpty',color:'rgb(23,164,196)',label:'Balita',emptyMessage:'Belum ada pemeriksaan Balita dalam periode ini',data:months.map(m=>db.balita.filter(b=>(b.riwayatBB||[]).some(r=>bulanRiwayat(r)===m)).length)},
    {id:'dashLansiaChart',emptyId:'dashLansiaEmpty',color:'rgb(0,201,167)',label:'Lansia',emptyMessage:'Belum ada pemeriksaan Lansia dalam periode ini',data:months.map(m=>db.lansia.filter(l=>(l.riwayatPemeriksaan||[]).some(r=>bulanRiwayat(r)===m)).length)},
    {id:'dashBumilChart',emptyId:'dashBumilEmpty',color:'rgb(168,85,247)',label:window._currentUserRole==='bidan'?'Kunjungan ANC':'Pengukuran Ibu Hamil',emptyMessage:'Belum ada pencatatan Ibu Hamil pada periode ini',data:months.map(m=>(db.ibuHamil||[]).filter(i=>(i.riwayatANC||[]).some(r=>bulanRiwayat(r)===m&&(window._currentUserRole!=='bidan'||r.jenisCatatan!=='pengukuran-bulanan'))).length)}
  ];
  charts.forEach(chart=>{
    try{
      if(typeof Chart!=='undefined'){
        const existing=Chart.getChart(chart.id);
        if(existing)existing.destroy();
      }
      if(_dc[chart.id])_dc[chart.id].destroy();
    }catch(error){console.warn('[DAPINDU] Chart cleanup error:',error);}
    delete _dc[chart.id];
    const canvas=document.getElementById(chart.id);
    const empty=document.getElementById(chart.emptyId);
    const hasData=chart.data.some(value=>value>0);
    if(canvas)canvas.hidden=!hasData;
    if(empty){
      empty.innerHTML=`<i class="ri-bar-chart-box-line"></i><span>${chart.emptyMessage}</span>`;
      empty.hidden=hasData;
    }
    if(!hasData)return;
    if(typeof Chart==='undefined'){
      if(empty){empty.innerHTML='<i class="ri-error-warning-line"></i><span>Grafik belum dapat dimuat</span>';empty.hidden=false;}
      return;
    }

    const isDark=document.body.classList.contains('dark');
    const gridC=isDark?'rgba(255,255,255,0.06)':'rgba(0,0,0,0.04)';
    const tickC=isDark?'#7a9ab5':'#64748b';
    const options={type:'line',data:{labels,datasets:[{
      label:chart.label,
      data:chart.data,
      borderColor:chart.color,
      backgroundColor:chart.color.replace(')',',0.12)').replace('rgb','rgba'),
      fill:true,tension:0.4,pointRadius:4,pointHoverRadius:6,
      pointBackgroundColor:chart.color,borderWidth:2.5
    }]},options:{
      responsive:true,maintainAspectRatio:false,animation:{duration:700},
      plugins:{legend:{display:false}},
      scales:{
        x:{grid:{display:false},ticks:{font:{family:'Outfit',size:10},color:tickC,maxRotation:45}},
        y:{beginAtZero:true,ticks:{stepSize:1,font:{family:'Outfit',size:10},color:tickC},grid:{color:gridC}}
      }
    }};
    try{_dc[chart.id]=new Chart(canvas,options);}
    catch(error){
      console.warn('[DAPINDU] Chart init error:',error);
      if(canvas)canvas.hidden=true;
      if(empty){empty.innerHTML='<i class="ri-error-warning-line"></i><span>Grafik gagal dimuat</span>';empty.hidden=false;}
    }
  });
}

// ═══ FILTER PENCATATAN ═══
let _kunjFilter='all';
function setFilterKunj(f){
  if(window._currentUserRole==='bidan')f='ibuHamil';
  _kunjFilter=f;
  ['all','balita','ibuHamil','lansia'].forEach(k=>{
    const btn=document.getElementById('filterKunj_'+k);
    if(!btn)return;
    if(k===f){btn.className='btn btn-sm btn-primary';btn.style.padding='5px 12px';btn.style.fontSize='12px';btn.style.color='';btn.style.borderColor='';}
    else{btn.className='btn btn-sm btn-outline';btn.style.padding='5px 12px';btn.style.fontSize='12px';
      if(k==='balita'){btn.style.color='#0891b2';btn.style.borderColor='#0891b2';}
      else if(k==='ibuHamil'){btn.style.color='var(--t8)';btn.style.borderColor='var(--t8)';}
      else if(k==='lansia'){btn.style.color='#d97706';btn.style.borderColor='#d97706';}
      else{btn.style.color='';btn.style.borderColor='';}
    }
  });
  renderKunjunganTerakhir();
}

function renderKunjunganTerakhir(){
  const el=document.getElementById('kunjunganTerakhir');
  if(!el)return;
  const entries=[];
  if(_kunjFilter==='all'||_kunjFilter==='balita') (db.balita||[]).forEach(b=>(b.riwayatBB||[]).forEach(r=>{
    const tgl=tglRiwayat(r);if(!tgl)return;
    entries.push({jenis:'balita',nama:b.nama,id:b.id,tgl,detail:`BB: ${fmtDes(r.bb)} kg · TB: ${fmtDes(r.tb)} cm · Usia: ${hitungUsiaBulan(b.tglLahir,tgl)} bln`});
  }));
  if(_kunjFilter==='all'||_kunjFilter==='lansia') (db.lansia||[]).forEach(l=>(l.riwayatPemeriksaan||[]).forEach(r=>{
    const tgl=tglRiwayat(r);if(!tgl)return;
    entries.push({jenis:'lansia',nama:l.nama,id:l.id,tgl,detail:`TD: ${r.td||'—'} · Gula: ${r.gula!=null?fmtDes(r.gula):'—'} mg/dL`});
  }));
  if(_kunjFilter==='all'||_kunjFilter==='ibuHamil') (db.ibuHamil||[]).forEach(i=>(i.riwayatANC||[]).forEach(r=>{
    const tgl=tglRiwayat(r);if(!tgl)return;
    const uk=r.usiaKehamilan||hitungGestasiIbu(i,tgl).label;
    entries.push({jenis:'ibuHamil',nama:i.nama,id:i.id,tgl,detail:`${r.jenisCatatan==='pengukuran-bulanan'?'Pengukuran bulanan':r.kunjunganKe||'Kunjungan'} · UK ${uk} · ${r.inputRole==='kader'?'Catatan kader':'ANC'}`});
  }));
  entries.sort((a,z)=>z.tgl.localeCompare(a.tgl));
  const top=entries.slice(0,8);
  if(top.length===0){el.innerHTML='<div class="empty-state" style="padding:20px"><i class="ri-calendar-close-line"></i><p>Belum ada catatan pencatatan</p></div>';return;}
  el.innerHTML=`<div class="kunjungan-list">${top.map(e=>`
    <div class="kunj-item">
      <div class="kunj-avatar ${e.jenis==='ibuHamil'?'bumil':e.jenis}">${e.jenis==='balita'?'<i class="ri-emotion-line"></i>':e.jenis==='ibuHamil'?'<i class="ri-parent-line"></i>':'<i class="ri-user-star-line"></i>'}</div>
      <div style="flex:1;min-width:0">
        <div class="kunj-name" style="cursor:pointer" onclick="${e.jenis==='balita'?`detailBalita('${e.id}')`:e.jenis==='ibuHamil'?`detailIbuHamil('${e.id}')`:`detailLansia('${e.id}')`}">${escapeCopyText(e.nama)}</div>
        <div class="kunj-meta">${e.detail}</div>
      </div>
      <span class="kunj-badge badge badge-info">${fmt(e.tgl)}</span>
      <span class="badge" style="font-size:10px;${e.jenis==='balita'?'background:#e0f2fe;color:#0369a1':e.jenis==='ibuHamil'?'background:var(--t1);color:var(--t8)':'background:#fef3c7;color:#d97706'}">${e.jenis==='balita'?'Balita':e.jenis==='ibuHamil'?'Ibu Hamil':'Lansia'}</span>
    </div>`).join('')}</div>`;
}

function renderStuntingCard(elId){
  const el=document.getElementById(elId);if(!el)return;
  const jB=db.balita.length;
  if(jB===0){el.innerHTML='<div class="empty-state" style="padding:18px 0"><i class="ri-user-heart-line"></i><p>Belum ada data</p></div>';return;}
  const measured=db.balita.filter(balitaSudahDiukur);
  const sangat=measured.filter(b=>cekSangatPendek(b)).length;
  const pendek=measured.filter(b=>cekStunting(b)&&!cekSangatPendek(b)).length;
  const normal=measured.length-sangat-pendek;
  const belum=jB-measured.length;
  const priority=db.balita.filter(b=>cekStunting(b))
    .sort((a,z)=>Number(cekSangatPendek(z))-Number(cekSangatPendek(a))).slice(0,3);
  el.innerHTML=`
    <div class="bento-metric-row">
      ${[['Sangat Pendek',sangat,'#dc2626','bento-severe'],['Pendek (Stunted)',pendek,'var(--amber)','bento-warn'],['Normal',normal,'var(--mint)','bento-ok'],['Belum diukur',belum,'var(--mu)','bento-neutral']].map(([l,v,c,cls])=>`
      <div class="bento-metric-tile ${cls}">
        <div class="bento-metric-val" style="color:${c}">${v}</div>
        <div class="bento-metric-lbl">${l}</div>
        <div class="bento-metric-pct">${Math.round(v/jB*100)}%</div>
      </div>`).join('')}
    </div>
    <div class="bento-prog-bar">
      <div style="background:#dc2626;width:${(sangat/jB*100).toFixed(2)}%;transition:width .8s"></div>
      <div style="background:var(--amber);width:${(pendek/jB*100).toFixed(2)}%;transition:width .8s"></div>
      <div style="background:var(--mint);width:${(normal/jB*100).toFixed(2)}%;transition:width .8s"></div>
      <div style="background:#94a3b8;width:${(belum/jB*100).toFixed(2)}%;transition:width .8s"></div>
    </div>
    ${priority.length?`<div class="dash-priority-list" aria-label="Balita yang perlu tindak lanjut">
      ${priority.map(b=>`<button type="button" class="dash-priority-item" onclick="detailBalita('${b.id}')"><span class="dash-priority-name">${escapeCopyText(b.nama)}</span><span class="dash-priority-status">${cekSangatPendek(b)?'Sangat pendek':'Pendek'}</span><i class="ri-arrow-right-s-line"></i></button>`).join('')}
    </div>`:''}
    ${sangat+pendek>0
      ?`<div class="bento-status-note warn"><i class="ri-alert-line"></i><span><b>${sangat+pendek} balita</b> memerlukan tindak lanjut &amp; intervensi gizi</span></div>`
      :belum>0
        ?`<div class="bento-status-note info"><i class="ri-information-line"></i><span><b>${belum} balita</b> belum memiliki data tinggi badan</span></div>`
        :`<div class="bento-status-note ok"><i class="ri-checkbox-circle-line"></i><span>Semua balita yang diukur dalam rentang tinggi badan normal</span></div>`}`;
}

function renderLansiaHealthCard(elId){
  const el=document.getElementById(elId);if(!el)return;
  const jL=db.lansia.length;
  if(jL===0){el.innerHTML='<div class="empty-state" style="padding:18px 0"><i class="ri-parent-line"></i><p>Belum ada data</p></div>';return;}
  const perlu=db.lansia.filter(l=>overallLansia(l).cls==='badge-danger').length;
  const pantau=db.lansia.filter(l=>overallLansia(l).cls==='badge-warn').length;
  const baik=db.lansia.filter(l=>overallLansia(l).cls==='badge-ok').length;
  const belum=jL-perlu-pantau-baik;
  const priority=db.lansia.map(l=>({l,status:overallLansia(l)}))
    .filter(x=>x.status.cls==='badge-danger'||x.status.cls==='badge-warn')
    .sort((a,z)=>(a.status.cls==='badge-danger'?0:1)-(z.status.cls==='badge-danger'?0:1)).slice(0,3);
  el.innerHTML=`
    <div class="bento-metric-row">
      ${[['Perlu Perhatian',perlu,'var(--coral)','bento-severe'],['Pantau',pantau,'var(--amber)','bento-warn'],['Baik',baik,'var(--mint)','bento-ok'],['Belum Periksa',belum,'var(--mu)','bento-neutral']].map(([l,v,c,cls])=>`
      <div class="bento-metric-tile ${cls}">
        <div class="bento-metric-val" style="color:${c}">${v}</div>
        <div class="bento-metric-lbl">${l}</div>
        <div class="bento-metric-pct">${Math.round(v/jL*100)}%</div>
      </div>`).join('')}
    </div>
    <div class="bento-prog-bar">
      <div style="background:var(--coral);width:${Math.round(perlu/jL*100)}%;transition:width .8s"></div>
      <div style="background:var(--amber);width:${Math.round(pantau/jL*100)}%;transition:width .8s"></div>
      <div style="background:var(--mint);width:${Math.round(baik/jL*100)}%;transition:width .8s"></div>
      <div style="background:var(--glass-bd);flex:1"></div>
    </div>
    ${priority.length?`<div class="dash-priority-list" aria-label="Lansia yang perlu pemantauan">
      ${priority.map(({l,status})=>`<button type="button" class="dash-priority-item" onclick="detailLansia('${l.id}')"><span class="dash-priority-name">${escapeCopyText(l.nama)}</span><span class="dash-priority-status">${status.l}</span><i class="ri-arrow-right-s-line"></i></button>`).join('')}
    </div>`:''}
    ${perlu>0
      ?`<div class="bento-status-note warn"><i class="ri-heart-pulse-line"></i><span><b>${perlu} lansia</b> berisiko tinggi, ${pantau} dalam pemantauan</span></div>`
      :pantau>0
        ?`<div class="bento-status-note info"><i class="ri-eye-line"></i><span><b>${pantau} lansia</b> dalam pemantauan berkala</span></div>`
        :belum===jL
          ?`<div class="bento-status-note info"><i class="ri-information-line"></i><span>Belum ada hasil pemeriksaan lansia</span></div>`
          :`<div class="bento-status-note ok"><i class="ri-shield-check-line"></i><span>Tidak ditemukan indikator risiko tinggi</span></div>`}`;
}

// ═══ QUICK INPUT ═══
let _qList=[];
function toggleQForm(){
  const card=document.querySelector('.qe-card');
  const button=document.getElementById('qeMobileToggle');
  if(!card||!button)return;
  const expanded=card.classList.toggle('qe-expanded');
  button.setAttribute('aria-expanded',String(expanded));
  button.querySelector('span').textContent=expanded?'Tutup':'Buka form';
  button.querySelector('i').className=expanded?'ri-close-line':'ri-add-line';
}
function setQJenis(j){
  const sel=document.getElementById('qJenis');
  if(sel)sel.value=j;
  updateQPeserta();
}
function updateQPeserta(){
  const j=document.getElementById('qJenis').value,isB=j==='balita',isI=j==='ibuHamil';
  document.getElementById('qSegBalita')?.classList.toggle('active',isB);
  document.getElementById('qSegIbuHamil')?.classList.toggle('active',isI);
  document.getElementById('qSegLansia')?.classList.toggle('active',!isB&&!isI);
  _qList=(isB?db.balita:isI?(db.ibuHamil||[]):db.lansia).map(x=>({id:x.id,nama:x.nama}));
  document.getElementById('qPesertaInput').value='';
  document.getElementById('qPesertaId').value='';
  ['qBBGrp','qTBGrp','qLKGrp','qLLAGrp','qLILAGrp','qTDGrp','qGulaGrp','qAUGrp','qKolGrp'].forEach(id=>{const el=document.getElementById(id);if(el)el.style.display='none';});
  if(isB||isI)document.getElementById('qBBGrp').style.display='flex';
  if(isB){['qTBGrp','qLKGrp','qLLAGrp'].forEach(id=>document.getElementById(id).style.display='flex');}
  else if(isI){document.getElementById('qLILAGrp').style.display='flex';}
  else ['qTDGrp','qGulaGrp','qAUGrp','qKolGrp'].forEach(id=>document.getElementById(id).style.display='flex');
  const help=document.getElementById('qBumilHelp');if(help)help.style.display=isI?'block':'none';
  const submit=document.querySelector('#dashboardQuickVisitCard .qe-submit-btn');if(submit)submit.innerHTML=isI?'<i class="ri-check-double-line"></i>Simpan Pengukuran':'<i class="ri-check-double-line"></i>Simpan Kunjungan';
}
function filterQPeserta(){
  const q=document.getElementById('qPesertaInput').value.toLowerCase();
  document.getElementById('qPesertaId').value='';
  const filtered=_qList.filter(x=>x.nama.toLowerCase().includes(q));
  const dd=document.getElementById('qDropdown');
  dd.innerHTML=filtered.map(x=>`<div class="combobox-opt" onmousedown="selectQPeserta('${x.id}','${x.nama.replace(/'/g,"\\'")}')">` +x.nama+'</div>').join('');
  dd.classList.toggle('open',filtered.length>0&&q.length>0);
}
function openQDropdown(){
  if(_qList.length>0){
    document.getElementById('qDropdown').innerHTML=_qList.map(x=>`<div class="combobox-opt" onmousedown="selectQPeserta('${x.id}','${x.nama.replace(/'/g,"\\'")}')">` +x.nama+'</div>').join('');
    document.getElementById('qDropdown').classList.add('open');
  }
}
function closeQDropdown(){document.getElementById('qDropdown').classList.remove('open');}
function selectQPeserta(id,nama){
  document.getElementById('qPesertaInput').value=nama;
  document.getElementById('qPesertaId').value=id;
  closeQDropdown();
}
function simpanKunjungan(){
  const j=document.getElementById('qJenis').value,id=document.getElementById('qPesertaId').value;
  const tglEl=document.getElementById('qTgl');
  const tanggal=tglEl?tglEl.value:'';
  if(!id){toast('Pilih peserta dari daftar','error');return;}
  if(!tanggal){toast('Pilih tanggal pemeriksaan','error');return;}
  if(j==='ibuHamil'){
    const ibu=(db.ibuHamil||[]).find(x=>x.id===id);if(!ibu)return;
    const bb=document.getElementById('qBB').value?parseNum(document.getElementById('qBB').value):null;
    const lila=document.getElementById('qLILA').value?parseNum(document.getElementById('qLILA').value):null;
    if(bb==null&&lila==null){toast('Isi minimal BB atau LILA','error');return;}
    if([bb,lila].some(v=>v!=null&&(!Number.isFinite(v)||v<=0))){toast('Nilai BB dan LILA harus lebih dari 0','error');return;}
    const month=tanggal.slice(0,7),rows=ibu.riwayatANC||(ibu.riwayatANC=[]),existing=rows.find(r=>r.jenisCatatan==='pengukuran-bulanan'&&String(r.tanggal||'').slice(0,7)===month);
    const rec={...(existing||{}),id:existing?.id||uid(),tanggal:existing?.tanggal||tanggal,jenisCatatan:'pengukuran-bulanan',bb:bb??existing?.bb??null,lila:lila??existing?.lila??null,inputRole:window._currentUserRole||'kader',sumber:'pengukuran-bulanan-kader',updatedAt:Date.now()};
    const index=rows.findIndex(r=>r.id===rec.id);if(index>=0)rows[index]=rec;else rows.push(rec);
    saveDB();toast(existing?'Pengukuran bulanan diperbarui':'Pengukuran bulanan tersimpan','success');
  } else if(j==='balita'){
    const bb=parseNum(document.getElementById('qBB').value),tb=parseNum(document.getElementById('qTB').value);
    if(isNaN(bb)||isNaN(tb)){toast('Isi BB dan TB','error');return;}
    const lk=document.getElementById('qLK').value?parseNum(document.getElementById('qLK').value):null;
    const lla=document.getElementById('qLLA').value?parseNum(document.getElementById('qLLA').value):null;
    simpanRiwayatBalita(id,tanggal,bb,tb,lk,lla);
  } else {
    const td=document.getElementById('qTD').value.trim();
    const gula=document.getElementById('qGula').value?parseNum(document.getElementById('qGula').value):null;
    const au=document.getElementById('qAU').value?parseNum(document.getElementById('qAU').value):null;
    const kol=document.getElementById('qKol').value?parseInt(String(document.getElementById('qKol').value).replace(',','.')):null;
    if(!td&&gula===null&&au===null&&kol===null){toast('Isi minimal satu pemeriksaan','error');return;}
    simpanRiwayatLansia(id,tanggal,td,gula,au,kol);
  }
  ['qBB','qTB','qLK','qLLA','qLILA','qTD','qGula','qAU','qKol'].forEach(f=>{const e=document.getElementById(f);if(e)e.value='';});
  document.getElementById('qPesertaInput').value='';document.getElementById('qPesertaId').value='';
  renderDashboard();
}

// ═══ RIWAYAT HELPERS ═══
function simpanRiwayatBalita(id,tanggal,bb,tb,lk,lla){
  const idx=db.balita.findIndex(x=>x.id===id);if(idx===-1)return;
  const b=db.balita[idx];
  const err=validateTglPencatatan(tanggal,b.tglLahir);
  if(err){toast(err,'error');return;}
  const t=normalizeTglPencatatan(tanggal);
  const rw=db.balita[idx].riwayatBB||[];
  const ei=rw.findIndex(r=>tglRiwayat(r)===t);
  const entry=makeRiwayatEntry(t,{bb,tb});
  if(lk!=null)entry.lk=lk;if(lla!=null)entry.lla=lla;
  if(ei!==-1)rw[ei]=entry;else rw.push(entry);
  db.balita[idx].riwayatBB=sortRiwayatAsc(rw);
  const lat=latestRiwayat(db.balita[idx].riwayatBB);
  db.balita[idx].bb=lat.bb;db.balita[idx].tb=lat.tb;
  if(lat.lk!=null)db.balita[idx].lk=lat.lk;if(lat.lla!=null)db.balita[idx].lla=lat.lla;
  saveDB();toast('Pengukuran balita tersimpan');
}
function simpanRiwayatLansia(id,tanggal,td,gula,au,kol){
  const idx=db.lansia.findIndex(x=>x.id===id);if(idx===-1)return;
  const err=validateTglPencatatan(tanggal,db.lansia[idx].tglLahir);
  if(err){toast(err,'error');return;}
  const t=normalizeTglPencatatan(tanggal);
  const rp=db.lansia[idx].riwayatPemeriksaan||[];
  const ei=rp.findIndex(r=>tglRiwayat(r)===t);
  const entry=makeRiwayatEntry(t,{});
  if(td)entry.td=td;if(gula!=null)entry.gula=gula;if(au!=null)entry.asamUrat=au;if(kol!=null)entry.kolesterol=kol;
  if(ei!==-1)rp[ei]=entry;else rp.push(entry);
  db.lansia[idx].riwayatPemeriksaan=sortRiwayatAsc(rp);
  syncLansiaSnapshot(db.lansia[idx]);
  saveDB();toast('Pemeriksaan lansia tersimpan');
}

// MODAL CATAT
let _cBId=null,_cLId=null;
function openCatatBalita(id){
  _cBId=id;const b=db.balita.find(x=>x.id===id);if(!b)return;
  document.getElementById('cBalitaInfo').textContent=`${b.nama} · ${hitungUsiaDetail(b.tglLahir)}`;
  const n=new Date();document.getElementById('cBulan').value=`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}`;
  ['cBB','cTB','cLK','cLLA'].forEach(f=>document.getElementById(f).value='');
  openModal('modalCatatBalita');
}
function simpanCatatBalita(){
  const bb=parseNum(document.getElementById('cBB').value),tb=parseNum(document.getElementById('cTB').value),bulan=document.getElementById('cBulan').value;
  if(!bulan||isNaN(bb)||isNaN(tb)){toast('Isi bulan, BB, dan TB','error');return;}
  const lk=document.getElementById('cLK').value?parseNum(document.getElementById('cLK').value):null;
  const lla=document.getElementById('cLLA').value?parseNum(document.getElementById('cLLA').value):null;
  simpanRiwayatBalita(_cBId,bulan,bb,tb,lk,lla);
  closeModal('modalCatatBalita');
  if(document.getElementById('modalDetailBalita').classList.contains('open'))detailBalita(_cBId);
  renderBalita();
}
function openCatatLansia(id){
  _cLId=id;const l=db.lansia.find(x=>x.id===id);if(!l)return;
  document.getElementById('cLansiaInfo').textContent=`${l.nama} · ${hitungUsiaThn(l.tglLahir)} tahun`;
  document.getElementById('cLansiaDupWarn').style.display='none';
  const n=new Date();document.getElementById('clBulan').value=`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}`;
  ['clTD','clGula','clAU','clKol'].forEach(f=>document.getElementById(f).value='');
  openModal('modalCatatLansia');
  cekDupLansia();
}
function cekDupLansia(){
  const bulan=document.getElementById('clBulan').value;
  if(!bulan||!_cLId)return;
  const l=db.lansia.find(x=>x.id===_cLId);if(!l)return;
  const rp=l.riwayatPemeriksaan||[];
  const ada=rp.find(r=>r.bulan===bulan);
  const warnEl=document.getElementById('cLansiaDupWarn');
  if(ada){
    warnEl.style.display='block';
    warnEl.innerHTML=`⚠️ Sudah ada pencatatan untuk <b>${fmtBulan(bulan)}</b>. Menyimpan akan <b>menggantikan</b> data bulan tersebut.`;
  } else {
    warnEl.style.display='none';
  }
}
function simpanCatatLansia(){
  const bulan=document.getElementById('clBulan').value,td=document.getElementById('clTD').value.trim();
  const gula=document.getElementById('clGula').value?parseNum(document.getElementById('clGula').value):null;
  const au=document.getElementById('clAU').value?parseNum(document.getElementById('clAU').value):null;
  const kol=document.getElementById('clKol').value?parseInt(String(document.getElementById('clKol').value).replace(',','.')):null;
  if(!bulan){toast('Pilih bulan','error');return;}
  if(!td&&gula===null&&au===null&&kol===null){toast('Isi minimal satu hasil pemeriksaan','error');return;}
  // upsert: replace existing entry for same month without touching other months
  const idx=db.lansia.findIndex(x=>x.id===_cLId);if(idx===-1)return;
  const rp=[...(db.lansia[idx].riwayatPemeriksaan||[])];
  const ei=rp.findIndex(r=>r.bulan===bulan);
  const entry={bulan};
  if(td)entry.td=td;
  if(gula!=null)entry.gula=gula;
  if(au!=null)entry.asamUrat=au;
  if(kol!=null)entry.kolesterol=kol;
  if(ei!==-1)rp[ei]=entry;else rp.push(entry);
  rp.sort((a,z)=>(tglRiwayat(a)||a.bulan||'').localeCompare(tglRiwayat(z)||z.bulan||''));
  db.lansia[idx].riwayatPemeriksaan=rp;
  syncLansiaSnapshot(db.lansia[idx]);
  saveDB();
  closeModal('modalCatatLansia');
  if(document.getElementById('modalDetailLansia').classList.contains('open'))detailLansia(_cLId);
  renderLansia();
  toast('Pemeriksaan tersimpan');
}

// ═══ BALITA ═══
let editBId=null,_bSortCol='',_bSortDir=1;
let _balitaPage=1;
function setSortBalita(col){if(_bSortCol===col)_bSortDir*=-1;else{_bSortCol=col;_bSortDir=1;}const sort=document.getElementById('sortBalita');if(sort)sort.value='';renderBalita(true);}
function setBalitaSort(){_bSortCol='';renderBalita(true);}
function setBalitaPage(page){_balitaPage=page;renderBalita();}
function renderPosyanduOptions(selectId,includeAll){
  const select=document.getElementById(selectId);if(!select)return;
  const current=select.value;
  const configured=Array.isArray(db.konfig?.daftarPosyandu)?db.konfig.daftarPosyandu:['Posyandu Panda','Posyandu Kanguru'];
  const used=[...(db.balita||[]).map(b=>b.posyandu||''),...(db.ibuHamil||[]).map(i=>i.posyandu||'')].filter(Boolean);
  const options=[...new Set([...configured,...used].map(v=>String(v).trim()).filter(Boolean))].sort((a,z)=>a.localeCompare(z,'id'));
  select.replaceChildren();
  if(includeAll){const all=document.createElement('option');all.value='';all.textContent='Semua Posyandu';select.appendChild(all);}
  options.forEach(name=>{const option=document.createElement('option');option.value=name;option.textContent=name;select.appendChild(option);});
  if(options.includes(current))select.value=current;
}
function openBalitaModal(id=null){
  editBId=id;
  document.getElementById('mBalitaTitle').innerHTML=`<i class="ri-user-heart-line"></i> ${id?'Edit':'Tambah'} Balita`;
  ['bNama','bNamaIbu','bNamaAyah','bTglLahir','bAlamat','bNIK','bKK','bNoKIS','bNIKIbu','bNIKAyah','bAnakKe'].forEach(f=>{const el=document.getElementById(f);if(el)el.value='';});
  renderPosyanduOptions('bPosyandu',false);
  document.getElementById('bJK').value='L';
  const posyanduSelect=document.getElementById('bPosyandu');
  const firstPosyandu=Array.isArray(db.konfig?.daftarPosyandu)?db.konfig.daftarPosyandu[0]:'';
  posyanduSelect.value=firstPosyandu||posyanduSelect.options[0]?.value||'';
  if(id){const b=db.balita.find(x=>x.id===id);if(!b)return;
    ['Nama','NamaIbu','NamaAyah','Alamat','NIK','KK','NoKIS','NIKIbu','NIKAyah','AnakKe'].forEach(k=>{const el=document.getElementById('b'+k);if(el)el.value=b[k.charAt(0).toLowerCase()+k.slice(1)]||'';});
    document.getElementById('bTglLahir').value=b.tglLahir?fmtTglDisplay(b.tglLahir):'';
    document.getElementById('bJK').value=b.jk||'L';
    document.getElementById('bPosyandu').value=b.posyandu||'Posyandu Panda';
  }
  openModal('modalBalita');
}
function simpanBalita(){
  const nama=document.getElementById('bNama').value.trim(),namaIbu=document.getElementById('bNamaIbu').value.trim();
  const tglLahirInput=document.getElementById('bTglLahir').value.trim(),tglLahir=parseTglInput(tglLahirInput),jk=document.getElementById('bJK').value;
  const alamat=document.getElementById('bAlamat').value.trim();
  const posyandu=document.getElementById('bPosyandu').value;
  if(!nama||!namaIbu||!tglLahir||!alamat||!posyandu){toast('Isi semua field wajib (*) dan atur daftar Posyandu','error');return;}
  const obj={nama,namaIbu,namaAyah:document.getElementById('bNamaAyah').value.trim(),tglLahir,jk,posyandu,alamat,
    nik:document.getElementById('bNIK').value.trim(),kk:document.getElementById('bKK').value.trim(),noKIS:document.getElementById('bNoKIS').value.trim(),
    nikIbu:document.getElementById('bNIKIbu').value.trim(),nikAyah:document.getElementById('bNIKAyah').value.trim(),
    anakKe:parseInt(String(document.getElementById('bAnakKe').value).replace(',','.'))||null};
  if(editBId){
    const idx=db.balita.findIndex(x=>x.id===editBId);if(idx!==-1){
      db.balita[idx]={...db.balita[idx],...obj};
    }
  } else {
    db.balita.push({id:uid(),...obj,bb:null,tb:null,lk:null,lla:null,riwayatBB:[]});
  }
  saveDB();closeModal('modalBalita');renderBalita();toast(editBId?'Data diperbarui':'Balita ditambahkan');editBId=null;
}
function hapusBalita(id){
  if(window._currentUserRole==='kader'){toast('Kader tidak memiliki izin menghapus data','error');return;}
  if(!confirm('Hapus data balita ini?'))return;
  db.balita=db.balita.filter(b=>b.id!==id);db.imunisasi=db.imunisasi.filter(i=>i.balitaId!==id);
  saveDB();renderBalita();toast('Balita dihapus');
}
function renderBalita(resetPage=false){
  console.log('[DEBUG] renderBalita called, balita count:', db.balita.length);
  if(resetPage)_balitaPage=1;
  renderPosyanduOptions('filterPosyandu',true);
  renderPosyanduOptions('bPosyandu',false);
  const q=(document.getElementById('searchBalita')?.value||'').toLowerCase();
  const sortV=document.getElementById('sortBalita')?.value||'';
  const fpsy=document.getElementById('filterPosyandu')?.value||'';
  const imunStatus=document.getElementById('filterImunBalitaStatus')?.value||'';
  const filterJK=document.getElementById('filterBalitaJK')?.value||'';
  let list=db.balita.filter(b=>[b.nama,b.namaIbu,b.namaAyah,b.nik].some(v=>String(v||'').toLowerCase().includes(q)));
  if(fpsy)list=list.filter(b=>(b.posyandu||'')=== fpsy);
  if(filterJK)list=list.filter(b=>(b.jk||'L')===filterJK);
  if(imunStatus)list=list.filter(b=>{
    const done=ALL_IMUN.filter(j=>db.imunisasi.some(i=>i.balitaId===b.id&&i.jenis===j.jenis)).length;
    if(imunStatus==='lengkap')return done===ALL_IMUN.length;
    if(imunStatus==='belum')return done===0;
    return done>0&&done<ALL_IMUN.length;
  });
  if(sortV==='usia_asc')list.sort((a,z)=>hitungUsia(a.tglLahir)-hitungUsia(z.tglLahir));
  else if(sortV==='usia_desc')list.sort((a,z)=>hitungUsia(z.tglLahir)-hitungUsia(a.tglLahir));
  if(_bSortCol==='nama')list.sort((a,z)=>_bSortDir*(a.nama.localeCompare(z.nama)));
  else if(_bSortCol==='usia')list.sort((a,z)=>_bSortDir*(hitungUsia(a.tglLahir)-hitungUsia(z.tglLahir)));
  const total=list.length;
  const limitV=document.getElementById('limitBalita')?.value||'10';
  const limit=limitV==='all'?Math.max(total,1):Math.max(1,parseInt(limitV,10)||10);
  const pageCount=limitV==='all'?1:Math.max(1,Math.ceil(total/limit));
  _balitaPage=Math.max(1,Math.min(_balitaPage,pageCount));
  const start=(_balitaPage-1)*limit;
  const shown=list.slice(start,start+limit);
  document.getElementById('infoBalita').textContent=total?`Menampilkan ${start+1}–${start+shown.length} dari ${total} data`:'Menampilkan 0 dari 0 data';
  const pagination=document.getElementById('balitaPagination');
  if(pagination)pagination.innerHTML=total>limit?`<button class="btn btn-outline btn-sm" onclick="setBalitaPage(${_balitaPage-1})" ${_balitaPage===1?'disabled':''}>Sebelumnya</button><span>Halaman ${_balitaPage} dari ${pageCount}</span><button class="btn btn-outline btn-sm" onclick="setBalitaPage(${_balitaPage+1})" ${_balitaPage===pageCount?'disabled':''}>Berikutnya</button>`:'';
  const tbody=document.getElementById('balitaTbody');
  if(!tbody)return;
  if(total===0){tbody.innerHTML=`<tr><td colspan="7"><div class="empty-state"><i class="ri-user-heart-line"></i><p>${q||fpsy||imunStatus||filterJK?'Tidak ditemukan':'Belum ada data balita'}</p></div></td></tr>`;return;}
  tbody.innerHTML=shown.map((b,i)=>{
    const usia=hitungUsia(b.tglLahir);
    return `<tr>
      <td style="color:var(--mu);font-size:12px">${start+i+1}</td>
      <td class="td-name" style="cursor:pointer" onclick="detailBalita('${b.id}')">${nilaiSalin(b.nama,'Nama Balita')}</td>
      <td style="color:var(--mu);font-size:13px">${nilaiSalin(b.namaIbu,'Nama Ibu / Orang Tua')}</td>
      <td><span class="badge" style="${(b.jk||'L')==='L'?'background:#e0f2fe;color:#0369a1':'background:#fce7f3;color:#be185d'}">${(b.jk||'L')==='L'?'L':'P'}</span></td>
      <td>${hitungUsiaDetail(b.tglLahir)}</td>
      <td><span style="font-size:11px;font-weight:600;color:${(b.posyandu||'').includes('Panda')?'#7c3aed':'#0369a1'}">${b.posyandu||'—'}</span></td>
      <td><div class="balita-actions">
        <button type="button" class="balita-action-btn balita-action-detail" title="Lihat Detail" aria-label="Lihat Detail" onclick="detailBalita('${b.id}')"><i class="ri-eye-line"></i><span>Detail</span></button>
        <button type="button" class="balita-action-btn balita-action-visit" title="Catat Pengukuran" aria-label="Catat Pengukuran" onclick="openCatatBalita('${b.id}')"><i class="ri-add-circle-line"></i><span>Catat</span></button>
        <button type="button" class="balita-action-btn balita-action-edit" title="Edit Data" aria-label="Edit Data" onclick="openBalitaModal('${b.id}')"><i class="ri-pencil-line"></i><span>Edit</span></button>
        ${window._currentUserRole!=='kader'?`<button type="button" class="balita-action-btn balita-action-delete" title="Hapus Data" aria-label="Hapus Data" onclick="hapusBalita('${b.id}')"><i class="ri-delete-bin-line"></i><span>Hapus</span></button>`:''}
      </div></td></tr>`;
  }).join('');
}

// DETAIL BALITA
let _dtC={};
// ═══ CEK IMUNISASI TERLEWAT ═══
// Batas usia toleransi (bulan) untuk tiap tahap agar tidak terlalu ketat
const IMUN_BATAS={
  'HB-0':1,'BCG':2,'OPV-1':2,
  'DPT-HB-Hib 1':3,'OPV-2':3,'PCV-1':3,'RV-1':3,
  'DPT-HB-Hib 2':4,'OPV-3':4,'PCV-2':4,'RV-2':4,
  'DPT-HB-Hib 3':5,'OPV-4':5,'IPV-1':5,'RV-3':5,
  'MR-1':10,'IPV-2':10,
  'PCV-3':13,
  'DPT-HB-Hib 4':19,'MR-2':19,
};
function getImunTerlewat(b){
  const usia=hitungUsia(b.tglLahir);
  const sudah=db.imunisasi.filter(i=>i.balitaId===b.id).map(i=>i.jenis);
  const terlewat=[];
  ALL_IMUN.forEach(j=>{
    const batas=IMUN_BATAS[j.jenis];
    if(!batas)return;
    if(usia>=batas&&!sudah.includes(j.jenis)){
      // Cari stage label
      let stageLabel='';
      IMUN_STAGES.forEach(s=>{if(s.items.some(x=>x.jenis===j.jenis))stageLabel=s.stage;});
      terlewat.push({jenis:j.jenis,label:j.label,stage:stageLabel});
    }
  });
  return terlewat;
}
function renderImunFollowups(){
  const el=document.getElementById('imunFollowups');if(!el)return;
  const q=(document.getElementById('searchImunFollowup')?.value||'').trim().toLowerCase();
  const ageFilter=document.getElementById('filterImunFollowupAge')?.value||'';
  const jenisSelect=document.getElementById('filterImunFollowupJenis');
  const selectedJenis=jenisSelect?.value||'';
  if(jenisSelect){
    const previous=selectedJenis;
    jenisSelect.replaceChildren(new Option('Semua Jenis',''),...ALL_IMUN.map(item=>new Option(item.label,item.jenis)));
    if(ALL_IMUN.some(item=>item.jenis===previous))jenisSelect.value=previous;
  }
  const rows=db.balita.map(b=>({balita:b,terlewat:getImunTerlewat(b)}))
    .map(item=>({...item,usia:hitungUsia(item.balita.tglLahir)}))
    .filter(item=>{
      const ageMatch=!ageFilter||(ageFilter==='0-5'&&item.usia<=5)||(ageFilter==='6-11'&&item.usia>=6&&item.usia<=11)||(ageFilter==='12-23'&&item.usia>=12&&item.usia<=23)||(ageFilter==='24+'&&item.usia>=24);
      return item.terlewat.length&&String(item.balita.nama||'').toLowerCase().includes(q)&&ageMatch&&(!selectedJenis||item.terlewat.some(v=>v.jenis===selectedJenis));
    })
    .sort((a,z)=>z.terlewat.length-a.terlewat.length||a.balita.nama.localeCompare(z.balita.nama,'id'));
  if(!rows.length){
    const filtered=q||ageFilter||selectedJenis;
    el.innerHTML=`<div class="empty-state"><i class="ri-checkbox-circle-line"></i><p>${filtered?'Tidak ada hasil yang cocok':'Tidak ada imunisasi yang melewati batas usia pada jadwal aplikasi'}</p></div>`;
    return;
  }
  el.innerHTML=`<div class="tbl-wrap"><table><thead><tr><th>Nama Balita</th><th>Usia</th><th>Perlu ditindaklanjuti</th><th></th></tr></thead><tbody>${rows.map(({balita,usia,terlewat})=>`<tr><td class="td-name">${escapeCopyText(balita.nama||'—')}</td><td>${usia} bln</td><td>${terlewat.map(item=>`<span class="badge badge-warn" style="margin:2px">${escapeCopyText(item.jenis)}</span>`).join('')}</td><td><button class="btn btn-outline btn-sm" type="button" data-imun-followup-id="${escapeCopyText(balita.id)}"><i class="ri-syringe-line"></i>Pilih</button></td></tr>`).join('')}</tbody></table></div>`;
  el.querySelectorAll('[data-imun-followup-id]').forEach(button=>button.addEventListener('click',()=>{
    const balita=db.balita.find(b=>b.id===button.dataset.imunFollowupId);
    if(balita)selectImunBalita(balita.id,balita.nama);
    document.getElementById('imunBalitaInput')?.focus();
  }));
}

function detailBalita(id){
  const b=db.balita.find(x=>x.id===id);if(!b)return;
  document.getElementById('detailBalitaTitle').innerHTML=`<span class="copy-title"><i class="ri-user-heart-line" style="color:var(--t5)"></i><span class="copy-title-text">${escapeCopyText(b.nama)}</span>${tombolSalin(b.nama,'Nama Balita')}</span>`;
  const lat=latestRiwayat(b.riwayatBB||[]),tglLat=lat?tglRiwayat(lat):'';
  const usia=tglLat?hitungUsiaBulan(b.tglLahir,tglLat):hitungUsia(b.tglLahir),jk=normJK(b.jk||'L');
  const imunB=db.imunisasi.filter(i=>i.balitaId===id);
  const imunDone=ALL_IMUN.filter(j=>imunB.some(i=>i.jenis===j.jenis));
  const pct=Math.round(imunDone.length/ALL_IMUN.length*100);
  const stTB=statusTBU(b.tb,usia,jk),stBB=statusBBU(b.bb,usia,jk);
  const rw=(b.riwayatBB||[]).sort((a,z)=>a.bulan.localeCompare(z.bulan));
  const rwL=rw.map(r=>fmtBulan(r.bulan));
  const rwBB=rw.map(r=>r.bb),rwTB=rw.map(r=>r.tb),rwLK=rw.map(r=>r.lk||null),rwLLA=rw.map(r=>r.lla||null);
  const rwUI=rw.map(r=>Math.min(60,hitungUsiaAtDate(b.tglLahir,r.bulan)));
  const whoTBL=rwUI.map(u=>(jk==='P'?TBU_P_M2SD:TBU_L_M2SD)[u]||null);
  const whoBBL=rwUI.map(u=>(jk==='P'?BBU_P_M2SD:BBU_L_M2SD)[u]||null);

  const terlewat=getImunTerlewat(b);
  const stBBLengkap=statusBBULengkap(b.bb,usia,jk);

  // Peringatan balita
  const balitaWarns=[];
  if(stTB.skor<=-3)balitaWarns.push({t:'danger',m:'🔴 <b>Sangat Pendek (Severely Stunted)</b> — TB jauh di bawah -3SD. Segera rujuk ke Puskesmas.'});
  else if(stTB.skor===-2)balitaWarns.push({t:'danger',m:'⚠️ <b>Pendek (Stunted)</b> — TB di bawah -2SD Permenkes No.2/2020. Perlu intervensi gizi.'});
  if(stBBLengkap.cls==='badge-severe'&&stBBLengkap.l.includes('Sangat'))balitaWarns.push({t:'danger',m:'🔴 <b>Berat Badan Sangat Kurang</b> — Risiko malnutrisi berat. Lakukan penilaian gizi segera.'});
  else if(stBBLengkap.cls==='badge-danger'&&stBBLengkap.l.includes('Kurang'))balitaWarns.push({t:'warn',m:'⚠️ <b>Berat Badan Kurang</b> — Perlu peningkatan asupan gizi dan pemantauan rutin.'});
  else if(stBBLengkap.cls==='badge-danger'&&stBBLengkap.l.includes('Obesitas'))balitaWarns.push({t:'danger',m:'🔴 <b>Risiko Gizi Lebih / Obesitas</b> — BB di atas +1SD. Batasi asupan gula & lemak, konsultasikan ke petugas gizi.'});

  document.getElementById('detailBalitaBody').innerHTML=`
    <div style="display:flex;justify-content:flex-end;gap:8px;margin-bottom:12px">
      <button class="btn btn-mint btn-sm" onclick="openCatatBalita('${b.id}')"><i class="ri-add-circle-line"></i>Catat Pengukuran</button>
    </div>
    ${balitaWarns.map(w=>`<div class="alert-box ${w.t}" style="margin-bottom:8px"><i class="ri-alert-line"></i><span>${w.m}</span></div>`).join('')}
    ${terlewat.length>0?`<div style="background:#fef9c3;border:1.5px solid #fbbf24;border-radius:12px;padding:13px;margin-bottom:12px">
      <div style="font-weight:700;font-size:13px;color:#92400e;margin-bottom:8px;display:flex;align-items:center;gap:6px"><i class="ri-time-line" style="font-size:16px"></i>⚠️ ${terlewat.length} Imunisasi Terlewat (usia: ${hitungUsiaDetail(b.tglLahir)})</div>
      <div style="display:flex;flex-wrap:wrap;gap:6px">
        ${terlewat.map(t=>`<div style="background:#fff;border:1.5px solid #f59e0b;border-radius:8px;padding:5px 11px;font-size:12px;font-weight:600;color:#78350f"><span style="opacity:.7;font-size:10px">${t.stage}</span><br>${t.label}</div>`).join('')}
      </div>
    </div>`:''}
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px" class="two-col-sm">
      <div><div class="detail-label" style="font-size:11px;color:var(--mu);text-transform:uppercase;font-weight:700">Nama Ibu</div><div style="font-weight:600">${nilaiSalin(b.namaIbu,'Nama Ibu')}</div></div>
      <div><div class="detail-label" style="font-size:11px;color:var(--mu);text-transform:uppercase;font-weight:700">Tanggal Lahir</div><div style="font-weight:600">${fmt(b.tglLahir)} (${hitungUsiaDetail(b.tglLahir)})</div></div>
      <div><div class="detail-label" style="font-size:11px;color:var(--mu);text-transform:uppercase;font-weight:700">Posyandu</div><div style="font-weight:600">${b.posyandu||'—'}</div></div>
      <div><div class="detail-label" style="font-size:11px;color:var(--mu);text-transform:uppercase;font-weight:700">Jenis Kelamin</div><div style="font-weight:600">${(b.jk||'L')==='L'?'Laki-laki':'Perempuan'}</div></div>
      <div><div class="detail-label" style="font-size:11px;color:var(--mu);text-transform:uppercase;font-weight:700">Berat Badan (terbaru)</div><div style="font-weight:600">${b.bb!=null?fmtDes(b.bb)+' kg':'-'} <span class="badge ${stBBLengkap.cls}" style="font-size:10px">${stBBLengkap.l}</span></div></div>
      <div><div class="detail-label" style="font-size:11px;color:var(--mu);text-transform:uppercase;font-weight:700">Tinggi Badan (terbaru)</div><div style="font-weight:600">${b.tb!=null?fmtDes(b.tb)+' cm':'-'} <span class="badge ${stTB.cls}" style="font-size:10px">${stTB.l}</span></div></div>
      ${b.lk!=null?`<div><div class="detail-label" style="font-size:11px;color:var(--mu);text-transform:uppercase;font-weight:700">Lingkar Kepala</div><div style="font-weight:600">${fmtDes(b.lk)} cm</div></div>`:''}
      ${b.lla!=null?`<div><div class="detail-label" style="font-size:11px;color:var(--mu);text-transform:uppercase;font-weight:700">Lingkar Lengan Atas</div><div style="font-weight:600">${fmtDes(b.lla)} cm</div></div>`:''}
      ${b.anakKe?`<div><div class="detail-label" style="font-size:11px;color:var(--mu);text-transform:uppercase;font-weight:700">Anak ke-</div><div style="font-weight:600">${b.anakKe}</div></div>`:''}
      <div style="grid-column:1/-1"><div class="detail-label" style="font-size:11px;color:var(--mu);text-transform:uppercase;font-weight:700">Alamat</div><div style="font-weight:600">${b.alamat||'—'}</div></div>
    </div>

    <!-- RIWAYAT PENCATATAN BALITA (collapsed by default) -->
    <div class="privasi-block" style="margin-bottom:12px">
      <button class="privasi-toggle" style="background:#e0f2fe;border-color:#7dd3fc;color:#0369a1;width:100%;justify-content:space-between" onclick="togglePrivasi('pencatatanBalita')">
        <span><i class="ri-table-line"></i> Riwayat Pencatatan (${rw.length} entri)</span>
        <i class="ri-arrow-down-s-line" id="arrowPencatatanBalita"></i>
      </button>
      <div class="privasi-content" id="pencatatanBalita" style="display:none;grid-template-columns:1fr;padding:0;background:transparent;border:none">
        ${rw.length===0
          ?`<div style="padding:12px;color:var(--mu);font-size:13px;text-align:center">Belum ada pencatatan. Gunakan tombol "Catat Pengukuran".</div>`
          :`<div style="overflow-x:auto;margin-top:8px">
            <table style="width:100%;border-collapse:collapse;font-size:12px">
              <thead><tr style="background:var(--t1)">
                <th style="padding:8px 10px;text-align:left;font-size:10px;font-weight:700;color:var(--t7);text-transform:uppercase;white-space:nowrap">Bulan</th>
                <th style="padding:8px 10px;text-align:right;font-size:10px;font-weight:700;color:var(--t7)">BB (kg)</th>
                <th style="padding:8px 10px;text-align:right;font-size:10px;font-weight:700;color:var(--t7)">TB (cm)</th>
                <th style="padding:8px 10px;text-align:right;font-size:10px;font-weight:700;color:var(--t7)">LK (cm)</th>
                <th style="padding:8px 10px;text-align:right;font-size:10px;font-weight:700;color:var(--t7)">LLA (cm)</th>
                <th style="padding:8px 10px;text-align:left;font-size:10px;font-weight:700;color:var(--t7)">Status BB</th>
                <th style="padding:8px 10px;text-align:center;font-size:10px;font-weight:700;color:var(--t7)">Aksi</th>
              </tr></thead>
              <tbody>
                ${rw.map((r,ri)=>{
                  const uAtBulan=Math.min(60,hitungUsiaAtDate(b.tglLahir,r.bulan));
                  const stBBR=statusBBULengkap(r.bb,uAtBulan,jk);
                  const isLast=ri===rw.length-1;
                  return `<tr style="border-bottom:1px solid var(--bd);${isLast?'background:rgba(23,164,196,0.05)':''}">
                    <td style="padding:8px 10px;font-weight:${isLast?700:400};color:${isLast?'var(--t5)':'var(--tx)'}">
                      ${fmtBulan(r.bulan)}${isLast?` <span style="font-size:10px;color:var(--mint);font-weight:700">(Terbaru)</span>`:''}
                    </td>
                    <td style="padding:8px 10px;text-align:right;font-weight:600">${r.bb!=null?fmtDes(r.bb):'—'}</td>
                    <td style="padding:8px 10px;text-align:right;font-weight:600">${r.tb!=null?fmtDes(r.tb):'—'}</td>
                    <td style="padding:8px 10px;text-align:right;color:var(--mu)">${r.lk!=null?fmtDes(r.lk):'—'}</td>
                    <td style="padding:8px 10px;text-align:right;color:var(--mu)">${r.lla!=null?fmtDes(r.lla):'—'}</td>
                    <td style="padding:8px 10px"><span class="badge ${stBBR.cls}" style="font-size:10px">${stBBR.l}</span></td>
                    <td style="padding:8px 10px;text-align:center">
                      <button onclick="bukaEditRiwayatBalita('${b.id}','${r.bulan}')" title="Edit baris ini"
                        style="background:#eff6ff;border:1.5px solid #bfdbfe;color:#1d4ed8;border-radius:7px;padding:3px 9px;cursor:pointer;font-size:11px;font-weight:600;font-family:inherit">
                        <i class="ri-pencil-line"></i> Edit
                      </button>
                    </td>
                  </tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>`}
      </div>
    </div>

    <!-- PRIVASI -->
    <div class="privasi-block" style="margin-bottom:12px">
      <button class="privasi-toggle" onclick="togglePrivasi('privBalita')"><i class="ri-shield-keyhole-line"></i> Lihat Data Kependudukan</button>
      <div class="privasi-content" id="privBalita">
        <div><div class="detail-label" style="font-size:10px;color:var(--mu);text-transform:uppercase;font-weight:700">NIK Balita</div><div style="font-weight:600;font-size:13px">${nilaiSalin(b.nik,'NIK Balita')}</div></div>
        <div><div class="detail-label" style="font-size:10px;color:var(--mu);text-transform:uppercase;font-weight:700">No. KK</div><div style="font-weight:600;font-size:13px">${nilaiSalin(b.kk,'No. KK')}</div></div>
        <div><div class="detail-label" style="font-size:10px;color:var(--mu);text-transform:uppercase;font-weight:700">No. Kartu KIS / BPJS Kesehatan</div><div style="font-weight:600;font-size:13px">${nilaiSalin(b.noKIS,'Nomor KIS / BPJS Kesehatan')}</div></div>
        <div><div class="detail-label" style="font-size:10px;color:var(--mu);text-transform:uppercase;font-weight:700">NIK Ibu</div><div style="font-weight:600;font-size:13px">${nilaiSalin(b.nikIbu,'NIK Ibu')}</div></div>
        <div><div class="detail-label" style="font-size:10px;color:var(--mu);text-transform:uppercase;font-weight:700">NIK Ayah</div><div style="font-weight:600;font-size:13px">${nilaiSalin(b.nikAyah,'NIK Ayah')}</div></div>
        <div><div class="detail-label" style="font-size:10px;color:var(--mu);text-transform:uppercase;font-weight:700">Nama Ayah</div><div style="font-weight:600;font-size:13px">${nilaiSalin(b.namaAyah,'Nama Ayah')}</div></div>
      </div>
    </div>
    <!-- GRAFIK -->
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:14px" class="two-col-sm balita-chart-grid">
      <div class="balita-chart-card" style="background:var(--t0);border:1px solid var(--bd);border-radius:12px;padding:13px">
        <div style="font-weight:700;font-size:13px;color:var(--t8);margin-bottom:8px"><i class="ri-scales-line"></i> Berat Badan
          <span style="float:right;font-size:10px;font-weight:400;color:var(--mu)"><span style="color:#2563eb">─</span> Aktual &nbsp;<span style="color:#dc2626">- -</span> -2SD</span>
        </div>
        <div style="position:relative;height:165px"><canvas id="dtBBChart"></canvas></div>
      </div>
      <div class="balita-chart-card" style="background:var(--t0);border:1px solid var(--bd);border-radius:12px;padding:13px">
        <div style="font-weight:700;font-size:13px;color:var(--t8);margin-bottom:8px"><i class="ri-ruler-line"></i> Tinggi Badan
          <span style="float:right;font-size:10px;font-weight:400;color:var(--mu)"><span style="color:#16a34a">─</span> Aktual &nbsp;<span style="color:#ea580c">- -</span> -2SD</span>
        </div>
        <div style="position:relative;height:165px"><canvas id="dtTBChart"></canvas></div>
      </div>
    </div>
    ${(b.lk||b.lla)?`<div style="background:var(--t0);border:1px solid var(--bd);border-radius:12px;padding:13px;margin-top:12px">
      <div style="font-weight:700;font-size:13px;color:var(--t8);margin-bottom:8px"><i class="ri-circle-line"></i> Lingkar Kepala &amp; Lingkar Lengan Atas
        <span style="float:right;font-size:10px;font-weight:400;color:var(--mu)"><span style="color:#7c3aed">─</span> LK &nbsp;<span style="color:#c2410c">─</span> LLA</span>
      </div>
      <div style="position:relative;height:145px"><canvas id="dtLKChart"></canvas></div>
    </div>`:''}
    <!-- IMUNISASI PER TAHAP -->
    <div style="background:var(--t0);border:1px solid var(--bd);border-radius:12px;padding:13px;margin-top:12px">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
        <div style="font-weight:700;font-size:13px;color:var(--t8)"><i class="ri-syringe-line"></i> Imunisasi</div>
        <span class="badge ${pct===100?'badge-ok':pct>=60?'badge-info':'badge-warn'}">${imunDone.length}/${ALL_IMUN.length} — ${pct}%</span>
      </div>
      <div class="imun-bar" style="margin-bottom:12px"><div class="imun-bar-fill" style="width:${pct}%;background:${pct===100?'var(--mint)':pct>=60?'var(--t4)':'var(--amber)'}"></div></div>
      <div class="imun-timeline">${IMUN_STAGES.map(stage=>`
        <div class="imun-stage">
          <div class="imun-stage-title">${stage.stage}</div>
          <div class="imun-grid">
            ${stage.items.map(j=>{
              const done=imunB.find(i=>i.jenis===j.jenis);
              return `<div class="imun-card ${done?'done':'pending'}">
                ${done?'<div class="imun-notif-badge" title="Sudah Diberikan"><i class="ri-check-line"></i></div>':''}
                <div class="imun-name">${j.label}</div>
                <div class="imun-date">${done?`${fmt(done.tanggal)} <button onclick="openEditImun('${done.id}')" title="Edit tanggal" style="background:none;border:none;cursor:pointer;color:inherit;font-size:11.5px;padding:0;margin-left:2px"><i class="ri-pencil-line"></i></button>`:'Belum'}</div>
              </div>`;
            }).join('')}
          </div>
        </div>`).join('')}</div>
    </div>`;

  openModal('modalDetailBalita');
  ['dtBBChart','dtTBChart','dtLKChart'].forEach(cid=>{
    try {
      if(typeof Chart !== 'undefined'){
        const existing = Chart.getChart(cid);
        if(existing) existing.destroy();
      }
    } catch(e) {}
    if(_dtC[cid]){try{_dtC[cid].destroy();}catch(e){}delete _dtC[cid];}
  });
  const cOpts={responsive:true,maintainAspectRatio:false,animation:{duration:800},plugins:{legend:{display:false}},scales:{x:{grid:{display:false},ticks:{font:{family:'Outfit',size:10}}},y:{beginAtZero:false,grid:{color:'rgba(0,0,0,0.04)'},ticks:{font:{family:'Outfit',size:10}}}}};
  setTimeout(()=>{
    try {
      const cBB = document.getElementById('dtBBChart');
      if (cBB) _dtC['dtBBChart']=new Chart(cBB,{type:'line',data:{labels:rwL,datasets:[{label:'BB',data:rwBB,borderColor:'#2563eb',backgroundColor:'rgba(37,99,235,.12)',fill:true,tension:0.4,pointRadius:5,borderWidth:2.5},{label:'-2SD',data:whoBBL,borderColor:'#dc2626',borderDash:[5,4],fill:false,tension:0.3,pointRadius:2,borderWidth:1.5}]},options:cOpts});
      const cTB = document.getElementById('dtTBChart');
      if (cTB) _dtC['dtTBChart']=new Chart(cTB,{type:'line',data:{labels:rwL,datasets:[{label:'TB',data:rwTB,borderColor:'#16a34a',backgroundColor:'rgba(22,163,74,.12)',fill:true,tension:0.4,pointRadius:5,borderWidth:2.5},{label:'-2SD',data:whoTBL,borderColor:'#ea580c',borderDash:[5,4],fill:false,tension:0.3,pointRadius:2,borderWidth:1.5}]},options:cOpts});
      const lkEl=document.getElementById('dtLKChart');
      if(lkEl)_dtC['dtLKChart']=new Chart(lkEl,{type:'line',data:{labels:rwL,datasets:[{label:'Lingkar Kepala (cm)',data:rwLK,borderColor:'#7c3aed',backgroundColor:'rgba(124,58,237,.1)',fill:true,tension:0.4,pointRadius:4,borderWidth:2},{label:'Lingkar Lengan Atas (cm)',data:rwLLA,borderColor:'#c2410c',backgroundColor:'rgba(194,65,12,.08)',fill:true,tension:0.4,pointRadius:4,borderWidth:2}]},options:{...cOpts,plugins:{legend:{display:true,position:'bottom',labels:{font:{family:'Outfit',size:10}}}}}});
    } catch(errChart) {
      console.warn('[DAPINDU] detailBalita chart error:', errChart);
    }
  },100);
}

function togglePrivasi(id){
  const el=document.getElementById(id);if(!el)return;
  // For new riwayat panels: use display none/block
  if(id==='pencatatanBalita'||id==='pencatatanLansia'){
    const isHidden=el.style.display==='none'||el.style.display==='';
    el.style.display=isHidden?'block':'none';
    const arrowId=id==='pencatatanBalita'?'arrowPencatatanBalita':'arrowPencatatanLansia';
    const arrow=document.getElementById(arrowId);
    if(arrow)arrow.className=isHidden?'ri-arrow-up-s-line':'ri-arrow-down-s-line';
    return;
  }
  // Untuk panel kependudukan — kader wajib verifikasi password
  if((id==='privBalita'||id==='privLansia') && window._currentUserRole==='kader'){
    // Kalau sudah terbuka, boleh tutup langsung tanpa verifikasi
    if(el.classList.contains('show')){
      el.classList.remove('show');
      const btn=el.previousElementSibling;
      if(btn) btn.innerHTML='<i class="ri-shield-keyhole-line"></i> Lihat Data Kependudukan';
      return;
    }
    // Belum terbuka → minta verifikasi password
    openPvModal(() => {
      el.classList.add('show');
      const btn=el.previousElementSibling;
      if(btn) btn.innerHTML='<i class="ri-eye-off-line"></i> Sembunyikan Kependudukan';
    });
    return;
  }
  // For privasi panels: use show class (admin langsung tanpa verifikasi)
  el.classList.toggle('show');
  const btn=el.previousElementSibling;if(!btn)return;
  const isShow=el.classList.contains('show');
  if(id==='privBalita'||id==='privLansia'){
    btn.innerHTML=isShow
      ?'<i class="ri-eye-off-line"></i> Sembunyikan Kependudukan'
      :'<i class="ri-shield-keyhole-line"></i> Lihat Data Kependudukan';
  }
}

// ── EDIT/HAPUS RIWAYAT BALITA (per baris) ──
function bukaEditRiwayatBalita(balitaId, bulan){
  const b=db.balita.find(x=>x.id===balitaId);if(!b)return;
  const rw=b.riwayatBB||[];
  const r=rw.find(x=>x.bulan===bulan);if(!r)return;
  document.getElementById('erBalitaId').value=balitaId;
  document.getElementById('erBulanLama').value=bulan;
  document.getElementById('erBalitaInfo').textContent=`${b.nama} · ${fmtBulan(bulan)}`;
  document.getElementById('erBulan').value=bulan;
  document.getElementById('erBB').value=r.bb!=null?r.bb:'';
  document.getElementById('erTB').value=r.tb!=null?r.tb:'';
  document.getElementById('erLK').value=r.lk!=null?r.lk:'';
  document.getElementById('erLLA').value=r.lla!=null?r.lla:'';
  openModal('modalEditRiwayatBalita');
}
function simpanEditRiwayatBalita(){
  const balitaId=document.getElementById('erBalitaId').value;
  const bulanLama=document.getElementById('erBulanLama').value;
  const bulanBaru=document.getElementById('erBulan').value;
  const bb=parseNum(document.getElementById('erBB').value);
  const tb=parseNum(document.getElementById('erTB').value);
  if(!bulanBaru||bb==null||isNaN(bb)||tb==null||isNaN(tb)){toast('Isi bulan, BB, dan TB','error');return;}
  const lk=document.getElementById('erLK').value?parseNum(document.getElementById('erLK').value):null;
  const lla=document.getElementById('erLLA').value?parseNum(document.getElementById('erLLA').value):null;
  const idx=db.balita.findIndex(x=>x.id===balitaId);if(idx===-1)return;
  const rw=db.balita[idx].riwayatBB||[];
  const filtered=rw.filter(r=>r.bulan!==bulanLama);
  const entry={bulan:bulanBaru,bb,tb};
  if(lk!=null)entry.lk=lk;if(lla!=null)entry.lla=lla;
  filtered.push(entry);
  filtered.sort((a,z)=>a.bulan.localeCompare(z.bulan));
  db.balita[idx].riwayatBB=filtered;
  const lat=filtered[filtered.length-1];
  db.balita[idx].bb=lat.bb;db.balita[idx].tb=lat.tb;
  if(lat.lk!=null)db.balita[idx].lk=lat.lk;if(lat.lla!=null)db.balita[idx].lla=lat.lla;
  saveDB();closeModal('modalEditRiwayatBalita');
  toast('Pencatatan diperbarui');
  detailBalita(balitaId);renderBalita();
}
function hapusRiwayatBalita(){
  const balitaId=document.getElementById('erBalitaId').value;
  const bulanLama=document.getElementById('erBulanLama').value;
  if(!confirm(`Hapus pencatatan ${fmtBulan(bulanLama)}?`))return;
  const idx=db.balita.findIndex(x=>x.id===balitaId);if(idx===-1)return;
  const filtered=db.balita[idx].riwayatBB.filter(r=>r.bulan!==bulanLama);
  filtered.sort((a,z)=>a.bulan.localeCompare(z.bulan));
  db.balita[idx].riwayatBB=filtered;
  if(filtered.length>0){
    const lat=filtered[filtered.length-1];
    db.balita[idx].bb=lat.bb;db.balita[idx].tb=lat.tb;
    if(lat.lk!=null)db.balita[idx].lk=lat.lk;if(lat.lla!=null)db.balita[idx].lla=lat.lla;
  } else {db.balita[idx].bb=null;db.balita[idx].tb=null;db.balita[idx].lk=null;db.balita[idx].lla=null;}
  saveDB();closeModal('modalEditRiwayatBalita');
  toast('Pencatatan dihapus');
  detailBalita(balitaId);renderBalita();renderKunjunganTerakhir();
}

// ── EDIT/HAPUS RIWAYAT LANSIA (per baris) ──
function bukaEditRiwayatLansia(lansiaId, bulan){
  const l=db.lansia.find(x=>x.id===lansiaId);if(!l)return;
  const rp=l.riwayatPemeriksaan||[];
  const r=rp.find(x=>x.bulan===bulan);if(!r)return;
  document.getElementById('erLansiaId').value=lansiaId;
  document.getElementById('erLBulanLama').value=bulan;
  document.getElementById('erLansiaInfo').textContent=`${l.nama} · ${fmtBulan(bulan)}`;
  document.getElementById('erLBulan').value=bulan;
  document.getElementById('erLTD').value=r.td||'';
  document.getElementById('erLGula').value=r.gula!=null?r.gula:'';
  document.getElementById('erLAU').value=r.asamUrat!=null?r.asamUrat:'';
  document.getElementById('erLKol').value=r.kolesterol!=null?r.kolesterol:'';
  openModal('modalEditRiwayatLansia');
}
function simpanEditRiwayatLansia(){
  const lansiaId=document.getElementById('erLansiaId').value;
  const bulanLama=document.getElementById('erLBulanLama').value;
  const bulanBaru=document.getElementById('erLBulan').value;
  const td=document.getElementById('erLTD').value.trim();
  const gula=document.getElementById('erLGula').value?parseNum(document.getElementById('erLGula').value):null;
  const au=document.getElementById('erLAU').value?parseNum(document.getElementById('erLAU').value):null;
  const kol=document.getElementById('erLKol').value?parseNum(document.getElementById('erLKol').value):null;
  if(!bulanBaru){toast('Pilih bulan','error');return;}
  const idx=db.lansia.findIndex(x=>x.id===lansiaId);if(idx===-1)return;
  const rp=db.lansia[idx].riwayatPemeriksaan||[];
  const filtered=rp.filter(r=>r.bulan!==bulanLama);
  const entry={bulan:bulanBaru};
  if(td)entry.td=td;if(gula!=null)entry.gula=gula;if(au!=null)entry.asamUrat=au;if(kol!=null)entry.kolesterol=Math.round(kol);
  filtered.push(entry);
  filtered.sort((a,z)=>(tglRiwayat(a)||a.bulan||'').localeCompare(tglRiwayat(z)||z.bulan||''));
  db.lansia[idx].riwayatPemeriksaan=filtered;
  syncLansiaSnapshot(db.lansia[idx]);
  saveDB();closeModal('modalEditRiwayatLansia');
  toast('Pencatatan diperbarui');
  detailLansia(lansiaId);renderLansia();renderKunjunganTerakhir();
}
function hapusRiwayatLansia(){
  const lansiaId=document.getElementById('erLansiaId').value;
  const bulanLama=document.getElementById('erLBulanLama').value;
  if(!confirm(`Hapus pencatatan ${fmtBulan(bulanLama)}?`))return;
  const idx=db.lansia.findIndex(x=>x.id===lansiaId);if(idx===-1)return;
  const filtered=(db.lansia[idx].riwayatPemeriksaan||[]).filter(r=>r.bulan!==bulanLama);
  filtered.sort((a,z)=>(tglRiwayat(a)||a.bulan||'').localeCompare(tglRiwayat(z)||z.bulan||''));
  db.lansia[idx].riwayatPemeriksaan=filtered;
  syncLansiaSnapshot(db.lansia[idx]);
  saveDB();closeModal('modalEditRiwayatLansia');
  toast('Pencatatan dihapus');
  detailLansia(lansiaId);renderLansia();renderKunjunganTerakhir();
}

// ── LEGACY (kept for backward compat but now unused) ──
function simpanEditPencatatanBalita(balitaId,bulanLama){bukaEditRiwayatBalita(balitaId,bulanLama);}
function simpanEditPencatatanLansia(lansiaId,bulanLama){bukaEditRiwayatLansia(lansiaId,bulanLama);}

// ═══ IMUNISASI ═══
function renderImunForm(){
  const sel=document.getElementById('imunBalitaSel');
  _imunList=db.balita.map(b=>({id:b.id,nama:b.nama}));
  document.getElementById('imunBalitaInput').value='';
  sel.value='';
  renderImunChecklist();
}
function renderImunChecklist(){
  const container=document.getElementById('imunChecklist');
  const balitaId=document.getElementById('imunBalitaSel')?.value;
  if(!balitaId){
    container.innerHTML='<div style="width:100%;padding:14px;border:1.5px dashed var(--bd);border-radius:12px;text-align:center;color:var(--mu);font-size:12px">Pilih balita terlebih dahulu untuk melihat jenis imunisasi yang belum tercatat.</div>';
    return;
  }
  const recorded=new Set(db.imunisasi.filter(item=>item.balitaId===balitaId).map(item=>item.jenis));
  const remainingStages=IMUN_STAGES.map(stage=>({...stage,items:stage.items.filter(item=>!recorded.has(item.jenis))})).filter(stage=>stage.items.length>0);
  if(remainingStages.length===0){
    container.innerHTML='<div style="width:100%;padding:14px;border:1.5px solid #a7f3d0;border-radius:12px;text-align:center;color:#047857;font-size:12px;font-weight:700">Semua jenis imunisasi sudah tercatat untuk balita ini.</div>';
    return;
  }
  container.innerHTML=remainingStages.map(stage=>`
    <div style="width:100%;margin-bottom:8px">
      <div style="font-size:11px;font-weight:800;color:var(--t8);text-transform:uppercase;letter-spacing:.6px;margin-bottom:5px">${stage.stage}</div>
      <div style="display:flex;flex-wrap:wrap;gap:6px">
        ${stage.items.map(j=>`<label class="imun-chk-pill"><input type="checkbox" value="${j.jenis}" class="imun-cb"><span>${j.label}</span></label>`).join('')}
      </div>
    </div>`).join('');
}
let _imunList=[];
function filterImunBalita(){
  const q=document.getElementById('imunBalitaInput').value.toLowerCase();
  document.getElementById('imunBalitaSel').value='';
  renderImunChecklist();
  const filtered=_imunList.filter(x=>x.nama.toLowerCase().includes(q));
  const dd=document.getElementById('imunDropdown');
  dd.innerHTML=filtered.map(x=>`<div class="combobox-opt" onmousedown="selectImunBalita('${x.id}','${x.nama.replace(/'/g,"\\'")}')">` +x.nama+'</div>').join('');
  dd.classList.toggle('open',filtered.length>0&&q.length>0);
}
function openImunDropdown(){
  if(_imunList.length>0){
    document.getElementById('imunDropdown').innerHTML=_imunList.map(x=>`<div class="combobox-opt" onmousedown="selectImunBalita('${x.id}','${x.nama.replace(/'/g,"\\'")}')">` +x.nama+'</div>').join('');
    document.getElementById('imunDropdown').classList.add('open');
  }
}
function closeImunDropdown(){document.getElementById('imunDropdown').classList.remove('open');}
function selectImunBalita(id,nama){
  document.getElementById('imunBalitaInput').value=nama;
  document.getElementById('imunBalitaSel').value=id;
  closeImunDropdown();
  renderImunChecklist();
  renderRiwayatImun();
}
function renderRiwayatImun(){
  const bid=document.getElementById('imunBalitaSel')?.value,el=document.getElementById('riwayatImunContainer');
  if(!bid){
    el.innerHTML=`
      <div style="background:var(--t0);border:1.5px dashed var(--bd);border-radius:14px;padding:24px 16px;text-align:center">
        <div style="font-size:26px;margin-bottom:6px">👶</div>
        <div style="font-weight:800;font-size:13.5px;color:var(--tx);margin-bottom:3px">Pilih Balita Terlebih Dahulu</div>
        <div style="font-size:12px;color:var(--mu)">Ketik nama balita pada form di samping untuk memeriksa kelengkapan imunisasi.</div>
      </div>`;
    return;
  }
  const balita=db.balita.find(x=>x.id===bid);
  const imunB=db.imunisasi.filter(i=>i.balitaId===bid);
  const done=ALL_IMUN.filter(j=>imunB.some(i=>i.jenis===j.jenis)).length;
  const pct=Math.round(done/ALL_IMUN.length*100);
  const isLengkap=done===ALL_IMUN.length;

  el.innerHTML=`
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:16px">
      <div style="background:${isLengkap?'#ecfdf5':'var(--t0)'};border:1.5px solid ${isLengkap?'#a7f3d0':'var(--glass-bd)'};border-radius:14px;padding:12px 14px">
        <div style="font-size:10.5px;font-weight:800;text-transform:uppercase;letter-spacing:.5px;color:${isLengkap?'#047857':'var(--mu)'};margin-bottom:2px">Progres Imunisasi</div>
        <div style="font-size:20px;font-weight:900;color:${isLengkap?'#065f46':'var(--tx)'};line-height:1.1">${done}/${ALL_IMUN.length} <span style="font-size:12px;font-weight:700">Selesai</span></div>
        <div style="font-size:11px;font-weight:700;color:${isLengkap?'#059669':'var(--t8)'};margin-top:3px">${isLengkap?'✅ Imunisasi Lengkap':`${ALL_IMUN.length - done} belum diberikan`}</div>
      </div>
      <div style="background:var(--t0);border:1.5px solid var(--glass-bd);border-radius:14px;padding:12px 14px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:3px">
          <span style="font-size:10.5px;font-weight:800;text-transform:uppercase;letter-spacing:.5px;color:var(--mu)">Cakupan</span>
          <span style="font-size:13px;font-weight:900;color:var(--t8)">${pct}%</span>
        </div>
        <div class="imun-bar" style="margin-top:6px;height:8px"><div class="imun-bar-fill" style="width:${pct}%;background:${pct===100?'var(--mint)':pct>=60?'var(--t8)':'var(--amber)'}"></div></div>
        <div style="font-size:11px;font-weight:700;color:var(--tx);margin-top:5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${balita?balita.nama:''}</div>
      </div>
    </div>
    <div class="imun-timeline">${IMUN_STAGES.map(stage=>`
      <div class="imun-stage">
        <div class="imun-stage-title">${stage.stage}</div>
        <div class="imun-grid">
          ${stage.items.map(j=>{
            const rec=imunB.find(i=>i.jenis===j.jenis);
            return `
              <div class="imun-card ${rec?'done':'pending'}">
                ${rec?'<div class="imun-notif-badge" title="Sudah Diberikan"><i class="ri-check-line"></i></div>':''}
                <div class="imun-name">${j.label}</div>
                <div class="imun-date">
                  ${rec?`${fmt(rec.tanggal)} <button onclick="openEditImun('${rec.id}')" title="Edit tanggal" style="background:none;border:none;cursor:pointer;color:inherit;font-size:11.5px;padding:0;margin-left:2px"><i class="ri-pencil-line"></i></button>`:'Belum'}
                </div>
              </div>`;
          }).join('')}
        </div>
      </div>`).join('')}</div>`;
}
function simpanImunisasi(){
  const bid=document.getElementById('imunBalitaSel').value,tglInput=document.getElementById('imunTgl').value.trim(),tgl=parseTglInput(tglInput);
  if(!bid||!tgl){toast('Pilih balita dan tanggal (dd/mm/yyyy)','error');return;}
  const checked=[...document.querySelectorAll('.imun-cb:checked')].map(c=>c.value);
  if(checked.length===0){toast('Pilih minimal satu imunisasi','error');return;}
  let added=0;
  checked.forEach(jenis=>{if(!db.imunisasi.some(i=>i.balitaId===bid&&i.jenis===jenis)){db.imunisasi.push({id:uid(),balitaId:bid,jenis,tanggal:tgl});added++;}});
  saveDB();renderImunChecklist();renderRiwayatImun();renderImunFollowups();document.getElementById('imunTgl').value='';
  toast(added>0?`${added} imunisasi disimpan`:'Sudah pernah dicatat');
}
function openEditImun(id){
  const im=db.imunisasi.find(x=>x.id===id);if(!im)return;
  document.getElementById('editImunId').value=id;
  const sel=document.getElementById('editImunJenis');
  sel.innerHTML=ALL_IMUN.map(j=>`<option value="${j.jenis}" ${j.jenis===im.jenis?'selected':''}>${j.label}</option>`).join('');
  document.getElementById('editImunTgl').value=fmtTglDisplay(im.tanggal);
  openModal('modalEditImun');
}
function simpanEditImun(){
  const id=document.getElementById('editImunId').value,jenis=document.getElementById('editImunJenis').value,tglInput=document.getElementById('editImunTgl').value.trim(),tgl=parseTglInput(tglInput);
  if(!tgl){toast('Isi tanggal (dd/mm/yyyy)','error');return;}
  const idx=db.imunisasi.findIndex(x=>x.id===id);
  if(idx!==-1){db.imunisasi[idx].jenis=jenis;db.imunisasi[idx].tanggal=tgl;}
  saveDB();closeModal('modalEditImun');renderRiwayatImun();renderImunFollowups();toast('Imunisasi diperbarui');
  const im=db.imunisasi[idx];
  if(im&&document.getElementById('modalDetailBalita').classList.contains('open')){const b=db.balita.find(x=>x.id===im.balitaId);if(b)detailBalita(b.id);}
}

// ═══ LANSIA ═══
let editLId=null;
function openLansiaModal(id=null){
  editLId=id;
  document.getElementById('mLansiaTitle').innerHTML=`<i class="ri-parent-line"></i> ${id?'Edit':'Tambah'} Lansia`;
  ['lNama','lTglLahir','lAlamat','lTD','lGula','lAsamUrat','lKolesterol','lRiwayat','lNIK','lKK','lNoKIS'].forEach(f=>document.getElementById(f).value='');
  document.getElementById('lJK').value='';
  if(id){const l=db.lansia.find(x=>x.id===id);if(!l)return;
    document.getElementById('lNama').value=l.nama||'';document.getElementById('lTglLahir').value=l.tglLahir?fmtTglDisplay(l.tglLahir):'';
    document.getElementById('lAlamat').value=l.alamat||'';document.getElementById('lTD').value=l.td||'';
    document.getElementById('lGula').value=l.gula!=null?l.gula:'';document.getElementById('lAsamUrat').value=l.asamUrat!=null?l.asamUrat:'';
    document.getElementById('lKolesterol').value=l.kolesterol!=null?l.kolesterol:'';document.getElementById('lRiwayat').value=l.riwayat||'';
    document.getElementById('lNIK').value=l.nik||'';document.getElementById('lKK').value=l.kk||'';document.getElementById('lNoKIS').value=l.noKIS||'';
    document.getElementById('lJK').value=l.jk||'';
  }
  openModal('modalLansia');
}
function simpanLansia(){
  const nama=document.getElementById('lNama').value.trim(),tglLahirInput=document.getElementById('lTglLahir').value.trim(),tglLahir=parseTglInput(tglLahirInput),alamat=document.getElementById('lAlamat').value.trim();
  if(!nama||!tglLahir||!alamat){toast('Isi nama, tanggal lahir (dd/mm/yyyy), dan alamat','error');return;}
  const td=document.getElementById('lTD').value.trim();
  const gula=document.getElementById('lGula').value?parseNum(document.getElementById('lGula').value):null;
  const asamUrat=document.getElementById('lAsamUrat').value?parseNum(document.getElementById('lAsamUrat').value):null;
  const kolesterol=document.getElementById('lKolesterol').value?parseInt(String(document.getElementById('lKolesterol').value).replace(',','.')):null;
  const riwayat=document.getElementById('lRiwayat').value.trim();
  const nik=document.getElementById('lNIK').value.trim(),kk=document.getElementById('lKK').value.trim(),noKIS=document.getElementById('lNoKIS').value.trim();
  const jk=document.getElementById('lJK').value;
  const bulan=new Date().toISOString().slice(0,7);
  const entry={bulan};if(td)entry.td=td;if(gula!=null)entry.gula=gula;if(asamUrat!=null)entry.asamUrat=asamUrat;if(kolesterol!=null)entry.kolesterol=kolesterol;
  if(editLId){
    const idx=db.lansia.findIndex(x=>x.id===editLId);if(idx!==-1){
      const rp=db.lansia[idx].riwayatPemeriksaan||[];const ei=rp.findIndex(r=>r.bulan===bulan);
      if(ei!==-1){if(td||gula!=null||asamUrat!=null||kolesterol!=null)rp[ei]={...rp[ei],...entry};}
      else if(td||gula!=null||asamUrat!=null||kolesterol!=null)rp.push(entry);
      const u={...db.lansia[idx],nama,tglLahir,alamat,riwayat,nik,kk,noKIS,jk,riwayatPemeriksaan:rp};
      db.lansia[idx]=syncLansiaSnapshot(u);
    }
  } else {
    const nl={id:uid(),nama,tglLahir,alamat,riwayat,nik,kk,noKIS,jk,riwayatPemeriksaan:[entry]};
    if(td)nl.td=td;if(gula!=null)nl.gula=gula;if(asamUrat!=null)nl.asamUrat=asamUrat;if(kolesterol!=null)nl.kolesterol=kolesterol;
    db.lansia.push(nl);
  }
  saveDB();closeModal('modalLansia');renderLansia();toast(editLId?'Data diperbarui':'Lansia ditambahkan');editLId=null;
}
function hapusLansia(id){
  if(window._currentUserRole==='kader'){toast('Kader tidak memiliki izin menghapus data','error');return;}
  if(!confirm('Hapus data lansia ini?'))return;db.lansia=db.lansia.filter(l=>l.id!==id);saveDB();renderLansia();toast('Lansia dihapus');}
let _lansiaPage=1;
function setLansiaPage(page){_lansiaPage=page;renderLansia();}
function renderLansia(resetPage=false){
  if(resetPage)_lansiaPage=1;
  const q=(document.getElementById('searchLansia')?.value||'').toLowerCase();
  const filterJK=document.getElementById('filterLansiaJK')?.value||'';
  const filterStatus=document.getElementById('filterStatusLansia')?.value||'';
  const sortBy=document.getElementById('sortLansia')?.value||'terbaru';
  let list=db.lansia.filter(l=>{
    const namaMatch=[l.nama,l.nik].some(v=>String(v||'').toLowerCase().includes(q));
    const jkMatch=!filterJK||l.jk===filterJK;
    const latest=latestRiwayat(l.riwayatPemeriksaan||[]);
    const status=overallLansia(l);
    const statusMatch=!filterStatus||
      (filterStatus==='belum'&&!latest)||
      (filterStatus==='perhatian'&&status.cls==='badge-danger')||
      (filterStatus==='pantau'&&status.cls==='badge-warn')||
      (filterStatus==='baik'&&status.cls==='badge-ok');
    return namaMatch&&jkMatch&&statusMatch;
  });
  if(sortBy==='nama')list.sort((a,z)=>(a.nama||'').localeCompare(z.nama||'','id'));
  else list.sort((a,z)=>{
    const aDate=tglRiwayat(latestRiwayat(a.riwayatPemeriksaan||[]));
    const zDate=tglRiwayat(latestRiwayat(z.riwayatPemeriksaan||[]));
    return sortBy==='terlama'?aDate.localeCompare(zDate):zDate.localeCompare(aDate);
  });
  const total=list.length;
  const limitV=document.getElementById('limitLansia')?.value||'10';
  const limit=limitV==='all'?Math.max(total,1):Math.max(1,parseInt(limitV,10)||10);
  const pageCount=limitV==='all'?1:Math.max(1,Math.ceil(total/limit));
  _lansiaPage=Math.max(1,Math.min(_lansiaPage,pageCount));
  const start=(_lansiaPage-1)*limit;
  const shown=list.slice(start,start+limit);
  document.getElementById('infoLansia').textContent=total?`Menampilkan ${start+1}–${start+shown.length} dari ${total} data`:'Menampilkan 0 dari 0 data';
  const pagination=document.getElementById('lansiaPagination');
  if(pagination)pagination.innerHTML=total>limit?`<button class="btn btn-outline btn-sm" onclick="setLansiaPage(${_lansiaPage-1})" ${_lansiaPage===1?'disabled':''}>Sebelumnya</button><span>Halaman ${_lansiaPage} dari ${pageCount}</span><button class="btn btn-outline btn-sm" onclick="setLansiaPage(${_lansiaPage+1})" ${_lansiaPage===pageCount?'disabled':''}>Berikutnya</button>`:'';
  const tbody=document.getElementById('lansiaTbody');
  if(!tbody)return;
  if(total===0){tbody.innerHTML=`<tr><td colspan="10"><div class="empty-state"><i class="ri-parent-line"></i><p>${q||filterJK||filterStatus?'Tidak ditemukan':'Belum ada data'}</p></div></td></tr>`;return;}
  tbody.innerHTML=shown.map((l,i)=>{
    const st=overallLansia(l);
    const jkBadge=l.jk==='L'?`<span class="dk-badge lk" style="font-size:10px">L</span>`:l.jk==='P'?`<span class="dk-badge pr" style="font-size:10px">P</span>`:'—';
    return `<tr>
      <td style="color:var(--mu);font-size:12px">${start+i+1}</td>
      <td class="td-name" style="cursor:pointer" onclick="detailLansia('${l.id}')">${nilaiSalin(l.nama,'Nama Lansia')}</td>
      <td>${jkBadge}</td>
      <td>${hitungUsiaThn(l.tglLahir)} thn</td>
      <td><span class="badge ${statusTD(l.td).cls}">${l.td||'—'}</span></td>
      <td><span class="badge ${statusGula(l.gula).cls}">${l.gula!=null?fmtDes(l.gula)+' mg/dL':'—'}</span></td>
      <td><span class="badge ${statusKol(l.kolesterol).cls}">${l.kolesterol!=null?fmtDes(l.kolesterol)+' mg/dL':'—'}</span></td>
      <td><span class="badge ${statusAU(l.asamUrat).cls}">${l.asamUrat!=null?fmtDes(l.asamUrat)+' mg/dL':'—'}</span></td>
      <td><span class="badge ${st.cls}">${st.l}</span></td>
      <td><div class="balita-actions">
        <button type="button" class="balita-action-btn balita-action-detail" title="Lihat Detail" aria-label="Lihat Detail" onclick="detailLansia('${l.id}')"><i class="ri-eye-line"></i><span>Detail</span></button>
        <button type="button" class="balita-action-btn balita-action-visit" title="Catat Pemeriksaan" aria-label="Catat Pemeriksaan" onclick="openCatatLansia('${l.id}')"><i class="ri-add-circle-line"></i><span>Catat</span></button>
        <button type="button" class="balita-action-btn balita-action-edit" title="Edit Data" aria-label="Edit Data" onclick="openLansiaModal('${l.id}')"><i class="ri-pencil-line"></i><span>Edit</span></button>
        ${window._currentUserRole!=='kader'?`<button type="button" class="balita-action-btn balita-action-delete" title="Hapus Data" aria-label="Hapus Data" onclick="hapusLansia('${l.id}')"><i class="ri-delete-bin-line"></i><span>Hapus</span></button>`:''}
      </div></td></tr>`;
  }).join('');
}

function detailLansia(id){
  const l=db.lansia.find(x=>x.id===id);if(!l)return;
  syncLansiaSnapshot(l);
  document.getElementById('detailLansiaTitle').innerHTML=`<span class="copy-title"><i class="ri-parent-line" style="color:var(--t5)"></i><span class="copy-title-text">${escapeCopyText(l.nama)}</span>${tombolSalin(l.nama,'Nama Lansia')}</span>`;
  const usia=hitungUsiaThn(l.tglLahir);
  const stTD=statusTD(l.td),stG=statusGula(l.gula),stAU=statusAU(l.asamUrat),stK=statusKol(l.kolesterol);

  // Peringatan lengkap — semua kondisi abnormal
  const warns=[];
  // Tekanan Darah
  if(stTD.cls==='badge-severe')warns.push({t:'danger',m:`🔴 <b>Krisis Hipertensi</b> (TD: ${l.td}) — Darurat medis! Segera rujuk ke IGD/Puskesmas. Risiko stroke dan gagal jantung akut.`});
  else if(stTD.cls==='badge-danger')warns.push({t:'danger',m:`🔴 <b>${stTD.l}</b> (TD: ${l.td}) — Risiko tinggi stroke & serangan jantung. Konsultasikan ke dokter, batasi garam & lemak.`});
  else if(l.td){const[s]=l.td.split('/').map(Number);if(s<90)warns.push({t:'warn',m:`⚠️ <b>Hipotensi</b> (TD: ${l.td}) — Tekanan darah terlalu rendah. Risiko pingsan. Perbanyak cairan, hindari berdiri mendadak.`});else if(stTD.cls==='badge-warn')warns.push({t:'warn',m:`⚠️ <b>${stTD.l}</b> (TD: ${l.td}) — Batasi asupan garam (<5g/hari), olahraga ringan rutin.`});}
  // Gula Darah
  if(l.gula!=null){
    if(l.gula>=200)warns.push({t:'danger',m:`🔴 <b>Gula Darah Sangat Tinggi</b> (${fmtDes(l.gula)} mg/dL) — Indikasi Diabetes Mellitus. Segera konsultasikan ke dokter. Hindari makanan manis & karbohidrat tinggi.`});
    else if(l.gula>=140)warns.push({t:'warn',m:`⚠️ <b>Pra-Diabetes</b> (${fmtDes(l.gula)} mg/dL) — Batasi gula, nasi putih, dan makanan olahan. Perbanyak sayur & aktivitas fisik.`});
    else if(l.gula<70)warns.push({t:'danger',m:`🔴 <b>Hipoglikemia</b> (${fmtDes(l.gula)} mg/dL) — Gula darah terlalu rendah, berbahaya! Segera beri minuman/makanan manis, pantau kondisi.`});
    else if(l.gula<80)warns.push({t:'warn',m:`⚠️ <b>Gula Darah Rendah</b> (${fmtDes(l.gula)} mg/dL) — Pantau asupan karbohidrat dan jadwal makan. Konsultasikan ke dokter jika berlanjut.`});
  }
  // Asam Urat
  if(l.asamUrat!=null){
    if(l.asamUrat>7)warns.push({t:'danger',m:`🔴 <b>Hiperurisemia</b> (${fmtDes(l.asamUrat)} mg/dL) — Risiko serangan Gout/Pirai. Hindari jeroan, seafood, kacang-kacangan, dan alkohol. Perbanyak air putih.`});
    else if(l.asamUrat>6)warns.push({t:'warn',m:`⚠️ <b>Asam Urat Batas Atas</b> (${fmtDes(l.asamUrat)} mg/dL) — Kurangi makanan tinggi purin, perbanyak air putih minimal 2L/hari.`});
    else if(l.asamUrat<2.5)warns.push({t:'warn',m:`⚠️ <b>Asam Urat Rendah</b> (${fmtDes(l.asamUrat)} mg/dL) — Bisa indikasi kondisi ginjal atau hati. Konsultasikan ke dokter.`});
  }
  // Kolesterol
  if(l.kolesterol!=null){
    if(l.kolesterol>=240)warns.push({t:'danger',m:`🔴 <b>Kolesterol Tinggi</b> (${fmtDes(l.kolesterol)} mg/dL) — Risiko penyakit jantung & stroke. Kurangi lemak jenuh, gorengan, dan daging berlemak. Perbanyak sayur & buah.`});
    else if(l.kolesterol>=200)warns.push({t:'warn',m:`⚠️ <b>Kolesterol Batas Atas</b> (${fmtDes(l.kolesterol)} mg/dL) — Kurangi lemak jenuh, perbanyak serat. Rutin cek setiap 3 bulan.`});
    else if(l.kolesterol<150)warns.push({t:'warn',m:`⚠️ <b>Kolesterol Rendah</b> (${fmtDes(l.kolesterol)} mg/dL) — Bisa indikasi malnutrisi atau masalah hati. Konsultasikan ke dokter.`});
  }

  const rp=(l.riwayatPemeriksaan||[]).sort((a,z)=>a.bulan.localeCompare(z.bulan));
  const rpL=rp.map(r=>fmtBulan(r.bulan));
  const rpSis=rp.map(r=>r.td?parseInt(r.td.split('/')[0]):null);
  const rpDia=rp.map(r=>r.td?parseInt(r.td.split('/')[1]):null);
  const rpG=rp.map(r=>r.gula??null),rpK=rp.map(r=>r.kolesterol??null),rpAU=rp.map(r=>r.asamUrat??null);
  const hasTD=rp.some(r=>r.td),hasGula=rp.some(r=>r.gula!=null),hasKol=rp.some(r=>r.kolesterol!=null),hasAU=rp.some(r=>r.asamUrat!=null);
  const chartDefs=[
    hasTD&&{id:'dtLansiaTDChart',icon:'ri-heart-pulse-line',title:'Tekanan Darah',sub:'Normal: &lt;120/80 mmHg',legend:'<span style="color:#ef4444">─</span> Sistol &nbsp;<span style="color:#f97316">- -</span> Diastol'},
    hasGula&&{id:'dtLansiaGulaChart',icon:'ri-drop-line',title:'Gula Darah',sub:'Normal: 80–139 mg/dL',legend:'<span style="color:#a855f7">─</span> mg/dL'},
    hasKol&&{id:'dtLansiaKolChart',icon:'ri-test-tube-line',title:'Kolesterol Total',sub:'Normal: 150–199 mg/dL',legend:'<span style="color:#f59e0b">─</span> mg/dL'},
    hasAU&&{id:'dtLansiaAUChart',icon:'ri-flask-line',title:'Asam Urat',sub:'Normal: 2,5–6 mg/dL',legend:'<span style="color:#22c55e">─</span> mg/dL'}
  ].filter(Boolean);
  const chartsHtml=rp.length>1&&chartDefs.length
    ?`<div style="margin-top:4px">
        <div style="font-weight:700;font-size:13px;color:var(--t8);margin-bottom:10px"><i class="ri-line-chart-line"></i> Grafik Tren Pemeriksaan</div>
        <div class="lansia-charts-grid">${chartDefs.map(c=>`
          <div class="lansia-chart-card">
            <div class="lansia-chart-title"><span><i class="${c.icon}"></i>${c.title}</span><span class="lansia-chart-legend">${c.legend}</span></div>
            <div class="lansia-chart-sub">${c.sub}</div>
            <div class="lansia-chart-wrap"><canvas id="${c.id}"></canvas></div>
          </div>`).join('')}
        </div>
      </div>`
    :rp.length>1
      ?'<div class="alert-box info" style="margin-top:4px"><i class="ri-information-line"></i><span>Belum ada data pengukuran untuk ditampilkan dalam grafik.</span></div>'
      :'<div class="alert-box info" style="margin-top:4px"><i class="ri-information-line"></i><span>Grafik tren tersedia setelah 2+ kali pemeriksaan.</span></div>';

  const hasAnyMetric=!!(l.td||l.gula!=null||l.asamUrat!=null||l.kolesterol!=null);
  document.getElementById('detailLansiaBody').innerHTML=`
    <div style="display:flex;justify-content:flex-end;margin-bottom:12px">
      <button class="btn btn-mint btn-sm" onclick="openCatatLansia('${l.id}')"><i class="ri-add-circle-line"></i>Catat Pemeriksaan</button>
    </div>
    ${warns.length>0
      ?`<div style="display:flex;flex-direction:column;gap:7px;margin-bottom:14px">${warns.map(w=>`<div class="alert-box ${w.t}"><i class="ri-alert-line"></i><span>${w.m}</span></div>`).join('')}</div>`
      :hasAnyMetric
        ?'<div class="alert-box info" style="margin-bottom:12px"><i class="ri-checkbox-circle-line"></i><span>✅ Semua pemeriksaan dalam batas normal. Pertahankan pola hidup sehat!</span></div>'
        :'<div class="alert-box info" style="margin-bottom:12px"><i class="ri-information-line"></i><span>Belum ada hasil pemeriksaan. Gunakan tombol "Catat Pemeriksaan".</span></div>'}
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px" class="two-col-sm">
      <div><div style="font-size:11px;color:var(--mu);text-transform:uppercase;font-weight:700">Tanggal Lahir</div><div style="font-weight:600">${fmt(l.tglLahir)} (${usia} thn)</div></div>
      <div><div style="font-size:11px;color:var(--mu);text-transform:uppercase;font-weight:700">Alamat</div><div style="font-weight:600">${l.alamat||'—'}</div></div>
      ${l.riwayat?`<div style="grid-column:1/-1"><div style="font-size:11px;color:var(--mu);text-transform:uppercase;font-weight:700">Riwayat Penyakit</div><div style="font-weight:600;color:var(--coral)">${l.riwayat}</div></div>`:''}
    </div>

    <!-- RIWAYAT PENCATATAN LANSIA -->
    <div class="privasi-block" style="margin-bottom:12px">
      <button class="privasi-toggle" style="background:#fef3c7;border-color:#fcd34d;color:#92400e;width:100%;justify-content:space-between" onclick="togglePrivasi('pencatatanLansia')">
        <span><i class="ri-table-line"></i> Riwayat Pencatatan (${rp.length} entri)</span>
        <i class="ri-arrow-down-s-line" id="arrowPencatatanLansia"></i>
      </button>
      <div class="privasi-content" id="pencatatanLansia" style="display:none;grid-template-columns:1fr;padding:0;background:transparent;border:none">
        ${rp.length===0
          ?`<div style="padding:12px;color:var(--mu);font-size:13px;text-align:center">Belum ada pencatatan. Gunakan tombol "Catat Pemeriksaan".</div>`
          :`<div style="overflow-x:auto;margin-top:8px">
            <table style="width:100%;border-collapse:collapse;font-size:12px">
              <thead><tr style="background:var(--t1)">
                <th style="padding:8px 10px;text-align:left;font-size:10px;font-weight:700;color:var(--t7);text-transform:uppercase;white-space:nowrap">Bulan</th>
                <th style="padding:8px 10px;text-align:center;font-size:10px;font-weight:700;color:var(--t7)">TD (mmHg)</th>
                <th style="padding:8px 10px;text-align:right;font-size:10px;font-weight:700;color:var(--t7)">Gula</th>
                <th style="padding:8px 10px;text-align:right;font-size:10px;font-weight:700;color:var(--t7)">Kolesterol</th>
                <th style="padding:8px 10px;text-align:right;font-size:10px;font-weight:700;color:var(--t7)">Asam Urat</th>
                <th style="padding:8px 10px;text-align:center;font-size:10px;font-weight:700;color:var(--t7)">Aksi</th>
              </tr></thead>
              <tbody>
                ${rp.map((r,ri)=>{
                  const isLast=ri===rp.length-1;
                  const stTDr=statusTD(r.td),stGr=statusGula(r.gula);
                  return `<tr style="border-bottom:1px solid var(--bd);${isLast?'background:rgba(23,164,196,0.05)':''}">
                    <td style="padding:8px 10px;font-weight:${isLast?700:400};color:${isLast?'var(--t5)':'var(--tx)'}">
                      ${fmtBulan(r.bulan)}${isLast?` <span style="font-size:10px;color:var(--mint);font-weight:700">(Terbaru)</span>`:''}
                    </td>
                    <td style="padding:8px 10px;text-align:center"><span class="badge ${stTDr.cls}" style="font-size:10px">${r.td||'—'}</span></td>
                    <td style="padding:8px 10px;text-align:right"><span class="badge ${stGr.cls}" style="font-size:10px">${r.gula!=null?fmtDes(r.gula):'—'}</span></td>
                    <td style="padding:8px 10px;text-align:right"><span class="badge ${statusKol(r.kolesterol).cls}" style="font-size:10px">${r.kolesterol!=null?fmtDes(r.kolesterol):'—'}</span></td>
                    <td style="padding:8px 10px;text-align:right"><span class="badge ${statusAU(r.asamUrat).cls}" style="font-size:10px">${r.asamUrat!=null?fmtDes(r.asamUrat):'—'}</span></td>
                    <td style="padding:8px 10px;text-align:center">
                      <button onclick="bukaEditRiwayatLansia('${l.id}','${r.bulan}')" title="Edit baris ini"
                        style="background:#eff6ff;border:1.5px solid #bfdbfe;color:#1d4ed8;border-radius:7px;padding:3px 9px;cursor:pointer;font-size:11px;font-weight:600;font-family:inherit">
                        <i class="ri-pencil-line"></i> Edit
                      </button>
                    </td>
                  </tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>`}
      </div>
    </div>

    <!-- PRIVASI LANSIA -->
    <div class="privasi-block" style="margin-bottom:12px">
      <button class="privasi-toggle" onclick="togglePrivasi('privLansia')"><i class="ri-shield-keyhole-line"></i> Lihat Data Kependudukan</button>
      <div class="privasi-content" id="privLansia">
        <div><div style="font-size:10px;color:var(--mu);text-transform:uppercase;font-weight:700">NIK</div><div style="font-weight:600;font-size:13px">${nilaiSalin(l.nik,'NIK Lansia')}</div></div>
        <div><div style="font-size:10px;color:var(--mu);text-transform:uppercase;font-weight:700">No. KK</div><div style="font-weight:600;font-size:13px">${nilaiSalin(l.kk,'No. KK')}</div></div>
        <div><div style="font-size:10px;color:var(--mu);text-transform:uppercase;font-weight:700">No. Kartu KIS / BPJS Kesehatan</div><div style="font-weight:600;font-size:13px">${nilaiSalin(l.noKIS,'Nomor KIS / BPJS Kesehatan')}</div></div>
      </div>
    </div>
    ${(l.td||l.gula!=null||l.asamUrat!=null||l.kolesterol!=null)?`<div class="health-gauges" style="margin-bottom:12px">
      ${l.td?`<div class="gauge-card"><div class="gauge-title">Tekanan Darah</div><div class="gauge-value" style="color:${stTD.color}">${l.td}</div><div class="gauge-unit">mmHg</div><span class="badge ${stTD.cls}" style="margin-top:7px">${stTD.l}</span></div>`:''}
      ${l.gula!=null?`<div class="gauge-card"><div class="gauge-title">Gula Darah</div><div class="gauge-value" style="color:${stG.color}">${fmtDes(l.gula)}</div><div class="gauge-unit">mg/dL · normal: 80–139</div><span class="badge ${stG.cls}" style="margin-top:7px">${stG.l}</span><div class="gauge-bar"><div class="gauge-fill" style="width:${Math.min(100,l.gula/300*100)}%;background:${stG.color}"></div></div></div>`:''}
      ${l.asamUrat!=null?`<div class="gauge-card"><div class="gauge-title">Asam Urat</div><div class="gauge-value" style="color:${stAU.color}">${fmtDes(l.asamUrat)}</div><div class="gauge-unit">mg/dL · normal: 2,5–6</div><span class="badge ${stAU.cls}" style="margin-top:7px">${stAU.l}</span><div class="gauge-bar"><div class="gauge-fill" style="width:${Math.min(100,l.asamUrat/10*100)}%;background:${stAU.color}"></div></div></div>`:''}
      ${l.kolesterol!=null?`<div class="gauge-card"><div class="gauge-title">Kolesterol Total</div><div class="gauge-value" style="color:${stK.color}">${fmtDes(l.kolesterol)}</div><div class="gauge-unit">mg/dL · normal: 150–199</div><span class="badge ${stK.cls}" style="margin-top:7px">${stK.l}</span><div class="gauge-bar"><div class="gauge-fill" style="width:${Math.min(100,l.kolesterol/300*100)}%;background:${stK.color}"></div></div></div>`:''}
    </div>`:''}
    ${chartsHtml}`;

  openModal('modalDetailLansia');
  if(rp.length>1&&chartDefs.length){
    ['dtLansiaChart','dtLansiaTDChart','dtLansiaGulaChart','dtLansiaKolChart','dtLansiaAUChart'].forEach(cid=>{
      try {
        if(typeof Chart !== 'undefined'){
          const existing = Chart.getChart(cid);
          if(existing) existing.destroy();
        }
      } catch(e) {}
      if(_dtC[cid]){try{_dtC[cid].destroy();}catch(e){}delete _dtC[cid];}
    });
    const isDark=document.body.classList.contains('dark');
    const gridColor=isDark?'rgba(255,255,255,0.06)':'rgba(0,0,0,0.05)';
    const tickColor=isDark?'#94a3b8':'#64748b';
    const lcBase={responsive:true,maintainAspectRatio:false,animation:{duration:800},plugins:{legend:{display:false}},scales:{x:{grid:{display:false},ticks:{font:{family:'Outfit',size:10},color:tickColor,maxRotation:45}},y:{beginAtZero:false,grid:{color:gridColor},ticks:{font:{family:'Outfit',size:10},color:tickColor}}}};
    setTimeout(()=>{
      try {
        if(hasTD&&document.getElementById('dtLansiaTDChart')){
          const ds=[];
          if(rpSis.some(v=>v!=null))ds.push({label:'Sistol',data:rpSis,borderColor:'#ef4444',backgroundColor:'rgba(239,68,68,.1)',fill:true,tension:0.35,pointRadius:4,borderWidth:2.5});
          if(rpDia.some(v=>v!=null))ds.push({label:'Diastol',data:rpDia,borderColor:'#f97316',backgroundColor:'rgba(249,115,22,.08)',fill:false,tension:0.35,pointRadius:4,borderWidth:2,borderDash:[5,4]});
          _dtC['dtLansiaTDChart']=new Chart(document.getElementById('dtLansiaTDChart'),{type:'line',data:{labels:rpL,datasets:ds},options:{...lcBase,plugins:{legend:{display:ds.length>1,position:'bottom',labels:{font:{family:'Outfit',size:10},boxWidth:12,color:tickColor}}},scales:{...lcBase.scales,y:{...lcBase.scales.y,suggestedMin:50,suggestedMax:180}}}});
        }
        if(hasGula&&document.getElementById('dtLansiaGulaChart')){
          _dtC['dtLansiaGulaChart']=new Chart(document.getElementById('dtLansiaGulaChart'),{type:'line',data:{labels:rpL,datasets:[{label:'Gula Darah',data:rpG,borderColor:'#a855f7',backgroundColor:'rgba(168,85,247,.12)',fill:true,tension:0.35,pointRadius:4,borderWidth:2.5}]},options:{...lcBase,scales:{...lcBase.scales,y:{...lcBase.scales.y,suggestedMin:60,suggestedMax:Math.max(200,...rpG.filter(v=>v!=null))+20}}}});
        }
        if(hasKol&&document.getElementById('dtLansiaKolChart')){
          _dtC['dtLansiaKolChart']=new Chart(document.getElementById('dtLansiaKolChart'),{type:'line',data:{labels:rpL,datasets:[{label:'Kolesterol',data:rpK,borderColor:'#f59e0b',backgroundColor:'rgba(245,158,11,.12)',fill:true,tension:0.35,pointRadius:4,borderWidth:2.5}]},options:{...lcBase,scales:{...lcBase.scales,y:{...lcBase.scales.y,suggestedMin:100,suggestedMax:Math.max(260,...rpK.filter(v=>v!=null))+20}}}});
        }
        if(hasAU&&document.getElementById('dtLansiaAUChart')){
          _dtC['dtLansiaAUChart']=new Chart(document.getElementById('dtLansiaAUChart'),{type:'line',data:{labels:rpL,datasets:[{label:'Asam Urat',data:rpAU,borderColor:'#22c55e',backgroundColor:'rgba(34,197,94,.12)',fill:true,tension:0.35,pointRadius:4,borderWidth:2.5}]},options:{...lcBase,scales:{...lcBase.scales,y:{...lcBase.scales.y,suggestedMin:0,suggestedMax:Math.max(10,...rpAU.filter(v=>v!=null))+1}}}});
        }
      } catch(errChart) {
        console.warn('[DAPINDU] detailLansia chart error:', errChart);
      }
    },100);
  }
}

// ═══ LAPORAN ═══
let _lapC={};
function renderLaporan(){
  console.log('[DEBUG] renderLaporan called, balita:', db.balita.length, 'lansia:', db.lansia.length, 'imunisasi:', db.imunisasi.length);
  renderStuntingCard('lapStunting');
  renderLansiaHealthCard('lapLansia');
  const bumilList=db.ibuHamil||[],bumilVisits=bumilList.flatMap(i=>(i.riwayatANC||[]).map(r=>({ibu:i,record:r}))),thisMonth=todayISO().slice(0,7);
  const bumilPeriod=bumilVisits.filter(v=>String(v.record.tanggal||'').startsWith(thisMonth));
  const bumilPending=bumilVisits.filter(v=>catatanKaderPerluTinjauan(v.record)).length;
  const lapIbu=document.getElementById('lapIbuHamil');
  if(lapIbu)lapIbu.innerHTML=`<div class="bumil-report-stats"><div><strong>${bumilList.length}</strong><span>terdaftar</span></div><div><strong>${bumilPeriod.length}</strong><span>kunjungan bulan ini</span></div><div><strong>${bumilPending}</strong><span>catatan kader menunggu tinjauan</span></div></div><p class="bumil-report-note">Kode K1–K6 mengikuti isian yang dicatat Bidan. Ringkasan ini bukan penilaian klinis.</p>`;
  // Imunisasi summary
  const jB=db.balita.length,lapImEl=document.getElementById('lapImun');
  if(jB===0){lapImEl.innerHTML='<div class="empty-state" style="padding:16px 0"><i class="ri-syringe-line"></i><p>Belum ada data</p></div>';}
  else{
    const lengkap=db.balita.filter(b=>ALL_IMUN.every(j=>db.imunisasi.some(i=>i.balitaId===b.id&&i.jenis===j.jenis))).length;
    const proses=db.balita.filter(b=>db.imunisasi.some(i=>i.balitaId===b.id)&&!ALL_IMUN.every(j=>db.imunisasi.some(i=>i.balitaId===b.id&&i.jenis===j.jenis))).length;
    const belum=jB-lengkap-proses;
    lapImEl.innerHTML=`<div style="display:flex;gap:7px;margin:8px 0">${[['Lengkap',lengkap,'var(--mint)'],['Proses',proses,'var(--t5)'],['Belum',belum,'var(--amber)']].map(([l,v,c])=>`<div style="flex:1;background:var(--t0);border:1px solid var(--bd);border-radius:9px;padding:9px;text-align:center"><div style="font-size:18px;font-weight:800;color:${c}">${v}</div><div style="font-size:9px;font-weight:700;color:var(--mu);margin-top:2px">${l}</div></div>`).join('')}</div>
    <div style="display:flex;height:7px;border-radius:99px;overflow:hidden"><div style="background:var(--mint);width:${Math.round(lengkap/jB*100)}%"></div><div style="background:var(--t4);width:${Math.round(proses/jB*100)}%"></div><div style="background:var(--amber);flex:1"></div></div>`;
  }
  // Statistik
  const jL=db.lansia.length,jImun=db.imunisasi.length;
  const bLengkap=db.balita.filter(b=>ALL_IMUN.every(j=>db.imunisasi.some(i=>i.balitaId===b.id&&i.jenis===j.jenis))).length;
  const lR=db.lansia.filter(l=>overallLansia(l).cls==='badge-danger').length;
  const lP=db.lansia.filter(l=>overallLansia(l).cls==='badge-warn').length;
  document.getElementById('laporanStats').innerHTML=`<div style="display:flex;flex-direction:column;gap:9px;margin-top:10px">
    ${[['👶 Total Balita',jB+' anak',`${bLengkap} imunisasi lengkap`,'var(--t5)'],['🤰 Total Ibu Hamil',bumilList.length+' orang',`${bumilPeriod.length} kunjungan bulan ini · ${bumilPending} menunggu tinjauan`,'var(--t8)'],['👴 Total Lansia',jL+' orang',`${lR} perlu perhatian, ${lP} pantau`,'var(--amber)'],['💉 Catatan Imunisasi',jImun+' record',`Rata-rata ${jB>0?fmtDes(jImun/jB):0} per balita`,'var(--mint)']].map(([l,v,sub,c])=>`
    <div style="background:var(--t0);border:1px solid var(--bd);border-radius:11px;padding:12px;display:flex;justify-content:space-between;align-items:center">
      <div><div style="font-size:13px;font-weight:700;color:var(--t8)">${l}</div><div style="font-size:11px;color:var(--mu)">${sub}</div></div>
      <div style="font-size:19px;font-weight:800;color:${c}">${v}</div>
    </div>`).join('')}
  </div>`;
  try {
    if(typeof Chart !== 'undefined'){
      const existing = Chart.getChart('imunPieChart');
      if(existing) existing.destroy();
    }
  } catch(e) {}
  if(_lapC['imunPieChart']){try{_lapC['imunPieChart'].destroy();}catch(e){}delete _lapC['imunPieChart'];}
  const iCnt={};ALL_IMUN.forEach(j=>{iCnt[j.jenis]=db.imunisasi.filter(i=>i.jenis===j.jenis).length;});
  const topI=Object.entries(iCnt).filter(([,v])=>v>0).sort((a,b)=>b[1]-a[1]).slice(0,8);
  const pieCanvas=document.getElementById('imunPieChart');
  if(topI.length>0&&pieCanvas){
    try {
      _lapC['imunPieChart']=new Chart(pieCanvas,{type:'doughnut',data:{labels:topI.map(([k])=>k),datasets:[{data:topI.map(([,v])=>v),backgroundColor:['#17a4c4','#00c9a7','#ffb830','#7c5cbf','#ff6b6b','#3bbedd','#22c55e','#f97316']}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:window.innerWidth<=768?'bottom':'right',labels:{font:{family:'Outfit',size:10},boxWidth:10}}}}});
    } catch(errPie) {
      console.warn('[DAPINDU] imunPieChart error:', errPie);
    }
  }
  // set tahun default
  if(!document.getElementById('pdfTahun').value)document.getElementById('pdfTahun').value=new Date().getFullYear();
  if(!document.getElementById('pdfBulan').value){const n=new Date();document.getElementById('pdfBulan').value=`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}`;}
}

// ═══ EKSPOR ═══
function getReportRows(people,historyKey,type,month,year){
  return people.map(person=>{
    const history=sortRiwayatAsc(person[historyKey]||[]);
    let matching=history;
    if(type==='bulanan')matching=history.filter(record=>bulanRiwayat(record)===month);
    if(type==='tahunan')matching=history.filter(record=>bulanRiwayat(record).startsWith(String(year)));
    if(type!=='lengkap'&&!matching.length)return null;
    const record=type==='lengkap'?(latestRiwayat(history)||person):matching[matching.length-1];
    return{person,record,date:type==='lengkap'?tglRiwayat(latestRiwayat(history)):tglRiwayat(record)};
  }).filter(Boolean);
}
function getReportExportData(showError=true){
  const type=document.getElementById('pdfJenis')?.value||'bulanan';
  const month=document.getElementById('pdfBulan')?.value||'';
  const rawYear=document.getElementById('pdfTahun')?.value||'';
  const year=Number(rawYear);
  if(type==='bulanan'&&!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)){
    if(showError)toast('Pilih bulan laporan yang valid','error');
    return null;
  }
  if(type==='tahunan'&&(!Number.isInteger(year)||year<1900||year>new Date().getFullYear())){
    if(showError)toast('Masukkan tahun laporan yang valid','error');
    return null;
  }
  const periodLabel=type==='bulanan'?`Bulan: ${fmtBulan(month)}`:type==='tahunan'?`Tahun: ${year}`:'Laporan Lengkap';
  const cutoff=type==='bulanan'?`${month}-${new Date(Number(month.slice(0,4)),Number(month.slice(5,7)),0).getDate()}`:type==='tahunan'?`${year}-12-31`:todayISO();
  const balitaRows=getReportRows(db.balita,'riwayatBB',type,month,year);
  const lansiaRows=getReportRows(db.lansia,'riwayatPemeriksaan',type,month,year);
  const ibuHamilRows=(db.ibuHamil||[]).flatMap(person=>{
    const history=Array.isArray(person.riwayatANC)?person.riwayatANC:[];
    let matching=history;
    if(type==='bulanan')matching=history.filter(record=>String(record.tanggal||'').startsWith(month));
    if(type==='tahunan')matching=history.filter(record=>String(record.tanggal||'').startsWith(String(year)));
    if(type==='lengkap'&&!matching.length)return[{person,record:null,date:''}];
    return matching.map(record=>({person,record,date:record.tanggal||''}));
  });
  const imunisasiRows=db.imunisasi.filter(item=>{
    const date=normalizeTglPencatatan(item.tanggal)||String(item.tanggal||'');
    if(type==='lengkap')return true;
    if(type==='bulanan')return date.startsWith(month);
    return date.startsWith(String(year));
  });
  return{type,month,year,periodLabel,cutoff,balitaRows,lansiaRows,ibuHamilRows,imunisasiRows};
}
function hitungUsiaTahunPada(tglLahir,tglUkur){
  if(!tglLahir||!tglUkur)return hitungUsiaThn(tglLahir);
  const birth=new Date(`${tglLahir}T00:00:00`),measure=new Date(`${tglUkur}T00:00:00`);
  if(isNaN(birth.getTime())||isNaN(measure.getTime())||measure<birth)return 0;
  let age=measure.getFullYear()-birth.getFullYear();
  if(measure.getMonth()<birth.getMonth()||(measure.getMonth()===birth.getMonth()&&measure.getDate()<birth.getDate()))age--;
  return Math.max(0,age);
}
function countImunisasiAsOf(balitaId,cutoff){
  return new Set(db.imunisasi.filter(item=>{
    const date=normalizeTglPencatatan(item.tanggal);
    return item.balitaId===balitaId&&ALL_IMUN.some(vaccine=>vaccine.jenis===item.jenis)&&date&&date<=cutoff;
  }).map(item=>item.jenis)).size;
}
function csvCell(value){
  let text=String(value??'');
  if(/^[=+\-@\t\r]/.test(text))text="'"+text;
  return `"${text.replace(/"/g,'""')}"`;
}
function downloadCSV(filename,rows){
  const content='\ufeff'+rows.map(row=>row.map(csvCell).join(';')).join('\r\n');
  const url=URL.createObjectURL(new Blob([content],{type:'text/csv;charset=utf-8'}));
  const link=document.createElement('a');
  link.href=url;link.download=filename;document.body.appendChild(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function eksporCSV(entity){
  const report=getReportExportData();
  if(!report)return;
  const {type,month,year,periodLabel,cutoff,balitaRows,lansiaRows,ibuHamilRows,imunisasiRows}=report;
  let rows=[];
  if(entity==='balita'){
    rows=[['Periode',periodLabel],[],['Nama Balita','Nama Ibu/Orang Tua','Jenis Kelamin','Usia saat ukur (bulan)','Tanggal ukur','Posyandu','BB (kg)','TB (cm)','LK (cm)','LLA (cm)','Status TB/U','Status BB/U','Imunisasi tercatat (%)']];
    balitaRows.forEach(({person:b,record:r,date})=>{
      const age=date?hitungUsiaBulan(b.tglLahir,date):hitungUsia(b.tglLahir);
      const tb=statusTBU(r.tb,age,b.jk||'L'),bb=statusBBU(r.bb,age,b.jk||'L');
      rows.push([b.nama,b.namaIbu,b.jk||'L',age,date,b.posyandu, r.bb,r.tb,r.lk,r.lla,tb.l,bb.l,Math.round(countImunisasiAsOf(b.id,cutoff)/ALL_IMUN.length*100)+'%']);
    });
  }else if(entity==='lansia'){
    rows=[['Periode',periodLabel],[],['Nama Lansia','Usia saat periksa (tahun)','Tanggal periksa','Tekanan darah','Gula darah (mg/dL)','Kolesterol (mg/dL)','Asam urat (mg/dL)','Riwayat penyakit','Status']];
    lansiaRows.forEach(({person:l,record:r,date})=>{
      const status=overallLansia({...l,td:r.td??null,gula:r.gula??null,kolesterol:r.kolesterol??null,asamUrat:r.asamUrat??null});
      rows.push([l.nama,date?hitungUsiaTahunPada(l.tglLahir,date):hitungUsiaThn(l.tglLahir),date,r.td,r.gula,r.kolesterol,r.asamUrat,l.riwayat,status.l]);
    });
  }else if(entity==='ibuHamil'){
    rows=[['Periode',periodLabel],[],['Nama Ibu','Nama Suami/Pendamping','NIK','Posyandu','HPHT','Usia Kehamilan saat catatan','HPL','Tanggal kunjungan','Kunjungan ANC','BB (kg)','LILA (cm)','Tekanan darah','Hb (g/dL)','TFU (cm)','Keluhan','Sumber/Validasi']];
    ibuHamilRows.forEach(({person:i,record:r,date})=>{
      const g=hitungGestasiIbu(i,date||cutoff);
      rows.push([i.nama,i.namaSuami,i.nik,i.posyandu,i.hpht,g.weeks==null?'':`${g.weeks} minggu ${g.days} hari`,g.hpl,date,r?.jenisCatatan==='pengukuran-bulanan'?'Pengukuran bulanan':r?.kunjunganKe,r?.bb,r?.lila,r?.td,r?.hb,r?.tfu,r?.keluhan,r?(r.jenisCatatan==='pengukuran-bulanan'?(r.validatedAt?'Pengukuran kader ditinjau bidan':'Pengukuran kader'):r.inputRole==='kader'?(r.validatedAt?'Catatan kader ditinjau':'Catatan kader menunggu tinjauan'):(r.sumber==='buku-kia'?'Buku KIA':'Bidan')):'Belum ada kunjungan']);
    });
  }else if(entity==='imunisasi'){
    rows=[['Periode',periodLabel],[],['Nama Balita','Posyandu','Jenis Imunisasi','Tanggal Pemberian']];
    imunisasiRows.forEach(item=>{
      const child=db.balita.find(b=>b.id===item.balitaId);
      rows.push([child?.nama||'Peserta tidak ditemukan',child?.posyandu||'',item.jenis,item.tanggal]);
    });
  }else{
    toast('Jenis ekspor tidak dikenali','error');return;
  }
  if(!confirm('File CSV berisi data pribadi dan kesehatan. Unduh hanya ke perangkat tepercaya. Lanjutkan?'))return;
  const suffix=type==='bulanan'?month:type==='tahunan'?String(year):'lengkap';
  downloadCSV(`dapindu_${entity}_${suffix}.csv`,rows);
  toast('CSV berhasil diunduh','success');
}
function eksporPDF(){
  const report=getReportExportData();
  if(!report)return;
  const {type:jenis,periodLabel,cutoff,balitaRows,lansiaRows,ibuHamilRows}=report;
  const pos=db.konfig.namaPosyandu,desa=db.konfig.desa,kec=db.konfig.kec,kab=db.konfig.kab;
  const tglCetak=new Date().toLocaleDateString('id-ID',{day:'2-digit',month:'long',year:'numeric'});
  const stList=balitaRows.filter(({person,record,date})=>{
    const age=date?hitungUsiaBulan(person.tglLahir,date):hitungUsia(person.tglLahir);
    return ['badge-danger','badge-severe'].includes(statusTBU(record.tb,age,person.jk||'L').cls);
  }).length;
  const lRisiko=lansiaRows.filter(({person,record})=>overallLansia({...person,td:record.td??null,gula:record.gula??null,kolesterol:record.kolesterol??null,asamUrat:record.asamUrat??null}).cls==='badge-danger').length;
  const ihLatest=new Map();ibuHamilRows.forEach(({person,record,date})=>{if(record){const prior=ihLatest.get(person.id);if(!prior||String(date)>String(prior.date))ihLatest.set(person.id,{person,record,date});}});
  const ihWithVisits=[...ihLatest.values()];

  const w=window.open('','_blank');
  if(!w){toast('Izinkan pop-up untuk mencetak laporan PDF','error');return;}
  w.document.write(`<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Laporan ${escapeCopyText(pos)}</title>
  <style>
  *{margin:0;padding:0;box-sizing:border-box}
  body{font-family:Arial,sans-serif;font-size:11px;color:#0f2d36;max-width:960px;margin:0 auto;padding:18px}
  h1{font-size:15px;text-align:center;margin-bottom:3px}h2{font-size:12px;border-bottom:2px solid #17a4c4;padding-bottom:3px;margin:16px 0 8px;color:#0e5060}
  .header{text-align:center;border-bottom:2px solid #0e5060;padding-bottom:10px;margin-bottom:14px}
  .hdr-sub{font-size:11px;color:#5a7a85}
  .stats{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:14px}
  .stat{background:#f0fbfd;border:1px solid #d0eaf0;border-radius:7px;padding:9px;text-align:center}
  .stat-v{font-size:20px;font-weight:800;color:#0e5060}.stat-l{font-size:9px;color:#5a7a85}
  table{width:100%;border-collapse:collapse;margin-bottom:10px;font-size:10px}
  thead{display:table-header-group}tr{break-inside:avoid;page-break-inside:avoid}
  th{background:#f0fbfd;padding:6px;text-align:left;border:1px solid #d0eaf0;font-size:9px;white-space:nowrap}
  td{padding:5px 6px;border:1px solid #e2e8f0}
  .badge-ok{color:#15803d;background:#dcfce7;padding:1px 6px;border-radius:99px}
  .badge-danger{color:#b91c1c;background:#fee2e2;padding:1px 6px;border-radius:99px}
  .badge-warn{color:#854d0e;background:#fef9c3;padding:1px 6px;border-radius:99px}
  .badge-neutral{color:#64748b;background:#f1f5f9;padding:1px 6px;border-radius:99px}
  .badge-severe{color:#fff;background:#7f1d1d;padding:1px 6px;border-radius:99px}
  .periode{display:inline-block;background:#e0f7fc;color:#0e5060;padding:3px 10px;border-radius:99px;font-size:10px;font-weight:700;margin-bottom:10px}
  @media print{body{padding:8px}}
  </style></head><body>
  <div class="header">
    <h1>LAPORAN ${jenis.toUpperCase()} POSYANDU</h1>
    <div class="hdr-sub">${escapeCopyText(pos)} &middot; ${escapeCopyText(desa)} &middot; ${escapeCopyText(kec)} &middot; ${escapeCopyText(kab)}</div>
    <div class="hdr-sub">Dicetak: ${tglCetak}</div>
  </div>
  <div class="periode">${escapeCopyText(periodLabel)}</div>
  <div class="stats">
    <div class="stat"><div class="stat-v">${balitaRows.length}</div><div class="stat-l">Balita ${jenis==='lengkap'?'Terdaftar':'Hadir'}</div></div>
    <div class="stat"><div class="stat-v">${lansiaRows.length}</div><div class="stat-l">Lansia ${jenis==='lengkap'?'Terdaftar':'Hadir'}</div></div>
    <div class="stat"><div class="stat-v">${stList}</div><div class="stat-l">Potensi Stunting</div></div>
    <div class="stat"><div class="stat-v">${lRisiko}</div><div class="stat-l">Lansia Perlu Perhatian</div></div>
    <div class="stat"><div class="stat-v">${(db.ibuHamil||[]).length}</div><div class="stat-l">Ibu Hamil Terdaftar</div></div>
  </div>
  <h2>Data Balita &amp; Status Gizi (Permenkes No.2/2020)</h2>
  <table><thead><tr><th>#</th><th>Nama Balita</th><th>Ibu/Ortu</th><th>JK</th><th>Tanggal Ukur</th><th>Usia</th><th>BB (kg)</th><th>TB (cm)</th><th>LK (cm)</th><th>LLA (cm)</th><th>Status TB/U</th><th>Status BB/U</th><th>Imunisasi</th></tr></thead><tbody>
${balitaRows.length?balitaRows.map(({person:b,record:r,date},i)=>{const u=date?hitungUsiaBulan(b.tglLahir,date):hitungUsia(b.tglLahir),sTB=statusTBU(r.tb,u,b.jk||'L'),sBB=statusBBU(r.bb,u,b.jk||'L');const pct=Math.round(countImunisasiAsOf(b.id,cutoff)/ALL_IMUN.length*100);
    return `<tr><td>${i+1}</td><td>${escapeCopyText(b.nama)}</td><td>${escapeCopyText(b.namaIbu||'—')}</td><td>${escapeCopyText(b.jk||'L')}</td><td>${escapeCopyText(date||'—')}</td><td>${u} bln</td><td>${fmtDes(r.bb)}</td><td>${fmtDes(r.tb)}</td><td>${r.lk!=null?fmtDes(r.lk):'—'}</td><td>${r.lla!=null?fmtDes(r.lla):'—'}</td><td><span class="${sTB.cls}">${escapeCopyText(sTB.l)}</span></td><td><span class="${sBB.cls}">${escapeCopyText(sBB.l)}</span></td><td>${pct}%</td></tr>`;}).join(''):'<tr><td colspan="13">Tidak ada data pada periode ini</td></tr>'}
  </tbody></table>
  <h2>Data Ibu Hamil &amp; Kunjungan</h2>
  <table><thead><tr><th>#</th><th>Nama Ibu</th><th>Posyandu</th><th>Usia Kehamilan</th><th>HPL</th><th>Tanggal Kunjungan</th><th>Kunjungan ANC</th><th>BB</th><th>LILA</th><th>TD</th><th>Hb</th><th>TFU</th><th>Status Catatan</th></tr></thead><tbody>
  ${ihWithVisits.length?ihWithVisits.map(({person:i,record:r,date},n)=>{const g=hitungGestasiIbu(i,date||cutoff),status=r.jenisCatatan==='pengukuran-bulanan'?(r.validatedAt?'Pengukuran kader · ditinjau bidan':'Pengukuran kader'):r.inputRole==='kader'?(r.validatedAt?'Divalidasi bidan':'Catatan kader'):'Catatan bidan';return `<tr><td>${n+1}</td><td>${escapeCopyText(i.nama)}</td><td>${escapeCopyText(i.posyandu||'—')}</td><td>${g.weeks==null?'—':`${g.weeks} mg ${g.days} hr`}</td><td>${g.hpl?escapeCopyText(g.hpl):'—'}</td><td>${escapeCopyText(date||'—')}</td><td>${r.jenisCatatan==='pengukuran-bulanan'?'Pengukuran bulanan':escapeCopyText(r.kunjunganKe||'—')}</td><td>${r.bb??'—'}</td><td>${r.lila??'—'}</td><td>${escapeCopyText(r.td||'—')}</td><td>${r.hb??'—'}</td><td>${r.tfu??'—'}</td><td>${status}</td></tr>`;}).join(''):'<tr><td colspan="13">Tidak ada kunjungan pada periode ini</td></tr>'}
  </tbody></table>
  <h2>Data Lansia &amp; Status Kesehatan</h2>
  <table><thead><tr><th>#</th><th>Nama</th><th>Tanggal Periksa</th><th>Usia</th><th>TD</th><th>Gula (mg/dL)</th><th>Kolesterol (mg/dL)</th><th>Asam Urat (mg/dL)</th><th>Riwayat Penyakit</th><th>Status</th></tr></thead><tbody>
  ${lansiaRows.length?lansiaRows.map(({person:l,record:r,date},i)=>{const s=overallLansia({...l,td:r.td??null,gula:r.gula??null,kolesterol:r.kolesterol??null,asamUrat:r.asamUrat??null});
    return `<tr><td>${i+1}</td><td>${escapeCopyText(l.nama)}</td><td>${escapeCopyText(date||'—')}</td><td>${date?hitungUsiaTahunPada(l.tglLahir,date):hitungUsiaThn(l.tglLahir)} thn</td><td>${escapeCopyText(r.td||'—')}</td><td>${r.gula!=null?fmtDes(r.gula):'—'}</td><td>${r.kolesterol!=null?fmtDes(r.kolesterol):'—'}</td><td>${r.asamUrat!=null?fmtDes(r.asamUrat):'—'}</td><td>${escapeCopyText(l.riwayat||'—')}</td><td><span class="${s.cls}">${escapeCopyText(s.l)}</span></td></tr>`;}).join(''):'<tr><td colspan="10">Tidak ada data pada periode ini</td></tr>'}
  </tbody></table>
  <script>window.onload=()=>{window.print()}<\/script></body></html>`);
  w.document.close();
}

// ═══ KONFIGURASI ═══
function renderKonfig(){
  document.getElementById('kNama').value=db.konfig.namaPosyandu||'';
  document.getElementById('kDesa').value=db.konfig.desa||'';
  document.getElementById('kKec').value=db.konfig.kec||'';
  document.getElementById('kKab').value=db.konfig.kab||'';
  const configured=Array.isArray(db.konfig.daftarPosyandu)?db.konfig.daftarPosyandu:['Posyandu Panda','Posyandu Kanguru'];
  const daftar=[...configured,...(db.balita||[]).map(b=>b.posyandu||''),...(db.ibuHamil||[]).map(i=>i.posyandu||'')];
  document.getElementById('kDaftarPosyandu').value=[...new Set(daftar.map(v=>String(v).trim()).filter(Boolean))].join('\n');
  document.getElementById('dbStats').innerHTML=`📋 ${db.balita.length} balita &nbsp;|&nbsp; 🤰 ${(db.ibuHamil||[]).length} ibu hamil &nbsp;|&nbsp; 👴 ${db.lansia.length} lansia &nbsp;|&nbsp; 💉 ${db.imunisasi.length} imunisasi`;
}
function simpanKonfig(){
  const daftarPosyandu=[...new Set(document.getElementById('kDaftarPosyandu').value.split(/\r?\n/).map(v=>v.trim()).filter(Boolean))];
  if(!daftarPosyandu.length){toast('Daftar Posyandu harus memuat minimal satu nama','error');return;}
  db.konfig.namaPosyandu=document.getElementById('kNama').value.trim();
  db.konfig.desa=document.getElementById('kDesa').value.trim();
  db.konfig.kec=document.getElementById('kKec').value.trim();
  db.konfig.kab=document.getElementById('kKab').value.trim();
  db.konfig.daftarPosyandu=daftarPosyandu;
  saveDB();document.getElementById('sbSub').textContent=`${db.konfig.namaPosyandu} · ${db.konfig.desa}`;renderKonfig();renderPosyanduOptions('filterPosyandu',true);renderPosyanduOptions('bPosyandu',false);toast('Konfigurasi disimpan');
}
function backupData(){
  const blob=new Blob([JSON.stringify(db,null,2)],{type:'application/json'});
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob);
  a.download=`backup_dapindu_${new Date().toISOString().split('T')[0]}.json`;
  a.click();
  toast('Backup berhasil diunduh');
}

function imporJSON(e){
  const file=e.target.files[0];if(!file)return;
  const reader=new FileReader();
  reader.onload=ev=>{
    let parsed;
    try{
      parsed=JSON.parse(ev.target.result);
    }catch(err){
      toast('Gagal membaca file JSON','error');console.error(err);e.target.value='';return;
    }
    const isRecord=item=>Boolean(item&&typeof item==='object'&&!Array.isArray(item));
    const validBalita=Array.isArray(parsed?.balita)&&parsed.balita.every(item=>isRecord(item)&&typeof item.nama==='string'&&typeof item.tglLahir==='string'&&(item.riwayatBB==null||(Array.isArray(item.riwayatBB)&&item.riwayatBB.every(isRecord))));
    const validLansia=Array.isArray(parsed?.lansia)&&parsed.lansia.every(item=>isRecord(item)&&typeof item.nama==='string'&&typeof item.tglLahir==='string'&&(item.riwayatPemeriksaan==null||(Array.isArray(item.riwayatPemeriksaan)&&item.riwayatPemeriksaan.every(isRecord))));
    const validImunisasi=Array.isArray(parsed?.imunisasi)&&parsed.imunisasi.every(item=>isRecord(item)&&typeof item.balitaId==='string'&&typeof item.jenis==='string'&&typeof item.tanggal==='string');
    const validIbuHamil=parsed?.ibuHamil==null||(Array.isArray(parsed.ibuHamil)&&parsed.ibuHamil.every(item=>isRecord(item)&&typeof item.nama==='string'&&(item.riwayatANC==null||(Array.isArray(item.riwayatANC)&&item.riwayatANC.every(isRecord)))));
    if(!parsed||typeof parsed!=='object'||Array.isArray(parsed)||!validBalita||!validLansia||!validImunisasi||!validIbuHamil||
      (parsed.konfig!=null&&(typeof parsed.konfig!=='object'||Array.isArray(parsed.konfig)))||
      (parsed.konfig?.daftarPosyandu!=null&&(!Array.isArray(parsed.konfig.daftarPosyandu)||!parsed.konfig.daftarPosyandu.length||parsed.konfig.daftarPosyandu.some(name=>typeof name!=='string')))){
      toast('Format backup tidak valid; data saat ini tidak berubah','error');e.target.value='';return;
    }
    const counts=`${parsed.balita.length} balita, ${(parsed.ibuHamil||[]).length} ibu hamil, ${parsed.lansia.length} lansia, dan ${parsed.imunisasi.length} imunisasi`;
    if(!confirm(`Backup berisi ${counts}. Impor akan menggantikan data saat ini. Pastikan backup terbaru sudah diunduh. Lanjutkan?`)){e.target.value='';return;}
    let imported=false;
    try{
      const previousDb=db;
      db={...db,...parsed,ibuHamil:parsed.ibuHamil||[],konfig:{...db.konfig,...(parsed.konfig||{})}};
      try{migrateRiwayatTanggal();}catch(err){db=previousDb;throw err;}
      window.db=db;
      imported=true;
    }catch(err){toast('Gagal menerapkan backup; periksa data dan coba lagi','error');console.error(err);}
    if(imported){
      saveDB();
      renderDashboard();
      renderBalita(true);
      renderLansia(true);
      renderIbuHamil(true);
      renderIbuHamilDashboard();
      toast(`Impor berhasil — ${db.balita.length} balita, ${(db.ibuHamil||[]).length} ibu hamil, ${db.lansia.length} lansia`);
      renderKonfig();
    }
    e.target.value='';
  };
  reader.onerror=()=>{toast('Gagal membaca file backup','error');e.target.value='';};
  reader.readAsText(file,'UTF-8');
}

// DARK MODE
function toggleDark(){
  const isDark=document.body.classList.toggle('dark');
  localStorage.setItem('dapindu_dark',isDark?'1':'0');
  const icon=isDark?'ri-sun-line':'ri-moon-line';
  document.getElementById('darkIcon').className=icon;
  document.getElementById('darkToggle').title=isDark?'Mode Terang':'Mode Gelap';
  document.querySelector('.ls-theme-switch')?.setAttribute('aria-pressed',String(isDark));
  setTimeout(()=>{
    const page=document.querySelector('.nav-item.active')?.dataset?.page;
    if(page==='dashboard')renderDashboard();
  },100);
}

// INIT
// Expose db, SK, dan flag ke window agar Firebase module bisa akses
window.db = db;
window.SK = SK; 
window._applyingRemote = false;
// Sync watcher: Setiap kali window.db berubah (dari Firebase), update local db
window._syncWindowDb = function() {
  if(window.db) {
    Object.assign(db, window.db);
    migrateRiwayatTanggal();
  }
};
// Reset in-memory data pasien saat logout (Mitigasi Celah 1 & 3)
window._resetDbMemory = function() {
  db.balita = [];
  db.lansia = [];
  db.imunisasi = [];
};
// Expose functions to window
window.setSyncStatus=setSyncStatus;
window.renderDashboard=renderDashboard;
window.renderBalita=renderBalita;
window.renderLansia=renderLansia;
window.renderKonfig=renderKonfig;

document.getElementById('sbSub').textContent=`${db.konfig.namaPosyandu} · ${db.konfig.desa}`;
if(localStorage.getItem('dapindu_dark')==='1'){
  document.body.classList.add('dark');
  document.getElementById('darkIcon').className='ri-sun-line';
  document.getElementById('darkToggle').title='Mode Terang';
}
document.querySelector('.ls-theme-switch')?.setAttribute('aria-pressed',String(document.body.classList.contains('dark')));
try{renderDashboard();}catch(e){console.warn('[DAPINDU] renderDashboard init:',e);}

// ═══════════════════════════════════════════════════
// PASSWORD VERIFY MODAL (kader — lihat kependudukan)
// ═══════════════════════════════════════════════════
let _pvCallback = null;
let _pvGranted  = false;
let _pvGrantTimer = null;

function openPvModal(callback) {
  if (window._currentUserRole !== 'kader') { callback(); return; }
  if (_pvGranted) { callback(); return; }
  _pvCallback = callback;
  document.getElementById('pvPassInput').value = '';
  document.getElementById('pvErr').classList.remove('show');
  document.getElementById('pvEyeIcon').className = 'ri-eye-line';
  document.getElementById('pvPassInput').type = 'password';
  const btn = document.getElementById('pvOkBtn');
  btn.classList.remove('loading'); btn.disabled = false;
  document.getElementById('passwdVerifyOverlay').classList.add('open');
  setTimeout(() => document.getElementById('pvPassInput').focus(), 120);
}

function closePvModal() {
  document.getElementById('passwdVerifyOverlay').classList.remove('open');
  _pvCallback = null;
}

function pvToggleEye() {
  const inp = document.getElementById('pvPassInput');
  const ico = document.getElementById('pvEyeIcon');
  inp.type = inp.type === 'password' ? 'text' : 'password';
  ico.className = inp.type === 'password' ? 'ri-eye-line' : 'ri-eye-off-line';
}

async function pvVerify() {
  const pass = document.getElementById('pvPassInput').value;
  if (!pass) {
    document.getElementById('pvErrMsg').textContent = 'Password tidak boleh kosong';
    document.getElementById('pvErr').classList.add('show'); return;
  }
  const btn = document.getElementById('pvOkBtn');
  btn.classList.add('loading'); btn.disabled = true;
  document.getElementById('pvErr').classList.remove('show');
  try {
    const { EmailAuthProvider, reauthenticateWithCredential, getAuth } =
      await import('https://www.gstatic.com/firebasejs/12.11.0/firebase-auth.js');
    const user = getAuth().currentUser;
    if (!user) throw { code: 'no-user' };
    await reauthenticateWithCredential(user, EmailAuthProvider.credential(user.email, pass));
    // Grant akses 10 menit
    _pvGranted = true;
    clearTimeout(_pvGrantTimer);
    _pvGrantTimer = setTimeout(() => { _pvGranted = false; }, 10 * 60 * 1000);
    closePvModal();
    if (_pvCallback) { _pvCallback(); _pvCallback = null; }
  } catch(err) {
    btn.classList.remove('loading'); btn.disabled = false;
    const map = {
      'auth/wrong-password':'Password salah. Coba lagi.',
      'auth/invalid-credential':'Password salah. Coba lagi.',
      'auth/too-many-requests':'Terlalu banyak percobaan. Tunggu sebentar.',
      'auth/network-request-failed':'Tidak ada koneksi internet.',
      'no-user':'Sesi tidak valid, silakan login ulang.',
    };
    document.getElementById('pvErrMsg').textContent = map[err.code] || ('Gagal: '+(err.code||err.message));
    document.getElementById('pvErr').classList.add('show');
  }
}

document.addEventListener('keydown', (e) => {
  const ov = document.getElementById('passwdVerifyOverlay');
  if (!ov?.classList.contains('open')) return;
  if (e.key === 'Enter') pvVerify();
  if (e.key === 'Escape') closePvModal();
});

// ═══════════════════════════════════════════════════
// USER MANAGEMENT
// ═══════════════════════════════════════════════════

// Path RTDB untuk data pengguna
const USERS_PATH = 'dapindu/users';

// Cache data pengguna di memory
window._usersCache = {};
window._currentUserRole = null;
window._currentUid = null;

// ── Apply role ke UI: tampilkan/sembunyikan elemen admin-only ──
function applyRole(role) {
  window._currentUserRole = role;
  const isAdmin = role === 'admin';
  document.body.classList.toggle('is-admin', isAdmin);
  document.body.classList.toggle('is-kader', role==='kader');
  document.body.classList.toggle('is-bidan', role==='bidan');

  // Tampilkan/sembunyikan elemen admin-only di sidebar & topbar
  // (BUKAN halaman .page — itu dikontrol showPage())
  document.querySelectorAll('.admin-only').forEach(el => {
    // Jangan sentuh elemen yang punya class 'page' — biarkan showPage() yang urus
    if (el.classList.contains('page')) return;
    el.style.display = isAdmin
      ? (el.tagName === 'BUTTON' || el.tagName === 'SPAN' || el.tagName === 'A' ? 'inline-flex' : 'flex')
      : 'none';
  });

  // Update role chip di topbar
  const chip = document.getElementById('roleChip');
  if (chip) {
    const roleDisplay = {
      admin: { label: '🛡️ Admin', className: 'admin' },
      kader: { label: '🌿 Kader', className: 'kader' },
      bidan: { label: '🩺 Bidan', className: 'bidan' }
    };
    const currentRole = roleDisplay[role] || roleDisplay.kader;
    chip.textContent = currentRole.label;
    chip.className = 'role-chip ' + currentRole.className;
    chip.style.display = 'inline-flex';
  }

  // Kalau kader sedang di halaman admin-only, redirect ke dashboard
  if (!isAdmin) {
    const activePage = document.querySelector('.nav-item.active')?.dataset?.page;
    if (activePage === 'pengguna' || activePage === 'konfig') {
      showPage('dashboard');
    }
  }
  if(document.getElementById('statsGrid'))renderDashboard();
}

// ── Init user: cek/buat profil di RTDB, tentukan role ──
window.initUserProfile = async function(uid, email, rtdb) {
  window._currentUid = uid;
  const { ref, get, set, update, onValue } = await import('https://www.gstatic.com/firebasejs/12.11.0/firebase-database.js');
  const usersRef = ref(rtdb, USERS_PATH);
  const userRef  = ref(rtdb, `${USERS_PATH}/${uid}`);

  // ── Langkah 1: cek apakah profil user ini sudah ada ──
  let myProfile = null;
  try {
    const mySnap = await get(userRef);
    if (mySnap.exists()) myProfile = mySnap.val();
  } catch(e) {
    console.warn('[DAPINDU] Tidak bisa baca profil user (mungkin rules belum update):', e.code);
  }

  if (myProfile) {
    // ── Profil sudah ada: cek status, apply role ──
    if (myProfile.status === 'nonaktif') {
      toast('Akun kamu dinonaktifkan oleh admin.', 'error');
      setTimeout(() => window.doLogout?.(true), 2000);
      return;
    }
    update(userRef, { lastLogin: Date.now() }).catch(()=>{});
    applyRole(myProfile.role || 'kader');
    window._usersCache[uid] = { ...myProfile, lastLogin: Date.now() };

  } else {
    // ── Profil belum ada: tentukan role ──
    // Cek apakah ada pengguna lain di RTDB
    let isFirstUser = false;
    try {
      const allSnap = await get(usersRef);
      // Kalau node users kosong atau tidak ada → ini adalah user pertama
      if (!allSnap.exists()) {
        isFirstUser = true;
      } else {
        const others = allSnap.val();
        // Hapus uid sendiri kalau kebetulan sudah ada key-nya
        delete others[uid];
        isFirstUser = Object.keys(others).length === 0;
      }
    } catch(e) {
      // Kalau get usersRef juga gagal (belum ada rules/path) → anggap first user
      console.warn('[DAPINDU] Tidak bisa baca daftar users, asumsi first user:', e.code);
      isFirstUser = true;
    }

    const newProfile = {
      email,
      nama: email.split('@')[0],
      role: isFirstUser ? 'admin' : 'kader',
      status: 'aktif',
      createdAt: Date.now(),
      lastLogin: Date.now(),
    };

    try {
      await set(userRef, newProfile);
      console.log('[DAPINDU] Profil baru dibuat, role:', newProfile.role);
    } catch(e) {
      // Write gagal — kemungkinan rules belum update
      // Tetap apply admin kalau isFirstUser agar tidak lock out
      console.error('[DAPINDU] Gagal tulis profil baru:', e.code, '— cek Security Rules!');
      toast('⚠️ Perlu update Firebase Security Rules. Lihat panduan di komentar HTML.', 'error');
    }

    applyRole(newProfile.role);
    window._usersCache[uid] = newProfile;
  }

  // ── Realtime listener: pantau perubahan profil sendiri ──
  // (misalnya kalau admin nonaktifkan akun ini dari device lain)
  try {
    onValue(userRef, (s) => {
      if (!s.exists()) return;
      const p = s.val();
      // Hanya react ke perubahan status, bukan perubahan lain
      if (p.status === 'nonaktif' && window._currentUid === uid) {
        toast('Akun kamu dinonaktifkan. Sesi akan diakhiri.', 'error');
        setTimeout(() => window.doLogout?.(true), 2500);
      }
      // Update cache
      window._usersCache[uid] = p;
    });
  } catch(e) {
    console.warn('[DAPINDU] Tidak bisa pasang listener profil:', e.code);
  }
};

// ── Render halaman manajemen pengguna ──
async function renderPengguna() {
  const tbody = document.getElementById('userTbody');
  if (!tbody) return;

  const search = (document.getElementById('searchUser')?.value || '').toLowerCase();
  const filterRole = document.getElementById('filterUserRole')?.value || '';
  const filterStatus = document.getElementById('filterUserStatus')?.value || '';

  const users = window._usersCache;
  let rows = Object.entries(users);

  // Filter
  if (search) rows = rows.filter(([,u]) =>
    (u.nama||'').toLowerCase().includes(search) ||
    (u.email||'').toLowerCase().includes(search));
  if (filterRole)   rows = rows.filter(([,u]) => u.role === filterRole);
  if (filterStatus) rows = rows.filter(([,u]) => u.status === filterStatus);

  // Stats
  const all = Object.values(users);
  document.getElementById('uStatTotal').textContent   = all.length;
  document.getElementById('uStatAktif').textContent   = all.filter(u=>u.status==='aktif').length;
  document.getElementById('uStatNonaktif').textContent= all.filter(u=>u.status==='nonaktif').length;
  document.getElementById('uStatAdmin').textContent   = all.filter(u=>u.role==='admin').length;

  if (!rows.length) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:32px;color:var(--mu)"><i class="ri-user-search-line" style="font-size:28px;display:block;margin-bottom:8px;opacity:.4"></i>Tidak ada pengguna ditemukan</td></tr>`;
    return;
  }

  tbody.innerHTML = rows.map(([uid, u], i) => {
    const isSelf = uid === window._currentUid;
    const roleDisplay = {
      admin: { label: 'Admin', badge: 'admin', avatar: 'admin', icon: 'ri-shield-line' },
      kader: { label: 'Kader', badge: 'kader', avatar: 'kader', icon: 'ri-user-line' },
      bidan: { label: 'Bidan', badge: 'bidan', avatar: 'bidan', icon: 'ri-stethoscope-line' }
    };
    const currentRole = roleDisplay[u.role] || roleDisplay.kader;
    const roleBadge = `<span class="role-badge ${currentRole.badge}"><i class="${currentRole.icon}"></i> ${currentRole.label}</span>`;
    const statusBadge = u.status === 'aktif'
      ? `<span class="status-badge aktif"><span class="u-dot aktif"></span>Aktif</span>`
      : `<span class="status-badge nonaktif"><span class="u-dot nonaktif"></span>Nonaktif</span>`;
    const avatarClass = currentRole.avatar;
    const initials = (u.nama||u.email||'?').charAt(0).toUpperCase();
    const lastLogin = u.lastLogin ? new Date(u.lastLogin).toLocaleDateString('id-ID',{day:'2-digit',month:'short',year:'numeric'}) : '—';
    const createdAt = u.createdAt ? new Date(u.createdAt).toLocaleDateString('id-ID',{day:'2-digit',month:'short',year:'numeric'}) : '—';
    const selfTag = isSelf ? ' <span style="font-size:10px;background:var(--t1);color:var(--t7);padding:1px 6px;border-radius:99px;font-weight:700">Kamu</span>' : '';

    const canEdit = !isSelf; // tidak bisa edit diri sendiri dari sini
    const editBtn = canEdit
      ? `<button class="btn btn-outline btn-sm btn-icon" onclick="openUserModal('${uid}')" title="Edit profil & role"><i class="ri-edit-line"></i></button>`
      : `<button class="btn btn-outline btn-sm btn-icon" disabled title="Tidak bisa edit akun sendiri" style="opacity:.4"><i class="ri-edit-line"></i></button>`;
    const toggleStatusBtn = canEdit
      ? (u.status === 'aktif'
          ? `<button class="btn btn-sm" onclick="toggleUserStatus('${uid}','nonaktif')" style="background:#fee2e2;color:#b91c1c;border-color:#fecaca" title="Nonaktifkan"><i class="ri-forbid-line"></i></button>`
          : `<button class="btn btn-sm" onclick="toggleUserStatus('${uid}','aktif')" style="background:#dcfce7;color:#15803d;border-color:#bbf7d0" title="Aktifkan kembali"><i class="ri-check-line"></i></button>`)
      : '';
    const resetBtn = `<button class="btn btn-outline btn-sm btn-icon" onclick="resetUserPassword('${u.email}')" title="Kirim reset password"><i class="ri-lock-password-line"></i></button>`;

    return `<tr${isSelf?' class="current-user"':''}>
      <td style="color:var(--mu);font-size:12px">${i+1}</td>
      <td>
        <div style="display:flex;align-items:center;gap:10px">
          <div class="u-avatar ${avatarClass}">${initials}</div>
          <div>
            <div class="td-name">${u.nama||'—'}${selfTag}</div>
            <div style="font-size:11px;color:var(--mu);margin-top:1px">${u.email||'—'}</div>
          </div>
        </div>
      </td>
      <td>${roleBadge}</td>
      <td>${statusBadge}</td>
      <td style="font-size:12px;color:var(--mu)">${lastLogin}</td>
      <td style="font-size:12px;color:var(--mu)">${createdAt}</td>
      <td>
        <div style="display:flex;gap:5px;align-items:center">
          ${editBtn}
          ${toggleStatusBtn}
          ${resetBtn}
        </div>
      </td>
    </tr>`;
  }).join('');
}
window.renderPengguna = renderPengguna;

// ── Refresh: ambil ulang data dari RTDB ──
window.refreshPengguna = async function() {
  const tbody = document.getElementById('userTbody');
  if (tbody) tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;padding:24px;color:var(--mu)"><i class="ri-loader-4-line"></i> Memuat ulang…</td></tr>';
  await window._loadAllUsers?.();
  renderPengguna();
  toast('Data pengguna diperbarui', 'success');
};

// ── Toggle status aktif/nonaktif ──
window.toggleUserStatus = async function(uid, newStatus) {
  const user = window._usersCache[uid];
  if (!user) return;
  const label = newStatus === 'nonaktif' ? 'nonaktifkan' : 'aktifkan kembali';
  if (!confirm(`Yakin ingin ${label} akun ${user.nama||user.email}?`)) return;
  try {
    const { ref, update } = await import('https://www.gstatic.com/firebasejs/12.11.0/firebase-database.js');
    const userRef = ref(window._rtdbInstance, `${USERS_PATH}/${uid}`);
    await update(userRef, { status: newStatus });
    window._usersCache[uid].status = newStatus;
    renderPengguna();
    toast(`Akun ${user.nama||user.email} berhasil ${label === 'nonaktifkan' ? 'dinonaktifkan' : 'diaktifkan'}`, 'success');
  } catch(e) {
    toast('Gagal mengubah status: ' + e.message, 'error');
  }
};

// ── Reset password via email ──
window.resetUserPassword = async function(email) {
  if (!email) return;
  if (!confirm(`Kirim email reset password ke ${email}?`)) return;
  try {
    const { getAuth, sendPasswordResetEmail } = await import('https://www.gstatic.com/firebasejs/12.11.0/firebase-auth.js');
    await sendPasswordResetEmail(getAuth(), email);
    toast(`Email reset password dikirim ke ${email}`, 'success');
  } catch(e) {
    toast('Gagal kirim reset: ' + e.message, 'error');
  }
};

// ── Modal edit profil & role ──
window.openUserModal = function(uid) {
  const u = window._usersCache[uid];
  if (!u) return;
  // Hapus modal lama kalau ada
  document.getElementById('userModal')?.remove();

  const isLastAdmin = Object.values(window._usersCache).filter(x=>x.role==='admin').length <= 1 && u.role === 'admin';

  const modal = document.createElement('div');
  modal.id = 'userModal';
  modal.className = 'modal-overlay open';
  modal.innerHTML = `
    <div class="modal" style="max-width:440px">
      <div class="modal-hdr">
        <div class="modal-title"><i class="ri-shield-user-line"></i> Edit Pengguna</div>
        <button class="modal-close" onclick="document.getElementById('userModal').remove()"><i class="ri-close-line"></i></button>
      </div>
      <div class="modal-body">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:20px;padding:14px;background:var(--t0);border-radius:12px">
          <div class="u-avatar ${u.role==='admin'?'admin':u.role==='bidan'?'bidan':'kader'}" style="width:48px;height:48px;font-size:20px">${(u.nama||u.email||'?').charAt(0).toUpperCase()}</div>
          <div>
            <div style="font-weight:700;font-size:15px">${u.nama||'—'}</div>
            <div style="font-size:12px;color:var(--mu)">${u.email||'—'}</div>
          </div>
        </div>
        <div class="form-grid" style="grid-template-columns:1fr">
          <div class="form-group">
            <label>Nama Tampilan</label>
            <input type="text" id="umNama" value="${u.nama||''}" placeholder="Nama lengkap">
          </div>
          <div class="form-group">
            <label>Role</label>
            <select id="umRole" ${isLastAdmin?'disabled title="Minimal harus ada 1 admin"':''}>
              <option value="admin" ${u.role==='admin'?'selected':''}>🛡️ Admin</option>
              <option value="kader" ${u.role==='kader'?'selected':''}>🌿 Kader</option>
              <option value="bidan" ${u.role==='bidan'?'selected':''}>🩺 Bidan</option>
            </select>
            ${isLastAdmin?'<div style="font-size:11px;color:var(--amber);margin-top:4px">⚠️ Pengguna ini adalah satu-satunya admin, role tidak dapat diubah.</div>':''}
          </div>
          <div class="form-group">
            <label>Status</label>
            <select id="umStatus">
              <option value="aktif" ${u.status==='aktif'?'selected':''}>✅ Aktif</option>
              <option value="nonaktif" ${u.status==='nonaktif'?'selected':''}>🔴 Nonaktif</option>
            </select>
          </div>
        </div>
      </div>
      <div class="modal-ftr">
        <button class="btn btn-outline" onclick="document.getElementById('userModal').remove()">Batal</button>
        <button class="btn btn-primary" onclick="saveUserEdit('${uid}')"><i class="ri-save-line"></i>Simpan</button>
      </div>
    </div>`;
  document.body.appendChild(modal);
};

// ── Simpan edit pengguna ──
window.saveUserEdit = async function(uid) {
  const nama   = document.getElementById('umNama')?.value.trim();
  const role   = document.getElementById('umRole')?.value;
  const status = document.getElementById('umStatus')?.value;
  if (!nama) { toast('Nama tidak boleh kosong', 'error'); return; }

  try {
    const { ref, update } = await import('https://www.gstatic.com/firebasejs/12.11.0/firebase-database.js');
    const userRef = ref(window._rtdbInstance, `${USERS_PATH}/${uid}`);
    await update(userRef, { nama, role, status });
    window._usersCache[uid] = { ...window._usersCache[uid], nama, role, status };
    document.getElementById('userModal')?.remove();
    renderPengguna();
    toast(`Profil ${nama} berhasil diperbarui`, 'success');
  } catch(e) {
    toast('Gagal menyimpan: ' + e.message, 'error');
  }
};

// ═══ DATA IBU HAMIL & ANC ═══
let _editIbuHamilId=null,_activeANCId=null,_editANCId=null,_ihPage=1,_ancMode='anc';
const ihText=id=>document.getElementById(id)?.value?.trim()||'';
const ihNum=id=>{const v=ihText(id);return v===''?null:Number(v.replace(',','.'));};
const ihDate=id=>ihText(id)||'';
const ihFormatDate=value=>value?fmt(value):'—';
function hitungGestasiIbu(ibu,tanggal=todayISO()){
  if(!ibu?.hpht||ibu.hphtStatus==='tidak-tahu')return{weeks:null,days:null,trimester:null,hpl:'',label:'Belum diketahui'};
  const start=new Date(`${ibu.hpht}T00:00:00`),target=new Date(`${tanggal}T00:00:00`);
  if(isNaN(start.getTime())||isNaN(target.getTime())||target<start)return{weeks:null,days:null,trimester:null,hpl:'',label:'Periksa HPHT'};
  const total=Math.floor((target-start)/86400000),weeks=Math.floor(total/7),days=total%7;
  const hplDate=new Date(start);hplDate.setDate(hplDate.getDate()+280);
  const hpl=`${hplDate.getFullYear()}-${String(hplDate.getMonth()+1).padStart(2,'0')}-${String(hplDate.getDate()).padStart(2,'0')}`;
  const trimester=weeks<=12?1:weeks<=24?2:3;
  return{weeks,days,trimester,hpl,label:`${weeks} minggu ${days} hari`};
}
function latestANC(ibu){return [...(ibu?.riwayatANC||[])].sort((a,b)=>String(b.tanggal||'').localeCompare(String(a.tanggal||'')))[0]||null;}
function catatanKaderPerluTinjauan(record){return record?.inputRole==='kader'&&!record.validatedAt&&record.jenisCatatan!=='pengukuran-bulanan';}
function ibuHamilStatus(ibu){const history=ibu?.riwayatANC||[],last=latestANC(ibu);if(history.some(catatanKaderPerluTinjauan))return'validasi';if(!last)return'belum';return'tercatat';}
function applyIbuHamilRole(mode=_ancMode){
  const clinical=window._currentUserRole==='admin'||window._currentUserRole==='bidan';
  document.querySelectorAll('.bidan-only-field').forEach(el=>el.style.display=clinical?'':'none');
  const fields=document.getElementById('aClinicalFields');if(fields)fields.style.display=clinical?'grid':'none';
  const monthlyHelp=document.getElementById('aMonthlyHelp');if(monthlyHelp)monthlyHelp.style.display=mode==='pengukuran-bulanan'&&!clinical?'':'none';
  const noteLabel=document.getElementById('aCatatanLabel');if(noteLabel)noteLabel.textContent=mode==='pengukuran-bulanan'?'Catatan Pengukuran (opsional)':'Keluhan / Catatan Kader';
  const title=document.getElementById('mANCTitle');if(title)title.innerHTML=clinical?'<i class="ri-stethoscope-line"></i> Catat Pemeriksaan ANC':mode==='pengukuran-bulanan'?'<i class="ri-scales-3-line"></i> Pengukuran Bulanan (Kader)':'<i class="ri-calendar-check-line"></i> Catat Kunjungan Kader';
  const saveLabel=document.getElementById('ancSaveLabel');if(saveLabel)saveLabel.textContent=mode==='pengukuran-bulanan'&&!clinical?'Simpan Pengukuran':'Simpan Kunjungan';
}
function updateGestationPreview(){
  const ibu={hpht:ihDate('ihHPHT'),hphtStatus:ihText('ihHPHTStatus')};
  const g=hitungGestasiIbu(ibu),el=document.getElementById('ihGestationPreview');
  if(el)el.textContent=g.weeks==null?'Usia kehamilan dan HPL akan ditampilkan setelah HPHT yang valid diisi.':`Perkiraan usia kehamilan: ${g.label} · Trimester ${g.trimester} · HPL: ${fmt(g.hpl)}`;
}
function renderIbuHamil(resetPage=false){
  const tbody=document.getElementById('ibuHamilTbody');if(!tbody)return;
  if(resetPage)_ihPage=1;
  const all=db.ibuHamil||[],nowYM=todayISO().slice(0,7);
  const visits=all.flatMap(i=>(i.riwayatANC||[]).map(r=>({ibu:i,record:r})));
  const current=visits.filter(x=>String(x.record.tanggal||'').startsWith(nowYM)).length;
  const pending=all.reduce((n,i)=>n+(i.riwayatANC||[]).filter(catatanKaderPerluTinjauan).length,0);
  document.getElementById('ihStatTotal').textContent=all.length;
  document.getElementById('ihStatBulanIni').textContent=current;
  document.getElementById('ihStatValidasi').textContent=pending;
  const q=(document.getElementById('searchIbuHamil')?.value||'').toLowerCase().trim();
  const trimester=document.getElementById('filterIbuHamilTrimester')?.value??'';
  const status=document.getElementById('filterIbuHamilStatus')?.value||'';
  let rows=all.filter(i=>{
    const g=hitungGestasiIbu(i),s=ibuHamilStatus(i);
    const matchText=[i.nama,i.namaSuami,i.nik,i.alamat].some(v=>String(v||'').toLowerCase().includes(q));
    return matchText&&(trimester===''||(trimester==='0'?g.trimester==null:String(g.trimester)===trimester))&&(!status||s===status);
  }).sort((a,b)=>String(a.nama||'').localeCompare(String(b.nama||''),'id'));
  const limit=document.getElementById('limitIbuHamil')?.value||'10',size=limit==='all'?Math.max(rows.length,1):Number(limit),pages=Math.max(1,Math.ceil(rows.length/size));
  _ihPage=Math.min(Math.max(1,_ihPage),pages);
  const start=(_ihPage-1)*size,shown=rows.slice(start,start+size);
  document.getElementById('infoIbuHamil').textContent=rows.length?`${start+1}–${Math.min(start+size,rows.length)} dari ${rows.length}`:'0 data';
  const pager=document.getElementById('ibuHamilPagination');
  pager.innerHTML=pages>1?`<span>Halaman ${_ihPage} dari ${pages}</span><button class="btn btn-outline btn-sm" ${_ihPage===1?'disabled':''} onclick="setIbuHamilPage(${_ihPage-1})">Sebelumnya</button><button class="btn btn-outline btn-sm" ${_ihPage===pages?'disabled':''} onclick="setIbuHamilPage(${_ihPage+1})">Berikutnya</button>`:'';
  if(!shown.length){tbody.innerHTML='<tr><td colspan="7"><div class="empty-state" style="padding:24px"><i class="ri-user-search-line"></i><p>Belum ada data ibu hamil yang sesuai.</p></div></td></tr>';return;}
  tbody.innerHTML=shown.map((i,index)=>{
    const g=hitungGestasiIbu(i),last=latestANC(i),s=ibuHamilStatus(i);
    const badge=s==='validasi'?'<span class="badge badge-warn">Catatan kader</span>':s==='belum'?'<span class="badge badge-neutral">Belum ada ANC</span>':'<span class="badge badge-ok">Tercatat</span>';
    const clinical=window._currentUserRole==='bidan'||window._currentUserRole==='admin',flags=clinical&&last?flagHasilANC(last):[];
    const riskBadges=flags.map(f=>`<span class="badge badge-warn" title="Penanda untuk ditinjau tenaga kesehatan">${escapeCopyText(f)}</span>`).join(' ');
    return `<tr><td>${start+index+1}</td><td><div style="display:flex;align-items:center;justify-content:space-between;gap:8px"><button class="bumil-name-link" type="button" onclick="detailIbuHamil('${i.id}')">${escapeCopyText(i.nama)}</button>${tombolSalin(i.nama,'Nama Ibu')}</div><small>${escapeCopyText(i.namaSuami||'')}</small></td><td>${g.weeks==null?'—':`${g.label} · T${g.trimester}`}</td><td>${g.hpl?fmt(g.hpl):'—'}</td><td>${last?fmt(tglRiwayat(last)):'—'}</td><td>${badge}${riskBadges?`<div class="bumil-row-risks">${riskBadges}</div>`:''}</td><td><div class="bumil-row-actions"><button class="btn btn-outline btn-sm" onclick="detailIbuHamil('${i.id}')">Detail</button><button class="btn btn-primary btn-sm" onclick="${clinical?`openANCModal('${i.id}')`:`openPengukuranBumilModal('${i.id}')`}">${clinical?'Catat ANC':'Pengukuran Bulanan'}</button></div></td></tr>`;
  }).join('');
}
function setIbuHamilPage(page){_ihPage=page;renderIbuHamil();}
function renderIbuHamilDashboard(){
  const el=document.getElementById('ibuHamilDashboardSummary');if(!el)return;
  const list=db.ibuHamil||[],month=todayISO().slice(0,7),role=window._currentUserRole||'kader',isClinician=role==='bidan'||role==='admin';
  const pending=list.reduce((n,i)=>n+(i.riwayatANC||[]).filter(catatanKaderPerluTinjauan).length,0);
  const monthly=i=>(i.riwayatANC||[]).filter(r=>r.jenisCatatan==='pengukuran-bulanan'&&String(r.tanggal||'').startsWith(month));
  const due=list.filter(i=>!monthly(i).length),flags=getBumilDashboardAlerts();
  const counts=[0,0,0,0];list.forEach(i=>{const t=hitungGestasiIbu(i).trimester;if(t>=1&&t<=3)counts[t]++;else counts[0]++;});
  if(role==='bidan'){
    const ancCount=list.reduce((n,i)=>n+(i.riwayatANC||[]).filter(r=>String(r.tanggal||'').startsWith(month)&&r.jenisCatatan!=='pengukuran-bulanan').length,0);
    const picks=list.filter(i=>(i.riwayatANC||[]).some(catatanKaderPerluTinjauan)).slice(0,3);
    el.innerHTML=`<div class="bumil-dash-metrics"><div><strong>${list.length}</strong><span>ibu hamil terdaftar</span></div><div><strong>${ancCount}</strong><span>kunjungan ANC bulan ini</span></div><div><strong>${pending}</strong><span>catatan kader menunggu tinjauan</span></div><div><strong>${flags.length}</strong><span>ibu dengan penanda untuk ditinjau</span></div></div><div class="bumil-trimester-strip"><b>Ringkasan trimester</b>${[1,2,3].map(t=>`<span>Trimester ${t}: <strong>${counts[t]}</strong></span>`).join('')}</div><div class="bumil-dash-list">${picks.length?picks.map(i=>`<button type="button" onclick="detailIbuHamil('${i.id}')"><span>${escapeCopyText(i.nama)}</span><small>Tinjau catatan kader</small><i class="ri-arrow-right-s-line"></i></button>`).join(''):'<div class="empty-state" style="padding:14px">Tidak ada catatan kader yang menunggu tinjauan.</div>'}</div><div class="bumil-report-cta"><span>Rekap dan pelaporan ANC tersedia pada halaman Ibu Hamil.</span><button class="btn btn-primary btn-sm" onclick="showPage('ibuHamil')">Buka data Ibu Hamil</button></div>`;
    return;
  }
  const picks=due.slice(0,3);
  const ancCurrent=list.reduce((n,i)=>n+(i.riwayatANC||[]).filter(r=>String(r.tanggal||'').startsWith(month)&&r.jenisCatatan!=='pengukuran-bulanan').length,0);
  el.innerHTML=`<div class="bumil-dash-metrics"><div><strong>${list.length}</strong><span>terdaftar</span></div><div><strong>${list.reduce((n,i)=>n+monthly(i).length,0)}</strong><span>pengukuran BB/LILA bulan ini</span></div><div><strong>${due.length}</strong><span>belum diukur bulan ini</span></div>${role==='admin'?`<div><strong>${ancCurrent}</strong><span>kunjungan ANC bulan ini</span></div><div><strong>${pending}</strong><span>catatan menunggu tinjauan Bidan</span></div><div><strong>${flags.length}</strong><span>penanda untuk ditinjau Bidan</span></div>`:''}</div>${picks.length?`<div class="bumil-dash-list">${picks.map(i=>`<button type="button" onclick="detailIbuHamil('${i.id}')"><span>${escapeCopyText(i.nama)}</span><small>Belum ada pengukuran BB/LILA bulan ini</small><i class="ri-arrow-right-s-line"></i></button>`).join('')}</div>`:''}`;
}
function openIbuHamilModal(id=null){
  _editIbuHamilId=id;const ibu=id?(db.ibuHamil||[]).find(i=>i.id===id):null;
  document.getElementById('mIbuHamilTitle').innerHTML=ibu?'<i class="ri-edit-line"></i> Edit Data Ibu Hamil':'<i class="ri-parent-line"></i> Tambah Ibu Hamil';
  const fields={ihNama:'nama',ihTglLahir:'tglLahir',ihNamaSuami:'namaSuami',ihAlamat:'alamat',ihNIK:'nik',ihKK:'kk',ihHPHT:'hpht',ihHPHTStatus:'hphtStatus',ihG:'gravida',ihP:'para',ihA:'abortus',ihTB:'tb',ihGolDarah:'golDarah',ihRhesus:'rhesus',ihAlergi:'alergi',ihRiwayat:'riwayatPenyakit'};
  Object.entries(fields).forEach(([field,key])=>{const el=document.getElementById(field);if(el)el.value=ibu?.[key]??(field==='ihHPHTStatus'?'pasti':'');});
  updateGestationPreview();openModal('modalIbuHamil');
}
function simpanIbuHamil(){
  const nama=ihText('ihNama');if(!nama){toast('Nama ibu wajib diisi','error');return;}
  const id=_editIbuHamilId||uid(),old=(db.ibuHamil||[]).find(i=>i.id===id)||{};
  const ibu={...old,id,nama,tglLahir:ihDate('ihTglLahir'),namaSuami:ihText('ihNamaSuami'),posyandu:old.posyandu||'',alamat:ihText('ihAlamat'),nik:ihText('ihNIK'),kk:ihText('ihKK'),hpht:ihText('ihHPHT'),hphtStatus:ihText('ihHPHTStatus')||'pasti',gravida:ihNum('ihG'),para:ihNum('ihP'),abortus:ihNum('ihA'),tb:ihNum('ihTB'),golDarah:ihText('ihGolDarah'),rhesus:ihText('ihRhesus'),alergi:ihText('ihAlergi'),riwayatPenyakit:ihText('ihRiwayat'),riwayatANC:old.riwayatANC||[],updatedAt:Date.now()};
  if(ibu.hphtStatus==='tidak-tahu')ibu.hpht='';
  const index=(db.ibuHamil||[]).findIndex(i=>i.id===id);if(index>=0)db.ibuHamil[index]=ibu;else db.ibuHamil.push(ibu);
  const refreshDetail=document.getElementById('modalDetailIbuHamil').classList.contains('open');
  saveDB();closeModal('modalIbuHamil');renderIbuHamil(true);renderIbuHamilDashboard();if(refreshDetail)detailIbuHamil(id);toast(index>=0?'Data ibu hamil diperbarui':'Ibu hamil ditambahkan','success');_editIbuHamilId=null;
}
function openPengukuranBumilModal(ibuId){
  const ibu=(db.ibuHamil||[]).find(i=>i.id===ibuId);if(!ibu)return;
  const month=todayISO().slice(0,7);
  const currentRecord=(ibu.riwayatANC||[]).find(r=>r.jenisCatatan==='pengukuran-bulanan'&&String(r.tanggal||'').startsWith(month));
  openANCModal(ibuId,currentRecord?.id||null,'pengukuran-bulanan');
}
function openANCModal(ibuId,recordId=null,mode='anc'){
  const ibu=(db.ibuHamil||[]).find(i=>i.id===ibuId);if(!ibu)return;
  const clinical=window._currentUserRole==='admin'||window._currentUserRole==='bidan';
  _ancMode=clinical?mode:'pengukuran-bulanan';
  if(_ancMode==='pengukuran-bulanan'&&!recordId){const month=todayISO().slice(0,7);recordId=(ibu.riwayatANC||[]).find(r=>r.jenisCatatan==='pengukuran-bulanan'&&String(r.tanggal||'').startsWith(month))?.id||null;}
  _activeANCId=ibuId;_editANCId=recordId;const rec=recordId?(ibu.riwayatANC||[]).find(r=>r.id===recordId):null;
  document.getElementById('ancIbuInfo').textContent=`${ibu.nama} · ${hitungGestasiIbu(ibu).label}`;
  const map={aTanggal:'tanggal',aKunjungan:'kunjunganKe',aBB:'bb',aLILA:'lila',aKeluhan:'keluhan',aTD:'td',aHb:'hb',aTFU:'tfu',aPresentasi:'presentasi',aDJJ:'djj',aTT:'tt',aTTD:'ttd',aProteinUrin:'proteinUrin',aGulaDarah:'gulaDarah',aTripleEliminasi:'tripleEliminasi',aTempat:'tempat',aKonseling:'konseling',aTindakan:'tindakan',aRujukan:'rujukan',aSumber:'sumber'};
  Object.entries(map).forEach(([field,key])=>{const el=document.getElementById(field);if(el)el.value=rec?.[key]??(field==='aTanggal'?todayISO():field==='aSumber'?'pemeriksaan':'');});
  applyIbuHamilRole(_ancMode);openModal('modalANC');
}
function bpPerluKonfirmasi(value){const m=String(value||'').match(/(\d{2,3})\s*[/|]\s*(\d{2,3})/);return Boolean(m&&Number(m[1])>=140&&Number(m[2])>=90);}
function flagHasilANC(record){const flags=[];if(record.lila!=null&&Number(record.lila)<23.5)flags.push('LILA di bawah 23,5 cm');if(record.hb!=null&&Number(record.hb)<11)flags.push('Hb di bawah 11 g/dL');if(bpPerluKonfirmasi(record.td))flags.push('Tekanan darah perlu evaluasi (≥140/90)');return flags;}
function simpanANC(){
  const ibu=(db.ibuHamil||[]).find(i=>i.id===_activeANCId);if(!ibu)return;
  const tanggal=ihDate('aTanggal');if(!tanggal){toast('Tanggal kunjungan wajib diisi','error');return;}
  const clinician=window._currentUserRole==='admin'||window._currentUserRole==='bidan';
  const monthlyInput=!clinician||_ancMode==='pengukuran-bulanan',bb=ihNum('aBB'),lila=ihNum('aLILA');
  if(monthlyInput&&bb==null&&lila==null){toast('Isi minimal salah satu: BB atau LILA','error');return;}
  if(monthlyInput&&[bb,lila].some(value=>value!=null&&value<=0)){toast('Nilai BB dan LILA harus lebih dari 0','error');return;}
  const prior=_editANCId?(ibu.riwayatANC||[]).find(r=>r.id===_editANCId):null;
  if(monthlyInput){const duplicate=(ibu.riwayatANC||[]).find(r=>r.jenisCatatan==='pengukuran-bulanan'&&String(r.tanggal||'').slice(0,7)===tanggal.slice(0,7)&&r.id!==(_editANCId||''));if(duplicate){toast('Pengukuran bulan tersebut sudah tercatat. Buka catatan bulan itu untuk mengubahnya.','error');return;}}
  const rec={...(prior||{}),id:_editANCId||uid(),tanggal,jenisCatatan:monthlyInput?'pengukuran-bulanan':(prior?.jenisCatatan||'kunjungan'),kunjunganKe:clinician?ihText('aKunjungan'):(prior?.kunjunganKe||''),bb,lila,keluhan:ihText('aKeluhan'),inputRole:prior?.inputRole||window._currentUserRole||'kader',updatedAt:Date.now()};
  if(clinician){Object.assign(rec,{td:ihText('aTD'),hb:ihNum('aHb'),tfu:ihNum('aTFU'),presentasi:ihText('aPresentasi'),djj:ihNum('aDJJ'),tt:ihText('aTT'),ttd:ihText('aTTD'),proteinUrin:ihText('aProteinUrin'),gulaDarah:ihText('aGulaDarah'),tripleEliminasi:ihText('aTripleEliminasi'),tempat:ihText('aTempat'),konseling:ihText('aKonseling'),tindakan:ihText('aTindakan'),rujukan:ihText('aRujukan'),sumber:ihText('aSumber')||'pemeriksaan',validatedByRole:window._currentUserRole,validatedAt:Date.now()});}
  else{rec.kunjunganKe='';rec.sumber='pengukuran-bulanan-kader';}
  if(!Array.isArray(ibu.riwayatANC))ibu.riwayatANC=[];
  const index=ibu.riwayatANC.findIndex(r=>r.id===rec.id);if(index>=0)ibu.riwayatANC[index]=rec;else ibu.riwayatANC.push(rec);
  saveDB();closeModal('modalANC');renderIbuHamil();renderIbuHamilDashboard();renderKunjunganTerakhir();if(document.getElementById('modalDetailIbuHamil').classList.contains('open'))detailIbuHamil(ibu.id);toast(monthlyInput?'Pengukuran bulanan tersimpan': 'Kunjungan ANC tersimpan','success');_editANCId=null;_ancMode='anc';
}
function ringkasanKesehatanIbuHamil(ibu){
  const history=[...(ibu.riwayatANC||[])].sort((a,b)=>String(b.tanggal||'').localeCompare(String(a.tanggal||'')));
  const latestOf=key=>history.find(r=>r[key]!=null&&String(r[key]).trim()!=='');
  const lastBB=latestOf('bb')?.bb??null,lastLILA=latestOf('lila')?.lila??null,lastHb=latestOf('hb')?.hb??null,lastTD=latestOf('td')?.td??'';
  const tb=ibu.tb!=null?Number(ibu.tb):null;
  const temuan=[],normal=[];
  // Status Gizi (LILA & IMT) - Kemenkes RI
  let statusGizi='Belum ada data';
  if(lastLILA!=null){
    if(Number(lastLILA)<23.5){statusGizi='Risiko KEK (LILA < 23,5 cm)';temuan.push(`Risiko KEK (LILA ${lastLILA} cm < 23,5 cm)`);}
    else{statusGizi='Gizi Baik (LILA ≥ 23,5 cm)';normal.push(`LILA normal (${lastLILA} cm)`);}
  }
  let imtText='—';
  if(lastBB!=null&&tb!=null&&tb>0){
    const imt=Number(lastBB)/Math.pow(tb/100,2);
    const imtRound=imt.toFixed(1);
    let kat='Normal';
    if(imt<18.5){kat='Kurus / Gizi Kurang';temuan.push(`IMT ${imtRound} (${kat})`);}
    else if(imt<=24.9){kat='Normal';normal.push(`IMT normal (${imtRound})`);}
    else if(imt<=27.0){kat='Gemuk / Gizi Lebih';temuan.push(`IMT ${imtRound} (${kat})`);}
    else{kat='Obesitas';temuan.push(`IMT ${imtRound} (${kat})`);}
    imtText=`${imtRound} (${kat})`;
  }
  // Tinggi Badan < 145 cm (Faktor risiko panggul sempit - Buku KIA)
  if(tb!=null){
    if(tb<145)temuan.push(`Risiko tinggi: Tinggi Badan ${tb} cm (< 145 cm)`);
    else normal.push(`Tinggi Badan normal (${tb} cm)`);
  }
  // Hb (Anemia pada ibu hamil < 11 g/dL - Kemenkes)
  if(lastHb!=null){
    const hb=Number(lastHb);
    if(hb<7)temuan.push(`Anemia Berat (Hb ${hb} g/dL < 7)`);
    else if(hb<10)temuan.push(`Anemia Sedang (Hb ${hb} g/dL < 10)`);
    else if(hb<11)temuan.push(`Anemia Ringan (Hb ${hb} g/dL < 11)`);
    else normal.push(`Hb normal (${hb} g/dL)`);
  }
  // Tekanan Darah (Hipertensi >= 140/90 mmHg)
  const bpMatch=String(lastTD||'').match(/(\d{2,3})\s*[/|]\s*(\d{2,3})/);
  if(bpMatch){
    const sys=Number(bpMatch[1]),dia=Number(bpMatch[2]);
    if(sys>=140||dia>=90)temuan.push(`Hipertensi / Waspada Preeklamsia (TD ${sys}/${dia} mmHg)`);
    else normal.push(`Tekanan darah normal (${sys}/${dia} mmHg)`);
  }
  // Faktor Risiko 4T (Usia & Paritas)
  if(ibu.tglLahir){
    const age=Math.floor((Date.now()-new Date(ibu.tglLahir).getTime())/(365.25*24*3600*1000));
    if(!Number.isNaN(age)){
      if(age<20)temuan.push(`Faktor risiko 4T: Terlalu muda (${age} tahun < 20)`);
      else if(age>35)temuan.push(`Faktor risiko 4T: Terlalu tua (${age} tahun > 35)`);
    }
  }
  if(ibu.gravida!=null&&Number(ibu.gravida)>=4)temuan.push(`Faktor risiko 4T: Kehamilan ke-${ibu.gravida} (≥ 4)`);
  const kesimpulan=temuan.length?'Perlu Pemantauan / Risiko Tinggi':(normal.length?'Kondisi Umum Baik / Normal':'Data Pemeriksaan Belum Lengkap');
  return{statusGizi,imtText,temuan,normal,kesimpulan};
}
function detailIbuHamil(id){
  const ibu=(db.ibuHamil||[]).find(i=>i.id===id);if(!ibu)return;
  const g=hitungGestasiIbu(ibu),last=latestANC(ibu),history=[...(ibu.riwayatANC||[])].sort((a,b)=>String(b.tanggal||'').localeCompare(String(a.tanggal||''))),clinical=window._currentUserRole==='admin'||window._currentUserRole==='bidan';
  const flags=clinical&&last?flagHasilANC(last):[];
  const ringkasan=ringkasanKesehatanIbuHamil(ibu);
  const isRisk=ringkasan.temuan.length>0,isNormal=!isRisk&&ringkasan.normal.length>0;
  const statusIcon=isRisk?'ri-alert-line':(isNormal?'ri-shield-check-line':'ri-information-line');
  const statusColor=isRisk?'#b45309':(isNormal?'#15803d':'var(--mu)');
  document.getElementById('detailIbuHamilTitle').innerHTML=`<i class="ri-parent-line"></i> ${escapeCopyText(ibu.nama)} ${tombolSalin(ibu.nama,'Nama Ibu')}`;
  document.getElementById('detailIbuHamilBody').innerHTML=`
    <div class="bumil-profile-grid"><div><small><i class="ri-user-heart-line"></i> Nama Suami/Pendamping</small><strong>${ibu.namaSuami?nilaiSalin(ibu.namaSuami,'Nama Suami'):'—'}</strong></div><div><small><i class="ri-id-card-line"></i> NIK</small><strong>${ibu.nik?nilaiSalin(ibu.nik,'NIK'):'—'}</strong></div><div><small><i class="ri-folder-user-line"></i> No. KK</small><strong>${ibu.kk?nilaiSalin(ibu.kk,'No. KK'):'—'}</strong></div><div><small><i class="ri-calendar-2-line"></i> Usia Kehamilan</small><strong>${g.weeks==null?'—':g.label+' · Trimester '+g.trimester}</strong></div><div><small><i class="ri-calendar-check-line"></i> Perkiraan HPL</small><strong>${g.hpl?fmt(g.hpl):'—'}</strong></div><div><small><i class="ri-parent-line"></i> Kehamilan / Melahirkan / Keguguran</small><strong>${[ibu.gravida,ibu.para,ibu.abortus].map(v=>v??'—').join(' / ')}</strong></div><div><small><i class="ri-ruler-line"></i> Tinggi Badan</small><strong>${ibu.tb?ibu.tb+' cm':'—'}</strong></div><div><small><i class="ri-drop-line"></i> Golongan Darah/Rhesus</small><strong>${escapeCopyText([ibu.golDarah,ibu.rhesus].filter(Boolean).join(' / ')||'—')}</strong></div></div>
    <div class="bumil-profile-actions"><button class="btn btn-outline" onclick="openIbuHamilModal('${ibu.id}')"><i class="ri-edit-line"></i> Edit Data</button><button class="btn btn-primary" onclick="${clinical?`openANCModal('${ibu.id}')`:`openPengukuranBumilModal('${ibu.id}')`}"><i class="ri-stethoscope-line"></i> ${clinical?'Catat Kunjungan ANC':'Pengukuran Bulanan'}</button>${window._currentUserRole==='admin'?`<button class="btn btn-danger" onclick="hapusIbuHamil('${ibu.id}')"><i class="ri-delete-bin-line"></i> Hapus</button>`:''}</div>
    <div class="card" style="margin-top:12px;margin-bottom:12px"><div class="card-title" style="display:flex;align-items:center;gap:6px;font-size:14px"><i class="ri-heart-pulse-line" style="color:var(--t6)"></i> Ringkasan Kesehatan &amp; Status Gizi (Standar Kemenkes RI)</div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px;margin-bottom:10px;font-size:13.5px">
        <div style="padding:8px 10px;border-radius:8px;background:var(--t0);border:1px solid var(--bd)"><span style="font-size:12px;color:var(--mu);display:block;margin-bottom:2px">Kesimpulan</span><strong style="color:${statusColor};display:flex;align-items:center;gap:5px"><i class="${statusIcon}"></i> ${escapeCopyText(ringkasan.kesimpulan)}</strong></div>
        <div style="padding:8px 10px;border-radius:8px;background:var(--t0);border:1px solid var(--bd)"><span style="font-size:12px;color:var(--mu);display:block;margin-bottom:2px">Status Gizi (LILA)</span><strong>${escapeCopyText(ringkasan.statusGizi)}</strong></div>
        <div style="padding:8px 10px;border-radius:8px;background:var(--t0);border:1px solid var(--bd)"><span style="font-size:12px;color:var(--mu);display:block;margin-bottom:2px">IMT</span><strong>${escapeCopyText(ringkasan.imtText)}</strong></div>
      </div>
      ${ringkasan.temuan.length?`<div style="color:#b45309;font-size:13px;line-height:1.5;margin-bottom:6px;display:flex;align-items:flex-start;gap:6px"><i class="ri-error-warning-line" style="margin-top:2px;flex-shrink:0"></i><div><strong>Temuan / Faktor Risiko:</strong> ${ringkasan.temuan.map(escapeCopyText).join(' · ')}</div></div>`:''}
      ${ringkasan.normal.length?`<div style="color:#15803d;font-size:13px;line-height:1.5;display:flex;align-items:flex-start;gap:6px"><i class="ri-checkbox-circle-line" style="margin-top:2px;flex-shrink:0"></i><div><strong>Parameter Normal:</strong> ${ringkasan.normal.map(escapeCopyText).join(' · ')}</div></div>`:''}
    </div>
    ${flags.length?`<div class="bumil-caution"><i class="ri-alert-line"></i> Hasil berikut melewati ambang penanda dan perlu ditinjau tenaga kesehatan: ${flags.map(escapeCopyText).join(' · ')}. Ini bukan diagnosis.</div>`:''}
    ${history.length?`<div class="card" style="margin-top:16px"><div class="card-title" style="display:flex;align-items:center;gap:6px;font-size:14px"><i class="ri-line-chart-line" style="color:var(--t6)"></i> Grafik Pemantauan &amp; Garis Normal</div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px;margin-top:10px"><div><div style="font-size:12px;font-weight:600;color:var(--mu);margin-bottom:6px">Berat Badan (kg)</div><div style="height:180px"><canvas id="ihBBChart"></canvas></div></div><div><div style="font-size:12px;font-weight:600;color:var(--mu);margin-bottom:6px">Lingkar Lengan Atas / LILA (cm)</div><div style="height:180px"><canvas id="ihLILAChart"></canvas></div></div>${clinical?`<div><div style="font-size:12px;font-weight:600;color:var(--mu);margin-bottom:6px">Hemoglobin / Hb (g/dL)</div><div style="height:180px"><canvas id="ihHbChart"></canvas></div></div><div><div style="font-size:12px;font-weight:600;color:var(--mu);margin-bottom:6px">Tekanan Darah (mmHg)</div><div style="height:180px"><canvas id="ihTDChart"></canvas></div></div>`:''}</div></div>`:''}
    <div class="card" style="margin-top:16px"><div class="card-title" style="display:flex;align-items:center;gap:6px;font-size:14px"><i class="ri-history-line" style="color:var(--t6)"></i> Riwayat Kunjungan &amp; Pengukuran</div>${history.length?`<div class="tbl-wrap"><table><thead><tr><th>Tanggal</th><th>Kunjungan</th><th>BB</th><th>LILA</th>${clinical?'<th>TD</th><th>TFU</th><th>Hb</th>':''}<th>Sumber/Status</th><th>Aksi</th></tr></thead><tbody>${history.map(r=>`<tr><td>${fmt(r.tanggal)}</td><td>${r.jenisCatatan==='pengukuran-bulanan'?'Pengukuran bulanan':escapeCopyText(r.kunjunganKe||'—')}</td><td>${r.bb??'—'}</td><td>${r.lila??'—'}</td>${clinical?`<td>${escapeCopyText(r.td||'—')}</td><td>${r.tfu??'—'}</td><td>${r.hb??'—'}</td>`:''}<td>${r.jenisCatatan==='pengukuran-bulanan'?(r.validatedAt?'Pengukuran kader · ditinjau bidan':'Pengukuran kader'):r.inputRole==='kader'?(r.validatedAt?'Divalidasi bidan':'Catatan kader'):(r.sumber==='buku-kia'?'Buku KIA':'Bidan')}</td><td>${clinical?`<button class="btn btn-outline btn-sm" onclick="openANCModal('${ibu.id}','${r.id}')">Tinjau/Edit</button>`:'—'}</td></tr>`).join('')}</tbody></table></div>`:'<div class="empty-state"><p>Belum ada kunjungan tercatat.</p></div>'}</div>
    <div class="bumil-callout"><i class="ri-information-line"></i> Data klinis lengkap hanya ditampilkan pada tampilan Bidan/Admin. Informasi HPHT yang tidak pasti tetap ditandai sebagai perkiraan.</div>`;
  openModal('modalDetailIbuHamil');
  if(history.length)renderBumilCharts(ibu,[...history].reverse(),clinical);
}
function renderBumilCharts(ibu,asc,clinical){
  ['ihBBChart','ihLILAChart','ihHbChart','ihTDChart'].forEach(cid=>{
    try{if(typeof Chart!=='undefined'){const ex=Chart.getChart(cid);if(ex)ex.destroy();}}catch(e){}
    if(_dtC[cid]){try{_dtC[cid].destroy();}catch(e){}delete _dtC[cid];}
  });
  const labels=asc.map(r=>fmt(r.tanggal));
  const opts={responsive:true,maintainAspectRatio:false,animation:{duration:600},plugins:{legend:{display:true,position:'bottom',labels:{font:{family:'Outfit',size:10},boxWidth:12}}},scales:{x:{grid:{display:false},ticks:{font:{family:'Outfit',size:10}}},y:{beginAtZero:false,grid:{color:'rgba(0,0,0,0.04)'},ticks:{font:{family:'Outfit',size:10}}}}};
  const refLine=(label,val,color)=>({label,data:labels.map(()=>val),borderColor:color,borderDash:[5,4],fill:false,pointRadius:0,borderWidth:1.5});
  setTimeout(()=>{
    try{
      const cBB=document.getElementById('ihBBChart');
      if(cBB){
        const ds=[{label:'BB (kg)',data:asc.map(r=>r.bb??null),borderColor:'#2563eb',backgroundColor:'rgba(37,99,235,.12)',fill:true,tension:0.35,pointRadius:4,borderWidth:2,spanGaps:true}];
        if(ibu.tb&&Number(ibu.tb)>0){const m=Number(ibu.tb)/100;ds.push(refLine('Batas Bawah IMT Normal',Number((18.5*m*m).toFixed(1)),'#16a34a'),refLine('Batas Atas IMT Normal',Number((24.9*m*m).toFixed(1)),'#ea580c'));}
        _dtC['ihBBChart']=new Chart(cBB,{type:'line',data:{labels,datasets:ds},options:opts});
      }
      const cLILA=document.getElementById('ihLILAChart');
      if(cLILA){
        _dtC['ihLILAChart']=new Chart(cLILA,{type:'line',data:{labels,datasets:[{label:'LILA (cm)',data:asc.map(r=>r.lila??null),borderColor:'#0d9488',backgroundColor:'rgba(13,148,136,.12)',fill:true,tension:0.35,pointRadius:4,borderWidth:2,spanGaps:true},refLine('Batas Normal (23,5 cm)',23.5,'#dc2626')]},options:opts});
      }
      if(clinical){
        const cHb=document.getElementById('ihHbChart');
        if(cHb){
          _dtC['ihHbChart']=new Chart(cHb,{type:'line',data:{labels,datasets:[{label:'Hb (g/dL)',data:asc.map(r=>r.hb??null),borderColor:'#7c3aed',backgroundColor:'rgba(124,58,237,.12)',fill:true,tension:0.35,pointRadius:4,borderWidth:2,spanGaps:true},refLine('Batas Normal (11 g/dL)',11,'#dc2626')]},options:opts});
        }
        const cTD=document.getElementById('ihTDChart');
        if(cTD){
          const sys=asc.map(r=>{const m=String(r.td||'').match(/(\d{2,3})\s*[/|]\s*(\d{2,3})/);return m?Number(m[1]):null;});
          const dia=asc.map(r=>{const m=String(r.td||'').match(/(\d{2,3})\s*[/|]\s*(\d{2,3})/);return m?Number(m[2]):null;});
          _dtC['ihTDChart']=new Chart(cTD,{type:'line',data:{labels,datasets:[{label:'Sistol',data:sys,borderColor:'#e11d48',tension:0.35,pointRadius:4,borderWidth:2,spanGaps:true},{label:'Diastol',data:dia,borderColor:'#2563eb',tension:0.35,pointRadius:4,borderWidth:2,spanGaps:true},refLine('Batas Sistol (140)',140,'#dc2626'),refLine('Batas Diastol (90)',90,'#ea580c')]},options:opts});
        }
      }
    }catch(err){console.warn('[DAPINDU] detailIbuHamil chart error:',err);}
  },100);
}
function hapusIbuHamil(id){if(window._currentUserRole!=='admin')return;const i=(db.ibuHamil||[]).find(v=>v.id===id);if(!i||!confirm(`Hapus data ${i.nama} beserta seluruh riwayatnya?`))return;db.ibuHamil=db.ibuHamil.filter(v=>v.id!==id);saveDB();closeModal('modalDetailIbuHamil');renderIbuHamil(true);renderIbuHamilDashboard();toast('Data ibu hamil dihapus','success');}

