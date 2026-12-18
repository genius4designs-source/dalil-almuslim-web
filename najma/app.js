/* ================== مؤسسة النجمة الذهبية — نظام الحسابات ================== */
'use strict';

/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const AR = '٠١٢٣٤٥٦٧٨٩', FA = '۰۱۲۳۴۵۶۷۸۹';
const toAscii = s => String(s == null ? '' : s)
  .replace(/[٠-٩]/g, d => AR.indexOf(d))
  .replace(/[۰-۹]/g, d => FA.indexOf(d));
const num = v => { const s = toAscii(v).replace(/[^\d.\-]/g, ''); const n = parseFloat(s); return isNaN(n) ? 0 : n; };
const NF = new Intl.NumberFormat('ar-EG', { maximumFractionDigits: 2 });
const fmt = n => NF.format(Math.round((n || 0) * 100) / 100);
const SYM = { EGP: 'ج.م', KWD: 'د.ك', USD: '$', EUR: '€', SAR: 'ر.س' };
const CUR_NAMES = { EGP: 'جنيه مصري', KWD: 'دينار كويتي', USD: 'دولار', EUR: 'يورو', SAR: 'ريال سعودي' };
const money = (n, cur) => fmt(n) + ' ' + (SYM[cur || 'EGP'] || 'ج.م');
const egp = n => fmt(n) + ' ج.م';
const uid = p => p + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const localISO = (d) => { d = d || new Date(); const t = new Date(d.getTime() - d.getTimezoneOffset() * 60000); return t.toISOString().slice(0, 10); };
const DF = new Intl.DateTimeFormat('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' });
const MF = new Intl.DateTimeFormat('ar-EG', { month: 'long', year: 'numeric' });
const TF = new Intl.DateTimeFormat('ar-EG', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
const dfmt = iso => iso ? DF.format(new Date(iso + 'T12:00:00')) : '';
const mfmt = ym => MF.format(new Date(ym + '-01T12:00:00'));
const tfmt = iso => iso ? TF.format(new Date(iso)) : '';
const daysBetween = (a, b) => Math.round((new Date(b + 'T12:00:00') - new Date(a + 'T12:00:00')) / 86400000);
const addMonths = (iso, m) => {
  const d = new Date(iso + 'T12:00:00'); const day = d.getDate();
  d.setDate(1); d.setMonth(d.getMonth() + m);
  const last = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
  d.setDate(Math.min(day, last));
  return localISO(d);
};
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- icons ---------- */
const IC = {
  home: '<path d="M3.5 10.8 12 3.5l8.5 7.3V20a1 1 0 0 1-1 1h-4.6v-6H9.1v6H4.5a1 1 0 0 1-1-1z"/>',
  bag: '<path d="M5.5 7.5h13l-1.2 12.2a1 1 0 0 1-1 .8H7.7a1 1 0 0 1-1-.8z"/><path d="M9 7.5a3 3 0 0 1 6 0"/>',
  tag: '<path d="M20.5 12.2 12.2 20.5a1.4 1.4 0 0 1-2 0L3.5 13.8V4.5a1 1 0 0 1 1-1h9.3l6.7 6.7a1.4 1.4 0 0 1 0 2z"/><circle cx="8.2" cy="8.2" r="1.4"/>',
  swap: '<path d="M3.5 8.5h13"/><path d="m13.5 5.5 3 3-3 3"/><path d="M20.5 15.5h-13"/><path d="m10.5 12.5-3 3 3 3"/>',
  chart: '<path d="M4 20V11"/><path d="M10 20V4"/><path d="M16 20v-6"/><path d="M22 20H2"/>',
  safe: '<rect x="2.5" y="6.5" width="19" height="11" rx="2.6"/><circle cx="12" cy="12" r="2.7"/><path d="M6.2 9.9v4.2M17.8 9.9v4.2"/>',
  bell: '<path d="M18.5 16.5h-13l1.6-2.2V9.6a4.9 4.9 0 1 1 9.8 0v4.7z"/><path d="M10.4 19.2a1.7 1.7 0 0 0 3.2 0"/>',
  gear: '<circle cx="12" cy="12" r="3.1"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  cal: '<rect x="3.5" y="5.5" width="17" height="15" rx="3"/><path d="M8 3.5v4M16 3.5v4M3.5 10.5h17"/>',
  cam: '<path d="M4 8.5h2.9l1.4-2h7.4l1.4 2H20v10.5H4z"/><circle cx="12" cy="13.4" r="3.1"/>',
  lock: '<rect x="5" y="11" width="14" height="9.2" rx="2.6"/><path d="M8.2 11V8.2a3.8 3.8 0 0 1 7.6 0V11"/>',
  check: '<path d="m6 12.4 3.9 3.9L18 7.5"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  chv: '<path d="m14 6-6 6 6 6"/>',
  chd: '<path d="m6 9 6 6 6-6"/>',
  plus: '<path d="M12 5.5v13M5.5 12h13"/>',
  img: '<rect x="3.5" y="4.5" width="17" height="15" rx="3"/><circle cx="8.6" cy="9.6" r="1.6"/><path d="m4.5 17 4.6-4.3 3.3 3 2.6-2.2 4.5 3.9"/>',
  up: '<path d="M12 19V5"/><path d="m6 11 6-6 6 6"/>',
  down: '<path d="M12 5v14"/><path d="m6 13 6 6 6-6"/>',
  star: '<path d="m12 2.8 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 16.8l-5.4 2.9 1-6.1L3.2 9.3l6.1-.9z"/>',
  trash: '<path d="M4 7h16"/><path d="M9.5 7V5.2a1.2 1.2 0 0 1 1.2-1.2h2.6a1.2 1.2 0 0 1 1.2 1.2V7"/><path d="M6.5 7l.9 12.1a1.5 1.5 0 0 0 1.5 1.4h6.2a1.5 1.5 0 0 0 1.5-1.4L17.5 7"/><path d="M10.5 11v6M13.5 11v6"/>',
  user: '<circle cx="12" cy="8" r="3.6"/><path d="M4.8 20.5a7.2 7.2 0 0 1 14.4 0"/>',
  users: '<circle cx="9" cy="8.2" r="3.2"/><path d="M2.8 19.8a6.2 6.2 0 0 1 12.4 0"/><path d="M16.2 5.4a3.2 3.2 0 0 1 0 5.8"/><path d="M17.6 13.6a6.2 6.2 0 0 1 3.6 6.2"/>',
  logout: '<path d="M15 8.5V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2v-2.5"/><path d="M9.5 12h11"/><path d="m17.5 8.8 3.2 3.2-3.2 3.2"/>',
  doc: '<path d="M6.5 3.5h7l4 4v13h-11z"/><path d="M13.5 3.5v4h4"/><path d="M9.5 12.5h5M9.5 16h5"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 1.8"/>',
  alert: '<path d="M12 4.5 21 19.5H3z"/><path d="M12 10v4.2"/><circle cx="12" cy="17" r=".9" fill="currentColor" stroke="none"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 8.5-8.5"/><path d="m16 4.5 3 3"/><path d="m13.5 7 2.5 2.5"/>',
  copy: '<rect x="8.5" y="8.5" width="11.5" height="11.5" rx="2.5"/><path d="M15.5 8.5v-2a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7.5a2 2 0 0 0 2 2h2"/>',
  share: '<path d="M12 15.5V4"/><path d="m7.5 8.5 4.5-4.5 4.5 4.5"/><path d="M5 14v5.5a1.5 1.5 0 0 0 1.5 1.5h11a1.5 1.5 0 0 0 1.5-1.5V14"/>',
  sun: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.8v2.4M12 18.8v2.4M4.6 4.6l1.7 1.7M17.7 17.7l1.7 1.7M2.8 12h2.4M18.8 12h2.4M4.6 19.4l1.7-1.7M17.7 6.3l1.7-1.7"/>',
  moon: '<path d="M20 14.5A8.2 8.2 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>',
  trend: '<path d="M3 17l5.5-5.5 3.5 3.5L21 6"/><path d="M15.5 6H21v5.5"/>',
  branch: '<path d="M6 3.5v6a3 3 0 0 0 3 3h6a3 3 0 0 1 3 3v5"/><circle cx="6" cy="19.5" r="1.8"/><circle cx="6" cy="3.5" r="1.8"/><circle cx="18" cy="19.5" r="1.8"/>'
};
const ic = (n, s, sw) => { s = s || 20; sw = sw || 1.7; return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="' + (n === 'star' ? 'currentColor' : 'none') + '" stroke="' + (n === 'star' ? 'none' : 'currentColor') + '" stroke-width="' + sw + '" stroke-linecap="round" stroke-linejoin="round">' + (IC[n] || '') + '</svg>'; };

/* ---------- storage ---------- */
/* ⚠️ أسماء التخزين دي متتغيرش أبدًا: 'najma.db.v1' و 'najma.session.v1' و 'najma.theme.v1'،
   والصور في IndexedDB باسم 'najma-photos' ومخزن 'p'.
   البيانات مربوطة بالأوريجن (genius4designs-source.github.io)، فأي نسخة جديدة على نفس الأوريجن —
   حتى لو في ريبو أو مسار تاني — هتلاقي بيانات محمد صلاح زي ما هي. تغيير أي اسم = ضياع البيانات. */
const DBKEY = 'najma.db.v1', SKEY = 'najma.session.v1';
let DB = null, USER = null;
const DEFAULT_RATES = {};
function blankDB() {
  return { v: 1, company: 'حسابات مؤسسة النجمة الذهبية', settings: { opening: 0, openingAt: null, rates: Object.assign({}, DEFAULT_RATES), kwd: { value: null, asOf: null, fetchedAt: null }, branches: [{ id: 'br-main', name: 'الفرع الرئيسي' }] }, users: [], parties: [], entries: [], activity: [], market: { prices: [], shipments: [] } };
}
function loadDB() {
  let d = null;
  try { d = JSON.parse(localStorage.getItem(DBKEY) || 'null'); } catch (e) { d = null; }
  if (!d || typeof d !== 'object') d = blankDB();
  d.settings = d.settings || { opening: 0, openingAt: null, rates: {}, branches: [] };
  d.settings.rates = Object.assign({}, DEFAULT_RATES, d.settings.rates || {});
  if (!Array.isArray(d.settings.branches) || !d.settings.branches.length) d.settings.branches = [{ id: 'br-main', name: 'الفرع الرئيسي' }];
  d.users = d.users || []; d.parties = d.parties || []; d.entries = d.entries || []; d.activity = d.activity || [];
  d.market = d.market || { prices: [], shipments: [] };
  d.market.prices = d.market.prices || []; d.market.shipments = d.market.shipments || [];
  d.settings.kwd = d.settings.kwd || { value: null, asOf: null, fetchedAt: null };
  DB = d;
}
function saveDB() { try { localStorage.setItem(DBKEY, JSON.stringify(DB)); } catch (e) { toast('مساحة التخزين امتلت — امسح صور قديمة', true); } }

/* ---------- photos ---------- */
let PDB = null;
const photoURLs = {};
function openPhotos() {
  return new Promise((res, rej) => {
    if (PDB) return res(PDB);
    if (!('indexedDB' in window)) return rej(new Error('no idb'));
    const r = indexedDB.open('najma-photos', 1);
    r.onupgradeneeded = () => { if (!r.result.objectStoreNames.contains('p')) r.result.createObjectStore('p'); };
    r.onsuccess = () => { PDB = r.result; res(PDB); };
    r.onerror = () => rej(r.error);
  });
}
async function putPhoto(id, blob) {
  try { const db = await openPhotos(); await new Promise((res, rej) => { const tx = db.transaction('p', 'readwrite'); tx.objectStore('p').put(blob, id); tx.oncomplete = res; tx.onerror = () => rej(tx.error); }); } catch (e) { }
}
async function getPhoto(id) {
  try { const db = await openPhotos(); return await new Promise((res, rej) => { const r = db.transaction('p').objectStore('p').get(id); r.onsuccess = () => res(r.result || null); r.onerror = () => rej(r.error); }); } catch (e) { return null; }
}
async function delPhoto(id) { try { const db = await openPhotos(); await new Promise((res) => { const tx = db.transaction('p', 'readwrite'); tx.objectStore('p').delete(id); tx.oncomplete = res; tx.onerror = res; }); } catch (e) { } }
async function photoURL(id) {
  if (!id) return null;
  if (photoURLs[id]) return photoURLs[id];
  const b = await getPhoto(id);
  if (!b) return null;
  photoURLs[id] = URL.createObjectURL(b);
  return photoURLs[id];
}
/* ---------- multi-photo picker (camera + studio, up to 5) ---------- */
const MAX_PHOTOS = 5;
const PH = { entry: [], market: [], cash: [] };
const PHMETA = {};
function photoInnerHtml(ctx) {
  const meta = PHMETA[ctx] || { label: 'صور', required: false };
  const items = PH[ctx] || [];
  const full = items.length >= MAX_PHOTOS;
  let h = '<div class="card"><div class="card-h"><span>' + esc(meta.label) + '</span><span class="req' + (items.length ? ' ok' : '') + '">' +
    (items.length ? (fmt(items.length) + ' من ' + fmt(MAX_PHOTOS)) : (meta.required ? 'إجباري' : 'اختياري')) + '</span></div>';
  if (items.length) {
    h += '<div class="pgrid">' + items.map((p, i) =>
      '<div class="pcell"><img src="' + p.url + '" data-act="viewPhoto" alt="صورة ' + (i + 1) + '">' +
      '<button class="pdel" data-act="delPhoto" data-ctx="' + ctx + '" data-i="' + i + '" aria-label="حذف">×</button></div>').join('') + '</div>';
  }
  if (!full) {
    h += '<div class="grid2" style="gap:8px">' +
      '<button class="ghost" data-act="photoCam" data-ctx="' + ctx + '">' + ic('cam', 17) + ' صوّر</button>' +
      '<button class="ghost" data-act="photoLib" data-ctx="' + ctx + '">' + ic('img', 17) + ' من الاستديو</button></div>';
  } else {
    h += '<div class="hint">وصلت للحد الأقصى ' + fmt(MAX_PHOTOS) + ' صور — امسح صورة لو عايز تضيف غيرها</div>';
  }
  h += '<input type="file" id="phCam_' + ctx + '" accept="image/*" capture="environment" style="display:none">' +
    '<input type="file" id="phLib_' + ctx + '" accept="image/*" multiple style="display:none">' +
    '<div class="hint" style="margin-top:8px">دوس على أي صورة تشوفها بالحجم الكامل</div></div>';
  return h;
}
function photoAreaHtml(ctx, label, required) {
  PHMETA[ctx] = { label: label, required: !!required };
  return '<div id="phArea_' + ctx + '">' + photoInnerHtml(ctx) + '</div>';
}
function bindPhotoArea(ctx) {
  ['phCam_', 'phLib_'].forEach(function (pre) {
    const el = document.getElementById(pre + ctx);
    if (el) el.addEventListener('change', function (ev) { onPhotosPicked(ev, ctx); });
  });
}
function refreshPhotoArea(ctx) {
  const box = document.getElementById('phArea_' + ctx);
  if (!box) return;
  box.innerHTML = photoInnerHtml(ctx);
  bindPhotoArea(ctx);
}
async function onPhotosPicked(ev, ctx) {
  setPicker(false);
  const files = Array.from(ev.target.files || []);
  ev.target.value = '';
  const items = PH[ctx] || (PH[ctx] = []);
  let added = 0;
  for (let i = 0; i < files.length; i++) {
    if (items.length >= MAX_PHOTOS) { toast('الحد الأقصى ' + MAX_PHOTOS + ' صور للقيد الواحد', true); break; }
    const blob = await compressImage(files[i]);
    items.push({ id: uid('ph'), blob: blob, url: URL.createObjectURL(blob) });
    added++;
  }
  refreshPhotoArea(ctx);
  const hint = document.getElementById('saveHint');
  if (hint && (PH.entry || []).length) { hint.textContent = ''; hint.classList.remove('err'); }
  if (added) toast(added === 1 ? 'الصورة اترفعت' : 'اتضاف ' + added + ' صور');
}
function showPhotoFull(url) {
  if (!url) return;
  const d = document.createElement('div');
  d.className = 'pv';
  d.innerHTML = '<img src="' + url + '" alt="صورة بالحجم الكامل">';
  d.addEventListener('click', function () { d.remove(); });
  document.body.appendChild(d);
}
function entryPhotoIds(e) {
  if (!e) return [];
  if (e.photoIds && e.photoIds.length) return e.photoIds;
  return e.photoId ? [e.photoId] : [];
}
function clearPhotoCtx(ctx) {
  (PH[ctx] || []).forEach(function (p) { if (p.url) URL.revokeObjectURL(p.url); });
  PH[ctx] = [];
}

function compressImage(file) {
  return new Promise(resolve => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const MAX = 1000;
      let w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
      const sc = Math.min(1, MAX / Math.max(w, h));
      const c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(w * sc)); c.height = Math.max(1, Math.round(h * sc));
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      c.toBlob(b => resolve(b || file), 'image/jpeg', 0.72);
    };
    img.onerror = () => { URL.revokeObjectURL(url); resolve(file); };
    img.src = url;
  });
}

/* ---------- auth ---------- */
const b64 = buf => btoa(String.fromCharCode.apply(null, new Uint8Array(buf)));
const unb64 = s => { const bin = atob(s); const u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u; };
function fallbackHash(pw, salt) {
  let h1 = 0x811c9dc5, h2 = 0x1000193;
  const s = salt + '|' + pw;
  for (let i = 0; i < s.length; i++) { h1 ^= s.charCodeAt(i); h1 = (h1 * 16777619) >>> 0; h2 = (h2 + s.charCodeAt(i) * (i + 7)) >>> 0; }
  return 'fb$' + h1.toString(16) + h2.toString(16);
}
async function hashPw(pw, saltB64) {
  if (!(window.crypto && crypto.subtle && crypto.subtle.importKey)) return fallbackHash(pw, saltB64);
  try {
    const enc = new TextEncoder();
    const key = await crypto.subtle.importKey('raw', enc.encode(pw), 'PBKDF2', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: unb64(saltB64), iterations: 120000, hash: 'SHA-256' }, key, 256);
    return b64(bits);
  } catch (e) { return fallbackHash(pw, saltB64); }
}
function newSalt() {
  const a = new Uint8Array(16);
  if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(a); else for (let i = 0; i < 16; i++) a[i] = Math.floor(Math.random() * 256);
  return b64(a);
}
async function createUser(username, name, role, pw, permObj) {
  const salt = newSalt();
  const hash = await hashPw(pw, salt);
  const u = { id: uid('u'), username: String(username).trim(), name: String(name).trim(), role: role || 'staff', salt, hash: hash, pinHash: hash, perm: permObj || defaultPerm(), createdAt: new Date().toISOString() };
  DB.users.push(u); saveDB();
  return u;
}
async function checkLogin(username, pw) {
  const u = DB.users.find(x => x.username.toLowerCase() === String(username || '').trim().toLowerCase());
  if (!u) return null;
  const h = await hashPw(pw, u.salt);
  return h === u.hash ? u : null;
}
function setSession(u) {
  USER = u;
  try { localStorage.removeItem(SKEY); } catch (e) { }
  try { sessionStorage.setItem(SKEY, JSON.stringify({ uid: u.id, exp: Date.now() + 1000 * 60 * 60 * 24 })); } catch (e) { }
}
function restoreSession() {
  /* الجلسة بقت في sessionStorage بس — لو سفاري قفل التطبيق وفتحه من الأول مش هيلاقيها، فهيطلب PIN.
     أي جلسة قديمة في localStorage بتتمسح. */
  try { localStorage.removeItem(SKEY); } catch (e) { }
  try {
    const s = JSON.parse(sessionStorage.getItem(SKEY) || 'null');
    if (s && s.exp > Date.now()) { const u = DB.users.find(x => x.id === s.uid); if (u) { USER = u; return; } }
  } catch (e) { }
  USER = null;
}
function logout() {
  USER = null;
  try { sessionStorage.removeItem(SKEY); } catch (e) { }
  try { localStorage.removeItem(SKEY); } catch (e) { }
  hideLock(); CUR = { name: 'home', params: {} }; render();
}
const isOwner = () => !!USER && USER.role === 'owner';
function logAct(action, detail) {
  DB.activity.unshift({ id: uid('a'), ts: new Date().toISOString(), userId: USER ? USER.id : null, userName: USER ? USER.name : '—', action, detail: detail || '' });
  if (DB.activity.length > 800) DB.activity.length = 800;
  saveDB();
}

/* ---------- permissions ---------- */
const ALL_SCREENS = [
  { key: 'home', name: 'الرئيسية' }, { key: 'buy', name: 'مشتريات' }, { key: 'sell', name: 'مبيعات' },
  { key: 'transfer', name: 'تحويلات' }, { key: 'cashbox', name: 'الصندوق' }, { key: 'report', name: 'التقرير' },
  { key: 'dues', name: 'المستحقات' }, { key: 'statement', name: 'كشف الحساب' }, { key: 'market', name: 'عدّاد السوق' }
];
function fullPerm() {
  const p = { screens: {}, seeNumbers: true, seeParties: true, seeProfit: true, canAdd: true, canApprove: true, branches: [] };
  ALL_SCREENS.forEach(s => p.screens[s.key] = true);
  return p;
}
function defaultPerm() {
  const p = { screens: {}, seeNumbers: true, seeParties: true, seeProfit: false, canAdd: true, canApprove: false, branches: [] };
  ALL_SCREENS.forEach(s => p.screens[s.key] = (s.key !== 'report'));
  p.screens.home = true;
  return p;
}
function perm(u) {
  if (!u) return defaultPerm();
  if (u.role === 'owner') return fullPerm();
  const d = defaultPerm();
  const p = Object.assign(d, u.perm || {});
  p.screens = Object.assign(d.screens, (u.perm && u.perm.screens) || {});
  p.screens.home = true;
  p.branches = (u.perm && u.perm.branches) || [];
  if (!p.seeNumbers) { p.screens.cashbox = false; p.screens.report = false; p.screens.dues = false; }
  return p;
}
const P = () => perm(USER);
const can = screen => !!P().screens[screen];
const canAdd = () => P().canAdd;
const canApprove = () => P().canApprove;
const seeNumbers = () => P().seeNumbers;
const seeParties = () => P().seeParties;
const seeProfit = () => P().seeProfit;
function allowedBranches() {
  const p = P();
  if (!p.branches || !p.branches.length) return DB.settings.branches.map(b => b.id);
  return DB.settings.branches.filter(b => p.branches.indexOf(b.id) >= 0).map(b => b.id);
}
function branchName(id) { const b = DB.settings.branches.find(x => x.id === id); return b ? b.name : '—'; }

/* ---------- selectors ---------- */
function visibleEntries() { const ab = allowedBranches(); return DB.entries.filter(e => ab.indexOf(e.branchId) >= 0); }
function approvedEntries() { return visibleEntries().filter(e => e.status !== 'pending'); }
function pendingEntries() { return visibleEntries().filter(e => e.status === 'pending'); }
const eEgp = e => (num(e.amount) || 0) * (num(e.rate) || 1);
const partyOf = id => DB.parties.find(p => p.id === id) || null;
const partyName = id => { const p = partyOf(id); return p ? p.name : '—'; };
function entryCash(e) {
  if (e.status === 'pending') return { in: 0, out: 0 };
  if (e.kind === 'purchase') return { in: 0, out: eEgp(e) };
  if (e.kind === 'transfer') return e.direction === 'in' ? { in: eEgp(e), out: 0 } : { in: 0, out: eEgp(e) };
  if (e.level === 'installment') {
    let paid = num(e.deposit) || 0;
    (e.installments || []).forEach(i => { if (i.paidAt) paid += num(i.amount) || 0; });
    return { in: paid * (num(e.rate) || 1), out: 0 };
  }
  return { in: eEgp(e), out: 0 };
}
function boxTotals() {
  let inflow = 0, outflow = 0;
  approvedEntries().forEach(e => { const c = entryCash(e); inflow += c.in; outflow += c.out; });
  const opening = num(DB.settings.opening) || 0;
  return { opening, inflow, outflow, balance: opening + inflow - outflow };
}
function monthTotals(ym) {
  const list = approvedEntries().filter(e => (e.date || '').slice(0, 7) === ym);
  let buy = 0, sell = 0, tin = 0, tout = 0;
  list.forEach(e => {
    if (e.kind === 'purchase') buy += eEgp(e);
    else if (e.kind === 'sale') sell += eEgp(e);
    else if (e.kind === 'transfer') { if (e.direction === 'in') tin += eEgp(e); else tout += eEgp(e); }
  });
  return { buy, sell, tin, tout, net: sell - buy + tin - tout, count: list.length };
}
function installmentState(e) {
  const paid = (e.installments || []).filter(i => i.paidAt).reduce((s, i) => s + (num(i.amount) || 0), 0);
  const total = num(e.amount) || 0;
  const remaining = Math.max(0, total - (num(e.deposit) || 0) - paid);
  const today = localISO();
  let next = null;
  (e.installments || []).filter(i => !i.paidAt).sort((a, b) => a.due < b.due ? -1 : 1).forEach(i => { if (!next) next = i; });
  const overdueDays = (next && next.due < today) ? daysBetween(next.due, today) : 0;
  return { remaining, next, overdueDays, paid };
}
function duesList() {
  const out = [];
  approvedEntries().filter(e => e.kind === 'sale' && e.level === 'installment').forEach(e => {
    const st = installmentState(e);
    if (st.remaining > 0.001) out.push({ entry: e, st });
  });
  return out.sort((a, b) => b.st.overdueDays - a.st.overdueDays);
}
function dueSoonCount() {
  const today = localISO();
  let n = 0;
  duesList().forEach(d => { if (d.st.next && daysBetween(today, d.st.next.due) <= 3) n++; });
  return n;
}

/* ---------- ui plumbing ---------- */
let TOAST_T = null;
function toast(msg, isErr) {
  const old = $('.toast'); if (old) old.remove();
  const d = document.createElement('div');
  d.className = 'toast' + (isErr ? ' err' : '');
  d.textContent = msg;
  document.body.appendChild(d);
  clearTimeout(TOAST_T);
  TOAST_T = setTimeout(() => { if (d.parentNode) d.remove(); }, 2800);
}
let SHEET = null;
function openSheet(html) {
  closeSheet();
  const w = document.createElement('div');
  w.className = 'sheet-wrap';
  w.innerHTML = '<div class="sheet">' + html + '</div>';
  w.addEventListener('click', ev => { if (ev.target === w) closeSheet(); });
  document.body.appendChild(w);
  SHEET = w;
  return w;
}
function closeSheet() { if (SHEET) { SHEET.remove(); SHEET = null; } }

const TABS = [
  { key: 'home', label: 'الرئيسية', icon: 'home' },
  { key: 'buy', label: 'مشتريات', icon: 'bag' },
  { key: 'sell', label: 'مبيعات', icon: 'tag' },
  { key: 'transfer', label: 'تحويلات', icon: 'swap' },
  { key: 'cashbox', label: 'الصندوق', icon: 'safe' },
  { key: 'report', label: 'التقرير', icon: 'chart' }
];
function shellTabs(active) {
  const items = TABS.filter(t => t.key === 'home' || can(t.key));
  let h = '<nav class="tabbar">';
  items.forEach(t => {
    h += '<button class="tab' + (t.key === active ? ' on' : '') + '" data-act="go" data-screen="' + t.key + '">' + ic(t.icon, 20) + '<span>' + t.label + '</span></button>';
  });
  return h + '</nav>';
}
function appbar(title) {
  const dues = seeNumbers() ? dueSoonCount() : 0;
  const light = currentTheme() === 'light';
  return '<header class="appbar"><div class="brand"><div class="mark"><img src="icons/icon-192.png" alt=""></div>' +
    '<div><div class="org">' + esc(DB.company) + '</div><div class="sub">' + esc(title || 'نظام الحسابات') + '</div></div></div>' +
    '<div class="actions">' +
    (seeNumbers() ? '<button class="iconbtn" data-act="go" data-screen="dues" aria-label="المستحقات">' + ic('bell', 18) + (dues ? '<span class="dot">' + fmt(dues) + '</span>' : '') + '</button>' : '') +
    '<button class="iconbtn" data-act="toggleTheme" aria-label="تبديل المظهر">' + ic(light ? 'moon' : 'sun', 18) + '</button>' +
    '<button class="iconbtn" data-act="go" data-screen="settings" aria-label="الإعدادات">' + ic('gear', 18) + '</button>' +
    '</div></header>';
}

/* ---------- router ---------- */
let CUR = { name: 'home', params: {} };
const ROUTE_NAMES = ['home', 'buy', 'sell', 'transfer', 'cashbox', 'report', 'dues', 'statement', 'market', 'crop', 'settings', 'users', 'userform', 'activity', 'branches', 'entry', 'inst'];
function go(name, params, replace) {
  params = params || {};
  CUR = { name, params };
  let h = '#/' + name;
  if (params.id) h += '/' + encodeURIComponent(params.id);
  try { replace ? history.replaceState(CUR, '', h) : history.pushState(CUR, '', h); } catch (e) { }
  render();
}
function readHash() {
  const raw = (location.hash || '').replace(/^#\/?/, '');
  if (!raw) return { name: 'home', params: {} };
  const parts = raw.split('/');
  const name = ROUTE_NAMES.indexOf(parts[0]) >= 0 ? parts[0] : 'home';
  return { name, params: { id: parts[1] ? decodeURIComponent(parts[1]) : null } };
}
window.addEventListener('popstate', () => { CUR = readHash(); render(); });

function render() {
  const root = $('#app');
  closeSheet();
  if (!DB.users.length) { root.innerHTML = setupScreen(); bindAuthInputs(); return; }
  if (!USER) {
    if (AUTH.step === 'pin' && AUTH.userId) root.innerHTML = pinScreen();
    else if (AUTH.step === 'setpin' && AUTH.userId) root.innerHTML = setPinScreen();
    else { AUTH.step = 'gate'; root.innerHTML = gateScreen(); }
    bindAuthInputs();
    return;
  }
  const NO_PERM_SCREENS = ['settings', 'home', 'users', 'userform', 'activity', 'branches', 'crop', 'entry', 'inst'];
  if (NO_PERM_SCREENS.indexOf(CUR.name) < 0 && !can(CUR.name)) {
    CUR = { name: 'home', params: {} };
  }
  root.innerHTML = appbar(viewTitle(CUR.name)) + '<main>' + viewFor(CUR.name) + '</main>' + shellTabs(CUR.name);
  const m = $('main'); if (m) m.scrollTop = 0;
  window.scrollTo(0, 0);
  afterRender();
}
function viewTitle(n) {
  return { home: 'الرئيسية', buy: 'قيد مشتريات', sell: 'قيد مبيعات', transfer: 'قيد تحويل', cashbox: 'الصندوق', report: 'تقرير الشهر', dues: 'المستحقات', statement: 'كشف حساب', entry: 'تفاصيل القيد', inst: 'تفاصيل القسط', settings: 'الإعدادات', users: 'المستخدمين', userform: 'صلاحيات المستخدم', activity: 'سجل النشاط', branches: 'الفروع', market: 'عدّاد السوق', crop: 'تقرير محصول' }[n] || 'نظام الحسابات';
}
function viewFor(n) {
  switch (n) {
    case 'home': return homeView();
    case 'buy': return entryView('purchase');
    case 'sell': return entryView('sale');
    case 'transfer': return entryView('transfer');
    case 'cashbox': return cashboxView();
    case 'report': return reportView();
    case 'dues': return duesView();
    case 'statement': return statementView(CUR.params.id);
    case 'entry': return entryDetailView(CUR.params.id);
    case 'inst': return instDetailView(CUR.params.id);
    case 'market': return marketView();
    case 'crop': return cropView(CUR.params.id);
    case 'settings': return settingsView();
    case 'users': return usersView();
    case 'userform': return userFormView(CUR.params.id);
    case 'activity': return activityView();
    case 'branches': return branchesView();
    default: return homeView();
  }
}
function afterRender() {
  if (CUR.name === 'statement' || CUR.name === 'cashbox' || CUR.name === 'crop' || CUR.name === 'entry' || CUR.name === 'inst') loadPhotosInto('[data-photo]');
  if (CUR.name === 'buy' || CUR.name === 'sell' || CUR.name === 'transfer') {
    bindFormInputs();
    loadPhotosInto('[data-photo]');
  }
}

/* ---------- auth screens ---------- */
let AUTH = { step: 'gate', userId: null, digits: '', err: '', first: '', second: '' };
const initialOf = n => (String(n || '؟').trim().charAt(0) || '؟');
const roleName = u => u.role === 'owner' ? 'مالك' : 'موظف';
function brandPanel() {
  return '<div class="gate-brand"><div class="glogo"><img src="icons/icon-512.png" alt=""></div>' +
    '<h1>حسابات مؤسسة النجمة الذهبية</h1>' +
    '<p>مشتريات ومبيعات وتحويلات وصندوق — كل حاجة في مكان واحد</p>' +
    '<div class="gate-facts"><span>' + ic('check', 11) + ' بياناتك على جهازك</span>' +
    '<span>' + ic('cam', 11) + ' صورة القيد إجبارية</span>' +
    '<span>' + ic('safe', 11) + ' بالجنيه والدينار</span></div></div>';
}
function gateScreen() {
  let rows = '';
  DB.users.forEach(u => {
    rows += '<button class="who" data-act="pickUser" data-id="' + u.id + '"><div class="ini">' + esc(initialOf(u.name)) + '</div>' +
      '<div><div class="nm">' + esc(u.name) + '</div><div class="rl">' + roleName(u) + '</div></div>' +
      '<span class="ch">' + ic('chv', 18) + '</span></button>';
  });
  return '<div class="gate">' + brandPanel() +
    '<div class="gate-card"><h2>مين اللي على الجهاز؟</h2>' + rows + '</div></div>';
}
function pinDots() {
  let d = '';
  for (let i = 0; i < 4; i++) d += '<i class="' + (i < AUTH.digits.length ? 'on' : '') + '"></i>';
  return '<div class="pin-dots">' + d + '</div>';
}
function pinScreen() {
  const u = DB.users.find(x => x.id === AUTH.userId);
  if (!u) { AUTH.step = 'gate'; return gateScreen(); }
  let pad = '';
  for (let n = 1; n <= 9; n++) pad += '<button class="pin-key" data-act="pinDigit" data-d="' + n + '">' + fmt(n) + '</button>';
  pad += '<button class="pin-key fn" data-act="pinBack">' + ic('chv', 18) + '</button>';
  pad += '<button class="pin-key" data-act="pinDigit" data-d="0">٠</button>';
  pad += '<button class="pin-key fn" data-act="pinDel">مسح</button>';
  return '<div class="pin-wrap"><div class="pin-ava">' + esc(initialOf(u.name)) + '</div>' +
    '<div class="pin-name">' + esc(u.name) + '</div><div class="pin-sub">اكتب الـ PIN بتاعك</div>' +
    pinDots() + '<div class="pin-err">' + esc(AUTH.err || '') + '</div>' +
    '<div class="pin-pad">' + pad + '</div>' +
    '<button class="pin-foot" data-act="backGate">‹ رجوع للأسماء</button></div>';
}
function setupScreen() {
  return '<div class="gate">' + brandPanel() +
    '<div class="gate-card"><h2>إعداد حساب المالك</h2>' +
    '<div class="card" style="margin:0"><div class="field"><label>الاسم</label><input class="inp" id="stName" type="text" value="محمد صلاح"></div>' +
    '<div class="field"><label>اسم الدخول</label><input class="inp" id="stUser" type="text" value="mohammedsalah" autocapitalize="none"></div>' +
    '<div class="field"><label>PIN (٤ أرقام)</label><input class="inp" id="stPin" type="password" inputmode="numeric" maxlength="4" placeholder="••••"></div>' +
    '<div class="field"><label>تأكيد الـ PIN</label><input class="inp" id="stPin2" type="password" inputmode="numeric" maxlength="4" placeholder="••••"></div>' +
    '<div class="save-hint" id="authErr"></div>' +
    '<button class="save" data-act="doSetup">' + ic('lock', 17) + ' ابدأ</button></div>' +
    '<div class="switchline">الـ PIN بيتخزن مشفّر على الجهاز — مفيش رقم افتراضي في الكود.</div></div></div>';
}
/* ---------- auto lock (visibility) ---------- */
let pickerOpen = false, pickerTimer = null, pendingLock = false;
const LOCK = { on: false, digits: '', err: '' };
function setPicker(v) {
  pickerOpen = !!v;
  if (pickerTimer) { clearTimeout(pickerTimer); pickerTimer = null; }
  if (pickerOpen) pickerTimer = setTimeout(function () { pickerOpen = false; pickerTimer = null; }, 120000);
}
function lockPadHtml(u) {
  let pad = '';
  for (let n = 1; n <= 9; n++) pad += '<button class="pin-key" data-act="lockDigit" data-d="' + n + '">' + fmt(n) + '</button>';
  pad += '<button class="pin-key fn" data-act="lockBack">' + ic('chv', 18) + '</button>';
  pad += '<button class="pin-key" data-act="lockDigit" data-d="0">٠</button>';
  pad += '<button class="pin-key fn" data-act="lockDel">مسح</button>';
  let dots = '';
  for (let i = 0; i < 4; i++) dots += '<i class="' + (i < LOCK.digits.length ? 'on' : '') + '"></i>';
  return '<div class="lockwrap" id="lockWrap"><div class="pin-wrap">' +
    '<div class="pin-ava">' + esc(initialOf(u.name)) + '</div>' +
    '<div class="pin-name">' + esc(u.name) + '</div>' +
    '<div class="pin-sub">التطبيق اتقفل — اكتب الـ PIN</div>' +
    '<div class="pin-dots">' + dots + '</div>' +
    '<div class="pin-err">' + esc(LOCK.err || '') + '</div>' +
    '<div class="pin-pad">' + pad + '</div></div></div>';
}
function paintLock() {
  const old = document.getElementById('lockWrap');
  if (!old || !USER) return;
  const tmp = document.createElement('div');
  tmp.innerHTML = lockPadHtml(USER);
  old.parentNode.replaceChild(tmp.firstChild, old);
}
function lockApp() {
  if (!USER || LOCK.on) return;
  if (pickerOpen) { pendingLock = true; return; }
  LOCK.on = true; LOCK.digits = ''; LOCK.err = '';
  const tmp = document.createElement('div');
  tmp.innerHTML = lockPadHtml(USER);
  document.body.appendChild(tmp.firstChild);
}
function hideLock() {
  const el = document.getElementById('lockWrap');
  if (el) el.remove();
  LOCK.on = false; LOCK.digits = ''; LOCK.err = '';
}
async function lockType(d) {
  if (!USER || LOCK.digits.length >= 4) return;
  LOCK.digits += String(d);
  LOCK.err = '';
  if (LOCK.digits.length === 4) {
    const ok = await verifyPin(USER, LOCK.digits);
    if (ok) { hideLock(); return; }
    LOCK.digits = '';
    LOCK.err = 'PIN غلط — جرّب تاني';
  }
  paintLock();
}
function bindLockWatchers() {
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') {
      if (pickerOpen) pendingLock = true;
      else lockApp();
    } else if (pickerOpen) {
      setTimeout(function () {
        if (pickerOpen) {
          setPicker(false);
          if (pendingLock) { pendingLock = false; lockApp(); }
        }
      }, 1500);
    }
  });
  window.addEventListener('pagehide', function () { if (!pickerOpen) lockApp(); });
}

function setPinScreen() {
  const u = DB.users.find(x => x.id === AUTH.userId);
  return '<div class="gate">' + brandPanel() +
    '<div class="gate-card"><h2>اعمل PIN لحساب ' + esc(u ? u.name : '') + '</h2>' +
    '<div class="card" style="margin:0">' +
    '<div class="field"><label>PIN جديد (٤ أرقام)</label><input class="inp" id="npPin" type="password" inputmode="numeric" maxlength="4" placeholder="••••"></div>' +
    '<div class="field"><label>تأكيد الـ PIN</label><input class="inp" id="npPin2" type="password" inputmode="numeric" maxlength="4" placeholder="••••"></div>' +
    '<div class="save-hint" id="authErr"></div>' +
    '<button class="save" data-act="saveNewPin">حفظ ودخول</button></div></div></div>';
}
async function verifyPin(u, pin) {
  if (!u.pinHash) return null;
  const h = await hashPw(pin, u.salt);
  return h === u.pinHash;
}
async function setPinFor(u, pin) {
  if (!u.salt) u.salt = newSalt();
  u.pinHash = await hashPw(pin, u.salt);
  saveDB();
}

function bindAuthInputs() {
  ['stPin', 'stPin2', 'npPin', 'npPin2'].forEach(function (id) {
    var el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('input', function () { el.value = toAscii(el.value).replace(/[^0-9]/g, '').slice(0, 4); });
    el.addEventListener('keydown', function (ev) {
      if (ev.key !== 'Enter') return;
      ev.preventDefault();
      if (id === 'stPin' || id === 'stPin2') ACT.doSetup(); else ACT.saveNewPin();
    });
  });
}
async function submitPin() {
  var u = DB.users.find(function (x) { return x.id === AUTH.userId; });
  if (!u) { AUTH = { step: 'gate', userId: null, digits: '', err: '' }; render(); return; }
  var ok = await verifyPin(u, AUTH.digits);
  if (ok) {
    setSession(u);
    logAct('تسجيل دخول', u.name);
    AUTH = { step: 'gate', userId: null, digits: '', err: '' };
    go('home', {}, true); render();
  } else {
    AUTH.digits = ''; AUTH.err = 'الرقم غلط — حاول تاني';
    render();
  }
}

/* ---------- shared bits ---------- */
function statCard(cls, iconName, label, value, sub) {
  return '<div class="stat ' + cls + '"><div class="k">' + ic(iconName, 12) + ' ' + label + '</div><div class="v">' + value + '</div><div class="k2">' + sub + '</div></div>';
}
function loadPhotosInto(sel) {
  $$(sel || '[data-photo]').forEach(async img => {
    const id = img.getAttribute('data-photo');
    const url = await photoURL(id);
    if (url) img.src = url;
  });
}
async function refreshLastPhotos() { loadPhotosInto('[data-photo]'); }

/* ---------- home ---------- */
function homeView() {
  const ym = localISO().slice(0, 7);
  const mt = monthTotals(ym);
  let h = '<div class="page-title"><h1>الرئيسية</h1><span class="chip">' + mfmt(ym) + '</span></div>';
  const cards = [];
  if (can('buy')) cards.push(['buy', 'buy', 'bag', 'مشتريات', 'تسجيل قيد شراء — فاتورة أو دفعة']);
  if (can('sell')) cards.push(['sell', 'sell', 'tag', 'مبيعات', 'تسجيل قيد بيع — فاتورة أو دفعة']);
  if (can('transfer')) cards.push(['transfer', 'trn', 'swap', 'تحويلات', 'تحويل وارد أو صادر على ذمة']);
  if (can('cashbox')) cards.push(['cashbox', 'cash', 'safe', 'الصندوق', 'الرصيد النقدي الفعلي — وارد ومنصرف']);
  cards.forEach(c => {
    h += '<button class="bigcard ' + c[1] + '" data-act="go" data-screen="' + c[0] + '">' +
      '<div class="bic">' + ic(c[2], 25) + '</div>' +
      '<div class="txt"><div class="t1">' + c[3] + '</div><div class="t2">' + c[4] + '</div></div>' +
      '<div class="chv">' + ic('chv', 19) + '</div></button>';
  });
  if (seeNumbers()) {
    h += '<div class="summary"><div><div class="lbl">إجمالي الشهر</div><div class="note">مبيعات ' + mfmt(ym) + ' — بالجنيه</div></div>' +
      '<div class="amt">' + fmt(mt.sell) + ' ج.م</div></div>';
  }
  if (seeNumbers()) {
    const k = DB.settings.kwd || {};
    h += '<button class="kwd" data-act="refreshKwd"><div><div class="k">سعر الدينار الكويتي اليوم</div>' +
      '<div class="v">' + (k.value ? (fmt(k.value) + ' ج.م') : 'بيتأكد') + '</div>' +
      '<div class="d">' + (k.asOf ? ('آخر تحديث: ' + kwdDate(k)) : 'مستني المصدر — دوس للتحديث') + '</div></div>' +
      '<span style="color:var(--muted3)">' + ic('trend', 20) + '</span></button>';
  }
  if (can('market')) {
    let cells = '';
    CROPS.forEach(function (c) {
      const pr = latestPrice(c.key, 'obour');
      cells += '<div style="flex:1;text-align:center"><div style="font-size:10px;color:var(--muted)">' + c.name + '</div>' +
        '<div style="font-size:14px;font-weight:700;color:' + (pr ? 'var(--gold-2)' : 'var(--muted)') + ';margin-top:2px">' + (pr ? fmt(pr.price) : 'بيتأكد') + '</div>' +
        '<div style="font-size:9px;color:var(--muted3);margin-top:2px">' + (pr ? dfmt(pr.date) : '—') + '</div></div>';
    });
    h += '<button class="card" data-act="go" data-screen="market" style="width:100%;text-align:right">' +
      '<div class="card-h" style="margin-bottom:8px"><span>' + ic('trend', 14) + ' عدّاد السوق</span><span class="hint">سوق العبور</span></div>' +
      '<div style="display:flex;gap:6px">' + cells + '</div></button>';
  }
  if (seeNumbers() && can('dues')) {
    const dl = duesList();
    const over = dl.filter(d => d.st.overdueDays > 0).length;
    if (dl.length) {
      h += '<button class="card" data-act="go" data-screen="dues" style="width:100%;text-align:right;display:flex;align-items:center;gap:12px;margin-top:12px">' +
        '<div style="width:40px;height:40px;border-radius:12px;background:var(--goldbg);color:var(--gold-2);border:1px solid var(--line);display:flex;align-items:center;justify-content:center">' + ic('clock', 19) + '</div>' +
        '<div style="flex:1"><div class="t1" style="font-size:13px;font-weight:700">المستحقات</div>' +
        '<div class="t2" style="font-size:11px;color:var(--muted);margin-top:2px">' + fmt(dl.length) + ' عميل عليه باقي' + (over ? ' — ' + fmt(over) + ' متأخر' : '') + '</div></div>' +
        '<div class="chv">' + ic('chv', 18) + '</div></button>';
    }
  }
  if (canApprove()) {
    const pend = pendingEntries();
    if (pend.length) {
      h += '<button class="card" data-act="showPending" style="width:100%;text-align:right;display:flex;align-items:center;gap:12px;margin-top:12px;border-color:var(--neg);background:var(--buybg)">' +
        '<div style="width:40px;height:40px;border-radius:12px;background:var(--buybg);color:var(--neg);display:flex;align-items:center;justify-content:center">' + ic('alert', 19) + '</div>' +
        '<div style="flex:1"><div class="t1" style="font-size:13px;font-weight:700">قيود في انتظار موافقتك</div>' +
        '<div class="t2" style="font-size:11px;color:var(--muted);margin-top:2px">' + fmt(pend.length) + ' قيد محتاج اعتماد</div></div>' +
        '<div class="chv">' + ic('chv', 18) + '</div></button>';
    }
  }
  h += '<div class="hint" style="text-align:center;margin-top:16px">مسجّل دخول: ' + esc(USER.name) + ' · ' + (isOwner() ? 'مالك' : 'مستخدم') + '</div>';
  return h;
}

/* ---------- entry form ---------- */
let EF = null;
const KIND_META = {
  purchase: { title: 'قيد مشتريات جديد', icon: 'bag', cls: 'buy', party: 'supplier', partyLabel: 'الجهة / الذمة', desc: 'دفعة مورد — بيان الشراء' },
  sale: { title: 'قيد مبيعات جديد', icon: 'tag', cls: 'sell', party: 'customer', partyLabel: 'العميل / الذمة', desc: 'طلب — بيان البيع' },
  transfer: { title: 'قيد تحويل جديد', icon: 'swap', cls: 'trn', party: 'account', partyLabel: 'الذمة', desc: 'تحويل من / إلى' }
};
const LEVELS = [['retail', 'قطاعي'], ['wholesale', 'جملة'], ['installment', 'تقسيط']];
const PAY_METHODS = [['cash', 'نقدي'], ['bank', 'تحويل بنكي'], ['wallet', 'محفظة إلكترونية'], ['cheque', 'شيك'], ['credit', 'آجل']];
function payLabel(v) { const m = PAY_METHODS.filter(p => p[0] === v)[0]; return m ? m[1] : '—'; }
function kindLabel(k) { return k === 'purchase' ? 'مشتريات' : k === 'sale' ? 'مبيعات' : 'تحويل'; }
function newEF(kind) {
  const ab = allowedBranches();
  return { kind: kind, date: localISO(), currency: 'EGP', rate: 1, desc: '', amount: '', partyId: '', direction: 'in', level: 'retail', pay: 'cash', deposit: '', months: '', installment: '', instTouched: false, branchId: ab[0] || DB.settings.branches[0].id };
}
function partiesFor(kind) { const want = KIND_META[kind].party; return DB.parties.filter(p => p.kind === want); }
function partyOptions(kind, selected) {
  let h = '<option value="">اختار من القايمة</option>';
  partiesFor(kind).forEach(p => { h += '<option value="' + p.id + '"' + (p.id === selected ? ' selected' : '') + '>' + esc(p.name) + '</option>'; });
  return h;
}
function entryView(kind) {
  if (!EF || EF.kind !== kind) EF = newEF(kind);
  const meta = KIND_META[kind];
  let h = '<div class="page-title"><h1>' + meta.title + '</h1><span class="chip">' + (canAdd() ? 'جديد' : 'استعراض') + '</span></div>';
  if (!canAdd()) {
    h += '<div class="card"><div class="empty">حسابك مسموح له بالاستعراض بس<br>مش تقدر تضيف قيود جديدة</div></div>';
  } else {
    h += '<div id="entryForm">' + entryFormHtml(kind) + '</div>';
  }
  h += lastEntriesCard(kind);
  return h;
}
function entryFormHtml(kind) {
  const meta = KIND_META[kind];
  let h = '<div class="card"><div class="card-h"><span>بيانات القيد</span><span class="hint">' + (canApprove() ? 'هيتسجل معتمد' : 'هيتراجع قبل الاعتماد') + '</span></div>';
  if (allowedBranches().length > 1) {
    h += '<div class="field"><label>الفرع</label><select class="inp" id="fBranch">' +
      allowedBranches().map(id => '<option value="' + id + '"' + (id === EF.branchId ? ' selected' : '') + '>' + esc(branchName(id)) + '</option>').join('') +
      '</select></div>';
  }
  if (kind === 'transfer') {
    h += '<div class="field"><label>اتجاه التحويل</label><div class="seg gold">' +
      '<button class="s' + (EF.direction === 'in' ? ' on' : '') + '" data-act="setDir" data-dir="in">' + ic('down', 15) + ' وارد</button>' +
      '<button class="s' + (EF.direction === 'out' ? ' on' : '') + '" data-act="setDir" data-dir="out">' + ic('up', 15) + ' صادر</button></div></div>';
  }
  h += '<div class="grid2">' +
    '<div class="field"><label>التاريخ</label><input class="inp" type="date" id="fDate" value="' + EF.date + '"></div>' +
    '<div class="field"><label>العملة</label><select class="inp" id="fCur">' +
    Object.keys(SYM).map(c => '<option value="' + c + '"' + (c === EF.currency ? ' selected' : '') + '>' + CUR_NAMES[c] + '</option>').join('') +
    '</select></div></div>';
  if (EF.currency !== 'EGP') {
    h += '<div class="field"><label>سعر التحويل للجنيه (١ ' + CUR_NAMES[EF.currency] + ' = ؟ ج.م)</label>' +
      '<input class="inp" type="text" inputmode="decimal" id="fRate" value="' + esc(EF.rate) + '"></div>';
  }
  h += '<div class="field"><label>البيان</label><input class="inp" type="text" id="fDesc" value="' + esc(EF.desc) + '" placeholder="' + meta.desc + '"></div>';
  h += '<div class="field"><label>المبلغ</label><div class="inp money"><input type="text" inputmode="decimal" id="fAmount" value="' + esc(EF.amount) + '" placeholder="0"><span class="cur">' + SYM[EF.currency] + '</span></div></div>';
  h += '<div class="field"><label>طريقة الدفع</label><select class="inp" id="fPay">' +
    PAY_METHODS.map(p => '<option value="' + p[0] + '"' + (p[0] === EF.pay ? ' selected' : '') + '>' + p[1] + '</option>').join('') +
    '</select></div>';
  h += '<div class="field"><label>' + meta.partyLabel + '</label><select class="inp" id="fParty">' + partyOptions(kind, EF.partyId) + '</select>' +
    '<div class="chips"><button class="chipbtn" data-act="newParty">' + ic('plus', 13) + ' إنشاء ذمة جديدة</button><span class="hint">أو اختار من القايمة</span></div></div>';
  if (kind === 'sale') {
    h += '<div class="field" style="margin-top:12px"><label>سعر البيع</label><div class="seg">' +
      LEVELS.map(l => '<button class="s' + (EF.level === l[0] ? ' on' : '') + '" data-act="setLevel" data-level="' + l[0] + '">' + l[1] + '</button>').join('') +
      '</div></div>';
    if (EF.level === 'installment') {
      h += '<div class="grid2">' +
        '<div class="field"><label>المقدم المدفوع</label><input class="inp" type="text" inputmode="decimal" id="fDeposit" value="' + esc(EF.deposit) + '" placeholder="0"></div>' +
        '<div class="field"><label>عدد الشهور</label><input class="inp" type="text" inputmode="decimal" id="fMonths" value="' + esc(EF.months) + '" placeholder="3"></div></div>' +
        '<div class="field"><label>القسط الشهري (بيتحسب تلقائي — تقدر تعدله)</label><input class="inp" type="text" inputmode="decimal" id="fInst" value="' + esc(EF.installment) + '" placeholder="0"></div>' +
        '<div class="hint" id="instHint"></div>';
    }
  }
  h += '</div>';
  h += photoAreaHtml('entry', 'صور القيد', true);
  h += '<button class="save" data-act="saveEntry">' + ic('lock', 17) + ' حفظ القيد</button>' +
    '<div class="save-hint" id="saveHint">' + (PH.entry.length ? '' : 'الصورة إجبارية — ضيف صورة قبل الحفظ') + '</div>';
  return h;
}
function refreshForm() {
  const box = $('#entryForm');
  if (!box) return;
  box.innerHTML = entryFormHtml(EF.kind);
  bindFormInputs();
}
function bindFormInputs() {
  const bind = (id, fn) => { const el = $('#' + id); if (el) el.addEventListener('input', fn); };
  bind('fDate', e => EF.date = e.target.value);
  bind('fDesc', e => EF.desc = e.target.value);
  bind('fAmount', e => { EF.amount = e.target.value; recalcInst(); });
  bind('fRate', e => EF.rate = e.target.value);
  bind('fDeposit', e => { EF.deposit = e.target.value; recalcInst(true); });
  bind('fMonths', e => { EF.months = e.target.value; recalcInst(true); });
  bind('fInst', e => { EF.installment = e.target.value; EF.instTouched = true; });
  const cur = $('#fCur'); if (cur) cur.addEventListener('change', e => {
    EF.currency = e.target.value;
    EF.rate = EF.currency === 'EGP' ? 1 : (DB.settings.rates[EF.currency] || '');
    refreshForm();
  });
  const pt = $('#fParty'); if (pt) pt.addEventListener('change', e => EF.partyId = e.target.value);
  const pay = $('#fPay'); if (pay) pay.addEventListener('change', e => EF.pay = e.target.value);
  bindPhotoArea('entry');
  recalcInst();
}
function recalcInst(force) {
  if (!EF || EF.kind !== 'sale' || EF.level !== 'installment') return;
  const amt = num(EF.amount), dep = num(EF.deposit), m = num(EF.months);
  if ((!EF.instTouched || force) && m > 0 && amt > 0) {
    const v = Math.max(0, (amt - dep) / m);
    EF.installment = String(Math.round(v * 100) / 100);
    const el = $('#fInst'); if (el) el.value = EF.installment;
  }
  const hint = $('#instHint');
  if (hint) {
    const rem = Math.max(0, amt - dep);
    hint.textContent = (m > 0 && amt > 0) ? ('الباقي على العميل ' + money(rem, EF.currency) + ' على ' + fmt(m) + ' شهر') : 'اكتب المبلغ والمقدم وعدد الشهور';
  }
}
function lastEntriesCard(kind) {
  const list = visibleEntries().filter(e => e.kind === kind).sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 8);
  let h = '<div class="card"><div class="card-h"><span>آخر القيود</span><span class="hint">مرتبة بالأحدث</span></div>';
  if (!list.length) { h += '<div class="empty">مفيش قيود لسه<br>أول قيد هيتسجل هنا</div></div>'; return h; }
  h += '<table><thead><tr><th style="width:46px">التاريخ</th><th>البيان</th>' + (seeParties() ? '<th style="width:70px">الذمة</th>' : '') + (seeNumbers() ? '<th style="width:58px">المبلغ</th>' : '') + '<th style="width:22px"></th><th style="width:18px"></th></tr></thead><tbody>';
  list.forEach(e => {
    h += '<tr class="tap" data-act="openEntry" data-id="' + e.id + '">' +
      '<td>' + esc((e.date || '').slice(5).replace('-', '/')) + '</td>' +
      '<td>' + esc(e.desc || '—') + (e.status === 'pending' ? ' <span class="bdg soon">مراجعة</span>' : '') + '</td>' +
      (seeParties() ? '<td style="color:var(--muted)">' + esc(partyName(e.partyId)) + '</td>' : '') +
      (seeNumbers() ? '<td class="num">' + fmt(e.amount) + (e.currency !== 'EGP' ? ' ' + SYM[e.currency] : '') + '</td>' : '') +
      '<td>' + (entryPhotoIds(e).length ? '<span class="ok">' + ic('check', 11) + '</span>' : '') + '</td>' +
      '<td class="tapchev">' + ic('chv', 15) + '</td></tr>';
  });
  h += '</tbody></table><div class="hint" style="margin-top:10px">دوس على أي قيد تشوف تفاصيله وصورته</div></div>';
  return h;
}

/* ---------- cash box ---------- */
function movementRows() {
  const rows = [];
  approvedEntries().forEach(e => {
    const rate = num(e.rate) || 1;
    if (e.kind === 'purchase') rows.push({ date: e.date, label: e.desc || 'مشتريات', src: 'مشتريات', dir: 'out', amt: eEgp(e), id: e.id });
    else if (e.kind === 'transfer') rows.push({ date: e.date, label: e.desc || 'تحويل', src: 'تحويل', dir: e.direction, amt: eEgp(e), id: e.id });
    else {
      if (e.level === 'installment') {
        if (num(e.deposit) > 0) rows.push({ date: e.date, label: (e.desc || 'مبيعات') + ' — مقدم', src: 'مبيعات', dir: 'in', amt: num(e.deposit) * rate, id: e.id });
        (e.installments || []).forEach(i => { if (i.paidAt) rows.push({ date: String(i.paidAt).slice(0, 10), label: (e.desc || 'مبيعات') + ' — قسط', src: 'مبيعات', dir: 'in', amt: num(i.amount) * rate, id: e.id }); });
      } else rows.push({ date: e.date, label: e.desc || 'مبيعات', src: 'مبيعات', dir: 'in', amt: eEgp(e), id: e.id });
    }
  });
  return rows.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}
function cashboxView() {
  if (!seeNumbers()) return noNumbers('الصندوق فيه أرقام — مش مسموح لحسابك');
  const t = boxTotals();
  let h = '<div class="page-title"><h1>الصندوق</h1><span class="chip">النقدية الفعلية</span></div>';
  h += '<div class="hero"><div class="hk">الرصيد الحالي في الصندوق</div>' +
    '<div class="v">' + fmt(t.balance) + ' <span style="font-size:14px;color:var(--gold-soft)">ج.م</span></div>' +
    '<div class="n">' + (DB.settings.openingAt ? ('الرصيد الابتدائي ' + egp(t.opening) + ' — محفوظ ' + tfmt(DB.settings.openingAt)) : 'لسه مفيش رصيد ابتدائي محفوظ') + '</div>' +
    '<div class="hint" style="margin-top:7px;color:var(--gold-soft)">الصندوق بالجنيه بس — أي تحويل بعملة تانية بيتحوّل بسعر اليوم ويدخل بالجنيه</div>' +
    ((DB.settings.openingPhotoIds && DB.settings.openingPhotoIds.length) ? '<div class="pgrid" style="margin-top:10px">' + DB.settings.openingPhotoIds.map((id, i) => '<div class="pcell"><img class="pthumb" data-photo="' + id + '" data-act="viewPhoto" alt="ورقة جرد ' + (i + 1) + '"></div>').join('') + '</div>' : '') +
    '</div>';
  if (canAdd()) h += '<div class="chips" style="margin:0 0 12px"><button class="chipbtn" data-act="setOpening">' + ic('plus', 13) + ' تحديد الرصيد الحالي</button></div>';
  h += '<div class="stats">' + statCard('in', 'down', 'إجمالي الوارد', fmt(t.inflow), 'تحويلات وارد + مبيعات') +
    statCard('out', 'up', 'إجمالي المنصرف', fmt(t.outflow), 'مشتريات + تحويلات صادرة') + '</div>';
  const rows = movementRows().slice(0, 40);
  h += '<div class="card"><div class="card-h"><span>حركة الصندوق</span><span class="hint">مرتبة بالأحدث</span></div>';
  if (!rows.length) h += '<div class="empty">مفيش حركة لسه<br>أول قيد هيتحسب هنا أوتوماتيك</div>';
  else {
    rows.forEach(r => {
      const isIn = r.dir === 'in';
      h += '<button class="srow tap" data-act="openEntry" data-id="' + r.id + '"><div style="flex:1;min-width:0"><div class="rt">' + esc(r.label) + '</div>' +
        '<div class="rd">' + dfmt(r.date) + ' · مصدر: ' + r.src + '</div></div>' +
        '<div class="rs"><span class="bdg ' + (isIn ? 'in' : 'out') + '">' + (isIn ? 'وارد' : 'منصرف') + '</span>' +
        '<div class="ra" dir="ltr" style="color:' + (isIn ? 'var(--pos)' : 'var(--neg)') + '">' + (isIn ? '+' : '−') + fmt(r.amt) + '</div>' +
        '<span class="tapchev">' + ic('chv', 16) + '</span></div></button>';
    });
  }
  h += '<div class="hint" style="margin-top:10px">الحركة بتتكوّن لوحدها من القيود — مش بتتكتب بإيد</div></div>';
  h += '<div class="totalcard"><div><div class="k">صافي حركة الصندوق</div><div class="n">الوارد ' + fmt(t.inflow) + ' − المنصرف ' + fmt(t.outflow) + '</div></div>' +
    '<div class="v" dir="ltr">' + (t.inflow - t.outflow >= 0 ? '+' : '−') + fmt(Math.abs(t.inflow - t.outflow)) + ' <span style="font-size:11px">ج.م</span></div></div>';
  return h;
}

/* ---------- report ---------- */
let RPT = { ym: null };
function reportView() {
  if (!seeNumbers()) return noNumbers('التقرير فيه أرقام — مش مسموح لحسابك');
  if (!RPT.ym) RPT.ym = localISO().slice(0, 7);
  const ym = RPT.ym, t = monthTotals(ym);
  let h = '<div class="page-title"><h1>تقرير الشهر</h1><span class="chip">كل المبالغ بالجنيه</span></div>';
  h += '<div class="monthnav"><button class="nav" data-act="rptMonth" data-d="-1">' + ic('chv', 17) + '</button>' +
    '<div class="m">' + mfmt(ym) + '</div>' +
    '<button class="nav" data-act="rptMonth" data-d="1">' + ic('chv', 17) + '</button></div>';
  if (seeProfit()) {
    h += '<div class="netcard"><div class="k">الصافي</div><div class="v">' + fmt(t.net) + ' <span style="font-size:13px;color:var(--gold-soft)">ج.م</span></div>' +
      '<div class="f">الصافي = مبيعات − مشتريات + تحويلات وارد − تحويلات صادر</div></div>';
  }
  const max = Math.max(t.sell, t.buy, t.tin, t.tout, 1);
  const bar = (label, val, color) => '<div class="bar-row"><div class="bar-top"><span>' + label + '</span><span>' + fmt(val) + '</span></div>' +
    '<div class="bar-bg"><div class="bar-fill" style="width:' + Math.max(2, Math.round(val / max * 100)) + '%;background:' + color + '"></div></div></div>';
  h += '<div class="card"><div class="card-h"><span>المقارنة</span><span class="hint">' + fmt(t.count) + ' قيد في الشهر</span></div>' +
    bar('مبيعات', t.sell, 'linear-gradient(90deg,#2FBE85,var(--pos))') +
    bar('مشتريات', t.buy, 'linear-gradient(90deg,#E05C4C,var(--neg))') +
    bar('تحويلات وارد', t.tin, 'linear-gradient(90deg,#3C86DB,var(--tr-2))') +
    bar('تحويلات صادر', t.tout, 'linear-gradient(90deg,#D79A45,var(--warn))') + '</div>';
  let rows = [['مبيعات', t.sell, '+'], ['مشتريات', t.buy, '−'], ['تحويلات وارد', t.tin, '+'], ['تحويلات صادر', t.tout, '−']];
  if (seeProfit()) rows.push(['الصافي', t.net, '=']);
  h += '<div class="card"><div class="card-h"><span>ملخص الشهر بالجنيه</span></div><table><thead><tr><th>البند</th><th style="text-align:left">+ / −</th><th>المبلغ</th></tr></thead><tbody>';
  rows.forEach(r => {
    const gold = r[2] === '=';
    h += '<tr><td' + (gold ? ' style="color:var(--gold-2);font-weight:700"' : '') + '>' + r[0] + '</td>' +
      '<td style="text-align:left;color:' + (r[2] === '+' ? 'var(--pos)' : r[2] === '−' ? 'var(--neg)' : 'var(--gold-2)') + ';font-weight:700">' + (r[2] === '=' ? '' : r[2]) + '</td>' +
      '<td class="num"' + (gold ? ' style="color:var(--gold-2)"' : '') + '>' + fmt(r[1]) + '</td></tr>';
  });
  h += '</tbody></table><div class="hint" style="margin-top:10px">الأرقام من القيود المعتمدة بس</div></div>';
  if (can('dues')) h += '<button class="ghost" data-act="go" data-screen="dues">' + ic('clock', 16) + ' المستحقات والأقساط</button>';
  h += docButtons();
  return h;
}

/* ---------- dues ---------- */
function duesView() {
  if (!seeNumbers()) return noNumbers();
  const dl = duesList();
  const today = localISO();
  const total = dl.reduce((s, d) => s + d.st.remaining * (num(d.entry.rate) || 1), 0);
  const over = dl.reduce((s, d) => s + (d.st.overdueDays > 0 ? d.st.remaining * (num(d.entry.rate) || 1) : 0), 0);
  let h = '<div class="page-title"><h1>المستحقات</h1><span class="chip">أقساط واجبة</span></div>';
  h += '<div class="stats">' + statCard('in', 'down', 'إجمالي الباقي', fmt(total), fmt(dl.length) + ' عميل') +
    statCard('out', 'alert', 'متأخر', fmt(over), over ? 'محتاج متابعة' : 'مفيش متأخرات') + '</div>';
  if (!dl.length) { h += '<div class="card"><div class="empty">مفيش مستحقات دلوقتي<br>أقساط التقسيط هتظهر هنا</div></div>'; return h; }
  h += '<div class="card"><div class="card-h"><span>العملاء</span><span class="hint">التنبيه قبل الميعاد بـ٣ أيام</span></div>';
  dl.forEach(d => {
    const e = d.entry, st = d.st, rate = num(e.rate) || 1;
    const diff = st.next ? daysBetween(today, st.next.due) : null;
    let bdg = '<span class="bdg paid">منتظم</span>';
    if (st.overdueDays > 0) bdg = '<span class="bdg due">متأخر ' + fmt(st.overdueDays) + ' يوم</span>';
    else if (diff !== null && diff <= 3) bdg = '<span class="bdg soon">' + (diff === 0 ? 'مستحق النهاردة' : 'بعد ' + fmt(diff) + ' يوم') + '</span>';
    h += '<button class="srow" data-act="openStatement" data-id="' + e.partyId + '" style="background:none;border-bottom:1px solid rgba(255,255,255,.05)">' +
      '<div style="flex:1;min-width:0"><div class="rt">' + esc(partyName(e.partyId)) + '</div>' +
      '<div class="rd">' + esc(e.desc || 'تقسيط') + ' · ' + (st.next ? ('القسط الجاي ' + dfmt(st.next.due)) : 'مفيش أقساط') + '</div></div>' +
      '<div class="rs">' + bdg + '<div class="ra">' + fmt(st.remaining * rate) + '</div></div></button>';
  });
  h += '</div>';
  return h;
}

/* ---------- statement ---------- */
let STMT = { from: '', to: '', mode: 'year' };
function statementView(partyId) {
  const p = partyOf(partyId);
  if (!p) return '<div class="card"><div class="empty">الذمة مش موجودة</div></div>';
  const all = visibleEntries().filter(e => e.partyId === partyId).sort((a, b) => (a.date < b.date ? 1 : -1));
  let from = STMT.from, to = STMT.to;
  if (STMT.mode === 'year') { from = localISO().slice(0, 4) + '-01-01'; to = localISO().slice(0, 4) + '-12-31'; }
  if (STMT.mode === 'month') { from = localISO().slice(0, 7) + '-01'; to = localISO().slice(0, 7) + '-31'; }
  const list = all.filter(e => (!from || e.date >= from) && (!to || e.date <= to));
  const sum = list.reduce((s, e) => s + eEgp(e), 0);
  let h = '<div class="page-title"><h1>كشف حساب الذمة</h1><span class="chip">' + esc(p.kind === 'supplier' ? 'مورد' : p.kind === 'customer' ? 'عميل' : 'ذمة') + '</span></div>';
  h += '<div class="card"><div class="rowline"><div><div style="font-size:14px;font-weight:700">' + esc(p.name) + '</div>' +
    '<div class="hint" style="margin-top:2px">' + fmt(all.length) + ' قيد في ' + esc(DB.company) + '</div></div>' +
    '<div style="text-align:left">' + (seeNumbers() ? '<div style="font-size:16px;font-weight:700;color:var(--gold-2)">' + fmt(sum) + ' ج.م</div><div class="hint">إجمالي الفترة</div>' : '') + '</div></div></div>';
  h += '<div class="chips" style="margin:0 0 12px">' +
    '<button class="fchip' + (STMT.mode === 'month' ? ' on' : '') + '" data-act="stmtMode" data-mode="month">الشهر</button>' +
    '<button class="fchip' + (STMT.mode === 'year' ? ' on' : '') + '" data-act="stmtMode" data-mode="year">السنة</button>' +
    '<button class="fchip' + (STMT.mode === 'all' ? ' on' : '') + '" data-act="stmtMode" data-mode="all">الكل</button></div>';
  h += '<div class="card"><div class="card-h"><span>القيود</span><span class="hint">' + dfmt(from) + ' → ' + dfmt(to) + '</span></div>';
  if (!list.length) h += '<div class="empty">مفيش قيود في الفترة دي</div>';
  else {
    let lastM = '';
    list.forEach(e => {
      const m = (e.date || '').slice(0, 7);
      if (m !== lastM) {
        const sub = list.filter(x => (x.date || '').slice(0, 7) === m).reduce((s, x) => s + eEgp(x), 0);
        h += '<div class="grp"><span>' + mfmt(m) + '</span><span class="gc">' + fmt(sub) + '</span></div>';
        lastM = m;
      }
      const icon = e.kind === 'purchase' ? 'bag' : e.kind === 'sale' ? 'tag' : 'swap';
      h += '<button class="srow" data-act="openEntry" data-id="' + e.id + '" style="background:none">' +
        '<div style="flex:1;min-width:0"><div class="rt">' + esc(e.desc || '—') + '</div>' +
        '<div class="rd">' + dfmt(e.date) + ' · ' + (e.kind === 'purchase' ? 'مشتريات' : e.kind === 'sale' ? 'مبيعات' : 'تحويل') + (e.status === 'pending' ? ' · مراجعة' : '') + '</div></div>' +
        '<div class="rs">' + (e.photoId ? '<span class="ok">' + ic('check', 11) + '</span>' : '') +
        (seeNumbers() ? '<div class="ra">' + fmt(e.amount) + (e.currency !== 'EGP' ? ' ' + SYM[e.currency] : '') + '</div>' : '') + '</div></button>';
    });
  }
  h += '</div>';
  const insts = list.filter(e => e.kind === 'sale' && e.level === 'installment');
  if (insts.length) {
    h += '<div class="card"><div class="card-h"><span>الأقساط</span><span class="hint">التنبيه قبل الميعاد بـ٣ أيام</span></div>';
    insts.forEach(e => {
      const rate = num(e.rate) || 1;
      h += '<div class="grp"><span>' + esc(e.desc || 'تقسيط') + '</span><span class="gc">' + fmt(e.amount) + ' ' + SYM[e.currency] + '</span></div>';
      if (num(e.deposit) > 0) h += '<div class="srow"><div><div class="rt">مقدم مدفوع</div><div class="rd">' + dfmt(e.date) + '</div></div><div class="rs"><span class="bdg paid">مدفوع</span><div class="ra">' + fmt(e.deposit) + '</div></div></div>';
      (e.installments || []).forEach(i => {
        const paid = !!i.paidAt;
        const late = !paid && i.due < localISO();
        h += '<div class="srow tap" data-act="openInst" data-id="' + e.id + '" data-inst="' + i.id + '"><div style="flex:1"><div class="rt">قسط ' + dfmt(i.due) + '</div>' +
          '<div class="rd">' + (paid ? 'اتسدد ' + dfmt(String(i.paidAt).slice(0, 10)) + (i.paidBy ? ' · ' + esc(i.paidBy) : '') : (late ? 'متأخر ' + fmt(daysBetween(i.due, localISO())) + ' يوم' : 'لسه')) + '</div></div>' +
          '<div class="rs">' + (paid ? '<span class="bdg paid">مدفوع</span>' : '<span class="bdg ' + (late ? 'due' : 'soon') + '">مستحق</span>') +
          '<div class="ra">' + fmt(i.amount) + '</div><span class="tapchev">' + ic('chv', 16) + '</span>' +
          (!paid && canAdd() ? '<button class="fchip" data-act="payInst" data-id="' + e.id + '" data-inst="' + i.id + '">سداد</button>' : '') + '</div></div>';
      });
    });
    h += '</div>';
  }
  h += docButtons();
  return h;
}

/* ---------- settings ---------- */
function settingsView() {
  let h = '<div class="page-title"><h1>الإعدادات</h1><span class="chip">' + esc(isOwner() ? 'مالك' : 'مستخدم') + '</span></div>';
  h += '<div class="card"><div class="rowline"><div style="display:flex;align-items:center;gap:11px">' +
    '<div style="width:44px;height:44px;border-radius:14px;background:var(--goldbg);border:1px solid var(--line);display:flex;align-items:center;justify-content:center;color:var(--gold-2)">' + ic('user', 21) + '</div>' +
    '<div><div style="font-size:14px;font-weight:700">' + esc(USER.name) + '</div><div class="hint">' + esc(USER.username) + ' · ' + (isOwner() ? 'صلاحيات كاملة' : 'صلاحيات محدودة') + '</div></div></div></div></div>';
  h += '<div class="card">';
  if (isOwner()) {
    h += setRow('users', 'users', 'المستخدمين والصلاحيات', fmt(DB.users.length) + ' حساب');
    h += setRow('branches', 'branch', 'الفروع', fmt(DB.settings.branches.length) + ' فرع');
    h += setRow('activity', 'clock', 'سجل النشاط', fmt(DB.activity.length) + ' حركة');
  }
  h += setRow('rates', 'chart', 'أسعار العملات', 'للتحويل للجنيه');
  if (isOwner()) h += setRow('setOpening', 'safe', 'الرصيد الابتدائي للصندوق', egp(num(DB.settings.opening) || 0));
  h += setRow('gateBg', 'img', 'خلفية الدخول', 'صورة من جهازك أو الأصل');
  h += setRow('changePw', 'key', 'تغيير الـ PIN', '');
  if (isOwner()) h += setRow('backup', 'doc', 'نسخة احتياطية', 'تصدير / استرجاع');
  h += '</div>';
  h += '<button class="ghost danger" data-act="logout">' + ic('logout', 16) + ' خروج</button>';
  h += '<div class="hint" style="text-align:center;margin-top:14px">مؤسسة النجمة الذهبية · نسخة ١.٠</div>';
  return h;
}
function setRow(act, icon, label, val) {
  return '<button class="srow-btn" data-act="' + act + '"><div class="l"><div class="ic">' + ic(icon, 17) + '</div>' +
    '<div><div>' + label + '</div>' + (val ? '<div class="hint" style="margin-top:2px">' + val + '</div>' : '') + '</div></div>' +
    '<span class="ch">' + ic('chv', 17) + '</span></button>';
}

/* ---------- users ---------- */
function usersView() {
  if (!isOwner()) return '<div class="card"><div class="empty">الصفحة دي للمالك بس</div></div>';
  let h = '<div class="page-title"><h1>المستخدمين</h1><span class="chip">' + fmt(DB.users.length) + ' حساب</span></div>';
  h += '<div class="card">';
  DB.users.forEach(u => {
    const pm = perm(u);
    const screensOn = ALL_SCREENS.filter(s => pm.screens[s.key]).length;
    h += '<button class="srow" data-act="editUser" data-id="' + u.id + '" style="background:none">' +
      '<div style="flex:1;min-width:0"><div class="rt">' + esc(u.name) + (u.role === 'owner' ? ' <span class="bdg soon">مالك</span>' : '') + '</div>' +
      '<div class="rd">' + esc(u.username) + ' · ' + fmt(screensOn) + ' شاشة' + (pm.canAdd ? ' · بيضيف قيود' : ' · استعراض بس') + '</div></div>' +
      '<div class="rs"><span class="ch" style="color:var(--muted3)">' + ic('chv', 17) + '</span></div></button>';
  });
  h += '</div>';
  h += '<button class="save" data-act="addUser">' + ic('plus', 17) + ' إضافة مستخدم</button>';
  h += '<div class="hint" style="text-align:center;margin-top:10px">المالك صلاحياته كاملة ومش ممكن تتغير</div>';
  return h;
}
let PERMF = null;
function userFormView(id) {
  const u = DB.users.find(x => x.id === id);
  if (!u) return '<div class="card"><div class="empty">المستخدم مش موجود</div></div>';
  if (!isOwner()) return '<div class="card"><div class="empty">الصفحة دي للمالك بس</div></div>';
  if (!PERMF || PERMF.id !== id) PERMF = { id: id, perm: JSON.parse(JSON.stringify(perm(u))) };
  const pm = PERMF.perm;
  const owner = u.role === 'owner';
  let h = '<div class="page-title"><h1>' + esc(u.name) + '</h1><span class="chip">' + (owner ? 'مالك' : 'مستخدم') + '</span></div>';
  if (owner) { h += '<div class="card"><div class="empty">المالك صلاحياته كاملة دايمًا<br>مش ممكن تتقفل</div></div>'; return h; }
  const tg = (key, label, sub) => '<button class="srow-btn" data-act="togglePerm" data-key="' + key + '">' +
    '<div class="l"><div class="ic">' + ic(pm[key] ? 'check' : 'x', 16) + '</div><div><div>' + label + '</div><div class="hint" style="margin-top:2px">' + sub + '</div></div></div>' +
    '<span class="chip' + (pm[key] ? '' : ' grey') + '">' + (pm[key] ? 'مسموح' : 'مقفول') + '</span></button>';
  h += '<div class="card"><div class="card-h"><span>الصلاحيات</span></div>' +
    tg('seeNumbers', 'يشوف الأرقام', 'المبالغ والإجماليات') +
    tg('seeParties', 'يشوف الذمم', 'أسماء الموردين والعملاء') +
    tg('seeProfit', 'يشوف الأرباح', 'الصافي في التقرير') +
    tg('canAdd', 'يضيف قيود', 'يقدر يسجل مشتريات/مبيعات/تحويلات') +
    tg('canApprove', 'يوافق على قيد', 'يعتمد القيود اللي غيره سجلها') + '</div>';
  h += '<div class="card"><div class="card-h"><span>الشاشات المسموحة</span></div><div class="chips" style="margin:0">';
  ALL_SCREENS.forEach(s => {
    if (s.key === 'home') return;
    const on = !!pm.screens[s.key];
    h += '<button class="fchip' + (on ? ' on' : '') + '" data-act="toggleScreen" data-key="' + s.key + '">' + s.name + '</button>';
  });
  h += '</div><div class="hint" style="margin-top:10px">لو الأرقام مقفولة، الصندوق والتقرير والمستحقات بيتقفلوا لوحدهم</div></div>';
  h += '<div class="card"><div class="card-h"><span>الفروع المسموحة</span></div><div class="chips" style="margin:0">';
  DB.settings.branches.forEach(b => {
    const on = !pm.branches || !pm.branches.length || pm.branches.indexOf(b.id) >= 0;
    h += '<button class="fchip' + (on ? ' on' : '') + '" data-act="toggleBranch" data-key="' + b.id + '">' + esc(b.name) + '</button>';
  });
  h += '</div><div class="hint" style="margin-top:10px">مفيش اختيار = كل الفروع</div></div>';
  h += '<button class="save" data-act="savePerm">' + ic('check', 17) + ' حفظ الصلاحيات</button>';
  h += '<button class="ghost danger" style="margin-top:10px" data-act="delUser" data-id="' + u.id + '">' + ic('trash', 16) + ' حذف المستخدم</button>';
  return h;
}

/* ---------- activity ---------- */
function activityView() {
  if (!isOwner()) return '<div class="card"><div class="empty">سجل النشاط للمالك بس</div></div>';
  let h = '<div class="page-title"><h1>سجل النشاط</h1><span class="chip">' + fmt(DB.activity.length) + ' حركة</span></div>';
  if (!DB.activity.length) return h + '<div class="card"><div class="empty">لسه مفيش حركة</div></div>';
  h += '<div class="card">';
  DB.activity.slice(0, 200).forEach((a, idx) => {
    h += '<div class="srow tap" data-act="openActivity" data-i="' + idx + '"><div style="flex:1;min-width:0"><div class="rt">' + esc(a.action) + '</div>' +
      '<div class="rd">' + esc(a.detail || '') + '</div></div>' +
      '<div class="rs" style="flex-direction:column;align-items:flex-end;gap:2px"><span class="bdg paid">' + esc(a.userName) + '</span>' +
      '<span class="hint">' + tfmt(a.ts) + '</span></div><span class="tapchev">' + ic('chv', 16) + '</span></div>';
  });
  h += '</div>';
  return h;
}

/* ---------- branches ---------- */
function branchesView() {
  if (!isOwner()) return '<div class="card"><div class="empty">الصفحة دي للمالك بس</div></div>';
  let h = '<div class="page-title"><h1>الفروع</h1><span class="chip">' + fmt(DB.settings.branches.length) + '</span></div>';
  h += '<div class="card">';
  DB.settings.branches.forEach(b => {
    const n = DB.entries.filter(e => e.branchId === b.id).length;
    h += '<div class="srow"><div style="flex:1"><div class="rt">' + esc(b.name) + '</div><div class="rd">' + fmt(n) + ' قيد</div></div></div>';
  });
  h += '</div>';
  h += '<button class="save" data-act="addBranch">' + ic('plus', 17) + ' إضافة فرع</button>';
  return h;
}

/* ---------- entry actions ---------- */
function saveFail(msg) {
  const hint = $('#saveHint');
  if (hint) { hint.textContent = msg; hint.classList.add('err'); }
  toast(msg, true);
}
async function saveEntry() {
  const hint = $('#saveHint'); if (hint) { hint.classList.remove('err'); hint.textContent = ''; }
  if (!EF.date) return saveFail('اختار التاريخ');
  if (!(num(EF.amount) > 0)) return saveFail('اكتب المبلغ');
  if (!String(EF.desc || '').trim()) return saveFail('اكتب البيان');
  if (!EF.partyId) return saveFail('اختار الذمة أو اعمل ذمة جديدة');
  if (EF.currency !== 'EGP' && !(num(EF.rate) > 0)) return saveFail('اكتب سعر التحويل للجنيه');
  if (!PH.entry.length) return saveFail('صورة القيد إجبارية — ضيف صورة الأول');
  const isInst = EF.kind === 'sale' && EF.level === 'installment';
  if (isInst) {
    if (!(num(EF.months) >= 1)) return saveFail('اكتب عدد الشهور');
    if (!(num(EF.installment) > 0)) return saveFail('القسط الشهري لازم يكون أكبر من صفر');
    if (num(EF.deposit) >= num(EF.amount)) return saveFail('المقدم لازم يكون أقل من المبلغ');
  }
  for (let i = 0; i < PH.entry.length; i++) { if (PH.entry[i].blob) await putPhoto(PH.entry[i].id, PH.entry[i].blob); }
  const photoIds = PH.entry.map(p => p.id);
  const inst = [];
  if (isInst) {
    const m = Math.round(num(EF.months));
    const rest = num(EF.amount) - num(EF.deposit);
    const each = Math.round(num(EF.installment) * 100) / 100;
    let used = 0;
    for (let i = 1; i <= m; i++) {
      let v = each;
      if (i === m) v = Math.round((rest - used) * 100) / 100;
      used += v;
      inst.push({ id: uid('i'), due: addMonths(EF.date, i), amount: v, paidAt: null, paidBy: null });
    }
  }
  const e = {
    id: uid('e'), kind: EF.kind, date: EF.date, desc: String(EF.desc).trim(), amount: num(EF.amount),
    currency: EF.currency, rate: EF.currency === 'EGP' ? 1 : num(EF.rate), partyId: EF.partyId,
    branchId: EF.branchId, photoId: photoIds[0] || null, photoIds: photoIds, pay: EF.pay || 'cash', level: EF.kind === 'sale' ? EF.level : null,
    direction: EF.kind === 'transfer' ? EF.direction : null,
    deposit: isInst ? num(EF.deposit) : 0, months: isInst ? Math.round(num(EF.months)) : 0,
    installment: isInst ? num(EF.installment) : 0, installments: inst,
    status: canApprove() ? 'approved' : 'pending',
    createdAt: new Date().toISOString(), createdBy: USER.name
  };
  DB.entries.push(e);
  if (EF.currency !== 'EGP') DB.settings.rates[EF.currency] = num(EF.rate);
  saveDB();
  logAct('قيد ' + (EF.kind === 'purchase' ? 'مشتريات' : EF.kind === 'sale' ? 'مبيعات' : 'تحويل'),
    e.desc + ' — ' + money(e.amount, e.currency) + ' — ' + partyName(e.partyId) + (e.status === 'pending' ? ' (في انتظار الموافقة)' : ''));
  const kind = EF.kind;
  EF = newEF(kind);
  clearPhotoCtx('entry');
  toast(e.status === 'pending' ? 'اتسجل — مستني موافقة المسؤول' : 'تم حفظ القيد');
  render();
}
function entryRows(e) {
  const rows = [];
  rows.push(['التاريخ', dfmt(e.date)]);
  rows.push(['النوع', kindLabel(e.kind)]);
  rows.push(['الجهة / الذمة', partyName(e.partyId)]);
  rows.push(['المبلغ', money(e.amount, e.currency)]);
  if (e.currency !== 'EGP') rows.push(['بالجنيه', egp(eEgp(e)) + ' — سعر التحويل ' + fmt(e.rate)]);
  rows.push(['طريقة الدفع', payLabel(e.pay)]);
  rows.push(['البيان', e.desc || '—']);
  rows.push(['الفرع', branchName(e.branchId)]);
  if (e.kind === 'transfer') rows.push(['الاتجاه', e.direction === 'in' ? 'وارد' : 'صادر']);
  if (e.level) rows.push(['سعر البيع', e.level === 'retail' ? 'قطاعي' : e.level === 'wholesale' ? 'جملة' : 'تقسيط']);
  if (e.level === 'installment') rows.push(['مقدم / شهور / قسط', fmt(e.deposit) + ' · ' + fmt(e.months) + ' · ' + fmt(e.installment)]);
  rows.push(['سجّله', (e.createdBy || '—') + (e.createdAt ? ' — ' + tfmt(e.createdAt) : '')]);
  if (e.approvedBy) rows.push(['اعتمده', e.approvedBy + (e.approvedAt ? ' — ' + tfmt(e.approvedAt) : '')]);
  return rows;
}
function instRows(e, i) {
  const paid = !!i.paidAt, late = !paid && i.due < localISO();
  const rows = [];
  rows.push(['تاريخ الاستحقاق', dfmt(i.due)]);
  rows.push(['الحالة', paid ? 'مدفوع' : (late ? 'متأخر ' + fmt(daysBetween(i.due, localISO())) + ' يوم' : 'مستحق')]);
  rows.push(['المبلغ', money(i.amount, e.currency)]);
  if (e.currency !== 'EGP') rows.push(['بالجنيه', egp(num(i.amount) * (num(e.rate) || 1))]);
  rows.push(['العميل / الذمة', partyName(e.partyId)]);
  rows.push(['البيان', e.desc || '—']);
  rows.push(['الفرع', branchName(e.branchId)]);
  rows.push(['سجّله', (e.createdBy || '—') + (e.createdAt ? ' — ' + tfmt(e.createdAt) : '')]);
  if (paid) rows.push(['اتسدد في', dfmt(String(i.paidAt).slice(0, 10)) + (i.paidBy ? ' — ' + i.paidBy : '')]);
  return rows;
}
function detailRow(r) { return '<div class="drow"><span class="dk">' + esc(r[0]) + '</span><span class="dv">' + esc(r[1]) + '</span></div>'; }
function photoCards(pids) {
  if (!pids.length) return '<div class="card"><div class="empty">مفيش صور على العملية دي</div></div>';
  return '<div class="card"><div class="card-h"><span>الصور</span><span class="hint">' + fmt(pids.length) + ' صورة — دوس على الصورة تشوفها بالحجم الكامل</span></div><div class="pgrid">' +
    pids.map((id, i) => '<div class="pcell"><img class="pthumb" data-photo="' + id + '" data-act="viewPhoto" alt="صورة ' + (i + 1) + '"></div>').join('') + '</div></div>';
}
function missingCard(msg) {
  return '<div class="page-title"><h1>تفاصيل</h1></div><div class="card"><div class="empty">' + esc(msg) + '</div>' +
    '<button class="ghost" style="margin-top:12px" data-act="go" data-screen="home">رجوع للرئيسية</button></div>';
}
function entryDetailView(id) {
  const e = DB.entries.find(x => x.id === id);
  if (!e) return missingCard('القيد مش موجود — يمكن اتحذف');
  let h = '<div class="page-title"><h1>تفاصيل القيد</h1><span class="chip">' + kindLabel(e.kind) + '</span></div>';
  h += '<div class="card"><div class="card-h"><span>' + esc(e.desc || 'قيد') + '</span>' +
    (e.status === 'pending' ? '<span class="bdg soon">في انتظار الموافقة</span>' : '<span class="bdg paid">معتمد</span>') + '</div>';
  entryRows(e).forEach(r => { h += detailRow(r); });
  h += '</div>';
  h += photoCards(entryPhotoIds(e));
  h += docButtons();
  if (e.status === 'pending' && canApprove()) {
    h += '<div class="grid2" style="margin-bottom:10px"><button class="ghost" data-act="rejectEntry" data-id="' + e.id + '">رفض</button>' +
      '<button class="save" style="margin:0" data-act="approveEntry" data-id="' + e.id + '">موافقة</button></div>';
  }
  if (e.level === 'installment' && (e.installments || []).length) {
    h += '<div class="card"><div class="card-h"><span>أقساط القيد</span><span class="hint">دوس على أي قسط تفتح تفاصيله</span></div>';
    e.installments.forEach(i => {
      const paid = !!i.paidAt, late = !paid && i.due < localISO();
      h += '<div class="srow tap" data-act="openInst" data-id="' + e.id + '" data-inst="' + i.id + '">' +
        '<div style="flex:1"><div class="rt">قسط ' + dfmt(i.due) + '</div><div class="rd">' + (paid ? 'اتسدد ' + dfmt(String(i.paidAt).slice(0, 10)) : (late ? 'متأخر ' + fmt(daysBetween(i.due, localISO())) + ' يوم' : 'لسه مستحق')) + '</div></div>' +
        '<div class="rs"><span class="bdg ' + (paid ? 'paid' : late ? 'due' : 'soon') + '">' + (paid ? 'مدفوع' : 'مستحق') + '</span><div class="ra">' + fmt(i.amount) + '</div><span class="tapchev">' + ic('chv', 16) + '</span></div></div>';
    });
    h += '</div>';
  }
  if (canApprove()) h += '<button class="ghost danger" data-act="delEntry" data-id="' + e.id + '">' + ic('trash', 16) + ' حذف القيد</button>';
  h += '<button class="ghost" style="margin-top:10px" data-act="backFromDetail">رجوع</button>';
  return h;
}
function instDetailView(combo) {
  const parts = String(combo || '').split('|');
  const e = DB.entries.find(x => x.id === parts[0]);
  const i = e ? (e.installments || []).find(x => x.id === parts[1]) : null;
  if (!e || !i) return missingCard('القسط مش موجود — يمكن القيد اتحذف');
  const paid = !!i.paidAt;
  let h = '<div class="page-title"><h1>تفاصيل القسط</h1><span class="chip">' + (paid ? 'مدفوع' : 'مستحق') + '</span></div>';
  h += '<div class="card"><div class="card-h"><span>قسط ' + dfmt(i.due) + '</span><span class="hint">' + esc(partyName(e.partyId)) + '</span></div>';
  instRows(e, i).forEach(r => { h += detailRow(r); });
  h += '</div>';
  h += photoCards(entryPhotoIds(e));
  h += docButtons();
  if (!paid && canAdd()) h += '<button class="save" data-act="payInst" data-id="' + e.id + '" data-inst="' + i.id + '">تسجيل سداد القسط</button>';
  h += '<button class="ghost" style="margin-top:10px" data-act="backFromDetail">رجوع</button>';
  return h;
}

/* ---------- sheets ---------- */
function newPartySheet() {
  const kind = EF.kind, meta = KIND_META[kind];
  const label = kind === 'purchase' ? 'اسم المورد / الجهة' : kind === 'sale' ? 'اسم العميل' : 'اسم الذمة';
  openSheet('<h3>ذمة جديدة</h3><div class="sh-sub">' + label + ' — هتتضاف وتتختار على طول</div>' +
    '<div class="field"><label>' + label + '</label><input class="inp" id="npName" type="text" placeholder="اكتب الاسم"></div>' +
    '<button class="save" data-act="createParty">حفظ الذمة</button>' +
    '<button class="ghost" style="margin-top:10px" data-act="closeSheet">إلغاء</button>');
  setTimeout(() => { const el = $('#npName'); if (el) el.focus(); }, 120);
}
async function setOpeningSheet() {
  const t = boxTotals();
  clearPhotoCtx('cash');
  const ids = DB.settings.openingPhotoIds || [];
  for (let i = 0; i < ids.length; i++) {
    const u = await photoURL(ids[i]);
    if (u) PH.cash.push({ id: ids[i], url: u });
  }
  openSheet('<h3>الرصيد الحالي في الصندوق</h3><div class="sh-sub">اكتب النقدية اللي موجودة في الصندوق دلوقتي. النظام بيحسبه رصيد ابتدائي ويضيف عليه الحركات الجديدة.</div>' +
    '<div class="field"><label>الرصيد (ج.م)</label><input class="inp money" id="obVal" type="text" inputmode="decimal" value="' + (num(DB.settings.opening) || '') + '" placeholder="0"></div>' +
    '<div class="hint" style="margin:8px 0 14px">الحركات المسجلة: وارد ' + fmt(t.inflow) + ' · منصرف ' + fmt(t.outflow) + '</div>' +
    photoAreaHtml('cash', 'صورة ورقة الجرد (اختياري)', false) +
    '<button class="save" data-act="saveOpening">حفظ الرصيد</button>' +
    '<button class="ghost" style="margin-top:10px" data-act="closeSheet">إلغاء</button>');
  bindPhotoArea('cash');
}
function changePwSheet() {
  openSheet('<h3>تغيير الباسورد</h3><div class="sh-sub">لحساب ' + esc(USER.username) + '</div>' +
    '<div class="field"><label>الـ PIN الحالي</label><input class="inp" id="cpOld" type="password" inputmode="numeric" maxlength="4"></div>' +
    '<div class="field"><label>الـ PIN الجديد</label><input class="inp" id="cpNew" type="password" inputmode="numeric" maxlength="4"></div>' +
    '<div class="field"><label>تأكيد الـ PIN</label><input class="inp" id="cpNew2" type="password" inputmode="numeric" maxlength="4"></div>' +
    '<div class="save-hint" id="cpErr"></div>' +
    '<button class="save" data-act="savePw">حفظ</button>' +
    '<button class="ghost" style="margin-top:10px" data-act="closeSheet">إلغاء</button>');
}
function ratesSheet() {
  let h = '<h3>أسعار العملات</h3><div class="sh-sub">سعر الوحدة الواحدة بالجنيه المصري — بيتحفظ ويستخدم تلقائي في القيود الجديدة</div>';
  ['USD', 'EUR', 'SAR', 'DINAR'].forEach(c => {
    h += '<div class="field"><label>' + CUR_NAMES[c] + ' (' + SYM[c] + ')</label><input class="inp" id="rt_' + c + '" type="text" inputmode="decimal" value="' + (DB.settings.rates[c] || '') + '"></div>';
  });
  h += '<button class="save" data-act="saveRates">حفظ الأسعار</button><button class="ghost" style="margin-top:10px" data-act="closeSheet">إلغاء</button>';
  openSheet(h);
}
function backupSheet() {
  openSheet('<h3>نسخة احتياطية</h3><div class="sh-sub">ملف واحد فيه كل حاجة: القيود والذمم والصندوق وعدّاد السوق والصور.</div>' +
    '<button class="save" data-act="bkDownload">' + ic('down', 17) + ' تنزيل نسخة كاملة</button>' +
    '<button class="ghost" style="margin-top:10px" data-act="bkShare">' + ic('share', 16) + ' مشاركة النسخة (واتساب / الملفات)</button>' +
    '<div class="sh-sub" style="margin-top:18px">استرجاع من ملف</div>' +
    '<button class="ghost" data-act="bkImportPick">' + ic('up', 16) + ' اختيار ملف النسخة</button>' +
    '<input type="file" id="bkFile" accept="application/json,.json" style="display:none">' +
    '<div class="save-hint" id="bkMsg"></div>' +
    '<button class="ghost" style="margin-top:16px" data-act="closeSheet">إغلاق</button>');
  var el = document.getElementById('bkFile');
  if (el) el.addEventListener('change', onBackupPicked);
}
function blobToDataURL(b) {
  return new Promise(function (res) {
    var r = new FileReader();
    r.onload = function () { res(r.result); };
    r.onerror = function () { res(null); };
    r.readAsDataURL(b);
  });
}
function allPhotoPairs() {
  return openPhotos().then(function (db) {
    return new Promise(function (res) {
      var tx = db.transaction('p', 'readonly'), st = tx.objectStore('p');
      var ks = st.getAllKeys(), vs = st.getAll();
      tx.oncomplete = function () {
        var out = [];
        (ks.result || []).forEach(function (k, i) { out.push([k, (vs.result || [])[i]]); });
        res(out);
      };
      tx.onerror = function () { res([]); };
    });
  }).catch(function () { return []; });
}
async function buildBackup() {
  var photos = {};
  var pairs = await allPhotoPairs();
  for (var i = 0; i < pairs.length; i++) {
    var k = pairs[i][0], v = pairs[i][1];
    if (v) { var u = await blobToDataURL(v); if (u) photos[k] = u; }
  }
  return { app: 'najma-accounting', kind: 'full-backup', v: 1, at: new Date().toISOString(), db: DB, photos: photos };
}
function backupName() {
  var d = new Date(), p = function (n) { return String(n).length < 2 ? '0' + n : '' + n; };
  return 'najma-backup-' + d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + '-' + p(d.getHours()) + p(d.getMinutes()) + '.json';
}
async function bkDownload() {
  var msg = $('#bkMsg');
  if (msg) { msg.textContent = 'بيتم تجهيز النسخة…'; msg.classList.remove('err'); }
  try {
    var b = await buildBackup();
    var blob = new Blob([JSON.stringify(b)], { type: 'application/json' });
    downloadBlob(blob, backupName());
    logAct('نسخة احتياطية', 'تنزيل — ' + DB.entries.length + ' قيد');
    closeSheet();
    toast('النسخة اتنزلت — ' + DB.entries.length + ' قيد و' + Object.keys(b.photos).length + ' صورة');
  } catch (e) {
    if (msg) { msg.textContent = 'حصلت مشكلة في تجهيز النسخة'; msg.classList.add('err'); }
  }
}
async function bkShare() {
  try {
    var b = await buildBackup();
    var file = new File([JSON.stringify(b)], backupName(), { type: 'application/json' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file], title: 'نسخة احتياطية — حسابات النجمة' });
      closeSheet(); toast('اتفتحت قائمة المشاركة');
    } else {
      downloadBlob(file, backupName());
      closeSheet(); toast('المشاركة مش متاحة هنا — النسخة اتنزلت على الجهاز');
    }
  } catch (e) { }
}
async function onBackupPicked(ev) {
  setPicker(false);
  var f = ev.target.files && ev.target.files[0];
  if (!f) return;
  var msg = $('#bkMsg'), txt = '';
  try {
    txt = f.text ? await f.text() : await new Promise(function (res) {
      var r = new FileReader(); r.onload = function () { res(r.result); }; r.onerror = function () { res(''); }; r.readAsText(f);
    });
  } catch (e) { txt = ''; }
  var o = null;
  try { o = JSON.parse(txt); } catch (e) { o = null; }
  if (!o || !o.db || !Array.isArray(o.db.users) || !Array.isArray(o.db.entries)) {
    if (msg) { msg.textContent = 'الملف ده مش نسخة صحيحة'; msg.classList.add('err'); }
    ev.target.value = '';
    return;
  }
  if (!confirm('استرجاع النسخة هيمسح البيانات الحالية ويحط مكانها اللي في الملف. متأكد؟')) { ev.target.value = ''; return; }
  localStorage.setItem(DBKEY, JSON.stringify(o.db));
  try {
    var db = await openPhotos();
    await new Promise(function (res) { var tx = db.transaction('p', 'readwrite'); tx.objectStore('p').clear(); tx.oncomplete = res; tx.onerror = res; });
    var ks = Object.keys(o.photos || {});
    for (var i = 0; i < ks.length; i++) {
      try { var r = await fetch(o.photos[ks[i]]); var bl = await r.blob(); await putPhoto(ks[i], bl); } catch (e) { }
    }
  } catch (e) { }
  location.reload();
}
function gateBgSheet() {
  openSheet('<h3>خلفية الدخول</h3><div class="sh-sub">صوّر صورة دلوقتي، أو اختار صورة من الاستديو، أو رجّع الأصلية</div>' +
    '<div class="grid2" style="gap:8px"><button class="ghost" data-act="gateCam">' + ic('cam', 16) + ' صوّر</button>' +
    '<button class="ghost" data-act="pickGatePhoto">' + ic('img', 16) + ' من الاستديو</button></div>' +
    '<button class="ghost" style="margin-top:8px" data-act="resetGatePhoto">رجوع للأصل</button>' +
    '<input type="file" id="gateInput" accept="image/*" style="display:none">' +
    '<input type="file" id="gateCamInput" accept="image/*" capture="environment" style="display:none">' +
    '<button class="ghost" style="margin-top:14px" data-act="closeSheet">إغلاق</button>');
  var el = document.getElementById('gateInput');
  if (el) el.addEventListener('change', onGatePhotoPicked);
  var el2 = document.getElementById('gateCamInput');
  if (el2) el2.addEventListener('change', onGatePhotoPicked);
}
async function onGatePhotoPicked(ev) {
  setPicker(false);
  var f = ev.target.files && ev.target.files[0];
  if (!f) return;
  var blob = await compressImage(f);
  await putPhoto('gate-bg', blob);
  var url = URL.createObjectURL(blob);
  document.documentElement.style.setProperty('--gate-photo', 'url(' + url + ')');
  closeSheet(); toast('اتغيرت خلفية الدخول'); render();
}
async function applyGateBg() {
  var b = await getPhoto('gate-bg');
  if (b) document.documentElement.style.setProperty('--gate-photo', 'url(' + URL.createObjectURL(b) + ')');
}
function addUserSheet() {
  openSheet('<h3>إضافة مستخدم</h3><div class="sh-sub">بعد الإضافة تظبط له الصلاحيات من الشاشة اللي بعدها</div>' +
    '<div class="field"><label>الاسم</label><input class="inp" id="nuName" type="text" placeholder="مثال: محمود"></div>' +
    '<div class="field"><label>اسم الدخول</label><input class="inp" id="nuUser" type="text" placeholder="مثال: mahmoud" autocapitalize="none"></div>' +
    '<div class="field"><label>PIN (٤ أرقام)</label><input class="inp" id="nuPass" type="password" inputmode="numeric" maxlength="4" placeholder="••••"></div>' +
    '<div class="save-hint" id="nuErr"></div>' +
    '<button class="save" data-act="createUserBtn">إضافة</button>' +
    '<button class="ghost" style="margin-top:10px" data-act="closeSheet">إلغاء</button>');
}
function addBranchSheet() {
  openSheet('<h3>إضافة فرع</h3><div class="sh-sub">الفرع بيحدد القيود اللي المستخدم يشوفها</div>' +
    '<div class="field"><label>اسم الفرع</label><input class="inp" id="brName" type="text" placeholder="مثال: فرع مدينة نصر"></div>' +
    '<button class="save" data-act="createBranch">إضافة</button>' +
    '<button class="ghost" style="margin-top:10px" data-act="closeSheet">إلغاء</button>');
}
function payInstSheet(entryId, instId) {
  const e = DB.entries.find(x => x.id === entryId); if (!e) return;
  const i = (e.installments || []).find(x => x.id === instId); if (!i) return;
  openSheet('<h3>تسجيل سداد قسط</h3><div class="sh-sub">' + esc(partyName(e.partyId)) + ' — قسط ' + dfmt(i.due) + ' بمبلغ ' + money(i.amount, e.currency) + '</div>' +
    '<div class="field"><label>تاريخ السداد</label><input class="inp" type="date" id="payDate" value="' + localISO() + '"></div>' +
    '<button class="save" data-act="confirmPay" data-id="' + entryId + '" data-inst="' + instId + '">تأكيد السداد</button>' +
    '<button class="ghost" style="margin-top:10px" data-act="closeSheet">إلغاء</button>');
}
function pendingSheet() {
  const list = pendingEntries();
  let h = '<h3>قيود في انتظار الموافقة</h3><div class="sh-sub">' + fmt(list.length) + ' قيد</div>';
  if (!list.length) h += '<div class="empty">مفيش قيود معلقة</div>';
  list.forEach(e => {
    h += '<div class="card" style="margin-bottom:10px"><div class="rt" style="font-size:12.5px;font-weight:700">' + esc(e.desc || '—') + '</div>' +
      '<div class="rd" style="font-size:10.5px;color:var(--muted2);margin-top:2px">' + dfmt(e.date) + ' · ' + esc(partyName(e.partyId)) + ' · ' + money(e.amount, e.currency) + ' · ' + esc(e.createdBy || '') + '</div>' +
      '<div class="grid2" style="margin-top:10px"><button class="fchip" data-act="rejectEntry" data-id="' + e.id + '">رفض</button>' +
      '<button class="fchip" style="background:var(--sellbg);color:var(--pos);border-color:rgba(62,213,152,.35)" data-act="approveEntry" data-id="' + e.id + '">موافقة</button></div></div>';
  });
  h += '<button class="ghost" data-act="closeSheet">إغلاق</button>';
  openSheet(h);
}

/* ---------- actions ---------- */
const ACT = {
  go: el => { const s = el.getAttribute('data-screen'); EF = null; PERMF = null; go(s); },
  docPrint: () => printDoc(),
  docPdf: () => docPdf(),
  docShare: () => docShare(),
  toggleTheme: () => { applyTheme(currentTheme() === 'light' ? 'dark' : 'light'); render(); },
  refreshKwd: async () => {
    toast('بيتم تحديث سعر الدينار…');
    const done = await refreshKwd(true);
    toast(done ? 'اتحدّث السعر' : 'المصدر مش متاح — السعر القديم بتاريخه زي ما هو', !done);
    render();
  },
  priceCell: el => priceSheet(el.getAttribute('data-crop'), el.getAttribute('data-market')),
  savePrice: async () => {
    const v = num($('#prVal').value), d = $('#prDate').value || localISO();
    if (!(v > 0)) { toast('اكتب السعر', true); return; }
    const ids = [];
    for (let i = 0; i < PH.market.length; i++) { if (PH.market[i].blob) await putPhoto(PH.market[i].id, PH.market[i].blob); ids.push(PH.market[i].id); }
    DB.market.prices.push({ id: uid('pr'), crop: PRICEF.crop, market: PRICEF.market, price: v, date: d, photoIds: ids, updatedAt: new Date().toISOString(), updatedBy: USER.name });
    saveDB();
    logAct('سعر سوق', cropName(PRICEF.crop) + ' — ' + mktName(PRICEF.market) + ' — ' + fmt(v) + ' (' + dfmt(d) + ')');
    clearPhotoCtx('market');
    closeSheet(); toast('اتسجل السعر'); render();
  },
  openCrop: el => go('crop', { id: el.getAttribute('data-crop') }),
  addShipment: () => shipmentSheet(CUR.params.id),
  saveShipment: () => {
    const v = { id: uid('sh'), crop: SHIPF.crop, date: $('#shDate').value || localISO(), tons: num($('#shTons').value), buy: num($('#shBuy').value), sell: num($('#shSell').value), note: ($('#shNote').value || '').trim() };
    if (!(v.tons > 0)) { toast('اكتب عدد الأطنان', true); return; }
    if (!(v.buy > 0) || !(v.sell > 0)) { toast('اكتب سعر الشراء والبيع للطن', true); return; }
    DB.market.shipments.push(v); saveDB();
    logAct('إرسالية', cropName(v.crop) + ' — ' + fmt(v.tons) + ' طن — مكسب الطن ' + fmt(v.sell - v.buy));
    closeSheet(); toast('اتسجلت الإرسالية'); render();
  },
  pickUser: function (el) {
    var id = el.getAttribute('data-id');
    var u = DB.users.find(function (x) { return x.id === id; });
    AUTH = { step: (u && u.pinHash) ? 'pin' : 'setpin', userId: id, digits: '', err: '' };
    render();
  },
  pinDigit: function (el) {
    if (AUTH.digits.length >= 4) return;
    AUTH.digits += el.getAttribute('data-d');
    AUTH.err = '';
    render();
    if (AUTH.digits.length === 4) setTimeout(submitPin, 150);
  },
  pinDel: function () { AUTH.digits = AUTH.digits.slice(0, -1); AUTH.err = ''; render(); },
  pinBack: function () { AUTH = { step: 'gate', userId: null, digits: '', err: '' }; render(); },
  backGate: function () { AUTH = { step: 'gate', userId: null, digits: '', err: '' }; render(); },
  doSetup: async function () {
    var name = ($('#stName').value || '').trim() || 'محمد صلاح';
    var un = ($('#stUser').value || '').trim() || 'mohammedsalah';
    var p1 = $('#stPin').value, p2 = $('#stPin2').value;
    var err = $('#authErr');
    if (!/^\d{4}$/.test(p1)) { err.textContent = 'الـ PIN لازم ٤ أرقام'; err.classList.add('err'); return; }
    if (p1 !== p2) { err.textContent = 'الرقمين مش زي بعض'; err.classList.add('err'); return; }
    var u = await createUser(un, name, 'owner', p1, fullPerm());
    setSession(u);
    logAct('إنشاء حساب المالك', 'أول تشغيل للنظام');
    toast('تم إنشاء الحساب');
    AUTH = { step: 'gate', userId: null, digits: '', err: '' };
    go('home', {}, true); render();
  },
  saveNewPin: async function () {
    var u = DB.users.find(function (x) { return x.id === AUTH.userId; });
    if (!u) return;
    var p1 = $('#npPin').value, p2 = $('#npPin2').value;
    var err = $('#authErr');
    if (!/^\d{4}$/.test(p1)) { err.textContent = 'الـ PIN لازم ٤ أرقام'; err.classList.add('err'); return; }
    if (p1 !== p2) { err.textContent = 'الرقمين مش زي بعض'; err.classList.add('err'); return; }
    await setPinFor(u, p1);
    setSession(u);
    logAct('تحديد PIN', u.name);
    AUTH = { step: 'gate', userId: null, digits: '', err: '' };
    go('home', {}, true); render();
  },
  gateBg: function () { gateBgSheet(); },
  pickGatePhoto: function () { setPicker(true); var el = document.getElementById('gateInput'); if (el) el.click(); },
  gateCam: function () { setPicker(true); var el = document.getElementById('gateCamInput'); if (el) el.click(); },
  lockDigit: el => { lockType(el.getAttribute('data-d')); },
  lockBack: () => { LOCK.digits = LOCK.digits.slice(0, -1); LOCK.err = ''; paintLock(); },
  lockDel: () => { LOCK.digits = ''; LOCK.err = ''; paintLock(); },
  resetGatePhoto: async function () { await delPhoto('gate-bg'); document.documentElement.style.removeProperty('--gate-photo'); closeSheet(); toast('رجعت الصورة الأصلية'); render(); },
  closeSheet: () => closeSheet(),
  logout: () => { if (confirm('تسجيل الخروج؟')) logout(); },
  setDir: el => { EF.direction = el.getAttribute('data-dir'); refreshForm(); },
  setLevel: el => { EF.level = el.getAttribute('data-level'); EF.instTouched = false; refreshForm(); },
  pickPhoto: () => { const i = $('#photoInput'); if (i) i.click(); },
  photoCam: el => { setPicker(true); const i = document.getElementById('phCam_' + el.getAttribute('data-ctx')); if (i) i.click(); },
  photoLib: el => { setPicker(true); const i = document.getElementById('phLib_' + el.getAttribute('data-ctx')); if (i) i.click(); },
  delPhoto: el => {
    const ctx = el.getAttribute('data-ctx'), i = parseInt(el.getAttribute('data-i'), 10);
    const items = PH[ctx] || [];
    if (isNaN(i) || !items[i]) return;
    if (items[i].url) URL.revokeObjectURL(items[i].url);
    items.splice(i, 1);
    refreshPhotoArea(ctx);
  },
  viewPhoto: el => {
    const src = el.getAttribute('data-src') || el.getAttribute('src');
    if (src && src.indexOf('blob:') === 0) { showPhotoFull(src); return; }
    const id = el.getAttribute('data-photo');
    if (id) photoURL(id).then(u => showPhotoFull(u));
    else showPhotoFull(src);
  },
  saveEntry: () => saveEntry(),
  newParty: () => newPartySheet(),
  createParty: () => {
    const v = $('#npName').value.trim();
    if (!v) { toast('اكتب الاسم', true); return; }
    const p = { id: uid('p'), name: v, kind: KIND_META[EF.kind].party, createdAt: new Date().toISOString(), createdBy: USER.name };
    DB.parties.push(p); saveDB(); logAct('ذمة جديدة', v);
    EF.partyId = p.id; closeSheet(); refreshForm(); toast('اتضافت الذمة');
  },
  openEntry: el => go('entry', { id: el.getAttribute('data-id') }),
  openInst: el => go('inst', { id: el.getAttribute('data-id') + '|' + el.getAttribute('data-inst') }),
  backFromDetail: () => {
    if (history.length > 1) history.back();
    else go('home');
  },
  openActivity: el => {
    const a = DB.activity[parseInt(el.getAttribute('data-i'), 10)];
    if (!a) return;
    openSheet('<h3>' + esc(a.action) + '</h3><div class="sh-sub">' + esc(a.userName) + ' · ' + tfmt(a.ts) + '</div>' +
      '<div class="card"><div class="rowline"><span class="hint">التفاصيل</span><b style="text-align:left;max-width:65%">' + esc(a.detail || '—') + '</b></div>' +
      '<div class="rowline"><span class="hint">الوقت</span><b>' + tfmt(a.ts) + '</b></div></div>' +
      '<button class="ghost" data-act="closeSheet">إغلاق</button>');
  },
  openPrice: el => {
    const p = (DB.market.prices || []).filter(x => x.id === el.getAttribute('data-id'))[0];
    if (!p) return;
    openSheet('<h3>سعر ' + cropName(p.crop) + ' — ' + mktName(p.market) + '</h3><div class="sh-sub">' + dfmt(p.date) + '</div>' +
      '<div class="card"><div class="rowline"><span class="hint">السعر</span><b style="color:var(--gold-2)">' + fmt(p.price) + ' ج.م/كجم</b></div>' +
      '<div class="rowline"><span class="hint">المحصول</span><b>' + cropName(p.crop) + '</b></div>' +
      '<div class="rowline"><span class="hint">السوق</span><b>' + mktName(p.market) + '</b></div>' +
      '<div class="rowline"><span class="hint">تاريخ النشرة</span><b>' + dfmt(p.date) + '</b></div>' +
      '<div class="rowline"><span class="hint">سجّله</span><b>' + esc(p.updatedBy || '—') + (p.updatedAt ? ' — ' + tfmt(p.updatedAt) : '') + '</b></div></div>' +
      ((p.photoIds && p.photoIds.length) ? '<div class="pgrid">' + p.photoIds.map((id, i) => '<div class="pcell"><img class="pthumb" data-photo="' + id + '" data-act="viewPhoto" alt="نشرة ' + (i + 1) + '"></div>').join('') + '</div>' : '') +
      '<button class="ghost" data-act="closeSheet">إغلاق</button>');
    loadPhotosInto('[data-photo]');
  },
  approveEntry: el => {
    const e = DB.entries.find(x => x.id === el.getAttribute('data-id'));
    if (!e) return;
    e.status = 'approved'; e.approvedBy = USER.name; e.approvedAt = new Date().toISOString(); saveDB();
    logAct('اعتماد قيد', (e.desc || '') + ' — ' + money(e.amount, e.currency));
    closeSheet(); toast('تم اعتماد القيد'); render();
  },
  rejectEntry: el => {
    const id = el.getAttribute('data-id');
    const i = DB.entries.findIndex(x => x.id === id);
    if (i < 0) return;
    const e = DB.entries[i];
    if (!confirm('رفض القيد وحذفه؟')) return;
    DB.entries.splice(i, 1); saveDB();
    logAct('رفض قيد', (e.desc || '') + ' — ' + money(e.amount, e.currency));
    closeSheet(); toast('تم رفض القيد'); render();
  },
  delEntry: el => {
    const id = el.getAttribute('data-id');
    const i = DB.entries.findIndex(x => x.id === id);
    if (i < 0) return;
    const e = DB.entries[i];
    if (!confirm('حذف القيد نهائي؟')) return;
    DB.entries.splice(i, 1); saveDB();
    entryPhotoIds(e).forEach(function (pid) { delPhoto(pid); });
    logAct('حذف قيد', (e.desc || '') + ' — ' + money(e.amount, e.currency));
    closeSheet(); toast('تم الحذف'); render();
  },
  showPending: () => pendingSheet(),
  setOpening: () => setOpeningSheet(),
  saveOpening: async () => {
    const v = num($('#obVal').value);
    const ids = [];
    for (let i = 0; i < PH.cash.length; i++) { if (PH.cash[i].blob) await putPhoto(PH.cash[i].id, PH.cash[i].blob); ids.push(PH.cash[i].id); }
    DB.settings.opening = v; DB.settings.openingAt = new Date().toISOString(); DB.settings.openingPhotoIds = ids; saveDB();
    logAct('تحديد الرصيد الابتدائي', egp(v));
    clearPhotoCtx('cash');
    closeSheet(); toast('تم حفظ الرصيد'); render();
  },
  rptMonth: el => {
    const d = parseInt(el.getAttribute('data-d'), 10);
    const [y, m] = RPT.ym.split('-').map(Number);
    const dt = new Date(y, m - 1 + d, 1);
    RPT.ym = dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0');
    render();
  },
  stmtMode: el => { STMT.mode = el.getAttribute('data-mode'); render(); },
  openStatement: el => { EF = null; go('statement', { id: el.getAttribute('data-id') }); },
  payInst: el => payInstSheet(el.getAttribute('data-id'), el.getAttribute('data-inst')),
  confirmPay: el => {
    const e = DB.entries.find(x => x.id === el.getAttribute('data-id'));
    if (!e) return;
    const i = (e.installments || []).find(x => x.id === el.getAttribute('data-inst'));
    if (!i) return;
    const d = $('#payDate').value || localISO();
    i.paidAt = d + 'T12:00:00'; i.paidBy = USER.name; saveDB();
    logAct('سداد قسط', partyName(e.partyId) + ' — ' + money(i.amount, e.currency) + ' — ' + dfmt(d));
    closeSheet(); toast('تم تسجيل السداد'); render();
  },
  users: () => go('users'),
  branches: () => go('branches'),
  activity: () => go('activity'),
  rates: () => ratesSheet(),
  saveRates: () => {
    ['USD', 'EUR', 'SAR', 'DINAR'].forEach(c => { const v = num($('#rt_' + c).value); if (v > 0) DB.settings.rates[c] = v; });
    saveDB(); logAct('تعديل أسعار العملات', ''); closeSheet(); toast('تم حفظ الأسعار'); render();
  },
  changePw: () => changePwSheet(),
  savePw: async () => {
    const o = $('#cpOld').value, n = $('#cpNew').value, n2 = $('#cpNew2').value;
    const err = $('#cpErr');
    const ok = await verifyPin(USER, o);
    if (!ok) { err.textContent = 'الـ PIN الحالي غلط'; err.classList.add('err'); return; }
    if (!/^\d{4}$/.test(n)) { err.textContent = 'الـ PIN الجديد لازم ٤ أرقام'; err.classList.add('err'); return; }
    if (n !== n2) { err.textContent = 'التأكيد مش زي الباسورد'; err.classList.add('err'); return; }
    await setPinFor(USER, n);
    logAct('تغيير الـ PIN', USER.name);
    closeSheet(); toast('تم تغيير الـ PIN');
  },
  backup: () => backupSheet(),
  bkDownload: () => bkDownload(),
  bkShare: () => bkShare(),
  bkImportPick: () => { setPicker(true); const el = $('#bkFile'); if (el) el.click(); },
  addUser: () => addUserSheet(),
  createUserBtn: async () => {
    const name = $('#nuName').value.trim(), un = $('#nuUser').value.trim(), pw = $('#nuPass').value;
    const err = $('#nuErr');
    if (!name) { err.textContent = 'اكتب الاسم'; err.classList.add('err'); return; }
    if (un.length < 3) { err.textContent = 'اسم الدخول ٣ حروف على الأقل'; err.classList.add('err'); return; }
    if (DB.users.some(u => u.username.toLowerCase() === un.toLowerCase())) { err.textContent = 'اسم الدخول مستخدم بالفعل'; err.classList.add('err'); return; }
    if (!/^\d{4}$/.test(pw)) { err.textContent = 'الـ PIN لازم ٤ أرقام'; err.classList.add('err'); return; }
    const u = await createUser(un, name, 'staff', pw, defaultPerm());
    logAct('إضافة مستخدم', name + ' (' + un + ')');
    closeSheet(); toast('اتضاف المستخدم'); go('userform', { id: u.id });
  },
  editUser: el => { PERMF = null; go('userform', { id: el.getAttribute('data-id') }); },
  togglePerm: el => {
    const k = el.getAttribute('data-key');
    PERMF.perm[k] = !PERMF.perm[k];
    if (k === 'seeNumbers' && !PERMF.perm[k]) { PERMF.perm.screens.cashbox = false; PERMF.perm.screens.report = false; PERMF.perm.screens.dues = false; }
    render();
  },
  toggleScreen: el => {
    const k = el.getAttribute('data-key');
    PERMF.perm.screens[k] = !PERMF.perm.screens[k];
    render();
  },
  toggleBranch: el => {
    const k = el.getAttribute('data-key');
    let b = PERMF.perm.branches || [];
    if (!b.length) b = DB.settings.branches.map(x => x.id);
    if (b.indexOf(k) >= 0) b = b.filter(x => x !== k); else b = b.concat([k]);
    if (b.length === DB.settings.branches.length) b = [];
    PERMF.perm.branches = b;
    render();
  },
  savePerm: () => {
    const u = DB.users.find(x => x.id === PERMF.id);
    if (!u) return;
    u.perm = JSON.parse(JSON.stringify(PERMF.perm));
    saveDB(); logAct('تعديل صلاحيات', u.name);
    toast('تم حفظ الصلاحيات'); PERMF = null; go('users');
  },
  delUser: el => {
    const id = el.getAttribute('data-id');
    const u = DB.users.find(x => x.id === id);
    if (!u) return;
    if (u.role === 'owner') { toast('مالكش حد يشيل المالك', true); return; }
    if (!confirm('حذف المستخدم ' + u.name + '؟')) return;
    DB.users = DB.users.filter(x => x.id !== id); saveDB();
    logAct('حذف مستخدم', u.name);
    PERMF = null; toast('تم الحذف'); go('users');
  },
  addBranch: () => addBranchSheet(),
  createBranch: () => {
    const v = $('#brName').value.trim();
    if (!v) { toast('اكتب اسم الفرع', true); return; }
    DB.settings.branches.push({ id: uid('br'), name: v }); saveDB();
    logAct('إضافة فرع', v);
    closeSheet(); toast('اتضاف الفرع'); render();
  }
};

/* ---------- events ---------- */
document.addEventListener('click', ev => {
  const el = ev.target.closest('[data-act]');
  if (!el) return;
  const act = el.getAttribute('data-act');
  if (ACT[act]) { ev.preventDefault(); ACT[act](el, ev); }
});
document.addEventListener('keydown', ev => {
  if (ev.key !== 'Enter') return;
  if ($('#lgPass') && document.activeElement === $('#lgPass')) { ev.preventDefault(); ACT.doLogin(); }
  if ($('#pw2') && document.activeElement === $('#pw2')) { ev.preventDefault(); ACT.doSetup(); }
});

/* ---------- boot ---------- */
function boot() {
  loadDB();
  var th = 'dark';
  try { th = localStorage.getItem(THEME_KEY) || 'dark'; } catch (e) { }
  applyTheme(th);
  restoreSession();
  applyGateBg();
  CUR = readHash();
  render();
  bindLockWatchers();
  if (USER) lockApp();
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => { navigator.serviceWorker.register('./sw.js').catch(() => { }); });
  }
}


/* ---------- theme ---------- */
const THEME_KEY = 'najma.theme.v1';
function currentTheme() { return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark'; }
function applyTheme(t) {
  const v = t === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', v);
  try { localStorage.setItem(THEME_KEY, v); } catch (e) { }
}

/* ---------- KWD / EGP daily rate ---------- */
async function refreshKwd(force) {
  const k = DB.settings.kwd || {};
  const fresh = k.fetchedAt && (Date.now() - new Date(k.fetchedAt).getTime() < 20 * 3600 * 1000);
  if (!force && fresh) return true;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return false;
  try {
    const r = await fetch('https://open.er-api.com/v6/latest/KWD', { cache: 'no-store' });
    const j = await r.json();
    const v = j && j.rates && j.rates.EGP;
    if (v > 0) {
      let asOf = localISO();
      try { if (j.time_last_update_utc) asOf = localISO(new Date(j.time_last_update_utc)); } catch (e) { }
      DB.settings.kwd = { value: v, asOf: asOf, fetchedAt: new Date().toISOString(), source: 'open.er-api.com' };
      if (!DB.settings.rates.KWD) DB.settings.rates.KWD = v;
      saveDB();
      return true;
    }
  } catch (e) { }
  return false;
}

function kwdDate(k) {
  if (!k || !k.asOf) return '';
  const s = String(k.asOf);
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return dfmt(s);
  const d = new Date(s);
  return isNaN(d.getTime()) ? s : dfmt(localISO(d));
}

/* ---------- market counter ---------- */
const CROPS = [{ key: 'potato', name: 'بطاطس' }, { key: 'onion', name: 'بصل' }, { key: 'tomato', name: 'طماطم' }];
const MKTS = [{ key: 'obour', name: 'سوق العبور' }, { key: 'tawfiqiya', name: 'سوق التوفيقية' }];
const cropName = k => (CROPS.find(c => c.key === k) || {}).name || k;
const mktName = k => (MKTS.find(m => m.key === k) || {}).name || k;
function pricesFor(crop, market) {
  return (DB.market.prices || []).filter(p => p.crop === crop && p.market === market)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : (a.updatedAt < b.updatedAt ? 1 : -1)));
}
function latestPrice(crop, market) { const l = pricesFor(crop, market); return l.length ? l[0] : null; }
function shipmentsFor(crop) { return (DB.market.shipments || []).filter(s => s.crop === crop).sort((a, b) => (a.date < b.date ? 1 : -1)); }
function profitPerTon(list) {
  const withBoth = list.filter(s => num(s.buy) > 0 && num(s.sell) > 0);
  if (!withBoth.length) return null;
  return withBoth.reduce((t, s) => t + (num(s.sell) - num(s.buy)), 0) / withBoth.length;
}
function marketView() {
  let h = '<div class="page-title"><h1>عدّاد السوق</h1><span class="chip">أسعار السوق</span></div>';
  CROPS.forEach(c => {
    const ob = latestPrice(c.key, 'obour'), tw = latestPrice(c.key, 'tawfiqiya');
    h += '<div class="card"><div class="card-h"><span>' + c.name + '</span>' +
      '<button class="link" data-act="openCrop" data-crop="' + c.key + '">تقرير المحصول ›</button></div>';
    h += '<div class="mkt-grid">';
    MKTS.forEach(m => {
      const pr = m.key === 'obour' ? ob : tw;
      h += '<button class="mkt-cell' + (pr ? '' : ' pending') + '" data-act="priceCell" data-crop="' + c.key + '" data-market="' + m.key + '">' +
        '<div class="mk">' + m.name + '</div>' +
        '<div class="mv">' + (pr ? fmt(pr.price) : 'بيتأكد') + '</div>' +
        '<div class="md">' + (pr ? dfmt(pr.date) : 'مفيش سعر مسجل') + '</div></button>';
    });
    h += '</div>';
    if (ob && tw) {
      const diff = tw.price - ob.price;
      h += '<div class="rowline" style="margin-top:10px"><span class="hint">الفرق (التوفيقية − العبور)</span>' +
        '<b style="color:' + (diff >= 0 ? 'var(--pos)' : 'var(--neg)') + '">' + (diff >= 0 ? '+' : '−') + fmt(Math.abs(diff)) + ' ج.م</b></div>';
    } else {
      h += '<div class="hint" style="margin-top:10px">الفرق بيظهر لما سعر السوقين يتسجلوا</div>';
    }
    h += '</div>';
  });
  h += '<div class="hint" style="text-align:center;margin-top:8px">الأسعار بتتسجل من نشرة السوق بتاريخها — مفيش أرقام تقديرية</div>';
  return h;
}
let PRICEF = { crop: 'potato', market: 'obour' };
function priceSheet(crop, market) {
  PRICEF = { crop: crop, market: market };
  clearPhotoCtx('market');
  const last = latestPrice(crop, market);
  openSheet('<h3>سعر ' + cropName(crop) + ' — ' + mktName(market) + '</h3>' +
    '<div class="sh-sub">' + (last ? ('آخر سعر مسجل ' + fmt(last.price) + ' بتاريخ ' + dfmt(last.date)) : 'مفيش سعر مسجل للسوق ده') + '</div>' +
    '<div class="field"><label>السعر (ج.م / كجم)</label><input class="inp" id="prVal" type="text" inputmode="decimal" placeholder="0"></div>' +
    '<div class="field"><label>تاريخ النشرة</label><input class="inp" type="date" id="prDate" value="' + localISO() + '"></div>' +
    photoAreaHtml('market', 'صورة النشرة (اختياري)', false) +
    '<button class="save" data-act="savePrice">حفظ السعر</button>' +
    '<button class="ghost" style="margin-top:10px" data-act="closeSheet">إلغاء</button>');
  bindPhotoArea('market');
}
function cropView(crop) {
  const list = (DB.market.prices || []).filter(p => p.crop === crop).sort((a, b) => (a.date < b.date ? 1 : -1));
  const ships = shipmentsFor(crop);
  const ppt = profitPerTon(ships);
  const ob = latestPrice(crop, 'obour'), tw = latestPrice(crop, 'tawfiqiya');
  let h = '<div class="page-title"><h1>تقرير ' + cropName(crop) + '</h1><span class="chip">عدّاد السوق</span></div>';
  h += '<div class="stats">' +
    statCard('in', 'trend', 'العبور', ob ? fmt(ob.price) : 'بيتأكد', ob ? dfmt(ob.date) : 'مفيش سعر') +
    statCard('in', 'trend', 'التوفيقية', tw ? fmt(tw.price) : 'بيتأكد', tw ? dfmt(tw.date) : 'مفيش سعر') + '</div>';
  h += '<div class="card"><div class="card-h"><span>مكسب الطن</span><span class="hint">' + fmt(ships.length) + ' إرسالية</span></div>';
  h += '<div class="rowline"><span class="hint">متوسط مكسب الطن من الإرساليات</span><b style="font-size:18px;color:var(--gold-2)">' + (ppt === null ? 'مفيش إرساليات' : fmt(ppt) + ' ج.م') + '</b></div>';
  if (canAdd()) h += '<button class="ghost" style="margin-top:12px" data-act="addShipment">' + ic('plus', 15) + ' تسجيل إرسالية</button>';
  h += '</div>';
  if (ships.length) {
    h += '<div class="card"><div class="card-h"><span>الإرساليات</span><span class="hint">مكسب الطن</span></div>';
    ships.forEach(s => {
      const p = num(s.sell) - num(s.buy);
      h += '<div class="srow"><div style="flex:1;min-width:0"><div class="rt">' + dfmt(s.date) + ' · ' + fmt(s.tons) + ' طن</div>' +
        '<div class="rd">شراء ' + fmt(s.buy) + ' · بيع ' + fmt(s.sell) + (s.note ? ' · ' + esc(s.note) : '') + '</div></div>' +
        '<div class="rs"><span class="bdg ' + (p >= 0 ? 'paid' : 'due') + '">' + (p >= 0 ? '+' : '−') + fmt(Math.abs(p)) + '</span></div></div>';
    });
    h += '</div>';
  }
  h += '<div class="card"><div class="card-h"><span>أسعار الفترة</span><span class="hint">' + fmt(list.length) + ' سعر</span></div>';
  if (!list.length) h += '<div class="empty">مفيش أسعار مسجلة للمحصول ده لسه</div>';
  else {
    const max = Math.max.apply(null, list.map(p => num(p.price))) || 1;
    list.slice(0, 14).forEach(p => {
      h += '<div class="bar-row tap" data-act="openPrice" data-id="' + p.id + '"><div class="bar-top"><span>' + mktName(p.market) + ' · ' + dfmt(p.date) + '</span><span>' + fmt(p.price) + ' ' + ic('chv', 13) + '</span></div>' +
        '<div class="bar-bg"><div class="bar-fill" style="width:' + Math.max(3, Math.round(num(p.price) / max * 100)) + '%;background:linear-gradient(90deg,var(--tr),var(--gold-2))"></div></div>' +
        ((p.photoIds && p.photoIds.length) ? '<div class="pgrid" style="margin-top:8px">' + p.photoIds.map((id, i) => '<div class="pcell"><img class="pthumb" data-photo="' + id + '" data-act="viewPhoto" alt="نشرة ' + (i + 1) + '"></div>').join('') + '</div>' : '') +
        '</div>';
    });
  }
  h += '</div>';
  h += docButtons();
  return h;
}
let SHIPF = { crop: 'potato' };
function shipmentSheet(crop) {
  SHIPF = { crop: crop || CUR.params.id || 'potato' };
  openSheet('<h3>تسجيل إرسالية</h3><div class="sh-sub">' + cropName(SHIPF.crop) + ' — بتتحسب في مكسب الطن</div>' +
    '<div class="field"><label>التاريخ</label><input class="inp" type="date" id="shDate" value="' + localISO() + '"></div>' +
    '<div class="field"><label>عدد الأطنان</label><input class="inp" id="shTons" type="text" inputmode="decimal" placeholder="0"></div>' +
    '<div class="grid2"><div class="field"><label>سعر شراء الطن</label><input class="inp" id="shBuy" type="text" inputmode="decimal" placeholder="0"></div>' +
    '<div class="field"><label>سعر بيع الطن</label><input class="inp" id="shSell" type="text" inputmode="decimal" placeholder="0"></div></div>' +
    '<div class="field"><label>ملاحظة (اختياري)</label><input class="inp" id="shNote" type="text" placeholder="مثال: من العبور للتوفيقية"></div>' +
    '<button class="save" data-act="saveShipment">حفظ الإرسالية</button>' +
    '<button class="ghost" style="margin-top:10px" data-act="closeSheet">إلغاء</button>');
}

/* ---------- boot after all declarations ---------- */
boot();
refreshKwd(false).then(function (ok) { if (ok && CUR.name === 'home' && USER) render(); });

/* ---------- reports: print / pdf / share ---------- */
function docForScreen() {
  if (CUR.name === 'entry') {
    const e = DB.entries.find(x => x.id === CUR.params.id);
    if (!e) return null;
    return { title: 'قيد ' + kindLabel(e.kind), subtitle: (e.desc || '—') + ' · ' + dfmt(e.date), rows: entryRows(e), filename: 'قيد-' + kindLabel(e.kind) + '-' + e.date };
  }
  if (CUR.name === 'inst') {
    const parts = String(CUR.params.id || '').split('|');
    const e = DB.entries.find(x => x.id === parts[0]);
    const i = e ? (e.installments || []).find(x => x.id === parts[1]) : null;
    if (!e || !i) return null;
    return { title: 'قسط ' + dfmt(i.due), subtitle: partyName(e.partyId) + ' — ' + (e.desc || '—'), rows: instRows(e, i), filename: 'قسط-' + i.due };
  }
  if (CUR.name === 'report') {
    const ym = RPT.ym || localISO().slice(0, 7), t = monthTotals(ym);
    const rows = [['مبيعات', egp(t.sell)], ['مشتريات', egp(t.buy)], ['تحويلات وارد', egp(t.tin)], ['تحويلات صادر', egp(t.tout)]];
    if (seeProfit()) rows.push(['الصافي', egp(t.net), 'gold']);
    return { title: 'تقرير شهر ' + mfmt(ym), subtitle: 'عدد القيود: ' + fmt(t.count), rows: rows, filename: 'تقرير-' + ym };
  }
  if (CUR.name === 'statement') {
    const p = partyOf(CUR.params.id);
    if (!p) return null;
    const all = visibleEntries().filter(e => e.partyId === p.id).sort((a, b) => (a.date < b.date ? 1 : -1));
    const rows = all.map(e => [dfmt(e.date) + ' — ' + (e.desc || '—'), money(e.amount, e.currency)]);
    const total = all.reduce((s, e) => s + eEgp(e), 0);
    rows.push(['إجمالي الفترة', egp(total), 'gold']);
    return { title: 'كشف حساب — ' + p.name, subtitle: fmt(all.length) + ' قيد', rows: rows, filename: 'كشف-' + p.name };
  }
  if (CUR.name === 'crop') {
    const crop = CUR.params.id;
    const prices = (DB.market.prices || []).filter(x => x.crop === crop).sort((a, b) => (a.date < b.date ? 1 : -1));
    const ships = shipmentsFor(crop);
    const rows = prices.slice(0, 20).map(p => [dfmt(p.date) + ' — ' + mktName(p.market), fmt(p.price) + ' ج.م/كجم']);
    const ppt = profitPerTon(ships);
    if (ppt !== null) rows.push(['متوسط مكسب الطن', egp(ppt), 'gold']);
    return { title: 'تقرير ' + cropName(crop), subtitle: 'عدّاد السوق', rows: rows, filename: 'تقرير-' + cropName(crop) };
  }
  return null;
}
function docButtons() {
  return '<div class="card" style="padding:10px"><div class="docbtns">' +
    '<button class="ghost" data-act="docPrint">' + ic('doc', 16) + ' طباعة</button>' +
    '<button class="ghost" data-act="docPdf">' + ic('doc', 16) + ' تنزيل PDF</button>' +
    '<button class="ghost" data-act="docShare">' + ic('share', 16) + ' مشاركة واتساب</button>' +
    '</div></div>';
}
function docHTML(doc) {
  let h = '<div class="print-head"><img src="icons/icon-192.png" alt="">' +
    '<div class="print-org"><div class="print-company">' + esc(DB.company) + '</div>' +
    '<div class="print-title">' + esc(doc.title) + '</div></div>' +
    '<div class="print-date">' + dfmt(localISO()) + '</div></div>' +
    '<div class="print-sub">' + esc(doc.subtitle || '') + '</div>' +
    '<table class="print-table"><tbody>';
  doc.rows.forEach(r => {
    h += '<tr class="' + (r[2] === 'gold' ? 'gold' : '') + '"><td>' + esc(r[0]) + '</td><td>' + esc(r[1]) + '</td></tr>';
  });
  h += '</tbody></table><div class="print-foot">' + esc(DB.company) + ' · ' + dfmt(localISO()) + '</div></div>';
  return h;
}
function printDoc() {
  const doc = docForScreen();
  if (!doc) { toast('مفيش تقرير في الشاشة دي', true); return; }
  const root = document.getElementById('printRoot') || document.createElement('div');
  root.id = 'printRoot';
  root.innerHTML = docHTML(doc);
  document.body.appendChild(root);
  setTimeout(() => { window.print(); }, 120);
}
function loadImg(src) {
  return new Promise(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; });
}
async function docCanvases(doc) {
  if (document.fonts && document.fonts.ready) { try { await document.fonts.ready; } catch (e) { } }
  const logo = await loadImg('icons/icon-192.png');
  const W = 1240, H = 1754, M = 72;
  const rows = doc.rows.slice();
  const perPage = 26;
  const chunks = [];
  while (rows.length) chunks.push(rows.splice(0, perPage));
  if (!chunks.length) chunks.push([]);
  const pages = [];
  chunks.forEach((chunk, idx) => {
    const c = document.createElement('canvas');
    c.width = W; c.height = H;
    const g = c.getContext('2d');
    g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#315144'; g.fillRect(0, 0, W, 176);
    if (logo) g.drawImage(logo, M, 44, 88, 88);
    g.direction = 'rtl'; g.textAlign = 'right';
    g.fillStyle = '#FFFFFF'; g.font = '700 32px Cairo, sans-serif';
    g.fillText(DB.company, W - M, 84);
    g.fillStyle = '#E3BC2A'; g.font = '600 24px Cairo, sans-serif';
    g.fillText(doc.title, W - M, 126);
    g.textAlign = 'left'; g.fillStyle = '#DCE6E0'; g.font = '500 21px Cairo, sans-serif';
    g.fillText(dfmt(localISO()), M, 84);
    if (doc.subtitle) g.fillText(doc.subtitle, M, 126);
    g.fillStyle = '#E3BC2A'; g.fillRect(0, 176, W, 6);
    let y = 250;
    g.textAlign = 'right';
    chunk.forEach(r => {
      g.font = '600 23px Cairo, sans-serif'; g.fillStyle = '#1F2B25';
      g.fillText(String(r[0]), W - M, y);
      g.textAlign = 'left';
      g.font = '700 23px Cairo, sans-serif';
      g.fillStyle = r[2] === 'gold' ? '#8A6A12' : '#1F2B25';
      g.fillText(String(r[1]), M, y);
      g.textAlign = 'right';
      g.strokeStyle = '#E7DFCF'; g.lineWidth = 1;
      g.beginPath(); g.moveTo(M, y + 15); g.lineTo(W - M, y + 15); g.stroke();
      y += 54;
    });
    g.textAlign = 'center'; g.font = '500 19px Cairo, sans-serif'; g.fillStyle = '#65786F';
    g.fillText('صفحة ' + (idx + 1) + ' من ' + chunks.length, W / 2, H - 56);
    pages.push(c);
  });
  return pages;
}
function dataUrlToBytes(url) {
  const b64 = url.split(',')[1];
  const bin = atob(b64);
  const u = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
  return u;
}
function buildPdf(jpegs, pw, ph) {
  const chunks = []; let len = 0;
  const W = d => { const b = typeof d === 'string' ? new TextEncoder().encode(d) : d; chunks.push(b); len += b.length; return len; };
  const off = {};
  W('%PDF-1.4\n'); W(new Uint8Array([0x25, 0xE2, 0xE3, 0xCF, 0xD3, 0x0A]));
  const n = jpegs.length;
  const pageIds = [];
  for (let i = 0; i < n; i++) pageIds.push(3 + i * 3);
  off[1] = len; W('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
  off[2] = len; W('2 0 obj\n<< /Type /Pages /Count ' + n + ' /Kids [' + pageIds.map(x => x + ' 0 R').join(' ') + '] >>\nendobj\n');
  for (let i = 0; i < n; i++) {
    const pO = 3 + i * 3, iO = pO + 1, cO = pO + 2, jp = jpegs[i];
    off[pO] = len;
    W(pO + ' 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + pw + ' ' + ph + '] /Resources << /XObject << /Im0 ' + iO + ' 0 R >> >> /Contents ' + cO + ' 0 R >>\nendobj\n');
    off[iO] = len;
    W(iO + ' 0 obj\n<< /Type /XObject /Subtype /Image /Width ' + jp.w + ' /Height ' + jp.h + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + jp.bytes.length + ' >>\nstream\n');
    W(jp.bytes); W('\nendstream\nendobj\n');
    const cs = 'q ' + pw + ' 0 0 ' + ph + ' 0 0 cm /Im0 Do Q';
    off[cO] = len;
    W(cO + ' 0 obj\n<< /Length ' + cs.length + ' >>\nstream\n' + cs + '\nendstream\nendobj\n');
  }
  const xrefPos = len;
  const total = 2 + n * 3;
  let xref = 'xref\n0 ' + (total + 1) + '\n0000000000 65535 f \n';
  for (let k = 1; k <= total; k++) xref += String(off[k] || 0).padStart(10, '0') + ' 00000 n \n';
  W(xref);
  W('trailer\n<< /Size ' + (total + 1) + ' /Root 1 0 R >>\nstartxref\n' + xrefPos + '\n%%EOF');
  return new Blob(chunks, { type: 'application/pdf' });
}
async function makeDocBlob(doc) {
  const pages = await docCanvases(doc);
  const jpegs = pages.map(c => ({ bytes: dataUrlToBytes(c.toDataURL('image/jpeg', 0.92)), w: c.width, h: c.height }));
  return buildPdf(jpegs, 595.28, 841.89);
}
function downloadBlob(blob, name) {
  const a = document.createElement('a');
  const url = URL.createObjectURL(blob);
  a.href = url; a.download = name;
  document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(url); a.remove(); }, 4000);
}
async function docPdf() {
  const doc = docForScreen();
  if (!doc) { toast('مفيش تقرير في الشاشة دي', true); return; }
  toast('بيتم تجهيز الـ PDF…');
  try {
    const blob = await makeDocBlob(doc);
    downloadBlob(blob, doc.filename + '.pdf');
    toast('الملف اتنزل');
  } catch (e) { toast('حصلت مشكلة في تجهيز الملف', true); }
}
async function docShare() {
  const doc = docForScreen();
  if (!doc) { toast('مفيش تقرير في الشاشة دي', true); return; }
  toast('بيتم تجهيز الملف…');
  try {
    const blob = await makeDocBlob(doc);
    const file = new File([blob], doc.filename + '.pdf', { type: 'application/pdf' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file], title: doc.title, text: DB.company + ' — ' + doc.title });
      toast('اتفتحت قايمة المشاركة — اختار واتساب');
    } else {
      downloadBlob(blob, doc.filename + '.pdf');
      toast('المتصفح مش بيدعم المشاركة — الملف اتنزل، ابعته على واتساب من الملفات');
    }
  } catch (e) {
    if (e && e.name === 'AbortError') return;
    toast('حصلت مشكلة في المشاركة', true);
  }
}
