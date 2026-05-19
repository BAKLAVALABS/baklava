/* ─── BAKLAVA · App ─── */
/* Router + tüm view renderer'lar */

/* ─── Lucide-style inline SVG ikonlar (stroke-based, profesyonel) ─── */
const ICON_PATHS = {
  dashboard: '<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
  agents:    '<rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4"/><line x1="8" y1="16" x2="8" y2="16"/><line x1="16" y1="16" x2="16" y2="16"/>',
  customers: '<path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  market:    '<path d="M1 6v15l7-3 8 3 7-3V3l-7 3-8-3-7 3z"/><line x1="8" y1="3" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="21"/>',
  social:    '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
  reports:   '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',
  settings:  '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>',

  search:    '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
  bell:      '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
  arrowLeft: '<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',
  close:     '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  play:      '<polygon points="5 3 19 12 5 21 5 3"/>',
  pause:     '<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>',
  send:      '<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
  refresh:   '<polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>',
  star:      '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
  mapPin:    '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
  phone:     '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
  globe:     '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  clock:     '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  zap:       '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
  alert:     '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>',
  check:     '<polyline points="20 6 9 17 4 12"/>',
  external:  '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',
  sparkle:   '<path d="M12 3l1.91 5.85L19.76 11 13.91 12.85 12 19 10.09 12.85 4.24 11l5.85-2.15L12 3z"/>',
  trend:     '<polyline points="22 7 13.5 15.5 8.5 10.5 1 18"/><polyline points="16 7 22 7 22 13"/>',
  list:      '<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>',
  shield:    '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  target:    '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  flame:     '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
  award:     '<circle cx="12" cy="8" r="6"/><polyline points="8.21 13.89 7 22 12 19 17 22 15.79 13.88"/>',
  truck:     '<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
  coffee:    '<path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/>',
  wifi:      '<path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/>',
  tree:      '<path d="M12 2v6m0 0L8 12h8l-4-4zm-4 4l-4 4h12l-4-4M8 14h8m-4 0v8"/>',
  utensils:  '<path d="M3 2v7c0 1.1.9 2 2 2h2"/><path d="M5 2v20"/><path d="M21 14V2c-3 0-6 4-6 6 0 3 1 4 3 4h3z"/><path d="M21 14v8"/>',
  package:   '<line x1="16.5" y1="9.4" x2="7.5" y2="4.21"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>',
  navigate:  '<polygon points="3 11 22 2 13 21 11 13 3 11"/>',
  chevron:   '<polyline points="9 18 15 12 9 6"/>',
  user:      '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  users:     '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  instagram: '<rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>',
};

function icon(name, size = 16, opts = {}) {
  const p = ICON_PATHS[name];
  if (!p) return '';
  const sw = opts.strokeWidth || 1.8;
  const cls = opts.class || '';
  return `<svg class="ic ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
}

const ROUTES = [
  { id:'dashboard', name:'Ana Sayfa',    icon:'dashboard' },
  { id:'customers', name:'Müşteriler',     icon:'customers' },
  { id:'market',    name:'Pazar Zekâsı',   icon:'market' },
  { id:'social',    name:'Sosyal Medya',   icon:'social' },
  { id:'reports',   name:'Raporlar',       icon:'reports' },
  { id:'settings',  name:'Ayarlar',        icon:'settings' },
];

const state = {
  route: 'dashboard',
  agentTab: 'all',
  selectedAgent: null,  // ajan detay sayfası açıkken ajan id
  prevRoute: null,      // geri butonu için
  composerOpts: null,   // composer sayfası için context (counter veya draft)
};

/* ─── Helpers ─── */
const h = (tag, cls = '', html = '') => {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  if (html) el.innerHTML = html;
  return el;
};
const fmt = n => new Intl.NumberFormat('tr-TR').format(n);
const esc = s => String(s).replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));

/* ─── Unsplash: yemek/konsept anahtar kelimesinden gerçek görsel ─── */
const UNSPLASH = {
  // ürün adı → Unsplash sabit foto ID (yüksek kalite, restoran/yemek)
  'künefe':       '1601001815853-3835274403b3',
  'kunefe':       '1601001815853-3835274403b3',
  'baklava':      '1571877227200-a0d98ea607e9',
  'margherita':   '1565299624946-b28f40a0ae38',
  'pizza':        '1513104890138-7c749659a591',
  'burger':       '1568901346375-23c9450c58cd',
  'smash':        '1606131731446-5568d87113aa',
  'salata':       '1546069901-ba9599a7e63c',
  'caesar':       '1551248429-40975aa4de74',
  'kahve':        '1509042239860-f550ce710b93',
  'limonata':     '1497534446932-c925b458314e',
  'iskender':     '1633504581786-316c8002b1b9',
  'lahmacun':     '1632778149955-e80f8ceca2e8',
  'sushi':        '1579871494447-9811cf80d66c',
  'köfte':        '1604908176997-125f25cc6f3d',
  'kofte':        '1604908176997-125f25cc6f3d',
  'kebap':        '1561626423-a51b45aef0a1',
  'tabak':        '1565299585323-38d6b0865b47',
  'reels':        '1546069901-ba9599a7e63c',
  'video':        '1414235077428-338989a2e8c0',
  'platform':     '1565299585323-38d6b0865b47',
  'mevsimsel':    '1497534446932-c925b458314e',
  'reklam':       '1509042239860-f550ce710b93',
  'prototip':     '1571091718767-18b5b1457add',
};
const unsplashURL = (text, w=400, h=400) => {
  const t = String(text||'').toLowerCase();
  let id = '1565299624946-b28f40a0ae38'; // default: yemek
  for (const k of Object.keys(UNSPLASH)) {
    if (t.includes(k)) { id = UNSPLASH[k]; break; }
  }
  return `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&auto=format&q=70`;
};

/* ─── Leaflet: gerçek harita (mock veri) ─── */
function realMap(container, opts = {}) {
  const loc = (typeof OurRestaurant !== 'undefined' && OurRestaurant.get()) || MOCK.restaurantLocation;
  const map = L.map(container, { zoomControl: true, scrollWheelZoom: false, attributionControl: false })
    .setView([loc.lat, loc.lng], opts.zoom || 15);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19 }).addTo(map);

  const meIcon = L.divIcon({ className:'baklava-marker',
    html:`<div class="bm-pin bm-me">🥮</div>`, iconSize:[44,44], iconAnchor:[22,22] });
  L.marker([loc.lat, loc.lng], { icon: meIcon, zIndexOffset: 1000 })
    .addTo(map).bindPopup(`<b>${loc.name}</b><br>${loc.address}`);
  L.circle([loc.lat, loc.lng], { radius: 800, color:'#0d6e3b', fillColor:'#0d6e3b', fillOpacity:.06, weight:1.5, dashArray:'4 4' }).addTo(map);

  MOCK.competitors.forEach((c,i) => {
    const ic = L.divIcon({ className:'baklava-marker',
      html:`<div class="bm-pin bm-rival ${c.status}">${i+1}</div>`, iconSize:[30,30], iconAnchor:[15,15] });
    L.marker([c.lat, c.lng], { icon: ic }).addTo(map)
      .bindPopup(`<b>${esc(c.name)}</b><br>★ ${c.rating} · ${c.reviews} yorum<br><span style="color:#a87a1f">${esc(c.trend)}</span>`);
  });
  setTimeout(() => map.invalidateSize(), 100);
  return map;
}

/* ─── CANLI YORUMLAR · Google Reviews + Gemini yanıt üretici ─── */
function liveReviewsWidget(opts = {}) {
  const wrap = h('div','live-reviews');

  /* Konum yoksa → uyarı kartı */
  const restaurant = (typeof OurRestaurant !== 'undefined') ? OurRestaurant.get() : null;
  const isConfigured = (typeof OurRestaurant !== 'undefined') && OurRestaurant.isConfigured();
  if (!restaurant || !isConfigured) {
    const card = h('div','lr-need-location');
    card.innerHTML = `
      <div class="lr-need-ico">${icon('mapPin', 28)}</div>
      <h4>Önce restoranını seç</h4>
      <p>Yorumlarını çekebilmemiz için Ayarlar sayfasından restoranını Google üzerinden seçmen gerekiyor.</p>
      <button class="lr-need-cta">${icon('mapPin', 14)} Ayarlar'a Git →</button>
    `;
    card.querySelector('.lr-need-cta').onclick = () => navigate('settings');
    wrap.appendChild(card);
    return wrap;
  }

  /* Üst bar — restoran + yenile + Google Maps linki */
  const gmapsUrl = restaurant.placeId
    ? `https://www.google.com/maps/place/?q=place_id:${encodeURIComponent(restaurant.placeId)}`
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(restaurant.name||'')}`;
  const head = h('div','lr-head');
  head.innerHTML = `
    <div class="lr-head-l">
      <span class="lr-dot"></span>
      <div>
        <b>${esc(restaurant.name || 'Restoranım')}</b>
        <small>${esc(restaurant.address || '')}</small>
      </div>
    </div>
    <div class="lr-head-actions">
      <a class="lr-head-link" href="${gmapsUrl}" target="_blank" rel="noopener" title="Google Maps'te tüm yorumları gör">${icon('external',13)} Tümü</a>
      <button class="lr-refresh" title="Yorumları yenile">${icon('refresh',14)}</button>
    </div>
  `;
  wrap.appendChild(head);

  /* Sade KPI satırı — sadece 3 esas metrik */
  const stats = h('div','lr-stats');
  wrap.appendChild(stats);

  /* Filtre — pill tab'ler */
  const filters = h('div','lr-filters');
  filters.innerHTML = `
    <button class="lr-fpill is-active" data-f="all">Tümü</button>
    <button class="lr-fpill" data-f="neg">Düşük puan</button>
    <button class="lr-fpill" data-f="pos">Yüksek puan</button>
    <button class="lr-fpill" data-f="pending">Bekleyenler</button>
  `;
  wrap.appendChild(filters);

  /* Bilgi şeridi — Google API limit notu */
  const infoBar = h('div','lr-info');
  wrap.appendChild(infoBar);

  /* Liste */
  const listEl = h('div','lr-list');
  wrap.appendChild(listEl);

  /* State */
  let allReviews = [];
  let placeMeta = null;
  let currentFilter = 'all';

  function setLoading() {
    listEl.innerHTML = `<div class="lr-loading"><span class="spinner"></span> Google'dan yorumlar çekiliyor…</div>`;
    stats.innerHTML = '';
  }
  function setError(msg) {
    listEl.innerHTML = `<div class="lr-error">${esc(msg)}</div>`;
  }
  function applyFilter() {
    let list = [...allReviews];
    if (currentFilter === 'neg') list = list.filter(r => (r.rating||0) <= 3 && r.rating > 0);
    else if (currentFilter === 'pos') list = list.filter(r => (r.rating||0) >= 4);
    else if (currentFilter === 'pending') {
      list = list.filter(r => {
        const d = ReviewReply.loadDraft(restaurant.placeId || restaurant.name, ReviewReply.reviewId(r));
        return !d || d.state === 'taslak';
      });
    }
    renderList(list);
  }

  function statePill(s) {
    if (s === 'gönderildi') return '<span class="lr-pill lr-pill-done">Gönderildi</span>';
    if (s === 'onaylandı')  return '<span class="lr-pill lr-pill-ok">Onaylandı</span>';
    if (s === 'taslak')     return '<span class="lr-pill lr-pill-draft">Taslak</span>';
    if (s === 'reddedildi') return '<span class="lr-pill lr-pill-rej">Reddedildi</span>';
    return '';
  }

  function renderList(list) {
    if (!list.length) {
      listEl.innerHTML = `<div class="lr-empty">Bu filtreye uyan yorum yok.</div>`;
      return;
    }
    listEl.innerHTML = '';
    list.forEach((r,i) => {
      const rid = ReviewReply.reviewId(r);
      const draft = ReviewReply.loadDraft(restaurant.placeId || restaurant.name, rid);
      const negative = (r.rating||0) > 0 && (r.rating||0) <= 3;
      const card = h('div','lr-card' + (negative ? ' neg' : ''));
      card.innerHTML = `
        <div class="lr-card-h">
          <div class="lr-card-author">
            ${r.photo ? `<img src="${esc(r.photo)}" loading="lazy" alt="" />` : `<div class="lr-card-avatar">${esc((r.author||'?')[0])}</div>`}
            <div>
              <b>${esc(r.author || 'Anonim')}</b>
              <small>${'★'.repeat(r.rating||0)}<span class="off">${'☆'.repeat(5-(r.rating||0))}</span> · ${esc(r.relativeTime || '')}</small>
            </div>
          </div>
          ${statePill(draft?.state)}
        </div>
        <div class="lr-card-text">${esc(r.text || '')}</div>
        ${r.ownerReply && r.ownerReply.text ? `
          <div class="lr-owner-reply lr-owner-reply-google">
            <div class="lr-owner-reply-head">${icon('check',11)} Google'daki yanıtınız <small>${esc(r.ownerReply.relativeTime || '')}</small></div>
            <div class="lr-owner-reply-text">${esc(r.ownerReply.text)}</div>
          </div>
        ` : ''}
        ${draft && draft.state === 'gönderildi' && draft.text && !r.ownerReply ? `
          <div class="lr-owner-reply">
            <div class="lr-owner-reply-head">${icon('check',11)} Sizin yanıtınız <small>${draft.savedAt ? new Date(draft.savedAt).toLocaleDateString('tr-TR') : ''}</small></div>
            <div class="lr-owner-reply-text">${esc(draft.text)}</div>
            <button class="lr-owner-reply-edit">Düzenle</button>
          </div>
        ` : ''}
        <div class="lr-card-draft" data-rid="${esc(rid)}">
          ${draft && draft.text && draft.state !== 'gönderildi' ? `
            <textarea class="lr-draft-text" rows="3" placeholder="Yanıt taslağı...">${esc(draft.text)}</textarea>
            <div class="lr-draft-actions">
              <button class="lr-btn primary lr-copy" title="Panoya kopyala ve Google Maps'i aç">${icon('check',12)} Kopyala & Yanıtla</button>
              <button class="lr-btn lr-regen" title="Taslağı yeniden üret">${icon('refresh',12)}</button>
              <button class="lr-btn ghost lr-reject" title="Taslağı sil">${icon('close',12)}</button>
            </div>
          ` : (!draft || !draft.text) ? `
            <button class="lr-btn primary lr-gen">${icon('sparkle',13)} AI ile Yanıt Üret</button>
          ` : ''}
        </div>
      `;
      listEl.appendChild(card);
      attachCardHandlers(card, r, rid);
    });
  }

  function attachCardHandlers(card, review, rid) {
    const placeKey = restaurant.placeId || restaurant.name;
    const genBtn  = card.querySelector('.lr-gen');
    const regen   = card.querySelector('.lr-regen');
    const copy    = card.querySelector('.lr-copy');
    const reject  = card.querySelector('.lr-reject');
    const ta      = card.querySelector('.lr-draft-text');

    async function gen() {
      const btn = genBtn || regen;
      const orig = btn.innerHTML;
      btn.disabled = true;
      btn.innerHTML = `${icon('refresh',12)} Üretiliyor…`;
      try {
        const out = await ReviewReply.generateReply(review, {
          ourName: restaurant.name,
          brandTone: 'sıcak, samimi, profesyonel',
          /* hitap boş = AI yazarın adıyla veya 'Siz' ile hitap eder; "Hocam/Abi" gibi laubali hitap kullanmaz */
          hitap: '',
          signature: '',
        });
        ReviewReply.saveDraft(placeKey, rid, { text: out.text, state: 'taslak' });
        renderList(applyFilteredList());
      } catch (err) {
        alert('Yanıt üretilemedi: ' + (err.message || err));
        btn.disabled = false;
        btn.innerHTML = orig;
      }
    }
    function applyFilteredList() {
      let list = [...allReviews];
      if (currentFilter === 'neg') list = list.filter(r => (r.rating||0) <= 3 && r.rating > 0);
      else if (currentFilter === 'pos') list = list.filter(r => (r.rating||0) >= 4);
      else if (currentFilter === 'pending') {
        list = list.filter(r => {
          const d = ReviewReply.loadDraft(placeKey, ReviewReply.reviewId(r));
          return !d || d.state === 'taslak';
        });
      }
      return list;
    }

    if (genBtn) genBtn.onclick = gen;
    if (regen) regen.onclick = gen;
    if (ta) {
      ta.oninput = () => {
        const d = ReviewReply.loadDraft(placeKey, rid) || { state: 'taslak' };
        ReviewReply.saveDraft(placeKey, rid, { ...d, text: ta.value });
      };
    }
    if (copy) {
      copy.onclick = async () => {
        try {
          await navigator.clipboard.writeText(ta.value);
          const d = ReviewReply.loadDraft(placeKey, rid) || {};
          ReviewReply.saveDraft(placeKey, rid, { ...d, text: ta.value, state: 'gönderildi' });
          copy.innerHTML = `${icon('check',12)} Panoda ✓`;
          /* Restoranın Google sayfasını yeni sekmede aç */
          const url = restaurant.placeId
            ? `https://www.google.com/maps/place/?q=place_id:${encodeURIComponent(restaurant.placeId)}`
            : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(restaurant.name||'')}`;
          window.open(url, '_blank', 'noopener');
          renderList(applyFilteredList());
        } catch (e) {
          alert('Kopyalanamadı: ' + (e.message || e));
        }
      };
    }
    if (reject) {
      reject.onclick = () => {
        ReviewReply.saveDraft(placeKey, rid, null);
        renderList(applyFilteredList());
      };
    }
    /* Gönderilmiş yanıtı düzenle butonu — state'i taslağa geri alır */
    const editBtn = card.querySelector('.lr-owner-reply-edit');
    if (editBtn) {
      editBtn.onclick = () => {
        const d = ReviewReply.loadDraft(placeKey, rid) || {};
        ReviewReply.saveDraft(placeKey, rid, { ...d, state: 'taslak' });
        renderList(applyFilteredList());
      };
    }
  }

  function renderStats() {
    const total = allReviews.length;
    const avg = total ? (allReviews.reduce((s,r)=>s+(r.rating||0),0) / total).toFixed(1) : '—';
    const allDrafts = ReviewReply.listAll(restaurant.placeId || restaurant.name);
    const pendingDrafts = allDrafts.filter(d => d.state === 'taslak').length;
    stats.innerHTML = `
      <div class="lr-stat"><div class="lr-stat-v">${avg}<span class="lr-star">★</span></div><div class="lr-stat-l">Ortalama</div></div>
      <div class="lr-stat"><div class="lr-stat-v">${total}</div><div class="lr-stat-l">Yorum</div></div>
      <div class="lr-stat"><div class="lr-stat-v">${pendingDrafts}</div><div class="lr-stat-l">Yanıt bekliyor</div></div>
    `;
  }

  async function load(force = false) {
    setLoading();
    infoBar.innerHTML = '';
    try {
      const details = await OurRestaurant.fetchDetails(force);
      if (!details) throw new Error('Google\'da bu restoran bulunamadı.');
      placeMeta = details;
      allReviews = details.reviews || [];

      /* Bilgi şeridi — kaynak duruma göre */
      const totalOnGoogle = details.reviewCount || 0;
      const fetched = allReviews.length;
      const isServer = details._reviewSource === 'server';
      infoBar.innerHTML = isServer
        ? `<span>${fetched} / ${totalOnGoogle} yorum çekildi</span>
           <small>Sunucumuz Google Maps'in tüm sayfalarını taradı · en güncelden en eskiye sıralı.
             <a href="${gmapsUrl}" target="_blank" rel="noopener">Google Maps'te aç</a></small>`
        : `<span>${fetched} / ${totalOnGoogle} yorum</span>
           <small>⚠️ Sunucu kapalı — sadece API'den gelen alâkalı yorumlar. <code>npm start</code> ile sunucuyu açarsan tümü gelir.
             <a href="${gmapsUrl}" target="_blank" rel="noopener">Maps</a></small>`;

      if (!allReviews.length) {
        listEl.innerHTML = `<div class="lr-empty">Google'da bu restoran için yorum bulunamadı.<br><small>Müşteriler yorum yazdıkça otomatik gelir.</small></div>`;
        renderStats();
        return;
      }
      renderStats();
      applyFilter();
    } catch (err) {
      setError(err.message || String(err));
    }
  }

  /* Event'ler — filter pills + refresh */
  filters.querySelectorAll('.lr-fpill').forEach(p => {
    p.onclick = () => {
      filters.querySelectorAll('.lr-fpill').forEach(x => x.classList.remove('is-active'));
      p.classList.add('is-active');
      currentFilter = p.dataset.f;
      applyFilter();
    };
  });
  head.querySelector('.lr-refresh').onclick = () => load(true);

  /* Konum değişirse otomatik yenile */
  window.addEventListener('our-restaurant-changed', () => {
    setTimeout(() => location.reload(), 50);
  });

  load();
  return wrap;
}

/* ─── CANLI HARITA · Overpass API ile gerçek rakip taraması ─── */
function liveMapWidget(opts = {}) {
  const radius = opts.radius || 1500;
  const wrap = h('div','live-scan');

  // ÜSTTE: Harita + lejant
  const mapWrap = h('div','real-map-wrap real-map-compact');
  const mapEl = h('div','real-map');
  mapEl.style.height = '260px';
  mapEl.style.minHeight = '260px';
  mapWrap.appendChild(mapEl);
  const lg = h('div','map-legend');
  lg.innerHTML = `
    <span><i class="lg-dot me"></i>Sensei (sen)</span>
    <span><i class="lg-dot rival"></i>Rakipler</span>
    <span><i class="lg-circ"></i>Yarıçap</span>
  `;
  mapWrap.appendChild(lg);
  wrap.appendChild(mapWrap);

  // Liste (toolbar dahili: arama + sıralama + tip + yarıçap + yenile)
  const listWrap = h('div','live-list');
  wrap.appendChild(listWrap);

  // Özet KPI satırı (kompakt — 4 hücre)
  const stats = h('div','live-stats');
  wrap.appendChild(stats);

  // Toplu rekabet özeti paneli (her zaman açık · modern başlık)
  const bulkSection = h('section','bulk-section');
  bulkSection.innerHTML = `
    <div class="bulk-section-head">
      <div class="bulk-section-titlewrap">
        <span class="bulk-section-ic">${icon('sparkle',16)}</span>
        <div>
          <div class="bulk-section-title">Yapay Zekâ Rekabet Özeti</div>
          <div class="bulk-section-sub">Güçlü / zayıf yönler · trend · USP · stratejik aksiyonlar</div>
        </div>
      </div>
      <span class="bulk-section-pill">CANLI</span>
    </div>`;
  const bulkPanel = h('div','bulk-panel');
  bulkSection.appendChild(bulkPanel);
  wrap.appendChild(bulkSection);

  // Map state
  let map = null;
  let markerLayer = null;
  let radiusCircle = null;

  // Liste filtre/sıralama durumu + yarıçap
  let listSort    = 'distance';
  let listSortDir = 'asc'; // 'asc' = küçükten büyüğe, 'desc' = tersi
  let listFilter  = 'all';
  let listSearch  = '';
  let currentRadius = radius;

  function initMap() {
    const loc = (typeof OurRestaurant !== 'undefined' && OurRestaurant.get()) || MOCK.restaurantLocation;
    map = L.map(mapEl, { zoomControl:true, scrollWheelZoom:true, attributionControl:true })
      .setView([loc.lat, loc.lng], 15);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      { maxZoom: 19, attribution: '© OpenStreetMap' }).addTo(map);

    // Bizim restoran
    const meIcon = L.divIcon({ className:'baklava-marker',
      html:`<div class="bm-pin bm-me">🥮</div>`, iconSize:[44,44], iconAnchor:[22,22] });
    L.marker([loc.lat, loc.lng], { icon: meIcon, zIndexOffset: 1000 })
      .addTo(map).bindPopup(`<b>${esc(loc.name)}</b><br>${esc(loc.address)}`);

    markerLayer = L.layerGroup().addTo(map);

    // Tile loading fix — Leaflet bazen container boyutunu yanlış zamanda alıyor.
    // Birkaç retry ile invalidateSize çağrısı tile'ların gelmesini garanti eder.
    [50, 200, 500, 1200].forEach(t => setTimeout(() => map && map.invalidateSize(), t));

    // Container yeniden boyutlanırsa (sidebar collapse, vs.) haritayı güncelle
    if (window.ResizeObserver) {
      const ro = new ResizeObserver(() => map && map.invalidateSize());
      ro.observe(mapEl);
    }
  }

  function setRadiusCircle(r) {
    if (!map) return;
    if (radiusCircle) radiusCircle.remove();
    const loc = (typeof OurRestaurant !== 'undefined' && OurRestaurant.get()) || MOCK.restaurantLocation;
    radiusCircle = L.circle([loc.lat, loc.lng], {
      radius: r, color:'#0d6e3b', fillColor:'#0d6e3b',
      fillOpacity:.06, weight:1.5, dashArray:'4 4'
    }).addTo(map);
  }

  function showLoading() {
    stats.innerHTML = `<div class="live-loading">
      <span class="spinner"></span>
      Çevredeki işletmeler taranıyor…
    </div>`;
    listWrap.innerHTML = '';
  }

  function showError(err) {
    stats.innerHTML = `<div class="live-error">
      Tarama başarısız oldu: ${esc(err.message || String(err))}
      <br><small>Sunucu geçici olarak yoğun olabilir, birkaç saniye sonra "Yenile" deneyin.</small>
    </div>`;
  }

  function statusLabel(s) {
    return ({tehdit:'Tehdit', rakip:'Rakip', fırsat:'Fırsat', izle:'İzle'})[s] || s;
  }
  function statusPill(s) {
    return ({tehdit:'seg-Risk', rakip:'seg-VIP', fırsat:'seg-Sadık', izle:'seg-Yeni'})[s] || 'seg-Yeni';
  }

  function renderResults(list, currentRadius) {
    lastResultList = list;
    // İstatistikler
    const cuisineGuess = 'pizza;italian;coffee_shop'; // Sensei → pizza/makarna/kahve
    const sum = CompetitorScan.summarize(list, cuisineGuess);
    stats.innerHTML = `
      <div class="ls-cell"><div class="ls-v">${sum.total}</div><div class="ls-l">Toplam Rakip</div></div>
      <div class="ls-cell"><div class="ls-v" style="color:var(--danger)">${sum.tehdit}</div><div class="ls-l">Tehdit</div></div>
      <div class="ls-cell"><div class="ls-v">${sum.within500}</div><div class="ls-l">500m içinde</div></div>
      <div class="ls-cell"><div class="ls-v">${sum.restos + sum.cafes + sum.fast}</div><div class="ls-l">Yiyecek-İçecek</div></div>
    `;

    // Map markers
    markerLayer.clearLayers();
    setRadiusCircle(currentRadius);

    list.forEach((c, i) => {
      const num = i + 1;
      const ic = L.divIcon({
        className:'baklava-marker',
        html:`<div class="bm-pin bm-rival ${c.status}">${num}</div>`,
        iconSize:[30,30], iconAnchor:[15,15]
      });
      const m = L.marker([c.lat, c.lng], { icon: ic }).addTo(markerLayer);
      m.bindTooltip(`<b>${esc(c.name)}</b><br><small>${c.dist} m · tıkla → analiz</small>`,
        { direction:'top', offset:[0,-12] });
    });

    // Liste
    if (!list.length) {
      listWrap.innerHTML = `<div class="live-empty">Bu yarıçapta restoran bulunamadı.</div>`;
      return;
    }

    // Sırala + popüler işaretle (Google rating'i olanlar varsa)
    const enriched = list.filter(c => c.google && c.google.reviewCount > 0);
    const popularIds = new Set(
      enriched.slice().sort((a,b) => (b.google.reviewCount||0) - (a.google.reviewCount||0))
        .slice(0, 3).map(c => c.id || `${c.lat},${c.lng}`)
    );

    renderList(list, popularIds);
    renderBulkPanel(list);
    // Otomatik toplu analiz — kullanıcı tıklamasına gerek yok
    const targets = pickTargets(list);
    if (targets.length) runBulkAnalysis(targets);

    // Marker'a tıklayınca drawer aç
    markerLayer.eachLayer(m => {
      m.on('click', () => {
        const ll = m.getLatLng();
        const c = list.find(x => Math.abs(x.lat - ll.lat) < 1e-6 && Math.abs(x.lng - ll.lng) < 1e-6);
        if (c) openCompetitorDetail(c);
      });
    });

    // Google verisi varsa istatistik kartına ortalama rating ekle
    if (enriched.length) {
      const avgR = (enriched.reduce((s,c) => s + (c.google.rating||0), 0) / enriched.length).toFixed(1);
      const totalReviews = enriched.reduce((s,c) => s + (c.google.reviewCount||0), 0);
      stats.innerHTML += `
        <div class="ls-cell ls-google"><div class="ls-v">${avgR}<span class="ls-star">★</span></div><div class="ls-l">Ortalama Puan</div></div>
        <div class="ls-cell ls-google"><div class="ls-v">${formatBig(totalReviews)}</div><div class="ls-l">Toplam Yorum</div></div>
      `;
    }
  }

  function formatBig(n) {
    if (n >= 1000) return (n/1000).toFixed(1).replace('.0','') + 'B';
    return String(n);
  }

  function renderList(list, popularIds = new Set()) {
    // Cache'ten gelen Google verisini her satıra ilet (bulk panel doldurmuş olabilir)
    list.forEach(c => {
      if (!c.google) {
        const cache = cdCacheLoad(c);
        if (cache?.place) {
          c.google = {
            rating: cache.place.rating || 0,
            reviewCount: cache.place.reviewCount || 0,
            priceLevel: cache.place.priceLevel || null,
            thumbName: cache.place.photos?.[0]?.name || '',
          };
        }
      }
    });
    // Filtre/sıralama uygula
    const threatRank = (s) => ({tehdit:3, rakip:2, fırsat:1, izle:0})[s] || 0;
    const typeCount = (t) => list.filter(c => c.amenity === t).length;
    let working = list.slice();
    if (listFilter !== 'all') working = working.filter(c => c.amenity === listFilter);
    if (listSearch) {
      const q = listSearch.toLowerCase();
      working = working.filter(c =>
        (c.name||'').toLowerCase().includes(q) ||
        (c.cuisine||'').toLowerCase().includes(q) ||
        (c.type||'').toLowerCase().includes(q));
    }
    // Doğal sıralama yönleri:  distance asc=yakın, rating asc=düşük, vs.
    const cmp = {
      distance: (a,b) => (a.dist||0) - (b.dist||0),
      rating:   (a,b) => (a.google?.rating||0) - (b.google?.rating||0),
      reviews:  (a,b) => (a.google?.reviewCount||0) - (b.google?.reviewCount||0),
      threat:   (a,b) => threatRank(a.status) - threatRank(b.status) || (a.dist||0) - (b.dist||0),
    }[listSort] || ((a,b) => (a.dist||0) - (b.dist||0));
    // Mesafe için varsayılan asc=yakın; diğerleri için kullanıcı asc/desc seçer.
    // Kullanıcı seçimi her durumda asc/desc yönünü uygular.
    working.sort((a,b) => listSortDir === 'asc' ? cmp(a,b) : cmp(b,a));

    const TOP_N = 6;
    const visible = working.slice(0, TOP_N);
    const hiddenCount = Math.max(0, working.length - TOP_N);

    const sortDirArrow = (s) => {
      if (s !== listSort) return '';
      return listSortDir === 'asc' ? '↑' : '↓';
    };
    const sortLabel = ({
      distance: listSortDir==='asc' ? '📍 Mesafe (yakın → uzak)' : '📍 Mesafe (uzak → yakın)',
      rating:   listSortDir==='asc' ? '⭐ Puan (düşük → yüksek)' : '⭐ Puan (yüksek → düşük)',
      reviews:  listSortDir==='asc' ? '💬 Yorum (az → çok)'      : '💬 Yorum (çok → az)',
      threat:   listSortDir==='asc' ? '🔥 Tehdit (düşük → yüksek)' : '🔥 Tehdit (yüksek → düşük)',
    })[listSort];
    const typeBtn = (val, label) => {
      const cnt = val === 'all' ? list.length : typeCount(val);
      return `<button class="lr-type-btn${listFilter===val?' active':''}" data-type="${val}" ${cnt===0?'disabled':''}>${label} <em>${cnt}</em></button>`;
    };

    // Önceki odağı koru (search input rerender'da kaybolmasın)
    const wasFocused = document.activeElement && document.activeElement.classList?.contains('lr-search');
    const cursorPos = wasFocused ? document.activeElement.selectionStart : null;

    listWrap.innerHTML = `
      <div class="live-list-head">
        <div><b>Bulunan ${list.length} işletme</b> · ${working.length} eşleşme · ${sortLabel}</div>
        <span class="ls-hint">Satıra tıkla → analiz</span>
      </div>
      <div class="lr-tools">
        <input class="lr-search" type="search" placeholder="Ad, mutfak veya tip ara…" value="${esc(listSearch)}" />
        <div class="lr-sort-group">
          <select class="lr-sort">
            <option value="distance"${listSort==='distance'?' selected':''}>📍 Mesafe</option>
            <option value="rating"${listSort==='rating'?' selected':''}>⭐ Puan</option>
            <option value="reviews"${listSort==='reviews'?' selected':''}>💬 Yorum sayısı</option>
            <option value="threat"${listSort==='threat'?' selected':''}>🔥 Tehdit</option>
          </select>
          <button class="lr-sort-dir" title="${listSortDir==='asc'?'Azdan çoğa (tıkla → tersine çevir)':'Çoktan aza (tıkla → tersine çevir)'}">
            ${listSortDir==='asc' ? '↑ Az→Çok' : '↓ Çok→Az'}
          </button>
        </div>
        <div class="lr-types">
          ${typeBtn('all','Tümü')}
          ${typeBtn('restaurant','Restoran')}
          ${typeBtn('cafe','Kafe')}
          ${typeBtn('fast_food','Fast food')}
          ${typeBtn('bar','Bar')}
        </div>
        <div class="lr-tools-spacer"></div>
        <label class="lr-radius-label">
          Yarıçap
          <select class="lr-radius">
            <option value="500"${currentRadius==500?' selected':''}>500 m</option>
            <option value="1000"${currentRadius==1000?' selected':''}>1 km</option>
            <option value="1500"${currentRadius==1500?' selected':''}>1.5 km</option>
            <option value="2500"${currentRadius==2500?' selected':''}>2.5 km</option>
            <option value="5000"${currentRadius==5000?' selected':''}>5 km</option>
          </select>
        </label>
        <button class="lr-refresh" title="Yeniden tara">${icon('refresh',13)}</button>
      </div>
      ${working.length === 0 ? `<div class="live-empty">Filtre veya aramaya uygun işletme yok.</div>` : `
      <table class="t live-table">
        <thead><tr>
          <th></th>
          <th>İsim</th>
          <th>Google Puan</th>
          <th>Tip</th>
          <th>Mesafe</th>
          <th>Servis</th>
          <th>Durum</th>
        </tr></thead>
        <tbody>
          ${visible.map((c,i) => {
            const g = c.google || null;
            const id = c.id || `${c.lat},${c.lng}`;
            const isPop = popularIds.has(id);
            const thumb = g && g.thumbName ? GoogleServices.photoUrl(g.thumbName, 80) : '';
            return `
            <tr data-idx="${i}" class="lr-row${isPop?' lr-pop':''}">
              <td class="lr-cell-img">
                ${thumb
                  ? `<img class="lr-thumb" src="${thumb}" loading="lazy" alt="" />`
                  : `<div class="lr-thumb lr-thumb-empty"><span class="lr-num">${i+1}</span></div>`}
              </td>
              <td>
                <div class="lr-name">
                  <b>${esc(c.name)}</b>
                  ${isPop ? '<span class="lr-pop-badge">POPÜLER</span>' : ''}
                </div>
                <div class="lr-sub">${esc(c.cuisine || c.type || '')}${c.brand && c.brand!==c.name ? ' · '+esc(c.brand):''}</div>
              </td>
              <td>
                ${renderRatingCell(g)}
              </td>
              <td><span class="lr-type">${esc(c.type || '—')}</span></td>
              <td><b>${c.dist} m</b></td>
              <td class="lr-srv-cell">
                ${c.delivery ? `<span class="lr-srv" title="Paket servis">${icon('zap',12)}</span>`:''}
                ${c.takeaway ? `<span class="lr-srv" title="Take away">↗</span>`:''}
                ${c.outdoor ? `<span class="lr-srv" title="Açık alan">◌</span>`:''}
                ${c.wifi ? `<span class="lr-srv" title="WiFi">~</span>`:''}
                ${g && g.openNow === true ? '<span class="lr-open">Açık</span>':''}
                ${g && g.openNow === false ? '<span class="lr-closed">Kapalı</span>':''}
              </td>
              <td><span class="seg-pill ${statusPill(c.status)}">${statusLabel(c.status)}</span></td>
            </tr>
          `}).join('')}
        </tbody>
      </table>
      ${hiddenCount > 0 ? `
        <div class="lr-show-all-wrap">
          <button class="lr-show-all">${icon('list',13)} Tümünü Gör (${working.length}) ${icon('chevron',12)}</button>
        </div>` : ''}
      `}
    `;

    // Toolbar event'leri
    const searchEl = listWrap.querySelector('.lr-search');
    if (searchEl) {
      searchEl.oninput = (e) => { listSearch = e.target.value; renderList(list, popularIds); };
      if (wasFocused) {
        searchEl.focus();
        try { searchEl.setSelectionRange(cursorPos, cursorPos); } catch(_) {}
      }
    }
    const sortEl = listWrap.querySelector('.lr-sort');
    if (sortEl) sortEl.onchange = (e) => { listSort = e.target.value; renderList(list, popularIds); };
    const sortDirEl = listWrap.querySelector('.lr-sort-dir');
    if (sortDirEl) sortDirEl.onclick = () => { listSortDir = listSortDir === 'asc' ? 'desc' : 'asc'; renderList(list, popularIds); };
    listWrap.querySelectorAll('.lr-type-btn').forEach(b => {
      b.onclick = () => { listFilter = b.dataset.type; renderList(list, popularIds); };
    });
    const radiusEl = listWrap.querySelector('.lr-radius');
    if (radiusEl) radiusEl.onchange = (e) => { currentRadius = +e.target.value; doScan(); };
    const refreshEl = listWrap.querySelector('.lr-refresh');
    if (refreshEl) refreshEl.onclick = () => doScan();

    // Satıra tıklayınca drawer aç
    listWrap.querySelectorAll('.lr-row').forEach(tr => {
      tr.onclick = () => {
        const idx = +tr.dataset.idx;
        const c = visible[idx];
        if (map) map.setView([c.lat, c.lng], 17, { animate: true });
        openCompetitorDetail(c);
      };
    });

    const showAllBtn = listWrap.querySelector('.lr-show-all');
    if (showAllBtn) showAllBtn.onclick = () => openCompetitorListModal(working, popularIds);
  }

  function renderRatingCell(g) {
    if (!g) return '<span class="lr-rate-empty">—</span>';
    if (g.error) return `<span class="lr-rate-err" title="${esc(g.error)}">hata</span>`;
    if (g.notFound) return '<span class="lr-rate-empty">Google\'da yok</span>';
    if (!g.rating) return '<span class="lr-rate-empty">puansız</span>';
    const stars = '★'.repeat(Math.round(g.rating)) + '☆'.repeat(5 - Math.round(g.rating));
    return `
      <div class="lr-rate">
        <div class="lr-rate-num">${g.rating.toFixed(1)}</div>
        <div>
          <div class="lr-rate-stars">${stars}</div>
          <div class="lr-rate-count">${formatBig(g.reviewCount || 0)} yorum</div>
        </div>
        ${g.priceLevel ? `<div class="lr-price" title="Fiyat seviyesi">${'₺'.repeat(({PRICE_LEVEL_INEXPENSIVE:1,PRICE_LEVEL_MODERATE:2,PRICE_LEVEL_EXPENSIVE:3,PRICE_LEVEL_VERY_EXPENSIVE:4})[g.priceLevel]||2)}</div>`:''}
      </div>
    `;
  }

  /* ─── Toplu Rekabet Özeti ─── */
  let bulkRunning = false;

  function pickTargets(list) {
    // Tüm rakipler analiz edilir. Önemli olanlar (yorumu çok / yakın) ilk sırada → erken sonuç görünür
    const enriched = list.filter(c => c.google && c.google.reviewCount > 0);
    if (enriched.length >= 5) {
      // Önce yorumu çok olanlar
      const enrichedSorted = enriched.slice().sort((a,b) => (b.google.reviewCount||0) - (a.google.reviewCount||0));
      const rest = list.filter(c => !c.google || !c.google.reviewCount);
      return [...enrichedSorted, ...rest];
    }
    // Enrichment yoksa mesafeye göre — yakın olanlar ilk
    return list.slice().sort((a,b) => (a.dist||0) - (b.dist||0));
  }

  function classifyTargets(targets) {
    const analyzed = [], pending = [], noGoogle = [], noReviews = [];
    for (const c of targets) {
      const cache = cdCacheLoad(c);
      if (cache?.ai) analyzed.push(c);
      else if (cache?.status === 'no_google') noGoogle.push(c);
      else if (cache?.status === 'no_reviews') noReviews.push(c);
      else pending.push(c);
    }
    return { analyzed, pending, noGoogle, noReviews };
  }

  function renderBulkPanel(list) {
    const targets = pickTargets(list);
    if (!targets.length) {
      bulkPanel.innerHTML = '';
      return;
    }
    const { analyzed, pending, noGoogle, noReviews } = classifyTargets(targets);
    const allDone = pending.length === 0;

    const totalCount = targets.length;
    bulkPanel.innerHTML = `
      <div class="bp-head">
        <div>
          <div class="bp-title">Rekabet Özeti</div>
          <div class="bp-sub">
            <b>${analyzed.length}</b> / ${totalCount} rakip analiz edildi
            ${(noGoogle.length || noReviews.length) ? ` · <span class="bp-sub-warn">${noGoogle.length + noReviews.length} kullanılabilir veri yok</span>` : ''}
            ${pending.length ? ` · <span class="bp-sub-pending">${pending.length} bekliyor</span>` : ''}
          </div>
        </div>
        ${allDone
          ? `<button class="bp-run">${icon('refresh',13)} Önbelleği yenile</button>`
          : `<div class="bp-running"><span class="spinner spinner-sm"></span> Analiz ediliyor…</div>`}
      </div>
      <div class="bp-body"></div>
    `;
    const runBtn = bulkPanel.querySelector('.bp-run');
    if (runBtn) runBtn.onclick = () => {
      // Tüm cache'i temizle ve baştan
      targets.forEach(c => cdCacheClear(c));
      runBulkAnalysis(targets, true);
    };
    const body = bulkPanel.querySelector('.bp-body');
    if (analyzed.length) renderAggregate(body, analyzed);
    else body.innerHTML = `<div class="bp-hint">Yapay zekâ analizi başlatıldı, sonuçlar geldikçe burada görünecek.</div>`;
  }

  function renderLiveStage(c, place, ai, progress) {
    const body = bulkPanel.querySelector('.bp-body');
    if (!body) return;
    const photo = place?.photos?.[0]
      ? GoogleServices.photoUrl(place.photos[0].name, 600)
      : '';
    const reviews = (place?.reviews || []).slice(0, 3);
    const tehLvl = (ai?.tehdit_seviyesi||'').toLowerCase();
    const tehTone = tehLvl==='yüksek' ? 'high' : tehLvl==='orta' ? 'mid' : (tehLvl==='düşük' ? 'low' : '');
    const pctVal = Math.round(progress.done / progress.total * 100);

    body.innerHTML = `
      <div class="bls-stage">
        <div class="bls-progress-row">
          <div class="bls-prog-info">${progress.done} / ${progress.total} · <b>${esc(c.name)}</b></div>
          <div class="bls-prog-status">${esc(progress.status)}</div>
        </div>
        <div class="bls-prog-bar"><div class="bls-prog-fill" style="width:${pctVal}%"></div></div>

        <div class="bls-card" data-key="${esc(c.id||c.name)}">
          ${photo
            ? `<div class="bls-photo"><img src="${photo}" alt="" /></div>`
            : `<div class="bls-photo bls-photo-empty">${esc((c.name||'?')[0])}</div>`}
          <div class="bls-info">
            <div class="bls-name">${esc(c.name)}</div>
            <div class="bls-meta">
              ${place?.rating ? `<span class="bls-rate">${place.rating.toFixed(1)}★</span>` : ''}
              ${place?.reviewCount ? `<span class="bls-count">${place.reviewCount.toLocaleString('tr-TR')} yorum</span>` : ''}
              ${c.dist ? `<span class="bls-dist">${c.dist} m</span>` : ''}
            </div>
            ${ai ? `<div class="bls-ai-summary">${esc((ai.ozet||'').slice(0,180))}</div>` : '<div class="bls-ai-summary bls-shimmer">Yorumlar değerlendiriliyor…</div>'}
          </div>
        </div>

        ${reviews.length ? `
        <div class="bls-reviews">
          ${reviews.map((r,i) => `
            <div class="bls-rev" style="animation-delay:${i*0.25}s">
              <div class="bls-rev-head">
                <span class="bls-rev-stars">${'★'.repeat(r.rating)}<span class="off">${'★'.repeat(5-r.rating)}</span></span>
                <span class="bls-rev-author">${esc(r.author||'')}</span>
              </div>
              <div class="bls-rev-text">${esc((r.text||'').slice(0,200))}${(r.text||'').length>200?'…':''}</div>
            </div>
          `).join('')}
        </div>` : ''}

        ${ai ? `
        <div class="bls-ai-burst">
          ${tehTone ? `<span class="bls-chip threat ${tehTone}">Tehdit: ${esc((ai.tehdit_seviyesi||'').toUpperCase())}</span>` : ''}
          ${(ai.zayif_yonler||[]).slice(0,2).map(w => `<span class="bls-chip neg">⚠ ${esc(w.baslik)}</span>`).join('')}
          ${(ai.guclu_yonler||[]).slice(0,2).map(s => `<span class="bls-chip pos">✓ ${esc(s.baslik)}</span>`).join('')}
          ${(ai.aksiyon_onerileri||[]).slice(0,1).map(a => `<span class="bls-chip act">→ ${esc(a.baslik)}</span>`).join('')}
        </div>` : ''}
      </div>
    `;
  }

  const BULK_CONCURRENCY = 12; // Tier 1 ile rahatlıkla 12 paralel worker

  function updateBulkHead(targets) {
    const sub = bulkPanel.querySelector('.bp-sub');
    if (!sub) return;
    const { analyzed, pending, noGoogle, noReviews } = classifyTargets(targets);
    sub.innerHTML = `
      <b>${analyzed.length}</b> / ${targets.length} rakip analiz edildi
      ${(noGoogle.length || noReviews.length) ? ` · <span class="bp-sub-warn">${noGoogle.length + noReviews.length} kullanılabilir veri yok</span>` : ''}
      ${pending.length ? ` · <span class="bp-sub-pending">${pending.length} bekliyor</span>` : ''}
    `;
  }

  async function processOne(c) {
    let cache = cdCacheLoad(c);
    try {
      if (!cache || !cache.place) {
        const data = await GoogleServices.fetchFor(c.name, c.lat, c.lng);
        if (!data) {
          cdCacheSave(c, { status: 'no_google' });
          return { c, place: null, ai: null, status: 'no_google' };
        }
        cdCacheSave(c, { place: data });
        cache = cdCacheLoad(c);
      }
      if (!cache.place.reviews || !cache.place.reviews.length) {
        cdCacheSave(c, { status: 'no_reviews', place: cache.place });
        return { c, place: cache.place, ai: null, status: 'no_reviews' };
      }
      if (!cache.ai) {
        const ai = await GoogleServices.analyzeReviews(cache.place.reviews, c.name);
        cdCacheSave(c, { ai });
        cache = cdCacheLoad(c);
      }
      return { c, place: cache.place, ai: cache.ai, status: 'ok' };
    } catch (e) {
      console.warn('Bulk analiz hatası:', c.name, e.message);
      return { c, place: cache?.place || null, ai: null, status: 'error' };
    }
  }

  async function runBulkAnalysis(targets, forceUI = false) {
    if (bulkRunning) return;
    const { pending } = classifyTargets(targets);
    if (!pending.length && !forceUI) {
      renderBulkPanel(lastResultList || targets);
      return;
    }
    bulkRunning = true;
    renderBulkPanel(lastResultList || targets);

    const total = pending.length;
    let done = 0;
    let cursor = 0;

    async function worker() {
      while (cursor < pending.length) {
        const c = pending[cursor++];
        const result = await processOne(c);
        done++;
        const statusLbl =
          result.status === 'no_google'  ? "Google'da bulunamadı" :
          result.status === 'no_reviews' ? 'Yorum yok · atlandı' :
          result.status === 'error'      ? 'Hata · atlandı' :
          result.ai ? 'Analiz tamamlandı ✓' : 'Tamamlandı';
        // Sahneyi son tamamlanan ile güncelle + üst sayacı tazele
        renderLiveStage(result.c, result.place, result.ai, { done, total, status: statusLbl });
        updateBulkHead(targets);
        // Her 5 itemde tabloyu tazele
        if (done % 5 === 0 || done === total) {
          if (lastResultList) renderList(lastResultList);
        }
      }
    }

    const workers = Array.from({ length: Math.min(BULK_CONCURRENCY, pending.length) }, () => worker());
    await Promise.all(workers);

    bulkRunning = false;
    renderBulkPanel(lastResultList || targets);
    if (lastResultList) renderList(lastResultList);
  }

  function aggregateAi(competitors) {
    const items = competitors
      .map(c => ({ c, cache: cdCacheLoad(c) }))
      .filter(x => x.cache && x.cache.ai);

    const threat = { yüksek: 0, orta: 0, düşük: 0 };
    let sumPos = 0, sumNeu = 0, sumNeg = 0, sentN = 0;
    const strongMap = new Map();
    const weakMap = new Map();
    const productMap = new Map();
    const menuMap = new Map();
    const actionMap = new Map();
    const atmosphereMap = new Map();
    const highRisk = [];
    const usps = []; // { c, place, usp, ai }
    const audienceSum = { ogrenci:0, aile:0, cift:0, profesyonel:0, grup_arkadas:0 };
    const categorySum = { yemek_kalitesi:0, servis:0, fiyat_performans:0, atmosfer:0, hijyen:0, konum:0 };
    let audienceN = 0, categoryN = 0;
    const trend = { yükselen:0, sabit:0, düşen:0 };
    const trendRising = []; // yükselen rakipler { c, ai }
    const packagingMap = { iyi:0, orta:0, kötü:0, bilinmiyor:0 };
    let returnSum = 0, returnN = 0;
    const returnTop = []; // { c, score, place }

    const norm = s => (s||'').toString().trim().toLowerCase().replace(/[.,!?;:]/g,'').replace(/\s+/g,' ');

    for (const { c, cache } of items) {
      const a = cache.ai;
      const lvl = (a.tehdit_seviyesi||'').toLowerCase();
      if (lvl in threat) threat[lvl]++;
      if (lvl === 'yüksek') highRisk.push({ c, ai: a, place: cache.place });

      const s = a.sentiment || {};
      if (typeof s.olumlu === 'number') {
        sumPos += s.olumlu||0; sumNeu += s.notr||0; sumNeg += s.olumsuz||0; sentN++;
      }
      (a.guclu_yonler||[]).forEach(x => {
        const k = norm(x.baslik); if (!k) return;
        const cur = strongMap.get(k) || { baslik: x.baslik, count: 0, kanit: x.kanit||'', sources: [] };
        cur.count++;
        cur.sources.push({ c, place: cache.place, kanit: x.kanit || '' });
        if (!cur.kanit && x.kanit) cur.kanit = x.kanit;
        strongMap.set(k, cur);
      });
      (a.zayif_yonler||[]).forEach(x => {
        const k = norm(x.baslik); if (!k) return;
        const cur = weakMap.get(k) || { baslik: x.baslik, count: 0, kanit: x.kanit||'', sources: [] };
        cur.count++;
        cur.sources.push({ c, place: cache.place, kanit: x.kanit || '' });
        if (!cur.kanit && x.kanit) cur.kanit = x.kanit;
        weakMap.set(k, cur);
      });
      (a.siklikla_bahsedilen_urunler||[]).forEach(p => {
        const k = norm(p); if (!k) return;
        productMap.set(k, { name: p, count: (productMap.get(k)?.count||0) + 1 });
      });
      (a.aksiyon_onerileri||[]).forEach(x => {
        const k = norm(x.baslik); if (!k) return;
        const cur = actionMap.get(k) || { baslik: x.baslik, count: 0, neden: x.neden||'', etki: x.etki||'', comps: new Set() };
        cur.count++; cur.comps.add(c.name);
        if (!cur.neden && x.neden) cur.neden = x.neden;
        if (!cur.etki && x.etki) cur.etki = x.etki;
        actionMap.set(k, cur);
      });

      // YENİ: Menü tahmini
      (a.menu_tahmini||[]).forEach(p => {
        const k = norm(p); if (!k) return;
        menuMap.set(k, { name: p, count: (menuMap.get(k)?.count||0) + 1 });
      });

      // YENİ: Atmosfer etiketleri (rakip listesi ile)
      (a.atmosfer_etiketleri||[]).forEach(t => {
        const k = norm(t); if (!k) return;
        const cur = atmosphereMap.get(k) || { name: t, count: 0, comps: [] };
        cur.count++;
        cur.comps.push({ c, place: cache.place, ai: a });
        atmosphereMap.set(k, cur);
      });

      // YENİ: Hedef kitle (ortalama için topla)
      if (a.hedef_kitle && typeof a.hedef_kitle === 'object') {
        let any = false;
        Object.keys(audienceSum).forEach(k => {
          const v = +a.hedef_kitle[k];
          if (Number.isFinite(v)) { audienceSum[k] += v; any = true; }
        });
        if (any) audienceN++;
      }

      // YENİ: Kategori dağılımı (ortalama için topla)
      if (a.kategori_dagilimi && typeof a.kategori_dagilimi === 'object') {
        let any = false;
        Object.keys(categorySum).forEach(k => {
          const v = +a.kategori_dagilimi[k];
          if (Number.isFinite(v)) { categorySum[k] += v; any = true; }
        });
        if (any) categoryN++;
      }

      // YENİ: Trend
      const tyon = (a.trend?.yon || '').toLowerCase();
      if (tyon in trend) trend[tyon]++;
      if (tyon === 'yükselen') trendRising.push({ c, ai: a, place: cache.place });

      // YENİ: Paket servis
      const pk = (a.paket_servis_kalitesi || 'bilinmiyor').toLowerCase();
      if (pk in packagingMap) packagingMap[pk]++;

      // YENİ: Tekrar gelme niyeti
      const rg = +a.tekrar_gelme_niyeti;
      if (Number.isFinite(rg)) {
        returnSum += rg; returnN++;
        returnTop.push({ c, score: rg, place: cache.place, ai: a });
      }

      // YENİ: USP
      if (a.usp && a.usp.trim()) {
        usps.push({ c, place: cache.place, usp: a.usp, ai: a });
      }
    }

    const sortByCount = (m) => Array.from(m.values()).sort((a,b) => b.count - a.count);

    const avgObj = (obj, n) => {
      const out = {};
      Object.keys(obj).forEach(k => { out[k] = n ? Math.round(obj[k]/n) : 0; });
      return out;
    };

    return {
      total: items.length,
      threat,
      sentiment: sentN ? { olumlu: Math.round(sumPos/sentN), notr: Math.round(sumNeu/sentN), olumsuz: Math.round(sumNeg/sentN) } : null,
      strengths: sortByCount(strongMap),
      weaknesses: sortByCount(weakMap),
      products: sortByCount(productMap),
      menu: sortByCount(menuMap),
      atmosphere: sortByCount(atmosphereMap),
      audience: audienceN ? avgObj(audienceSum, audienceN) : null,
      categories: categoryN ? avgObj(categorySum, categoryN) : null,
      trend,
      trendRising: trendRising.sort((a,b) => (b.place?.reviewCount||0) - (a.place?.reviewCount||0)),
      packaging: packagingMap,
      returnAvg: returnN ? Math.round(returnSum/returnN) : 0,
      returnTop: returnTop.sort((a,b) => b.score - a.score).slice(0, 5),
      usps,
      actions: sortByCount(actionMap),
      highRisk,
    };
  }

  /* AI kanıt metninden "yorum [N]" referansını çekip o yorumu döndür */
  function resolveEvidenceReview(kanit, place) {
    if (!kanit || !place?.reviews) return null;
    // "yorum [3]", "[1] ve [3]", "Yorum [2]" → ilk numarayı yakala
    const m = kanit.match(/\[(\d+)\]/);
    if (!m) return null;
    const idx = parseInt(m[1], 10) - 1;
    return place.reviews[idx] || null;
  }

  function renderInsightItem(x, tone, key) {
    const sources = x.sources || [];
    return `
      <li class="bp-li bp-li-${tone}" data-key="${key}">
        <button class="bp-li-toggle">
          <div class="bp-li-top">
            <b>${esc(x.baslik)}</b>
            <span class="bp-li-cnt">${x.count} rakipte</span>
          </div>
          ${x.kanit ? `<div class="bp-li-evi">${esc(x.kanit)}</div>` : ''}
          ${sources.length ? `<div class="bp-li-more">${sources.length} kaynak göster ▾</div>` : ''}
        </button>
        ${sources.length ? `<div class="bp-li-sources">${sources.map((s,i) => {
          const rev = resolveEvidenceReview(s.kanit, s.place);
          const photo = s.place?.photos?.[0]
            ? GoogleServices.photoUrl(s.place.photos[0].name, 280)
            : '';
          return `
            <div class="bp-src" data-name="${esc(s.c.name)}">
              ${photo ? `<div class="bp-src-photo"><img src="${photo}" alt="" loading="lazy" /></div>` : ''}
              <div class="bp-src-body">
                <button class="bp-src-name" data-name="${esc(s.c.name)}">
                  ${esc(s.c.name)}
                  ${s.place?.rating ? `<span class="bp-src-rate">${s.place.rating.toFixed(1)}★</span>` : ''}
                </button>
                ${rev ? `
                  <div class="bp-src-rev">
                    <div class="bp-src-rev-head">
                      <span class="bp-src-rev-stars">${'★'.repeat(rev.rating)}<span class="off">${'★'.repeat(5-rev.rating)}</span></span>
                      <span class="bp-src-rev-author">${esc(rev.author||'')}</span>
                    </div>
                    <div class="bp-src-rev-text">"${esc(rev.text||'')}"</div>
                  </div>` : (s.kanit ? `<div class="bp-src-kanit">${esc(s.kanit)}</div>` : '')}
              </div>
            </div>
          `;
        }).join('')}</div>` : ''}
      </li>
    `;
  }

  const AUDIENCE_LABELS = {
    ogrenci: 'Öğrenci', aile: 'Aile', cift: 'Çift', profesyonel: 'Profesyonel', grup_arkadas: 'Grup/Arkadaş'
  };
  const CATEGORY_LABELS = {
    yemek_kalitesi: 'Yemek Kalitesi', servis: 'Servis', fiyat_performans: 'Fiyat/Performans',
    atmosfer: 'Atmosfer', hijyen: 'Hijyen', konum: 'Konum'
  };

  function renderAudienceBlock(audience) {
    const entries = Object.entries(audience).sort((a,b) => b[1] - a[1]);
    const max = Math.max(...entries.map(e => e[1]), 1);
    return `
      <div class="bp-block">
        <div class="bp-block-h">Bölge Müşteri Profili</div>
        <div class="bp-block-sub">Rakiplerin yorumlarından çıkarılan tipik müşteri kitlesi · ortalama</div>
        <div class="bp-aud">${entries.map(([k,v]) => `
          <div class="bp-aud-row">
            <div class="bp-aud-l">${esc(AUDIENCE_LABELS[k]||k)}</div>
            <div class="bp-aud-bar">
              <div class="bp-aud-fill" style="width:${Math.round(v/max*100)}%"></div>
            </div>
            <div class="bp-aud-v">%${v}</div>
          </div>
        `).join('')}</div>
      </div>
    `;
  }

  function renderCategoriesBlock(categories) {
    const entries = Object.entries(categories).sort((a,b) => b[1] - a[1]);
    return `
      <div class="bp-block">
        <div class="bp-block-h">Rakiplerin Performans Karnesi</div>
        <div class="bp-block-sub">Her boyutta bölgedeki ortalama skor · düşük olanlar bizim için fırsat</div>
        <div class="bp-cat-grid">${entries.map(([k,v]) => {
          const tone = v >= 75 ? 'high' : v >= 50 ? 'mid' : 'low';
          return `
            <div class="bp-cat ${tone}">
              <div class="bp-cat-v">${v}<span>/100</span></div>
              <div class="bp-cat-l">${esc(CATEGORY_LABELS[k]||k)}</div>
              <div class="bp-cat-ring"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15.9" class="bg"/><circle cx="18" cy="18" r="15.9" class="fg" stroke-dasharray="${v},100"/></svg></div>
            </div>
          `;
        }).join('')}</div>
      </div>
    `;
  }

  function renderTrendBlock(a, competitors) {
    const total = a.trend.yükselen + a.trend.sabit + a.trend.düşen;
    if (!total) return '';
    return `
      <div class="bp-block">
        <div class="bp-block-h">Rakip Momentum Haritası</div>
        <div class="bp-block-sub">Son yorumlar eski yorumlara göre · yükselenler dikkat, düşenler fırsat</div>
        <div class="bp-trend-grid">
          <div class="bp-trend-stat up">
            <div class="bp-trend-v">${a.trend.yükselen}</div>
            <div class="bp-trend-l">▲ Yükselen</div>
          </div>
          <div class="bp-trend-stat flat">
            <div class="bp-trend-v">${a.trend.sabit}</div>
            <div class="bp-trend-l">— Sabit</div>
          </div>
          <div class="bp-trend-stat down">
            <div class="bp-trend-v">${a.trend.düşen}</div>
            <div class="bp-trend-l">▼ Düşen</div>
          </div>
        </div>
        ${a.trendRising.length ? `
        <div class="bp-trend-rising">
          <div class="bp-trend-rising-t">⚡ Hızlı Yükselen Rakipler:</div>
          <div class="bp-risk-list">${a.trendRising.slice(0,6).map(h => `
            <button class="bp-risk rising" data-name="${esc(h.c.name)}">
              <b>▲ ${esc(h.c.name)}</b>
              <span>${h.place?.rating?.toFixed(1)||'?'}★ · ${h.place?.reviewCount||0} yorum · ${h.c.dist} m</span>
            </button>
          `).join('')}</div>
        </div>` : ''}
      </div>
    `;
  }

  function renderLoyaltyBlock(a, competitors) {
    return `
      <div class="bp-block">
        <div class="bp-block-h">Müşteri Sadakati</div>
        <div class="bp-block-sub">Tekrar gelme niyeti · sadık müşteri yaratabilen rakipler en güçlü konumdadır</div>
        <div class="bp-loyalty">
          <div class="bp-loyalty-avg">
            <div class="bp-loyalty-v">%${a.returnAvg}</div>
            <div class="bp-loyalty-l">Bölge ortalaması</div>
          </div>
          <div class="bp-loyalty-top">
            <div class="bp-loyalty-top-t">En sadık müşterili rakipler:</div>
            <div class="bp-risk-list">${a.returnTop.map(h => `
              <button class="bp-risk loyalty" data-name="${esc(h.c.name)}">
                <b>${esc(h.c.name)}</b>
                <span>%${h.score} tekrar · ${h.place?.rating?.toFixed(1)||'?'}★</span>
              </button>
            `).join('')}</div>
          </div>
        </div>
      </div>
    `;
  }

  function renderAggregate(host, competitors) {
    const a = aggregateAi(competitors);
    const sent = a.sentiment || { olumlu:0, notr:0, olumsuz:0 };
    const totalThreat = a.threat.yüksek + a.threat.orta + a.threat.düşük;
    const pct = (n) => totalThreat ? Math.round(n/totalThreat*100) : 0;

    host.innerHTML = `
      <div class="bp-grid">
        <div class="bp-stat">
          <div class="bp-stat-l">Analiz edilen</div>
          <div class="bp-stat-v">${a.total} <span>rakip</span></div>
        </div>
        <div class="bp-stat">
          <div class="bp-stat-l">Ortalama olumlu yorum</div>
          <div class="bp-stat-v" style="color:var(--green)">%${sent.olumlu}</div>
        </div>
        <div class="bp-stat">
          <div class="bp-stat-l">Yüksek tehdit</div>
          <div class="bp-stat-v" style="color:#b14545">${a.threat.yüksek}</div>
        </div>
        <div class="bp-stat">
          <div class="bp-stat-l">Orta tehdit</div>
          <div class="bp-stat-v" style="color:#a87a1f">${a.threat.orta}</div>
        </div>
      </div>

      <div class="bp-threat-bar">
        <div class="bp-tb-h">Tehdit Dağılımı</div>
        <div class="bp-tb">
          <span class="seg high" style="width:${pct(a.threat.yüksek)}%" title="Yüksek: ${a.threat.yüksek}"></span>
          <span class="seg mid"  style="width:${pct(a.threat.orta)}%"   title="Orta: ${a.threat.orta}"></span>
          <span class="seg low"  style="width:${pct(a.threat.düşük)}%"  title="Düşük: ${a.threat.düşük}"></span>
        </div>
        <div class="bp-tb-leg">
          <span><i class="dot high"></i>Yüksek ${a.threat.yüksek}</span>
          <span><i class="dot mid"></i>Orta ${a.threat.orta}</span>
          <span><i class="dot low"></i>Düşük ${a.threat.düşük}</span>
        </div>
      </div>

      <div class="bp-twocol">
        <div class="bp-block">
          <div class="bp-block-h pos">Rakiplerin Güçlü Yönleri</div>
          <div class="bp-block-sub">Tıkla → hangi rakipte ve hangi kanıtla geçtiğini gör</div>
          ${a.strengths.length ? `<ul class="bp-list">${a.strengths.slice(0,6).map((x,i) => renderInsightItem(x, 'pos', `s-${i}`)).join('')}</ul>` : `<div class="bp-empty">Belirgin ortak güçlü yön yok.</div>`}
        </div>
        <div class="bp-block">
          <div class="bp-block-h neg">Rakiplerin Zayıf Yönleri</div>
          <div class="bp-block-sub">Bunlar bizim için fırsat penceresi · detay için tıkla</div>
          ${a.weaknesses.length ? `<ul class="bp-list">${a.weaknesses.slice(0,6).map((x,i) => renderInsightItem(x, 'neg', `w-${i}`)).join('')}</ul>` : `<div class="bp-empty">Belirgin ortak zayıflık yok.</div>`}
        </div>
      </div>

      ${a.audience ? renderAudienceBlock(a.audience) : ''}

      ${a.atmosphere.length ? `
      <div class="bp-block">
        <div class="bp-block-h">Bölgenin Atmosfer Profili</div>
        <div class="bp-block-sub">Müşteriler buradaki mekanları nasıl tarif ediyor · <b>tıkla → hangi rakiplerde geçtiğini gör</b></div>
        <div class="bp-chips">${a.atmosphere.slice(0,12).map((t,i) => `
          <button class="bp-chip atm bp-chip-clickable" data-atm="${i}" title="${t.count} rakipte geçiyor — tıkla ve gör">
            ${esc(t.name.replace(/_/g,' '))} <em>×${t.count}</em>
          </button>
        `).join('')}</div>
      </div>` : ''}

      ${a.products.length ? `
      <div class="bp-block">
        <div class="bp-block-h">Bölgede Sık Bahsedilen Ürünler</div>
        <div class="bp-block-sub">Müşterilerin aklında olan kategoriler</div>
        <div class="bp-chips">${a.products.slice(0,15).map(p => `
          <span class="bp-chip">${esc(p.name)} <em>×${p.count}</em></span>
        `).join('')}</div>
      </div>` : ''}

      ${a.menu.length ? `
      <div class="bp-block">
        <div class="bp-block-h">Rakiplerin Menü Haritası</div>
        <div class="bp-block-sub">Yorumlardan çıkarılan spesifik ürünler · kendi menünle kıyasla</div>
        <div class="bp-chips">${a.menu.slice(0,30).map(p => `
          <span class="bp-chip menu">${esc(p.name)} <em>×${p.count}</em></span>
        `).join('')}</div>
      </div>` : ''}

      ${a.usps.length ? `
      <div class="bp-block">
        <div class="bp-block-h">Rakiplerin USP Haritası</div>
        <div class="bp-block-sub">Her rakibin tek satış noktası — ne ile rekabet ettiğini bil</div>
        <div class="bp-usp-list">${a.usps.slice(0,12).map(u => `
          <div class="bp-usp" data-name="${esc(u.c.name)}">
            <div class="bp-usp-head">
              <b>${esc(u.c.name)}</b>
              ${u.place?.rating ? `<span class="bp-usp-rate">${u.place.rating.toFixed(1)}★</span>` : ''}
            </div>
            <div class="bp-usp-text">${esc(u.usp)}</div>
          </div>
        `).join('')}</div>
      </div>` : ''}

      ${a.actions.length ? `
      <div class="bp-block">
        <div class="bp-block-h">Stratejik Aksiyonlar</div>
        <div class="bp-block-sub">AI'ın tüm rakiplerden derlediği, önceliklendirilmiş öneriler</div>
        <div class="bp-actions">${a.actions.slice(0,8).map((x,i) => `
          <div class="bp-act">
            <div class="bp-act-num">${i+1}</div>
            <div class="bp-act-body">
              <div class="bp-act-t">${esc(x.baslik)} <span class="bp-act-cnt">${x.count}×</span></div>
              ${x.neden ? `<div class="bp-act-d"><b>Neden:</b> ${esc(x.neden)}</div>` : ''}
              ${x.etki  ? `<div class="bp-act-d"><b>Etki:</b> ${esc(x.etki)}</div>`  : ''}
            </div>
          </div>
        `).join('')}</div>
      </div>` : ''}

      ${a.highRisk.length ? `
      <div class="bp-block">
        <div class="bp-block-h danger">Yüksek Riskli Rakipler</div>
        <div class="bp-block-sub">Yakın takip gerektiren işletmeler · tıklayarak detay aç</div>
        <div class="bp-risk-list">${a.highRisk.map(h => `
          <button class="bp-risk" data-name="${esc(h.c.name)}">
            <b>${esc(h.c.name)}</b>
            <span>${h.c.dist} m · ${(h.place?.rating||0).toFixed(1)}★ · ${h.place?.reviewCount||0} yorum</span>
          </button>
        `).join('')}</div>
      </div>` : ''}
    `;
    host.querySelectorAll('.bp-risk').forEach(b => {
      b.onclick = () => {
        const name = b.dataset.name;
        const c = competitors.find(x => x.name === name);
        if (c) openCompetitorDetail(c);
      };
    });
    // Güçlü/Zayıf yön kartlarını aç-kapa
    host.querySelectorAll('.bp-li').forEach(li => {
      const toggle = li.querySelector('.bp-li-toggle');
      if (toggle) toggle.onclick = (e) => {
        // Eğer iç kartlardan birine tıklanmışsa atla
        if (e.target.closest('.bp-src-name')) return;
        li.classList.toggle('open');
        const more = li.querySelector('.bp-li-more');
        if (more) more.textContent = li.classList.contains('open')
          ? `${li.querySelectorAll('.bp-src').length} kaynak gizle ▴`
          : `${li.querySelectorAll('.bp-src').length} kaynak göster ▾`;
      };
    });
    // Kaynak rakip ismine tıklayınca drawer
    host.querySelectorAll('.bp-src-name').forEach(b => {
      b.onclick = (e) => {
        e.stopPropagation();
        const name = b.dataset.name;
        const c = competitors.find(x => x.name === name) || (lastResultList||[]).find(x => x.name === name);
        if (c) openCompetitorDetail(c);
      };
    });
    // Fotoğrafa tıklayınca da aynı şey
    host.querySelectorAll('.bp-src-photo').forEach(ph => {
      ph.onclick = (e) => {
        e.stopPropagation();
        const src = ph.closest('.bp-src');
        const name = src?.dataset.name;
        const c = competitors.find(x => x.name === name) || (lastResultList||[]).find(x => x.name === name);
        if (c) openCompetitorDetail(c);
      };
    });
    // USP kartlarına tıklayınca rakip detay
    host.querySelectorAll('.bp-usp').forEach(el => {
      el.onclick = () => {
        const name = el.dataset.name;
        const c = competitors.find(x => x.name === name) || (lastResultList||[]).find(x => x.name === name);
        if (c) openCompetitorDetail(c);
      };
    });
    // Atmosfer chip'ine tıklayınca o etiketi içeren rakipleri göster
    host.querySelectorAll('.bp-chip.bp-chip-clickable[data-atm]').forEach(b => {
      b.onclick = () => {
        const i = +b.dataset.atm;
        const tag = a.atmosphere[i];
        if (tag) openAtmosphereModal(tag);
      };
    });
  }

  let lastResultList = null;

  // Supabase bootstrap bittiğinde mevcut listeyi yeniden render et — cache görünür olsun
  window.addEventListener('supabase-cache-loaded', () => {
    if (lastResultList) {
      try { renderList(lastResultList); } catch(_) {}
      try { renderBulkPanel(lastResultList); } catch(_) {}
    }
  });

  async function doScan() {
    const r = currentRadius;
    const loc = (typeof OurRestaurant !== 'undefined' && OurRestaurant.get()) || MOCK.restaurantLocation;
    showLoading();
    try {
      const list = await CompetitorScan.scan(loc.lat, loc.lng, r, {
        ourCuisine: 'pizza;italian;coffee_shop',
        force: true,
      });
      // Önce paylaşılan cache'i Supabase'den batch hydrate et —
      // başka kullanıcıların analiz ettiği rakipler API çağrısı atmadan kullanılsın
      if (typeof SupabaseSync !== 'undefined') {
        try {
          const n = await SupabaseSync.hydrate(list);
          if (n > 0) console.log(`[Supabase] Bölgedeki ${n} rakip paylaşılan cache'ten geldi (API'ye gitmedi).`);
        } catch (e) { /* sessizce geç */ }
      }
      renderResults(list, r);
    } catch (e) {
      console.error(e);
      showError(e);
    }
  }

  // İlk render: container DOM'a girip layout hesaplanınca
  requestAnimationFrame(() => requestAnimationFrame(() => {
    initMap();
    doScan();
  }));

  return wrap;
}

/* ─── MENÜ CASUSU · Rakip menü zekâsı + web araştırması ──────── */
function menuSpyWidget(opts = {}) {
  const radius = opts.radius || 1500;
  const wrap = h('div', 'ms-wrap');

  wrap.innerHTML = `
    <div class="ms-ctrl">
      <div class="ms-ctrl-title">
        <span class="ms-dot"></span>
        <b>Menü Zekâsı</b>
        <span class="ms-src">${radius} m yarıçapındaki rakipler · review + Gemini Google Search + Instagram derinleştirme</span>
      </div>
      <div class="ms-ctrl-actions">
        <button class="ms-bulk-btn">${icon('sparkle',14)} Tümünü Derinleştir</button>
        <button class="ms-refresh">${icon('refresh',14)} Yenile</button>
      </div>
    </div>
    <div class="ms-state ms-state-loading">${icon('refresh',14)} Rakipler taranıyor…</div>
    <div class="ms-progress" style="display:none">
      <div class="ms-progress-h">
        <span class="ms-progress-l"><span class="ms-progress-dot"></span> <b>Bulk araştırma</b> <span class="ms-progress-cur"></span></span>
        <span class="ms-progress-cnt">0 / 0</span>
      </div>
      <div class="ms-progress-bar"><div class="ms-progress-fill"></div></div>
      <div class="ms-progress-log"></div>
    </div>
    <div class="ms-tabs" style="display:none">
      <button class="ms-tab active" data-tab="intel">${icon('list',12)} Menü Zekâsı</button>
      <button class="ms-tab" data-tab="compare">${icon('users',12)} Karşılaştırma <span class="ms-tab-cnt"></span></button>
    </div>
    <div class="ms-body" style="display:none"></div>
    <div class="ms-compare" style="display:none"></div>
  `;
  const stateEl = wrap.querySelector('.ms-state');
  const bodyEl  = wrap.querySelector('.ms-body');
  const compareEl = wrap.querySelector('.ms-compare');
  const tabsEl = wrap.querySelector('.ms-tabs');
  const progressEl = wrap.querySelector('.ms-progress');
  const refreshBtn = wrap.querySelector('.ms-refresh');
  const bulkBtn = wrap.querySelector('.ms-bulk-btn');

  async function load(force = false) {
    stateEl.style.display = '';
    bodyEl.style.display = 'none';
    stateEl.className = 'ms-state ms-state-loading';
    stateEl.innerHTML = `${icon('refresh',14)} Rakipler taranıyor…`;
    try {
      const loc = (typeof OurRestaurant !== 'undefined' && OurRestaurant.get()) || MOCK.restaurantLocation;
      const list = await CompetitorScan.scan(loc.lat, loc.lng, radius, {
        ourCuisine: 'pizza;italian;coffee_shop',
        force,
      });
      if (!list?.length) {
        stateEl.className = 'ms-state ms-state-empty';
        stateEl.textContent = 'Bu yarıçapta rakip bulunamadı.';
        return;
      }
      currentList = list;
      // Önbelleğe alınan AI'leri al; yoksa boş aggregate yine çalışır
      const intel = MenuSpy.aggregate(list);
      renderIntel(intel, list);
      renderCompare(list);
      stateEl.style.display = 'none';
      tabsEl.style.display = '';
      bodyEl.style.display = '';
      compareEl.style.display = 'none';

      // Otomatik derinleştirme — cache'te olmayanları arka planda araştır
      const uncached = list.filter(c => !MenuSpy.loadResearch(c));
      if (uncached.length) {
        // Kısa bir gecikme ile başlat ki UI önce yerleşsin
        setTimeout(() => runBulkResearch({ auto: true }), 600);
      }
    } catch (e) {
      stateEl.className = 'ms-state ms-state-error';
      stateEl.innerHTML = `<b>Tarama başarısız:</b> ${esc(e.message || String(e))}`;
    }
  }
  let currentList = null;

  function categoryIcon(cat) {
    return ({pizza:'utensils', makarna:'utensils', kahve:'coffee', icecek:'coffee',
      salata:'tree', tatli:'sparkle', sandwic:'package', kahvalti:'sparkle',
      aperatif:'zap', diger:'list'})[cat] || 'list';
  }

  /* ─── Sahip-dostu içgörü üretici ─────────────────────────────────
   * Aggregate + her rakibin cache'lenmiş web araştırması verisinden,
   * dükkan sahibinin saniyede anlayacağı 4-6 punchline çıkarır. */
  function buildOwnerInsights(a, list) {
    const insights = [];
    const research = list.map(c => ({ c, r: MenuSpy.loadResearch(c) })).filter(x => x.r);
    const rCount = research.length;

    // 1) Yüksek tehdit
    const highThreat = a.perRival.filter(r => (r.threat||'').toLowerCase().includes('yüksek') || (r.threat||'').toLowerCase().includes('yuksek'));
    if (highThreat.length) {
      insights.push({
        tone: 'warn', icon: 'flame',
        title: `${highThreat.length} rakip yüksek tehdit seviyesinde`,
        detail: highThreat.slice(0,3).map(r => r.c.name).join(' · '),
      });
    }

    // 2) En büyük eksik ürün fırsatı
    if (a.gaps.length) {
      const top = a.gaps[0];
      insights.push({
        tone: 'warn', icon: 'target',
        title: `"${top.name}" — ${top.count} rakipte var, sende yok`,
        detail: a.gaps.length > 1 ? `+${a.gaps.length-1} ürün daha aynı durumda` : 'Menüne eklemeyi düşün',
      });
    }

    // 3) Paket servis platform yaygınlığı
    const platCount = {};
    research.forEach(({r}) => (r.paket_servis?.platformlar||[]).forEach(p => { platCount[p] = (platCount[p]||0)+1; }));
    const topPlat = Object.entries(platCount).sort((x,y) => y[1]-x[1])[0];
    if (topPlat && rCount >= 3) {
      const pct = Math.round(topPlat[1]/rCount*100);
      if (pct >= 50) {
        insights.push({
          tone: pct >= 70 ? 'warn' : 'info', icon: 'package',
          title: `Rakiplerin %${pct}'i ${topPlat[0]} üzerinde`,
          detail: `${topPlat[1]}/${rCount} rakip · sen de değerlendir`,
        });
      }
    }

    // 4) Diyet seçenekleri
    const dietCount = { vegan:0, vejetaryen:0, glutensiz:0 };
    research.forEach(({r}) => {
      const d = r.diyet_secenekleri || {};
      if (d.vegan) dietCount.vegan++;
      if (d.vejetaryen || d.vegetaryen) dietCount.vejetaryen++;
      if (d.glutensiz || d.gluten_free) dietCount.glutensiz++;
    });
    const topDiet = Object.entries(dietCount).sort((x,y) => y[1]-x[1])[0];
    if (topDiet && topDiet[1] >= 2 && rCount >= 3) {
      const pct = Math.round(topDiet[1]/rCount*100);
      insights.push({
        tone: 'info', icon: 'tree',
        title: `${topDiet[1]} rakipte ${topDiet[0]} seçeneği var`,
        detail: `Rakiplerin %${pct}'i sunuyor — pazara giriş fırsatı olabilir`,
      });
    }

    // 5) Marka konum (premium/orta-üst rakip sayısı)
    const premiumCount = research.filter(({r}) => ['premium','orta-ust'].includes((r.marka_profili?.konum||'').toLowerCase())).length;
    if (premiumCount >= 2 && rCount >= 3) {
      insights.push({
        tone: 'info', icon: 'award',
        title: `${premiumCount} rakip premium/orta-üst segmentte`,
        detail: 'Fiyat-değer dengen rekabetçi mi gözden geçir',
      });
    }

    // 6) Fiyat algısı durumu
    const pf = a.priceFeel;
    if (pf.pahali > pf.uygun + pf.normal && pf.pahali >= 2) {
      insights.push({
        tone: 'good', icon: 'trend',
        title: `${pf.pahali} rakip "pahalı" algılanıyor`,
        detail: 'Fiyat avantajını kampanyada öne çıkar',
      });
    } else if (pf.uygun > pf.pahali && pf.uygun >= 3) {
      insights.push({
        tone: 'warn', icon: 'alert',
        title: `${pf.uygun} rakip "uygun fiyat" algılı`,
        detail: 'Fiyat baskısı yüksek — değer önerini güçlendir',
      });
    }

    // 7) En çok bahsedilen ürün
    if (a.topItems.length) {
      const top = a.topItems[0];
      const isOurs = MenuSpy.OUR_MENU.some(m => MenuSpy.normalizeName(m.ad) === top.norm);
      insights.push({
        tone: isOurs ? 'good' : 'info', icon: 'flame',
        title: `En çok bahsedilen: "${top.name}" (${top.count} rakipte)`,
        detail: isOurs ? 'Sende de var — öne çıkar' : 'Menüne ekle / öne çıkar',
      });
    }

    // 8) Analiz tamamlanma
    if (a.analyzed < a.totalCompetitors) {
      insights.push({
        tone: 'info', icon: 'refresh',
        title: `${a.totalCompetitors - a.analyzed} rakip henüz analiz edilmedi`,
        detail: 'Otomatik derinleştirme arka planda devam ediyor',
      });
    }

    return insights.slice(0, 6);
  }

  /* ─── Aksiyon önerileri ─── */
  function buildOwnerActions(a, list) {
    const acts = [];
    if (a.gaps.length >= 3) {
      acts.push({
        title: `Menüye ${Math.min(3, a.gaps.length)} yeni ürün ekle`,
        detail: a.gaps.slice(0,3).map(g => g.name).join(', '),
      });
    }
    const research = list.map(c => MenuSpy.loadResearch(c)).filter(Boolean);
    if (research.length) {
      const platSet = new Set();
      research.forEach(r => (r.paket_servis?.platformlar||[]).forEach(p => platSet.add(p)));
      if (platSet.size) {
        acts.push({
          title: 'Paket servis platformlarını değerlendir',
          detail: Array.from(platSet).slice(0,5).join(', '),
        });
      }
      const igCount = research.filter(r => r.sosyal_medya?.instagram_handle).length;
      if (igCount >= 3) {
        acts.push({
          title: `${igCount} rakibin aktif Instagram'ı var`,
          detail: 'Sosyal medya stratejini güçlendir',
        });
      }
    }
    if (a.ourOnly.length >= 3) {
      acts.push({
        title: `Diferansiyatör ürünleri öne çıkar`,
        detail: `Sadece sende olan ${a.ourOnly.length} ürünü kampanya/menü kartında vurgula`,
      });
    }
    return acts.slice(0, 4);
  }

  function renderIntel(a, list) {
    const totalCats = Object.keys(a.coverage).length;
    const ourTotal = MenuSpy.OUR_MENU.length;
    const insights = buildOwnerInsights(a, list);
    const actions  = buildOwnerActions(a, list);
    const researchedCount = list.filter(c => MenuSpy.loadResearch(c)).length;

    bodyEl.innerHTML = `
      <!-- ★ Sahibinin Özeti — en üstte, plain Türkçe içgörüler -->
      <div class="ms-summary">
        <div class="ms-summary-h">
          <div class="ms-summary-title">
            ${icon('sparkle',16)}
            <div>
              <b>Bölgenin Özeti</b>
              <span>Yapay zekânın senin için çıkardığı en önemli ${insights.length} bulgu</span>
            </div>
          </div>
          <div class="ms-summary-meta">
            <span class="ms-meta-pill"><b>${a.analyzed}/${a.totalCompetitors}</b> AI analiz</span>
            <span class="ms-meta-pill"><b>${researchedCount}</b> derin araştırma</span>
            <span class="ms-meta-pill warn"><b>${a.gaps.length}</b> eksik ürün</span>
          </div>
        </div>
        ${insights.length ? `
          <div class="ms-insights">
            ${insights.map(ins => `
              <div class="ms-insight tone-${ins.tone}">
                <div class="ms-insight-ic">${icon(ins.icon, 16)}</div>
                <div class="ms-insight-bd">
                  <div class="ms-insight-t">${esc(ins.title)}</div>
                  ${ins.detail ? `<div class="ms-insight-d">${esc(ins.detail)}</div>` : ''}
                </div>
              </div>
            `).join('')}
          </div>
        ` : `<div class="ms-empty">Yapay zekâ daha fazla veri topluyor… birkaç dakika içinde özet hazır olur.</div>`}

        ${actions.length ? `
          <div class="ms-actions">
            <div class="ms-actions-h">${icon('target',13)} <b>Sıradaki Adımlar</b></div>
            <div class="ms-actions-list">
              ${actions.map((act, i) => `
                <div class="ms-action">
                  <div class="ms-action-num">${i+1}</div>
                  <div class="ms-action-bd">
                    <div class="ms-action-t">${esc(act.title)}</div>
                    <div class="ms-action-d">${esc(act.detail)}</div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}
      </div>

      <!-- Rakip Listesi — profesyonel satır görünümü -->
      <div class="ms-card ms-rivals-card">
        <div class="ms-card-h ms-rivals-h">
          <div>${icon('users',13)} <span>Rakipler</span> <span class="ms-h-cnt">${a.perRival.length}</span></div>
          <div class="ms-rivals-legend">
            <span><i class="ms-leg-dot th-yuksek"></i>Yüksek</span>
            <span><i class="ms-leg-dot th-orta"></i>Orta</span>
            <span><i class="ms-leg-dot th-dusuk"></i>Düşük</span>
            <span class="ms-rivals-hint">Satıra tıkla → detay</span>
          </div>
        </div>
        <div class="ms-rivals-list">
          ${a.perRival.sort((x,y) => {
            const tw = (z) => ({'yüksek':3,'yuksek':3,'orta':2,'düşük':1,'dusuk':1})[(z.threat||'').toLowerCase()] || 0;
            return tw(y) - tw(x) || y.items.length - x.items.length;
          }).map(r => {
            const cached = MenuSpy.loadResearch(r.c);
            const ig = cached?.sosyal_medya?.instagram_handle;
            const followers = cached?.sosyal_medya?.tahmini_takipci;
            const platforms = cached?.paket_servis?.platformlar || [];
            const konum = cached?.marka_profili?.konum;
            const fiyat = cached?.fiyat_araligi_per_kisi;
            const threatKey = (r.threat||'düşük').replace(/[^a-zı]/g,'').toLowerCase();
            const initial = (r.c.name || '?').trim().charAt(0).toUpperCase();
            const platShort = (p) => ({yemeksepeti:'YS',getir:'GT',trendyol:'TY',migros_yemek:'MY','migros yemek':'MY'})[p?.toLowerCase()] || (p||'').slice(0,2).toUpperCase();
            return `
              <div class="ms-row ${cached ? 'is-ready' : 'is-pending'}" data-name="${esc(r.c.name)}">
                <div class="ms-row-mark">
                  <span class="ms-row-avatar">${esc(initial)}</span>
                  <span class="ms-threat-dot th-${threatKey}" title="${esc(r.threat)} tehdit"></span>
                </div>
                <div class="ms-row-main">
                  <div class="ms-row-name">${esc(r.c.name)}${r.rating ? `<span class="ms-row-rate">${r.rating.toFixed(1)} ★</span>` : ''}</div>
                  <div class="ms-row-meta">
                    ${konum ? `<span class="ms-meta-cell"><em>Konum</em>${esc(konum)}</span>` : ''}
                    ${fiyat?.min && fiyat?.max ? `<span class="ms-meta-cell"><em>Fiyat</em>${fiyat.min}–${fiyat.max} ₺</span>` : ''}
                    ${cached?.menu?.length ? `<span class="ms-meta-cell"><em>Menü</em>${cached.menu.length} ürün</span>` : ''}
                    ${ig ? `<span class="ms-meta-cell"><em>Instagram</em><a href="${esc(cached.sosyal_medya.instagram_url || '#')}" target="_blank" onclick="event.stopPropagation()">@${esc(ig.replace(/^@/,''))}</a>${followers ? ` · ${esc(followers)}` : ''}</span>` : ''}
                    ${platforms.length ? `<span class="ms-meta-cell"><em>Paket</em>${platforms.slice(0,4).map(p => `<span class="ms-plat-mini" title="${esc(p)}">${esc(platShort(p))}</span>`).join('')}</span>` : ''}
                  </div>
                </div>
                <div class="ms-row-end">
                  ${cached
                    ? `<button class="ms-row-btn ready" data-name="${esc(r.c.name)}">Detay ${icon('chevron',12)}</button>`
                    : `<span class="ms-row-spinner">${icon('refresh',12)} analiz</span>
                       <button class="ms-row-btn" data-name="${esc(r.c.name)}">Şimdi</button>`}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Detayları Gör (collapse) — kategori kapsama, top items, gaps, ourOnly -->
      <details class="ms-collapse">
        <summary>
          ${icon('list',14)}
          <b>Detaylı Analizleri Gör</b>
          <span>Kategori kapsaması · en çok bahsedilen ürünler · eksikler · sadece bizde</span>
          ${icon('chevron',14)}
        </summary>
        <div class="ms-collapse-body">

          <!-- KPI strip -->
          <div class="ms-kpis">
            <div class="ms-kpi">
              <div class="ms-kpi-l">Analiz edilen rakip</div>
              <div class="ms-kpi-v">${a.analyzed}<span>/${a.totalCompetitors}</span></div>
              <div class="ms-kpi-d">AI yorum analizi</div>
            </div>
            <div class="ms-kpi">
              <div class="ms-kpi-l">Tespit edilen ürün</div>
              <div class="ms-kpi-v">${a.uniqueItems}</div>
              <div class="ms-kpi-d">Benzersiz menü kalemi</div>
            </div>
            <div class="ms-kpi">
              <div class="ms-kpi-l">Bizdeki ürün</div>
              <div class="ms-kpi-v">${ourTotal}</div>
              <div class="ms-kpi-d">${totalCats} kategoride</div>
            </div>
            <div class="ms-kpi ${a.gaps.length ? 'warn' : ''}">
              <div class="ms-kpi-l">Eksik ürün fırsatı</div>
              <div class="ms-kpi-v">${a.gaps.length}</div>
              <div class="ms-kpi-d">2+ rakipte var, bizde yok</div>
            </div>
          </div>

          <!-- Kategori kapsama -->
          <div class="ms-card">
            <div class="ms-card-h">${icon('list',13)} <span>Kategori Kapsaması</span></div>
            <div class="ms-cov-grid">
              ${Object.entries(a.coverage).sort((x,y) => (y[1].rival - x[1].rival)).map(([cat, c]) => {
                const max = Math.max(c.ours, c.rival, 1);
                return `
                  <div class="ms-cov">
                    <div class="ms-cov-h">
                      <div class="ms-cov-ic">${icon(categoryIcon(cat),14)}</div>
                      <b>${esc(MenuSpy.categoryLabel(cat))}</b>
                    </div>
                    <div class="ms-cov-row">
                      <span class="ms-cov-l">Bizde</span>
                      <div class="ms-cov-bar"><div class="ms-cov-fill ours" style="width:${c.ours/max*100}%"></div></div>
                      <span class="ms-cov-v">${c.ours}</span>
                    </div>
                    <div class="ms-cov-row">
                      <span class="ms-cov-l">Rakipte</span>
                      <div class="ms-cov-bar"><div class="ms-cov-fill rival" style="width:${c.rival/max*100}%"></div></div>
                      <span class="ms-cov-v">${c.rival}</span>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          <!-- 2 col: gaps + ourOnly -->
          <div class="ms-grid2">
            <div class="ms-card">
              <div class="ms-card-h ms-h-warn">${icon('target',13)} <span>Bizde Eksik · Fırsat</span> <span class="ms-h-cnt">${a.gaps.length}</span></div>
              <div class="ms-card-sub">Birden fazla rakipte tespit edildi, bizim menüde yok</div>
              ${a.gaps.length ? `
                <div class="ms-list">
                  ${a.gaps.map(g => `
                    <div class="ms-li">
                      <div class="ms-li-cat">${icon(categoryIcon(g.category),12)} ${esc(MenuSpy.categoryLabel(g.category))}</div>
                      <div class="ms-li-name">${esc(g.name)}</div>
                      <div class="ms-li-meta"><b>${g.count}</b> rakipte</div>
                    </div>
                  `).join('')}
                </div>
              ` : `<div class="ms-empty">Belirgin ürün boşluğu yok</div>`}
            </div>

            <div class="ms-card">
              <div class="ms-card-h ms-h-pos">${icon('award',13)} <span>Sadece Bizde · Üstünlük</span> <span class="ms-h-cnt">${a.ourOnly.length}</span></div>
              <div class="ms-card-sub">Yorumlarda rakipte görünmeyen ürünlerimiz — diferansiyatör</div>
              ${a.ourOnly.length ? `
                <div class="ms-list">
                  ${a.ourOnly.slice(0,15).map(m => `
                    <div class="ms-li">
                      <div class="ms-li-cat">${icon(categoryIcon(m.kategori),12)} ${esc(MenuSpy.categoryLabel(m.kategori))}</div>
                      <div class="ms-li-name">${esc(m.ad)}</div>
                      <div class="ms-li-meta">${m.fiyat} ₺</div>
                    </div>
                  `).join('')}
                </div>
              ` : `<div class="ms-empty">Tüm ürünlerimiz rakiplerde de var.</div>`}
            </div>
          </div>

          <!-- Top items (heatmap-lite) -->
          <div class="ms-card">
            <div class="ms-card-h">${icon('flame',13)} <span>En Çok Tespit Edilen Ürünler</span> <span class="ms-h-cnt">${a.topItems.length}</span></div>
            <div class="ms-card-sub">Yorumlarda kaç rakipte geçtiğine göre sıralı · yeşil = sende de var</div>
            <div class="ms-chips">
              ${a.topItems.slice(0,40).map(it => {
                const isOurs = MenuSpy.OUR_MENU.some(m => MenuSpy.normalizeName(m.ad) === it.norm);
                return `<span class="ms-chip ${isOurs ? 'ours' : ''}" title="${esc(it.rivals.join(', '))}">
                  ${esc(it.name)} <em>×${it.count}</em>
                </span>`;
              }).join('')}
            </div>
          </div>

        </div>
      </details>
    `;

    // Satır tıklayınca detay aç
    bodyEl.querySelectorAll('.ms-row').forEach(row => {
      row.onclick = (ev) => {
        if (ev.target.closest('a, button')) return;
        const btn = row.querySelector('.ms-row-btn');
        if (btn) btn.click();
      };
    });

    // Web araştırma butonlarını bağla
    bodyEl.querySelectorAll('.ms-row-btn, .ms-research-btn').forEach(btn => {
      btn.onclick = async () => {
        const name = btn.dataset.name;
        const c = list.find(x => x.name === name);
        if (!c) return;
        const isCached = btn.classList.contains('cached') || btn.classList.contains('ready');
        if (isCached) {
          const cached = MenuSpy.loadResearch(c);
          if (cached) return openResearchModal(c, cached);
        }
        btn.disabled = true;
        const orig = btn.innerHTML;
        btn.innerHTML = `${icon('refresh',12)} Araştırılıyor…`;
        try {
          const res = await MenuSpy.researchOnline(c, { force: !isCached });
          openResearchModal(c, res);
          // Refresh card state
          renderIntel(MenuSpy.aggregate(list), list);
          renderCompare(list);
        } catch (e) {
          alert('Web araştırması başarısız: ' + (e.message || e));
          btn.disabled = false;
          btn.innerHTML = orig;
        }
      };
    });
  }

  /* ─── Karşılaştırma tablosu (research yapılmış rakipler) ─── */
  function renderCompare(list) {
    const rows = MenuSpy.buildComparison(list);
    const tabCnt = wrap.querySelector('.ms-tab[data-tab="compare"] .ms-tab-cnt');
    if (tabCnt) tabCnt.textContent = rows.length ? rows.length : '';

    if (!rows.length) {
      compareEl.innerHTML = `
        <div class="ms-empty">
          Henüz hiçbir rakip için web araştırması yok.<br>
          <small>"Tümünü Derinleştir" butonuna basarak başla.</small>
        </div>`;
      return;
    }

    // Konum renkleri
    const konumColor = (k) => ({
      premium:'#7d2c8b', 'orta-ust':'#c64545', orta:'#a87a1f',
      uygun:'#225b33', ekonomik:'#3a8054',
    })[(k||'').toLowerCase()] || '#666';

    compareEl.innerHTML = `
      <div class="ms-cmp-card">
        <div class="ms-card-h">${icon('users',13)} <span>Rakip Karşılaştırma · ${rows.length} araştırılan rakip</span></div>
        <div class="ms-card-sub">Tüm web araştırmalarının yan yana özeti. IG, marka konumu, fiyat aralığı, paket platformları, imza ürünler.</div>
        <div class="ms-cmp-scroll">
          <table class="ms-cmp-table">
            <thead>
              <tr>
                <th class="sticky">Rakip</th>
                <th>Marka Konumu</th>
                <th>Instagram</th>
                <th>Fiyat Aralığı</th>
                <th>Menü</th>
                <th>İmza Ürünler</th>
                <th>Paket Platformları</th>
                <th>Diyet</th>
                <th>Kampanya</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              ${rows.map(r => `
                <tr>
                  <td class="sticky">
                    <div class="ms-cmp-name">${esc(r.name)}</div>
                    <div class="ms-cmp-konsept">${esc(r.konsept).slice(0,80)}${r.konsept.length>80?'…':''}</div>
                  </td>
                  <td><span class="ms-cmp-konum" style="background:${konumColor(r.konum)}22;color:${konumColor(r.konum)}">${esc(r.konum)}</span></td>
                  <td>${r.ig ? `<a href="${esc(r.igUrl||'#')}" target="_blank" class="ms-cmp-ig">${icon('instagram',11)} ${esc(r.ig)}</a><div class="ms-cmp-foll">${esc(r.takipci)}</div>` : '<span class="ms-cmp-na">—</span>'}</td>
                  <td>${r.fiyatMin && r.fiyatMax ? `<b>${r.fiyatMin}–${r.fiyatMax}</b> ₺` : '<span class="ms-cmp-na">—</span>'}<div class="ms-cmp-sub-l">kişi başı</div></td>
                  <td><b>${r.menuCount}</b><div class="ms-cmp-sub-l">ürün</div></td>
                  <td>
                    ${r.imza.length ? r.imza.slice(0,3).map(i => `<div class="ms-cmp-imza">${esc(i)}</div>`).join('') : '<span class="ms-cmp-na">—</span>'}
                  </td>
                  <td>
                    ${r.platformlar.length ? `<div class="ms-cmp-plats">${r.platformlar.slice(0,4).map(p => `<span class="ms-rr-pill plat plat-${esc(p)}">${esc(p)}</span>`).join('')}</div>` : '<span class="ms-cmp-na">—</span>'}
                  </td>
                  <td>
                    ${r.diyet.length ? `<div class="ms-cmp-diet">${r.diyet.map(d => `<span class="ms-rr-pill diet">${esc(d)}</span>`).join('')}</div>` : '<span class="ms-cmp-na">—</span>'}
                  </td>
                  <td>${r.kampanya ? `<span class="ms-cmp-camp">${r.kampanya} aktif</span>` : '<span class="ms-cmp-na">—</span>'}</td>
                  <td><button class="ms-cmp-open" data-name="${esc(r.name)}">${icon('chevron',12)}</button></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
    compareEl.querySelectorAll('.ms-cmp-open').forEach(btn => {
      btn.onclick = () => {
        const c = list.find(x => x.name === btn.dataset.name);
        const r = c && MenuSpy.loadResearch(c);
        if (c && r) openResearchModal(c, r);
      };
    });
  }

  /* ─── Bulk research (paralel) ─── */
  async function runBulkResearch(opts = {}) {
    if (!currentList?.length) return;
    if (bulkBtn.disabled) return;
    const isAuto = !!opts.auto;

    const targets = currentList;
    progressEl.style.display = '';
    progressEl.classList.toggle('auto', isAuto);
    if (!isAuto) progressEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    const fillEl  = progressEl.querySelector('.ms-progress-fill');
    const cntEl   = progressEl.querySelector('.ms-progress-cnt');
    const curEl   = progressEl.querySelector('.ms-progress-cur');
    const logEl   = progressEl.querySelector('.ms-progress-log');
    const titleEl = progressEl.querySelector('.ms-progress-l b');
    if (titleEl) titleEl.textContent = isAuto ? 'Otomatik derinlemesine analiz' : 'Bulk araştırma';
    fillEl.style.width = '0%';
    cntEl.textContent = `0 / ${targets.length}`;
    curEl.textContent = isAuto ? '· Rakipler Gemini + Google Search + Instagram ile taranıyor' : '';
    logEl.innerHTML = '';

    bulkBtn.disabled = true;
    const orig = bulkBtn.innerHTML;
    bulkBtn.innerHTML = `${icon('refresh',14)} Çalışıyor…`;

    let okCount = 0, errCount = 0, cacheCount = 0;
    try {
      await MenuSpy.researchAll(targets, {
        concurrency: 12,
        force: false,
        onProgress: (p) => {
          const pct = (p.done / p.total) * 100;
          fillEl.style.width = pct + '%';
          cntEl.textContent = `${p.done} / ${p.total}`;
          curEl.textContent = p.current ? `· ${p.current}` : '';
          if (p.status === 'ok') okCount++;
          else if (p.status === 'cached') cacheCount++;
          else if (p.status === 'error') errCount++;

          // Tamamlanan rakipten kısa veri özeti çıkar
          let dataChips = '';
          if (p.status === 'ok' || p.status === 'cached') {
            const c = targets.find(x => x.name === p.current) || currentList.find(x => x.name === p.current);
            const r = c && MenuSpy.loadResearch(c);
            if (r) {
              const chips = [];
              if (r.menu?.length) chips.push(`<span class="dc dc-menu">${r.menu.length} ürün</span>`);
              if (r.sosyal_medya?.instagram_handle) {
                const ig = r.sosyal_medya.instagram_handle;
                const f = r.sosyal_medya.tahmini_takipci;
                chips.push(`<span class="dc dc-ig">${esc(ig)}${f ? ' · '+esc(f) : ''}</span>`);
              }
              if (r.paket_servis?.platformlar?.length) chips.push(`<span class="dc dc-plat">${r.paket_servis.platformlar.length} platform</span>`);
              if (r.marka_profili?.konum) chips.push(`<span class="dc dc-konum">${esc(r.marka_profili.konum)}</span>`);
              if (r.fiyat_araligi_per_kisi?.min && r.fiyat_araligi_per_kisi?.max) {
                chips.push(`<span class="dc dc-price">${r.fiyat_araligi_per_kisi.min}–${r.fiyat_araligi_per_kisi.max}₺</span>`);
              }
              const diet = r.diyet_secenekleri ? Object.entries(r.diyet_secenekleri).filter(([,v]) => v===true).map(([k]) => k) : [];
              if (diet.length) chips.push(`<span class="dc dc-diet">${diet.length} diyet</span>`);
              if (r.imza_urunler?.length) chips.push(`<span class="dc dc-imza" title="${esc(r.imza_urunler.join(', '))}">${esc(r.imza_urunler[0])}${r.imza_urunler.length>1?' +'+(r.imza_urunler.length-1):''}</span>`);
              dataChips = chips.length ? `<span class="ms-prog-data">${chips.join('')}</span>` : '';
            }
          }

          const line = h('div','ms-prog-line ' + p.status);
          line.innerHTML = `
            <span class="ms-prog-st">${
              p.status === 'ok' ? icon('check',10) :
              p.status === 'cached' ? icon('check',10) :
              p.status === 'error' ? '×' : '↻'
            }</span>
            <span class="ms-prog-name">${esc(p.current||'')}</span>
            ${dataChips || (p.status === 'running' ? '<span class="ms-prog-data"><span class="dc dc-run">araştırılıyor…</span></span>' : '')}
            ${p.error ? `<span class="ms-prog-tag err">${esc(p.error.slice(0,40))}</span>` : ''}
          `;
          logEl.prepend(line);
          while (logEl.children.length > 6) logEl.removeChild(logEl.lastChild);

          // Her başarılı sonuçtan sonra ilgili kartı canlı güncelle
          if (p.status === 'ok' || p.status === 'cached') {
            try {
              const card = wrap.querySelector(`.ms-rival[data-name="${(p.current||'').replace(/"/g,'\\"')}"]`);
              if (card) {
                card.classList.add('flash-update');
                setTimeout(() => card.classList.remove('flash-update'), 1200);
              }
            } catch (_) {}
          }
        }
      });

      // Tamamlandı — UI'ı tazele
      renderIntel(MenuSpy.aggregate(currentList), currentList);
      renderCompare(currentList);

      curEl.innerHTML = `✓ ${okCount} yeni, ${cacheCount} cache, ${errCount} hata`;
      setTimeout(() => { progressEl.style.display = 'none'; }, 4000);

      // Manuel tetiklendiyse karşılaştırma tab'ına geç; otomatikse kullanıcıyı rahatsız etme
      if (!isAuto) switchTab('compare');
    } catch (e) {
      curEl.innerHTML = `<b style="color:#b14545">Hata: ${esc(e.message||e)}</b>`;
    } finally {
      bulkBtn.disabled = false;
      bulkBtn.innerHTML = orig;
    }
  }

  function switchTab(tab) {
    wrap.querySelectorAll('.ms-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
    if (tab === 'compare') {
      bodyEl.style.display = 'none';
      compareEl.style.display = '';
    } else {
      bodyEl.style.display = '';
      compareEl.style.display = 'none';
    }
  }
  tabsEl.querySelectorAll('.ms-tab').forEach(t => {
    t.onclick = () => switchTab(t.dataset.tab);
  });

  refreshBtn.onclick = () => load(true);
  bulkBtn.onclick    = () => runBulkResearch();
  load(false);

  return wrap;
}

/* ═════════════════════════════════════════════════════════════════
   KAMPANYA STRATEJİSTİ · Rakip kampanya datasından öneri motoru
   ═════════════════════════════════════════════════════════════════ */
function campaignStrategyWidget(opts = {}) {
  const radius = opts.radius || 1500;
  const wrap = h('div', 'cs2-wrap');
  let currentList = [];
  let currentData = null;
  let activeTab = 'suggestions';

  wrap.innerHTML = `
    <!-- Hero header -->
    <div class="cs2-hero">
      <div class="cs2-hero-l">
        <div class="cs2-hero-badge">${icon('target',13)} <span>Rekabet İstihbaratı</span></div>
        <h2>Kampanya Stratejisti</h2>
        <p>Rakiplerinin fiyat, indirim, platform ve sosyal medya aktivitesinden bize özel kampanya planı.</p>
      </div>
      <div class="cs2-hero-r">
        <button class="cs2-btn ghost cs2-refresh">${icon('refresh',13)} Yenile</button>
        <button class="cs2-btn primary cs2-fetch-vis">${icon('sparkle',13)} Rakip Görsellerini Çek</button>
      </div>
    </div>

    <div class="cs2-state">${icon('refresh',14)} Rakip verileri toplanıyor…</div>
    <div class="cs2-body" style="display:none">
      <!-- KPI strip -->
      <div class="cs2-kpis"></div>

      <!-- Tab nav -->
      <div class="cs2-tabs">
        <button data-tab="suggestions" class="active">${icon('sparkle',12)} Önerilen Kampanyalar <em></em></button>
        <button data-tab="rivals">${icon('flame',12)} Rakip Kampanyaları <em></em></button>
        <button data-tab="prices">${icon('trend',12)} Fiyat Karşılaştırma <em></em></button>
        <button data-tab="channels">${icon('package',12)} Platform Dağılımı <em></em></button>
      </div>

      <!-- Tab content -->
      <div class="cs2-tab-content"></div>
    </div>
  `;
  const stateEl = wrap.querySelector('.cs2-state');
  const bodyEl  = wrap.querySelector('.cs2-body');
  const kpisEl  = wrap.querySelector('.cs2-kpis');
  const tabsEl  = wrap.querySelector('.cs2-tabs');
  const contentEl = wrap.querySelector('.cs2-tab-content');

  async function load() {
    stateEl.style.display = '';
    bodyEl.style.display = 'none';
    stateEl.innerHTML = `${icon('refresh',14)} Rakip verileri toplanıyor…`;
    try {
      const loc = (typeof OurRestaurant !== 'undefined' && OurRestaurant.get()) || MOCK.restaurantLocation;
      currentList = await CompetitorScan.scan(loc.lat, loc.lng, radius, { ourCuisine: 'pizza;italian;coffee_shop' });
      currentData = CampaignStrategy.analyze(currentList);
      if (!currentData.researchCount) {
        stateEl.innerHTML = `Henüz Menü Casusu derinleştirme sonucu yok.<br><small>Önce <b>Menü Casusu</b> sayfasında "Tümünü Derinleştir"i çalıştırın.</small>`;
        return;
      }
      renderKpis(currentData);
      renderTabCounts(currentData);
      renderTab(activeTab);
      stateEl.style.display = 'none';
      bodyEl.style.display = '';
    } catch (e) {
      stateEl.innerHTML = `Hata: ${esc(e.message || e)}`;
    }
  }

  function renderKpis(d) {
    const platCount = Object.keys(d.platformUsage).length;
    const visCount = currentList.filter(c => CampaignStrategy.loadVisuals(c)).length;
    kpisEl.innerHTML = `
      <div class="cs2-kpi">
        <div class="cs2-kpi-ic">${icon('users',16)}</div>
        <div class="cs2-kpi-bd">
          <span class="cs2-kpi-l">Analiz edilen rakip</span>
          <span class="cs2-kpi-v">${d.researchCount}</span>
        </div>
      </div>
      <div class="cs2-kpi">
        <div class="cs2-kpi-ic warm">${icon('flame',16)}</div>
        <div class="cs2-kpi-bd">
          <span class="cs2-kpi-l">Aktif kampanya tespiti</span>
          <span class="cs2-kpi-v">${d.rivalCampaigns.length}</span>
        </div>
      </div>
      <div class="cs2-kpi">
        <div class="cs2-kpi-ic cool">${icon('target',16)}</div>
        <div class="cs2-kpi-bd">
          <span class="cs2-kpi-l">Sana özel öneri</span>
          <span class="cs2-kpi-v">${d.suggestions.length}</span>
        </div>
      </div>
      <div class="cs2-kpi">
        <div class="cs2-kpi-ic">${icon('coffee',16)}</div>
        <div class="cs2-kpi-bd">
          <span class="cs2-kpi-l">Kişi başı ortalama</span>
          <span class="cs2-kpi-v">${d.avgPerPerson ? d.avgPerPerson + '₺' : '—'}</span>
        </div>
      </div>
      <div class="cs2-kpi">
        <div class="cs2-kpi-ic">${icon('sparkle',16)}</div>
        <div class="cs2-kpi-bd">
          <span class="cs2-kpi-l">Görsel toplananlar</span>
          <span class="cs2-kpi-v">${visCount}/${currentList.length}</span>
        </div>
      </div>
    `;
  }

  function renderTabCounts(d) {
    const counts = { suggestions: d.suggestions.length, rivals: d.rivalCampaigns.length, prices: d.benchmarks.length, channels: Object.keys(d.platformUsage).length };
    tabsEl.querySelectorAll('button').forEach(b => {
      const k = b.dataset.tab;
      b.querySelector('em').textContent = counts[k] || '';
    });
  }

  function renderTab(tab) {
    activeTab = tab;
    tabsEl.querySelectorAll('button').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
    const d = currentData;
    if (tab === 'suggestions')  contentEl.innerHTML = renderSuggestions(d);
    else if (tab === 'rivals')  contentEl.innerHTML = renderRivals(d);
    else if (tab === 'prices')  contentEl.innerHTML = renderPrices(d);
    else if (tab === 'channels') contentEl.innerHTML = renderChannels(d);
    wireTabHandlers(tab);
  }

  function renderSuggestions(d) {
    if (!d.suggestions.length) return `<div class="cs2-empty">Henüz öneri üretilmedi.</div>`;
    const kindMeta = {
      counter:     { label: 'Karşı Hamle',       hint: 'Rakip aktivitesine yanıt' },
      value:       { label: 'Değer Pozisyonu',   hint: 'Fiyat avantajını öne çıkar' },
      combo:       { label: 'Kombo Atağı',       hint: 'Sepet değerini koru' },
      segment:     { label: 'Segment Hedefli',   hint: 'Diyet/yaşam tarzı boşluğu' },
      channel:     { label: 'Kanal Stratejisi',  hint: 'Platform görünürlüğü' },
      positioning: { label: 'Konumlama',         hint: 'Fiyat-değer dengesi' },
    };
    const priLabel = { yuksek: 'Yüksek', orta: 'Orta', dusuk: 'Düşük' };
    const impLabel = { yuksek: 'Yüksek', orta: 'Orta', dusuk: 'Düşük' };

    return `
      <div class="cs2-sug-list">
        ${d.suggestions.map((s, i) => {
          const km = kindMeta[s.kind] || { label: 'Strateji', hint: '' };
          const evCount = s.evidence?.length || 0;
          return `
            <article class="cs2-sug pri-${s.priority}" data-idx="${i}">
              <div class="cs2-sug-row1">
                <span class="cs2-sug-kind pri-${s.priority}">${esc(km.label)}</span>
                <span class="cs2-sug-stats">
                  <b>${esc(priLabel[s.priority] || s.priority)}</b> öncelik
                  <i></i>
                  <b>${esc(impLabel[s.impact] || s.impact)}</b> etki
                </span>
              </div>
              <h3 class="cs2-sug-title">${esc(s.title)}</h3>
              <p class="cs2-sug-body">
                <span class="cs2-sug-why-inline">${esc(s.why)}.</span>
                <span class="cs2-sug-offer-inline">${esc(s.offer)}</span>
              </p>
              <div class="cs2-sug-foot">
                <div class="cs2-sug-foot-l">
                  ${s.channels.slice(0, 4).map(ch => `<span class="cs2-sug-ch">${esc(ch)}</span>`).join('')}
                  ${evCount ? `<button class="cs2-sug-ev-btn" data-idx="${i}">${evCount} kanıt</button>` : ''}
                </div>
                <div class="cs2-sug-foot-r">
                  <button class="cs2-sug-skip">Atla</button>
                  <button class="cs2-btn primary cs2-sug-btn">Oluştur <span class="cs2-arrow">→</span></button>
                </div>
              </div>
              ${evCount ? `
                <div class="cs2-sug-evbox" data-idx="${i}" hidden>
                  <ul>${s.evidence.map(ev => `<li>${esc(ev)}</li>`).join('')}</ul>
                </div>
              ` : ''}
            </article>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderRivals(d) {
    // Group campaigns by rival
    const byRival = {};
    d.rivalCampaigns.forEach(rc => { (byRival[rc.rival] = byRival[rc.rival] || []).push(rc); });
    const rivals = currentList.filter(c => byRival[c.name] || CampaignStrategy.loadVisuals(c));
    if (!rivals.length) return `<div class="cs2-empty">Rakiplerden kampanya verisi yok.<br><small>Üstteki <b>"Rakip Görsellerini Çek"</b>i deneyin.</small></div>`;

    return `
      <div class="cs2-rivals-info">
        ${icon('alert',12)} Görseller Gemini + Google Search ile bulunur. Bazı paket platform URL'leri direkt resim olarak yüklenmeyebilir — bu durumda kampanya metni gösterilir.
      </div>
      <div class="cs2-rivals">
        ${rivals.map(c => {
          const camps = byRival[c.name] || [];
          const vis = CampaignStrategy.loadVisuals(c);
          const images = (vis?.images || []).slice(0, 6);
          return `
            <div class="cs2-rival" data-name="${esc(c.name)}">
              <div class="cs2-rival-h">
                <div class="cs2-rival-avatar">${esc((c.name||'?').charAt(0).toUpperCase())}</div>
                <div class="cs2-rival-nm">
                  <b>${esc(c.name)}</b>
                  ${vis?.siklik ? `<span class="cs2-rival-meta">Kampanya sıklığı: ${esc(vis.siklik)}</span>` : ''}
                </div>
                <button class="cs2-btn small cs2-vis-btn" data-name="${esc(c.name)}">
                  ${vis ? `${icon('refresh',11)} Tazele` : `${icon('sparkle',11)} Görselleri Çek`}
                </button>
              </div>
              ${vis?.ozet ? `<div class="cs2-rival-summary">${icon('sparkle',11)} ${esc(vis.ozet)}</div>` : ''}
              ${camps.length ? `
                <ul class="cs2-rival-camps">
                  ${camps.map(rc => `
                    <li>
                      <span class="cs2-camp-text">${esc(rc.text)}</span>
                      <span class="cs2-camp-tags">${rc.tags.map(t => `<em>${esc(tagLabel(t))}</em>`).join('')}</span>
                    </li>
                  `).join('')}
                </ul>
              ` : ''}
              ${(() => {
                // Sadece gerçek http(s) image url'i olan görselleri göster
                const real = images.filter(im => im.url && /^https?:\/\//i.test(im.url) && /\.(jpe?g|png|webp|gif|avif)/i.test(im.url));
                if (real.length) {
                  return `
                    <div class="cs2-imgs">
                      ${real.map(im => `
                        <a class="cs2-img" href="${esc(im.sayfa_url || im.url)}" target="_blank" rel="noopener">
                          <img src="${esc(im.url)}" alt="${esc(im.kampanya_metni || '')}" loading="lazy"
                               onerror="this.closest('.cs2-img').remove()">
                        </a>
                      `).join('')}
                    </div>
                  `;
                }
                // Görsel yok ama linkli metin/kampanya var ise sade liste
                const links = images.filter(im => im.sayfa_url && /^https?:\/\//i.test(im.sayfa_url));
                if (links.length) {
                  return `
                    <ul class="cs2-rival-links">
                      ${links.slice(0, 5).map(im => `
                        <li>
                          <a href="${esc(im.sayfa_url)}" target="_blank" rel="noopener">
                            <span class="cs2-rival-link-src">${esc(im.kaynak || 'web')}</span>
                            <span class="cs2-rival-link-txt">${esc(im.kampanya_metni || im.sayfa_url)}</span>
                            ${icon('external',11)}
                          </a>
                        </li>
                      `).join('')}
                    </ul>
                  `;
                }
                if (vis) return `<div class="cs2-rival-empty">Direkt görsel bulunamadı</div>`;
                return '';
              })()}
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderPrices(d) {
    if (!d.benchmarks.length) return `<div class="cs2-empty">Fiyat karşılaştırması için yeterli veri yok.</div>`;

    // Genel özet
    const withOurs = d.benchmarks.filter(b => b.ourAvg !== null);
    const cheaperCount = withOurs.filter(b => b.position === 'cheaper').length;
    const pricierCount = withOurs.filter(b => b.position === 'pricier').length;
    const similarCount = withOurs.filter(b => b.position === 'similar').length;
    const avgPercentile = withOurs.length
      ? Math.round(withOurs.reduce((s, b) => s + b.ourPercentile, 0) / withOurs.length)
      : null;

    return `
      <!-- Üst özet bandı -->
      <div class="cs2-px-summary">
        <div class="cs2-px-summary-h">
          <span class="cs2-sug-coll">Pazar Pozisyonu</span>
          <h3>${avgPercentile === null ? 'Veri yetersiz' :
              avgPercentile <= 25 ? 'Pazarın en uygun fiyat segmentindesin' :
              avgPercentile <= 50 ? 'Medyanın altında konumlanmışsın' :
              avgPercentile <= 75 ? 'Pazarın üst yarısında, prim segmentinde' :
              'En pahalı %25\'e yakınsın · risk var'}</h3>
        </div>
        <div class="cs2-px-summary-bar">
          ${avgPercentile !== null ? `
            <div class="cs2-px-summary-track">
              <div class="cs2-px-summary-zone z1"></div>
              <div class="cs2-px-summary-zone z2"></div>
              <div class="cs2-px-summary-zone z3"></div>
              <div class="cs2-px-summary-zone z4"></div>
              <div class="cs2-px-summary-marker" style="left:${avgPercentile}%">
                <span>%${avgPercentile}</span>
              </div>
            </div>
            <div class="cs2-px-summary-axis">
              <span>En ucuz</span><span>Medyan</span><span>En pahalı</span>
            </div>
          ` : ''}
        </div>
        <div class="cs2-px-summary-stats">
          <div><b class="good">${cheaperCount}</b><span>kategoride ucuz</span></div>
          <div><b>${similarCount}</b><span>kategoride eşit</span></div>
          <div><b class="bad">${pricierCount}</b><span>kategoride pahalı</span></div>
          <div><b>${d.benchmarks.length}</b><span>toplam kategori</span></div>
        </div>
      </div>

      <!-- Kompakt tablo -->
      <div class="cs2-pxt-wrap">
        <table class="cs2-pxt">
          <thead>
            <tr>
              <th></th>
              <th>Kategori</th>
              <th class="num">Bizde</th>
              <th class="num">Medyan</th>
              <th class="num">Aralık</th>
              <th>Pazar Pozisyonu</th>
              <th class="num">Fark</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            ${d.benchmarks.map((b, idx) => {
              const range = b.max - b.min || 1;
              const ourMarker = b.ourAvg !== null ? Math.max(0, Math.min(100, ((b.ourAvg - b.min) / range) * 100)) : null;
              const medMarker = ((b.median - b.min) / range) * 100;
              const dirClass = b.diffPct === null ? '' : (b.diffPct > 0 ? 'up' : b.diffPct < 0 ? 'down' : '');
              const dirText = b.diffPct === null ? '—' :
                b.diffPct > 0 ? `+%${b.diffPct}` :
                b.diffPct < 0 ? `−%${Math.abs(b.diffPct)}` : '±0';
              return `
                <tr class="cs2-pxt-row" data-idx="${idx}">
                  <td><span class="cs2-px-pos pos-${b.position}"></span></td>
                  <td class="cs2-pxt-cat">
                    <b>${esc(MenuSpy.categoryLabel(b.category))}</b>
                    <em>${b.sampleSize} rakip</em>
                  </td>
                  <td class="num">${b.ourAvg !== null ? b.ourAvg + '₺' : '—'}</td>
                  <td class="num">${b.median}₺</td>
                  <td class="num cs2-pxt-range">${b.min}–${b.max}₺</td>
                  <td class="cs2-pxt-track">
                    <div class="cs2-pxt-mini">
                      <span class="cs2-pxt-mini-iqr" style="left:${((b.p25 - b.min)/range)*100}%;right:${100 - ((b.p75 - b.min)/range)*100}%"></span>
                      <span class="cs2-pxt-mini-med" style="left:${medMarker}%"></span>
                      ${ourMarker !== null ? `<span class="cs2-pxt-mini-ours" style="left:${ourMarker}%"></span>` : ''}
                    </div>
                  </td>
                  <td class="num cs2-pxt-diff ${dirClass}">${dirText}</td>
                  <td class="cs2-pxt-chev">${icon('chevron',12)}</td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  function openPriceModal(b) {
    const existing = document.querySelector('.cs2-px-modal-overlay');
    if (existing) existing.remove();

    const label = MenuSpy.categoryLabel(b.category);
    const range = b.max - b.min || 1;
    const dotPos = (v) => Math.max(0, Math.min(100, ((v - b.min) / range) * 100));
    const ourPos = b.ourAvg !== null ? dotPos(b.ourAvg) : null;
    const dirText = b.diffPct === null ? '—' :
      b.diffPct > 0 ? `+%${b.diffPct} daha pahalı` :
      b.diffPct < 0 ? `%${Math.abs(b.diffPct)} daha ucuz` : 'eşit';
    const dirClass = b.diffPct === null ? '' : (b.diffPct > 0 ? 'up' : b.diffPct < 0 ? 'down' : '');

    let recommendation = '';
    if (b.ourAvg === null) {
      recommendation = 'Bu kategoride menümüzde ürün yok — fırsat olabilir.';
    } else if (b.position === 'pricier' && b.matchMedianBy !== null) {
      recommendation = `Medyana inmek için fiyatları ortalama %${b.matchMedianBy} düşürmek yeterli (${b.ourAvg}₺ → ${b.median}₺).`;
    } else if (b.position === 'cheaper') {
      recommendation = `Ucuz pozisyonu pazarlamada kullan — "${label.toLowerCase()} kategorisinde bölgenin en uygunu" mesajı %${Math.abs(b.diffPct)} avantajını öne çıkarır.`;
    } else if (b.position === 'similar') {
      recommendation = `Fiyat avantajı yok — ${label.toLowerCase()}da diferansiyatör ürün veya kalite vurgusu gerek.`;
    }

    const overlay = h('div', 'cs2-px-modal-overlay');
    overlay.innerHTML = `
      <div class="cs2-px-modal" onclick="event.stopPropagation()">
        <div class="cs2-px-modal-head">
          <div class="cs2-px-modal-title">
            <span class="cs2-px-pos pos-${b.position}"></span>
            <div>
              <h3>${esc(label)}</h3>
              <span>${b.sampleSize} rakip · ${b.min}–${b.max}₺ aralığı${b.ourPercentile !== null ? ` · %${b.ourPercentile} percentile` : ''}</span>
            </div>
          </div>
          <div class="cs2-px-modal-meta">
            <span class="cs2-px-diff ${dirClass}">${dirText}</span>
            <button class="cs2-px-modal-close" aria-label="Kapat">${icon('close',16) || '×'}</button>
          </div>
        </div>

        <div class="cs2-px-modal-body">
        <div class="cs2-px-cat-body">
          <!-- Sol: dağılım + box plot -->
          <div class="cs2-px-dist">
            <div class="cs2-px-dist-h">
              <span class="cs2-sug-coll">Rakip Fiyat Dağılımı</span>
              <span class="cs2-px-dist-stats">
                Med: <b>${b.median}₺</b> · P25: <b>${b.p25}₺</b> · P75: <b>${b.p75}₺</b> · σ: <b>${b.stdev}₺</b>
              </span>
            </div>
            <div class="cs2-px-plot">
              <!-- IQR bar -->
              <div class="cs2-px-iqr" style="left:${dotPos(b.p25)}%;right:${100 - dotPos(b.p75)}%"></div>
              <!-- Median line -->
              <div class="cs2-px-median" style="left:${dotPos(b.median)}%" title="Medyan ${b.median}₺"></div>
              <!-- Avg line -->
              <div class="cs2-px-avg" style="left:${dotPos(b.rivalAvg)}%" title="Ortalama ${b.rivalAvg}₺"></div>
              <!-- Rival dots -->
              ${b.rivalPrices.map(rp => `
                <span class="cs2-px-dot" style="left:${dotPos(rp.value)}%" title="${esc(rp.rival)}: ${rp.value}₺"></span>
              `).join('')}
              <!-- Our marker -->
              ${ourPos !== null ? `
                <div class="cs2-px-ours" style="left:${ourPos}%">
                  <span class="cs2-px-ours-flag">Bizde · ${b.ourAvg}₺</span>
                </div>
              ` : ''}
            </div>
            <div class="cs2-px-axis">
              <span>${b.min}₺</span>
              <span>${b.max}₺</span>
            </div>
            <div class="cs2-px-legend">
              <span><i class="leg-dot"></i> Rakip fiyatı</span>
              <span><i class="leg-iqr"></i> %50 yoğunluk (P25–P75)</span>
              <span><i class="leg-med"></i> Medyan</span>
              <span><i class="leg-avg"></i> Ortalama</span>
              ${ourPos !== null ? `<span><i class="leg-ours"></i> Bizim ortalama</span>` : ''}
            </div>
          </div>

          <!-- Sağ: özet sayılar + öneri -->
          <div class="cs2-px-side">
            ${b.ourAvg !== null ? `
              <div class="cs2-px-vs">
                <div class="cs2-px-vs-row">
                  <span>Bizim ortalama</span>
                  <b>${b.ourAvg}₺</b>
                </div>
                <div class="cs2-px-vs-row">
                  <span>Pazar medyanı</span>
                  <b>${b.median}₺</b>
                </div>
                <div class="cs2-px-vs-row">
                  <span>En ucuz rakip</span>
                  <b>${b.min}₺</b>
                </div>
                <div class="cs2-px-vs-row">
                  <span>En pahalı rakip</span>
                  <b>${b.max}₺</b>
                </div>
              </div>

              <div class="cs2-px-versus">
                <div class="cs2-px-versus-bar">
                  <div class="cs2-px-versus-cheaper" style="flex:${b.cheaperThanUs}" title="${b.cheaperThanUs} rakip bizden ucuz">${b.cheaperThanUs ? b.cheaperThanUs : ''}</div>
                  <div class="cs2-px-versus-equal"   style="flex:${b.equalToUs}"    title="${b.equalToUs} rakip eşit (±%5)">${b.equalToUs ? b.equalToUs : ''}</div>
                  <div class="cs2-px-versus-pricier" style="flex:${b.pricierThanUs}" title="${b.pricierThanUs} rakip bizden pahalı">${b.pricierThanUs ? b.pricierThanUs : ''}</div>
                </div>
                <div class="cs2-px-versus-l">
                  <span><i class="cheaper"></i> Bizden ucuz: ${b.cheaperThanUs}</span>
                  <span><i class="equal"></i> Eşit: ${b.equalToUs}</span>
                  <span><i class="pricier"></i> Bizden pahalı: ${b.pricierThanUs}</span>
                </div>
              </div>
            ` : `
              <div class="cs2-px-empty">
                <span class="cs2-sug-coll">Bilgi</span>
                <p>Bu kategoride menümüzde ürün yok. ${b.sampleSize} rakipte ortalama <b>${b.rivalAvg}₺</b>.</p>
              </div>
            `}

            ${recommendation ? `
              <div class="cs2-px-reco">
                <span class="cs2-sug-coll accent">Öneri</span>
                <p>${esc(recommendation)}</p>
              </div>
            ` : ''}
          </div>
        </div>

        <!-- Rakip tablosu -->
        <div class="cs2-px-table-wrap">
          <table class="cs2-px-table">
            <thead>
              <tr>
                <th>Rakip</th>
                <th class="num">Ort. ${esc(label)} ₺</th>
                <th class="num">Bize Fark</th>
                <th>Pozisyon</th>
              </tr>
            </thead>
            <tbody>
              ${b.rivalPrices.map(rp => {
                const diff = b.ourAvg !== null ? Math.round(((rp.value - b.ourAvg) / b.ourAvg) * 100) : null;
                const dCls = diff === null ? '' : (diff > 5 ? 'up' : diff < -5 ? 'down' : '');
                const dTxt = diff === null ? '—' : diff > 0 ? `+%${diff}` : diff < 0 ? `%${diff}` : '±0';
                const pos = diff === null ? '—' : diff > 5 ? 'Bizden pahalı' : diff < -5 ? 'Bizden ucuz' : 'Eşit';
                return `
                  <tr>
                    <td>${esc(rp.rival)}</td>
                    <td class="num">${rp.value}₺</td>
                    <td class="num ${dCls}">${dTxt}</td>
                    <td><span class="cs2-px-tpos ${dCls || 'eq'}">${pos}</span></td>
                  </tr>
                `;
              }).join('')}
              ${b.ourAvg !== null ? `
                <tr class="cs2-px-row-ours">
                  <td><b>Sensei (biz)</b></td>
                  <td class="num"><b>${b.ourAvg}₺</b></td>
                  <td class="num">—</td>
                  <td><span class="cs2-px-tpos ours">Referans</span></td>
                </tr>
              ` : ''}
            </tbody>
          </table>
          ${b.ourItems.length ? `
            <div class="cs2-px-ouritems">
              <span class="cs2-sug-coll">Bizim ürünlerimiz</span>
              ${b.ourItems.map(i => `<span class="cs2-px-ouritem">${esc(i.ad)} <em>${i.fiyat}₺</em></span>`).join('')}
            </div>
          ` : ''}
        </div>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);
    overlay.onclick = (e) => { if (e.target === overlay) overlay.remove(); };
    overlay.querySelector('.cs2-px-modal-close').onclick = () => overlay.remove();
    const escHandler = (e) => { if (e.key === 'Escape') { overlay.remove(); document.removeEventListener('keydown', escHandler); } };
    document.addEventListener('keydown', escHandler);
  }

  function renderChannels(d) {
    const order = Object.entries(d.platformUsage).sort((a,b) => b[1] - a[1]);
    if (!order.length) return `<div class="cs2-empty">Platform verisi yok.</div>`;
    return `
      <div class="cs2-channels-grid">
        ${order.map(([p, n]) => {
          const pct = Math.round(n / d.researchCount * 100);
          return `
            <div class="cs2-channel">
              <div class="cs2-channel-h">
                <b>${esc(p)}</b>
                <span>${n}/${d.researchCount} rakip</span>
              </div>
              <div class="cs2-channel-bar">
                <div class="cs2-channel-fill" style="width:${pct}%"></div>
              </div>
              <div class="cs2-channel-foot">
                <span class="cs2-channel-pct">%${pct}</span>
                <span class="cs2-channel-hint">${pct >= 70 ? 'Zorunlu kanal' : pct >= 40 ? 'Önemli' : 'Opsiyonel'}</span>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function wireTabHandlers(tab) {
    if (tab === 'suggestions') {
      contentEl.querySelectorAll('.cs2-sug-btn').forEach(b => b.onclick = (e) => {
        e.stopPropagation();
        b.innerHTML = `${icon('check',12)} Görev oluşturuldu`;
        b.classList.add('done');
        b.disabled = true;
      });
      contentEl.querySelectorAll('.cs2-sug-ev-btn').forEach(b => b.onclick = (e) => {
        e.stopPropagation();
        const card = b.closest('.cs2-sug');
        const box = card.querySelector('.cs2-sug-evbox');
        if (!box) return;
        const open = !box.hasAttribute('hidden');
        if (open) { box.setAttribute('hidden',''); b.classList.remove('open'); }
        else { box.removeAttribute('hidden'); b.classList.add('open'); }
      });
      contentEl.querySelectorAll('.cs2-sug-skip').forEach(b => b.onclick = (e) => {
        e.stopPropagation();
        const card = b.closest('.cs2-sug');
        if (card) card.classList.add('skipped');
      });
    }
    if (tab === 'prices') {
      contentEl.querySelectorAll('.cs2-pxt-row').forEach(row => row.onclick = () => {
        const idx = parseInt(row.dataset.idx);
        const b = currentData.benchmarks[idx];
        if (b) openPriceModal(b);
      });
    }
    if (tab === 'rivals') {
      contentEl.querySelectorAll('.cs2-vis-btn').forEach(b => b.onclick = async (e) => {
        e.stopPropagation();
        const c = currentList.find(x => x.name === b.dataset.name);
        if (!c) return;
        b.disabled = true;
        const orig = b.innerHTML;
        b.innerHTML = `${icon('refresh',11)} Aranıyor…`;
        try {
          await CampaignStrategy.fetchVisuals(c, { force: true });
          renderTab('rivals');
          renderKpis(currentData);
        } catch (err) {
          alert('Hata: ' + (err.message || err));
          b.innerHTML = orig;
          b.disabled = false;
        }
      });
      contentEl.querySelectorAll('.cs2-img').forEach(a => a.onclick = (ev) => {
        if (a.classList.contains('failed') && !a.href.startsWith('http')) ev.preventDefault();
      });
    }
  }

  function tagLabel(t) {
    return ({
      percent: `%${t.value} indirim`, bogo: '2 al 1 öde', combo: 'kombo',
      free: 'ücretsiz hediye', segment: 'segment hedefli',
      time: 'saat bazlı', discount: 'indirim',
    })[t.type] || t.type;
  }

  // Bulk fetch visuals for all rivals (top 8 to keep cost reasonable)
  async function bulkFetchVisuals() {
    const btn = wrap.querySelector('.cs2-fetch-vis');
    btn.disabled = true;
    const orig = btn.innerHTML;
    const top = currentList.slice(0, 8);
    let done = 0;
    for (const c of top) {
      btn.innerHTML = `${icon('refresh',13)} ${++done}/${top.length} · ${esc(c.name).slice(0,18)}…`;
      try { await CampaignStrategy.fetchVisuals(c); } catch {}
    }
    btn.innerHTML = orig; btn.disabled = false;
    if (activeTab === 'rivals') renderTab('rivals');
    renderKpis(currentData);
  }

  tabsEl.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-tab]');
    if (b) renderTab(b.dataset.tab);
  });
  wrap.querySelector('.cs2-refresh').onclick = load;
  wrap.querySelector('.cs2-fetch-vis').onclick = bulkFetchVisuals;
  load();
  return wrap;
}

/* ═════════════════════════════════════════════════════════════════
   REELS · Rakip Instagram zekâsı + Reels fikir motoru
   ═════════════════════════════════════════════════════════════════ */
function reelsRivalWidget(opts = {}) {
  const radius = opts.radius || 1500;
  const wrap = h('div', 'ri-wrap');
  wrap.innerHTML = `
    <div class="ri-ctrl">
      <div class="ri-ctrl-title">
        <span class="ri-dot"></span><b>Rakip Instagram + Reels Zekâsı</b>
        <span class="ri-src">${radius} m yarıçap · post temaları & içerik karşı hamleleri</span>
      </div>
      <div class="ri-ctrl-actions">
        <button class="ri-new-post">${icon('sparkle',14)} Gönderi Oluştur</button>
        <button class="ri-refresh">${icon('refresh',14)} Yenile</button>
      </div>
    </div>
    <div class="ri-state">${icon('refresh',14)} Yükleniyor…</div>
    <div class="ri-body" style="display:none"></div>
  `;
  const stateEl = wrap.querySelector('.ri-state');
  const bodyEl  = wrap.querySelector('.ri-body');
  const refreshBtn = wrap.querySelector('.ri-refresh');

  let currentData = null;
  let currentList = null;
  /* Stüdyom'da kayıt varsa onu aç — kullanıcı kaydettiklerini görsün */
  let activeTab = (PostStudio.counts().counters + PostStudio.counts().drafts) > 0 ? 'studio' : 'ideas';

  async function load(forceResearch = false) {
    stateEl.style.display = '';
    bodyEl.style.display = 'none';
    stateEl.innerHTML = `${icon('refresh',14)} Yükleniyor…`;
    try {
      // Supabase cache yüklenmesini bekle (menuspy verisi gcache içinden gelebilir)
      if (typeof SupabaseSync !== 'undefined') await SupabaseSync.bootstrap();

      const loc = (typeof OurRestaurant !== 'undefined' && OurRestaurant.get()) || MOCK.restaurantLocation;
      const list = await CompetitorScan.scan(loc.lat, loc.lng, radius, { ourCuisine: 'pizza;italian;coffee_shop' });
      // Araştırılmamış rakipleri kontrol et
      const uncached = list.filter(c => !MenuSpy.loadResearch(c));

      let data = InstagramIntel.analyze(list);

      // Veri yoksa VEYA yenile basıldıysa eksikleri await ile araştır (progress göster)
      if ((forceResearch || !data.profiles.length) && uncached.length && typeof MenuSpy.researchAll === 'function') {
        stateEl.innerHTML = `${icon('refresh',14)} ${uncached.length} rakip araştırılıyor…`;
        try {
          const { results, errors } = await MenuSpy.researchAll(uncached, {
            concurrency: 6,
            force: false,
            onProgress: (p) => {
              stateEl.innerHTML = `${icon('refresh',14)} Rakip araştırılıyor… ${p.done}/${p.total} · ${esc(p.current || '')}`;
            },
          });
          console.log(`[ReelsWidget] auto-research: ${results.size} ok, ${errors.size} hata`, errors.size ? Object.fromEntries(errors) : '');
          data = InstagramIntel.analyze(list);
        } catch (e) {
          console.warn('[ReelsWidget] auto-research hata:', e.message);
        }
      }

      if (!data.profiles.length) {
        stateEl.innerHTML = `
          Rakiplerden Instagram verisi bulunamadı.<br>
          <small>${list.length} rakip tarandı ama hiçbirinde IG handle tespit edilemedi.
          <br>Menü Casusu'nda "Tümünü Araştır" ile tekrar dene.</small><br>
          <button class="ri-goto-spy" style="margin-top:8px">${icon('sparkle',12)} Menü Casusu'na Git</button>`;
        stateEl.querySelector('.ri-goto-spy').onclick = () => navigate('agent', { agentId: 20 });
        return;
      }

      // Eksik rakipler varsa arka planda devam et (UI'yı bloklamadan)
      if (uncached.length && data.profiles.length && typeof MenuSpy.researchAll === 'function') {
        MenuSpy.researchAll(uncached, { concurrency: 6, force: false }).then(({ results, errors }) => {
          console.log(`[ReelsWidget] bg-research: ${results.size} ok, ${errors.size} hata`);
          const fresh = InstagramIntel.analyze(list);
          if (fresh.profiles.length > data.profiles.length) {
            currentData = fresh;
            render();
          }
        }).catch(() => {});
      }
      currentData = data;
      currentList = list;
      render();
      stateEl.style.display = 'none';
      bodyEl.style.display = '';
    } catch (e) {
      stateEl.innerHTML = `Hata: ${esc(e.message || e)}`;
    }
  }

  function render() {
    const d = currentData;
    /* Toplam analiz edilmiş post (deepPosts) sayısı */
    const totalAnalyzedPosts = d.profiles.reduce((s, p) => s + (p.deepPosts?.length || 0), 0);
    const profilesAnalyzed   = d.profiles.filter(p => p.deepPosts?.length).length;

    bodyEl.innerHTML = `
      <!-- KPI strip -->
      <div class="ri-kpis">
        <div class="ri-kpi">
          <div class="ri-kpi-ico">${icon('instagram',14)}</div>
          <div class="ri-kpi-bd">
            <b>${d.profiles.length}</b><span>Aktif IG hesabı</span>
          </div>
        </div>
        <div class="ri-kpi">
          <div class="ri-kpi-ico">${icon('users',14)}</div>
          <div class="ri-kpi-bd">
            <b>${formatFollowers(d.totalFollowers)}</b><span>Toplam takipçi</span>
          </div>
        </div>
        <div class="ri-kpi">
          <div class="ri-kpi-ico">${icon('flame',14)}</div>
          <div class="ri-kpi-bd">
            <b>${d.topThemes.length}</b><span>Tespit edilen tema</span>
          </div>
        </div>
        <div class="ri-kpi ${totalAnalyzedPosts ? '' : 'muted'}">
          <div class="ri-kpi-ico">${icon('sparkle',14)}</div>
          <div class="ri-kpi-bd">
            <b>${totalAnalyzedPosts}</b><span>Analiz edilmiş post · ${profilesAnalyzed}/${d.profiles.length} hesap</span>
          </div>
        </div>
      </div>

      <!-- Tabs -->
      <div class="ri-tabs">
        <button data-tab="studio" class="${activeTab==='studio'?'on':''}">${icon('sparkle',12)} Stüdyom <span>${(PostStudio.counts().counters + PostStudio.counts().drafts)}</span></button>
        <button data-tab="ideas"  class="${activeTab==='ideas'?'on':''}">Bizim İçin Fikirler <span>${d.reelIdeas.length}</span></button>
        <button data-tab="rivals" class="${activeTab==='rivals'?'on':''}">Rakip Hesaplar <span>${d.profiles.length}</span></button>
        <button data-tab="themes" class="${activeTab==='themes'?'on':''}">Tema Haritası <span>${d.topThemes.length}</span></button>
      </div>

      <div class="ri-tabbody"></div>
    `;

    bodyEl.querySelectorAll('.ri-tabs button').forEach(b => b.onclick = () => {
      activeTab = b.dataset.tab;
      bodyEl.querySelectorAll('.ri-tabs button').forEach(x => x.classList.toggle('on', x.dataset.tab === activeTab));
      renderTab();
    });
    renderTab();
  }

  function renderTab() {
    const d = currentData;
    const tb = bodyEl.querySelector('.ri-tabbody');
    if (!tb) return;

    if (activeTab === 'studio') {
      renderStudioTab(tb, () => {
        /* re-render → tab badge sayıları güncellensin */
        const tabBtn = bodyEl.querySelector('.ri-tabs button[data-tab="studio"] span');
        if (tabBtn) tabBtn.textContent = (PostStudio.counts().counters + PostStudio.counts().drafts);
        renderTab();
      });
      return;
    }

    if (activeTab === 'ideas') {
      tb.innerHTML = `
        <div class="ri-ideas-intro">
          Rakip temaları + diferansiyatörlerimiz harmanlanarak üretilmiş <b>${d.reelIdeas.length}</b> içerik fikri.
          Her fikrin yanında format, hook ve CTA hazır — doğrudan çekime başlayabilirsin.
        </div>
        <div class="ri-ideas">
          ${d.reelIdeas.map((idea, i) => `
            <div class="ri-idea kind-${idea.kind}">
              <div class="ri-idea-num">${i+1}</div>
              <div class="ri-idea-bd">
                <div class="ri-idea-t">${esc(idea.title)}</div>
                <div class="ri-idea-why">${esc(idea.why)}</div>
                <div class="ri-idea-grid">
                  <div><em>Format</em><span>${esc(idea.format)}</span></div>
                  <div><em>Hook (ilk 2 sn)</em><span>${esc(idea.hook)}</span></div>
                  <div><em>CTA</em><span>${esc(idea.cta)}</span></div>
                </div>
                ${idea.rivalEvidence?.length ? `
                  <div class="ri-idea-ev"><b>Kanıt:</b> ${idea.rivalEvidence.map(r => `<span>${esc(r)}</span>`).join(', ')}</div>
                ` : ''}
                <div class="ri-idea-foot">
                  <button class="ri-idea-btn">${icon('check',12)} Reels Studio'ya Gönder</button>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      `;
      tb.querySelectorAll('.ri-idea-btn').forEach(b => b.onclick = (e) => {
        e.stopPropagation();
        b.innerHTML = `${icon('check',12)} Gönderildi`;
        b.classList.add('done');
      });
      return;
    }

    if (activeTab === 'rivals') {
      tb.innerHTML = `
        <div class="ri-rival-intro">
          Bir rakibin üzerine tıkla → <b>son postlarını</b> ve her postuna karşı bizim somut <b>içerik karşı hamlemizi</b> gör.
        </div>
        <div class="ri-rival-grid">
          ${d.profiles.map(p => {
            const themeBits = (p.themes || []).slice(0, 4);
            const postCount = p.deepPosts?.length || 0;
            const analyzed = postCount > 0;
            return `
              <div class="ri-rcard ${analyzed ? 'analyzed' : ''}" data-name="${esc(p.c.name)}">
                <div class="ri-rcard-h">
                  <div class="ri-rcard-avatar">${esc((p.c.name||'?').charAt(0).toUpperCase())}</div>
                  <div class="ri-rcard-id">
                    <div class="ri-rcard-name">${esc(p.c.name)}</div>
                    <a class="ri-rcard-handle" href="${esc(p.url)}" target="_blank" onclick="event.stopPropagation()">
                      ${icon('instagram',10)} @${esc(p.handle)}
                    </a>
                  </div>
                  ${analyzed ? `<span class="ri-rcard-badge">${icon('sparkle',10)} ${postCount} post analizli</span>` : `<span class="ri-rcard-badge muted">analiz bekliyor</span>`}
                </div>
                <div class="ri-rcard-stats">
                  <div><em>Takipçi</em><span>${esc(p.followers || '—')}</span></div>
                  <div><em>Frekans</em><span>${esc(p.frequency)}</span></div>
                  <div><em>Tema</em><span>${(p.themes||[]).length + (p.deepThemes||[]).length}</span></div>
                </div>
                ${themeBits.length ? `
                  <div class="ri-rcard-themes">
                    ${themeBits.map(t => `<span class="ri-tchip">${esc(t)}</span>`).join('')}
                    ${(p.themes||[]).length > 4 ? `<span class="ri-tchip more">+${(p.themes||[]).length-4}</span>` : ''}
                  </div>
                ` : `<div class="ri-rcard-empty">Tema verisi yok — derinleştir</div>`}
                <div class="ri-rcard-cta">
                  ${analyzed ? 'Postlar & Karşı Hamleler' : 'Postları & Karşı Hamleyi Üret'} <span>→</span>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
      tb.querySelectorAll('.ri-rcard').forEach(el => {
        el.onclick = (ev) => {
          if (ev.target.closest('a, button')) return;
          const name = el.dataset.name;
          const c = currentList.find(x => x.name === name);
          if (!c) return;
          const deep = InstagramIntel.load(c);
          /* Önce localStorage cache'ten scraped veriyi al — varsa modal hemen gerçek
             postlarla açılır. Backend boşsa veya cache yoksa modal mockup'la açılır,
             arka planda scraper çalışır; tamamlanınca modal yeniden render edilir. */
          const igHandle = MenuSpy.loadResearch(c)?.sosyal_medya?.instagram_handle;
          let initialScraped = null;
          if (igHandle && window.IgScraper) {
            const cached = window.IgScraper._peekCache?.(igHandle); // optional fast peek
            initialScraped = cached || null;
          }
          openInstagramModal(c, deep, initialScraped);
          /* Arka planda canlı veriyi çek (cache stale ise tazele) */
          if (igHandle && window.IgScraper) {
            window.IgScraper.fetchProfile(igHandle).then(fresh => {
              if (!fresh || fresh.not_found) return;
              /* Modal hâlâ açıksa ve aynı rakipse → yeniden aç (fade-replace) */
              const ov = document.querySelector('.ri-modal-overlay');
              if (ov && ov.dataset.cName === c.name) {
                openInstagramModal(c, InstagramIntel.load(c), fresh);
              }
            }).catch(() => {});
          }
          /* Deep analiz yoksa Gemini ile arka planda yap (production'da scraper olmadığı için tek kaynak) */
          if (!deep && igHandle) {
            InstagramIntel.deepResearch(c).then(fresh => {
              const ov = document.querySelector('.ri-modal-overlay');
              if (ov && ov.dataset.cName === c.name) {
                openInstagramModal(c, fresh, initialScraped);
              }
            }).catch(e => {
              console.warn('[ReelsWidget] deepResearch arka plan hata:', e.message);
            });
          }
        };
      });
      return;
    }

    if (activeTab === 'themes') {
      const maxCount = Math.max(1, ...d.topThemes.map(t => t.count));
      tb.innerHTML = `
        <div class="ri-theme-intro">
          Bölgedeki rakiplerin son postlarında en sık geçen temalar. Yüksek skor → algoritma ısınmış, hızlı katılım fırsatı.
        </div>
        ${d.topThemes.length ? `
          <div class="ri-theme-bars">
            ${d.topThemes.map(t => {
              const pct = Math.round((t.count / maxCount) * 100);
              return `
                <div class="ri-tbar">
                  <div class="ri-tbar-h">
                    <span class="ri-tbar-name">${esc(t.name)}</span>
                    <span class="ri-tbar-cnt"><b>${t.count}</b> rakip</span>
                  </div>
                  <div class="ri-tbar-track"><div class="ri-tbar-fill" style="width:${pct}%"></div></div>
                  <div class="ri-tbar-rivals">${t.rivals.map(r => `<span>${esc(r)}</span>`).join(' · ')}</div>
                </div>
              `;
            }).join('')}
          </div>
        ` : `<div class="ri-empty">Henüz tema verisi yok — Menü Casusu'nda rakipleri derinleştir.</div>`}
      `;
      return;
    }
  }

  function formatFollowers(n) {
    if (!n) return '—';
    if (n >= 1000000) return (n/1000000).toFixed(1) + 'M';
    if (n >= 1000) return Math.round(n/1000) + 'K';
    return String(n);
  }

  refreshBtn.onclick = () => load(true);

  /* Yeni gönderi composer'ı */
  const newPostBtn = wrap.querySelector('.ri-new-post');
  if (newPostBtn) newPostBtn.onclick = () => {
    openComposerModal({
      onSave: () => {
        /* Stüdyom sekmesi açıksa yenile + tab badge'ı güncelle */
        if (activeTab === 'studio') renderTab();
        const tabBtn = bodyEl.querySelector('.ri-tabs button[data-tab="studio"] span');
        if (tabBtn) tabBtn.textContent = (PostStudio.counts().counters + PostStudio.counts().drafts);
      },
    });
  };

  load();
  return wrap;
}

/* ─── Stüdyom sekmesi: kaydedilmiş rakip hamleleri + kendi taslaklar ─── */
function renderStudioTab(tb, onChange) {
  const counters = PostStudio.listCounters();
  const drafts   = PostStudio.listDrafts();

  if (!counters.length && !drafts.length) {
    tb.innerHTML = `
      <div class="ri-empty pad">
        <div class="ri-empty-icon">${icon('sparkle',24)}</div>
        <h4>Stüdyon henüz boş</h4>
        <p>Rakip hesaplara göz at → bir karşı hamleyi <b>Reels Studio'ya Ekle</b> ile kaydet,<br>
        veya yukarıdaki <b>Gönderi Oluştur</b> butonuyla sıfırdan bir post taslağı oluştur.</p>
      </div>
    `;
    return;
  }

  const statusLabel = (s) => ({
    todo: 'Yapılacak', drafted: 'Taslak hazır', scheduled: 'Planlandı', published: 'Yayında',
    draft: 'Taslak',
  }[s] || s);

  tb.innerHTML = `
    <div class="ps-grid">
      ${counters.length ? `
        <section class="ps-section">
          <div class="ps-section-h">
            ${icon('flame',14)} <h4>Kaydedilmiş Rakip Hamleleri</h4>
            <span>${counters.length} hamle</span>
          </div>
          <div class="ps-cards">
            ${counters.map(e => `
              <div class="ps-card kind-${e.counter.kind}" data-id="${esc(e.id)}" data-type="counter">
                <div class="ps-card-h">
                  <span class="ps-card-comp">@${esc(e.competitor.handle || (e.competitor.name||'').toLowerCase().replace(/\s+/g,''))}</span>
                  <span class="ps-card-status st-${e.status}">${statusLabel(e.status)}</span>
                </div>
                ${e.generatedImage?.dataUrl ? `
                  <div class="ps-card-thumb has-ours"><img src="${esc(e.generatedImage.dataUrl)}" alt="Üretilen görsel" loading="lazy"/><span class="ps-card-thumb-tag">${icon('sparkle',10)} Bizim</span></div>
                ` : (e.post.thumbnail || e.post.display_url) ? `
                  <div class="ps-card-thumb"><img src="${esc(e.post.thumbnail || e.post.display_url)}" alt="" loading="lazy" onerror="this.parentElement.style.display='none'"/></div>
                ` : ''}
                <div class="ps-card-bd">
                  <div class="ps-card-rival">
                    <em>Rakip teması</em>
                    <span>${esc(e.post.tema)}</span>
                  </div>
                  <div class="ps-card-our">
                    <em>${esc(counterKindLabel(e.counter.kind))}</em>
                    <b>${esc(e.counter.title)}</b>
                    <span>${esc(e.counter.angle)}</span>
                  </div>
                  ${e.generatedDraft ? `
                    <div class="ps-card-draft">
                      <em>${icon('check',10)} Gemini taslağı hazır</em>
                      <span>${esc((e.generatedDraft.caption||'').slice(0, 110))}…</span>
                    </div>
                  ` : ''}
                </div>
                <div class="ps-card-foot ps-card-foot-2">
                  <button class="ps-btn ps-similar" title="Bu rakip postuna benzer kendi içeriğini üret">
                    ${icon('sparkle',12)} Benzer Üret
                  </button>
                  <button class="ps-btn primary ps-counter" title="Bu rakip postuna karşı hamle üret">
                    ${icon('flame',12)} Karşı Hamle
                  </button>
                  <button class="ps-btn icon ps-edit" title="Aç & Düzenle">${icon('refresh',12)}</button>
                  <button class="ps-btn icon ps-delete" title="Sil">${icon('close',12)}</button>
                </div>
              </div>
            `).join('')}
          </div>
        </section>
      ` : ''}

      ${drafts.length ? `
        <section class="ps-section">
          <div class="ps-section-h">
            ${icon('sparkle',14)} <h4>Kendi Taslaklarım</h4>
            <span>${drafts.length} taslak</span>
          </div>
          <div class="ps-cards">
            ${drafts.map(d => `
              <div class="ps-card draft" data-id="${esc(d.id)}" data-type="draft">
                <div class="ps-card-h">
                  <span class="ps-card-comp">${esc(d.platform || 'instagram')} · ${esc(d.format || 'reel')}${d.inspiredBy ? ` · <small>↺ @${esc(d.inspiredBy.handle || (d.inspiredBy.competitor||'').toLowerCase().replace(/\s+/g,''))}</small>` : ''}</span>
                  <span class="ps-card-status st-${d.status}">${statusLabel(d.status)}</span>
                </div>
                ${d.generatedImage?.dataUrl ? `
                  <div class="ps-card-thumb has-ours"><img src="${esc(d.generatedImage.dataUrl)}" alt="Üretilen görsel" loading="lazy"/><span class="ps-card-thumb-tag">${icon('sparkle',10)} Bizim</span></div>
                ` : d.inspiredBy?.thumbnail ? `
                  <div class="ps-card-thumb"><img src="${esc(d.inspiredBy.thumbnail)}" alt="" loading="lazy" onerror="this.parentElement.style.display='none'"/></div>
                ` : ''}
                <div class="ps-card-bd">
                  <div class="ps-card-our">
                    <em>Tema${d.inspiredBy ? ' · ilham alındı' : ''}</em>
                    <b>${esc(d.tema || '(başlıksız)')}</b>
                  </div>
                  ${d.expanded?.caption ? `
                    <div class="ps-card-draft">
                      <em>Caption</em>
                      <span>${esc(d.expanded.caption.slice(0, 140))}${d.expanded.caption.length > 140 ? '…' : ''}</span>
                    </div>
                  ` : ''}
                  ${d.expanded?.hashtags?.length ? `
                    <div class="ps-card-tags">${d.expanded.hashtags.slice(0, 8).map(t => `<span>${esc(t)}</span>`).join('')}</div>
                  ` : ''}
                </div>
                <div class="ps-card-foot">
                  <button class="ps-btn primary ps-edit">${icon('refresh',12)} Aç & Düzenle</button>
                  <button class="ps-btn icon ps-delete" title="Sil">${icon('close',12)}</button>
                </div>
              </div>
            `).join('')}
          </div>
        </section>
      ` : ''}
    </div>
  `;

  /* Olay bağlamaları */
  tb.querySelectorAll('.ps-card').forEach(card => {
    const id = card.dataset.id;
    const type = card.dataset.type;

    card.querySelector('.ps-delete')?.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!confirm('Bu öğeyi silmek istediğine emin misin?')) return;
      if (type === 'counter') PostStudio.removeCounter(id);
      else PostStudio.removeDraft(id);
      onChange?.();
    });

    /* Karşı Hamle: rakip postuna karşı hamle üret (mevcut counter mode) */
    card.querySelector('.ps-counter')?.addEventListener('click', (e) => {
      e.stopPropagation();
      const entry = PostStudio.listCounters().find(x => x.id === id);
      if (!entry) return;
      /* Composer'ı counter mode'da aç — Gemini'yi kullanıcı sayfada manuel tetikler */
      openComposerModal({
        counterId: id,
        expanded: entry.generatedDraft,
        fromCounter: entry,
        mode: 'counter',
        onSave: onChange,
      });
    });

    /* Benzer Üret: rakibin formatını taklit ederek kendi içeriğimizi yaz */
    card.querySelector('.ps-similar')?.addEventListener('click', (e) => {
      e.stopPropagation();
      const entry = PostStudio.listCounters().find(x => x.id === id);
      if (!entry) return;
      /* Yeni taslak modunda aç ama rakip postunu ilham olarak göster */
      openComposerModal({
        mode: 'similar',
        similarTo: entry,
        onSave: onChange,
      });
    });

    card.querySelector('.ps-edit')?.addEventListener('click', (e) => {
      e.stopPropagation();
      if (type === 'counter') {
        const entry = PostStudio.listCounters().find(x => x.id === id);
        if (entry) openComposerModal({
          counterId: id,
          expanded: entry.generatedDraft,
          fromCounter: entry,
          onSave: onChange,
        });
      } else {
        const entry = PostStudio.listDrafts().find(x => x.id === id);
        if (entry) openComposerModal({ draftId: id, draft: entry, onSave: onChange });
      }
    });
  });
}

/* ─── Composer: tam sayfa rotaya geçiş yapar ────────────────────────
   opts: { draftId?, draft?, counterId?, fromCounter?, expanded? }
   ──────────────────────────────────────────────────────────────────── */
function openComposerModal(opts = {}) {
  /* Geriye uyumluluk için isim aynı — ama artık modal değil, sayfa */
  state.composerOpts = opts || {};
  navigate('composer');
}


/* Tam sayfa composer view */
function viewComposer(v) {
  const opts = state.composerOpts || {};
  const isCounterMode = !!opts.counterId;
  const isSimilarMode = opts.mode === 'similar' && !!opts.similarTo;
  /* Similar mode'da rakip post bağlamı similarTo'dan gelir; counter modda fromCounter'dan */
  const ctxEntry = opts.fromCounter || opts.similarTo || null;

  /* Tema = rakip postun gerçek konusu. Hook/CTA boş bırakılıyor — 
     Gemini bağlama göre üretsin (örn. Anneler Günü → menü ürünü dayatma). */
  const rivalPostTema = isSimilarMode
    ? (opts.similarTo?.post?.tema || '')
    : (opts.fromCounter?.post?.tema || '');
  const rivalFormat = isSimilarMode
    ? (opts.similarTo?.post?.icerik_tipi || 'reel')
    : (opts.fromCounter?.post?.icerik_tipi || opts.fromCounter?.counter?.format || 'reel');
  
  const initial = opts.draft || {
    tema: rivalPostTema,
    format: rivalFormat === 'reel' ? 'reel' : rivalFormat === 'foto' ? 'foto' : 'reel',
    hook: '',
    cta:  '',
    platform: 'instagram',
    expanded: opts.expanded || null,
  };

  let currentExpanded = initial.expanded || null;
  let currentImage = opts.draft?.generatedImage || opts.fromCounter?.generatedImage || null;
  let isDirty = false;

  const PLATFORMS = [
    { id: 'instagram', name: 'Instagram', icon: '📸' },
    { id: 'tiktok',    name: 'TikTok',    icon: '🎵' },
    { id: 'facebook',  name: 'Facebook',  icon: '👥' },
    { id: 'threads',   name: 'Threads',   icon: '🧵' },
  ];
  const FORMATS = [
    { id: 'reel',     name: 'Reel',     desc: '15-30 sn dikey video', icon: '🎬' },
    { id: 'carousel', name: 'Carousel', desc: '3-10 görsel kart',     icon: '🖼️' },
    { id: 'foto',     name: 'Foto',     desc: 'Tek görsel',           icon: '📷' },
    { id: 'hikaye',   name: 'Hikaye',   desc: '24 saatlik',           icon: '⏱️' },
  ];

  /* Geri butonu — Reels Studio'ya dön */
  const back = h('button', 'agent-back');
  back.innerHTML = `← Reels Studio`;
  back.onclick = () => {
    if (isDirty && !confirm('Kaydedilmemiş değişiklikler var. Çıkmak istediğine emin misin?')) return;
    state.composerOpts = null;
    navigate('agent', { agentId: 9 });
  };
  v.appendChild(back);

  /* HERO başlık */
  const title = isCounterMode
    ? `Karşı Hamle Üret <span class="cmp-hero-target">→ ${esc(opts.fromCounter?.competitor?.name || '?')}</span>`
    : isSimilarMode
    ? `Benzer Post Üret <span class="cmp-hero-target">↺ ${esc(opts.similarTo.competitor.name || '?')}</span>`
    : (opts.draftId ? 'Taslağı Düzenle' : 'Yeni Gönderi Oluştur');
  const subtitle = isCounterMode
    ? `Bu rakip postuna karşı kendi içeriğini hazırla.`
    : isSimilarMode
    ? `Bu rakip postundan ilham alarak kendi versiyonunu üret.`
    : `Yeni bir sosyal medya gönderisi oluştur — temayı yaz, gerisini biz hallederiz.`;

  const wrap = h('div', 'cmp-wrap');
  wrap.innerHTML = `
    <header class="cmp-hero">
      <div class="cmp-hero-l">
        <div class="cmp-hero-eyebrow">${icon('sparkle',12)} Post Studio · Reels Studio</div>
        <h1>${title}</h1>
        <p>${esc(subtitle)}</p>
      </div>
      ${ctxEntry ? `
        <aside class="cmp-rival ${isSimilarMode ? 'similar' : ''}">
          <div class="cmp-rival-h">
            ${isSimilarMode ? `${icon('sparkle',12)} İlham Postu` : `${icon('flame',12)} Rakip Postu`}
          </div>
          <div class="cmp-rival-bd">
            ${ctxEntry.post.thumbnail ? `
              <div class="cmp-rival-thumb"><img src="${esc(ctxEntry.post.thumbnail)}" alt="" loading="lazy" onerror="this.parentElement.innerHTML='📸'"/></div>
            ` : `<div class="cmp-rival-thumb">📸</div>`}
            <div class="cmp-rival-meta">
              <span class="cmp-rival-handle">@${esc(ctxEntry.competitor.handle || (ctxEntry.competitor.name||'').toLowerCase().replace(/\s+/g,''))}</span>
              <b>${esc(ctxEntry.post.tema)}</b>
              ${ctxEntry.post.ipucu ? `<em>"${esc(ctxEntry.post.ipucu)}"</em>` : ''}
              <div class="cmp-rival-stats">
                ${ctxEntry.post.likes ? `<span>❤️ ${fmt(ctxEntry.post.likes)}</span>` : ''}
                ${ctxEntry.post.comments ? `<span>💬 ${fmt(ctxEntry.post.comments)}</span>` : ''}
                <span>📊 ${esc(ctxEntry.post.tahmini_etkilesim || 'orta')}</span>
              </div>
            </div>
          </div>
          ${!isSimilarMode ? `
            <div class="cmp-rival-counter">
              <em>${esc(counterKindLabel(ctxEntry.counter.kind))}</em>
              <b>${esc(ctxEntry.counter.title)}</b>
              <span>${esc(ctxEntry.counter.angle)}</span>
              ${ctxEntry.counter.edge ? `<small><b>Avantajımız:</b> ${esc(ctxEntry.counter.edge)}</small>` : ''}
            </div>
          ` : `
            <div class="cmp-rival-counter similar-hint">
              <em>${icon('sparkle',10)} Benzer post stratejisi</em>
              <span>Aynı temayı bizim marka tonumuzla, kendi avantajlarımızı vurgulayarak yeniden yorumlayacağız.</span>
            </div>
          `}
        </aside>
      ` : ''}
    </header>

    <div class="cmp-grid">
      <!-- SOL: form -->
      <section class="cmp-form-card">
        <div class="cmp-section">
          <div class="cmp-section-h">
            <span class="cmp-step">1</span>
            <h3>Platform</h3>
            <p>Hangi platforma yayınlanacak?</p>
          </div>
          <div class="cmp-chips" data-name="platform">
            ${PLATFORMS.map(p => `
              <button class="cmp-chip ${initial.platform===p.id?'on':''}" data-val="${p.id}">
                <span class="cmp-chip-ico">${p.icon}</span>
                <b>${esc(p.name)}</b>
              </button>
            `).join('')}
          </div>
        </div>

        <div class="cmp-section">
          <div class="cmp-section-h">
            <span class="cmp-step">2</span>
            <h3>Format</h3>
            <p>İçerik tipi</p>
          </div>
          <div class="cmp-chips wide" data-name="format">
            ${FORMATS.map(f => `
              <button class="cmp-chip wide ${initial.format===f.id?'on':''}" data-val="${f.id}">
                <span class="cmp-chip-ico">${f.icon}</span>
                <div><b>${esc(f.name)}</b><small>${esc(f.desc)}</small></div>
              </button>
            `).join('')}
          </div>
        </div>

        <div class="cmp-section">
          <div class="cmp-section-h">
            <span class="cmp-step">3</span>
            <h3>İçerik Briefi</h3>
            <p>Konu + ilk 2 saniye + son çağrı</p>
          </div>
          <label class="cmp-field">
            <span>Tema / Konu <em>*</em></span>
            <input name="tema" type="text" placeholder="Örn: Kış menüsünde yeni künefe çeşidi" value="${esc(initial.tema)}" autofocus/>
          </label>
          <label class="cmp-field">
            <span>Hook <small>(ilk 2 saniyede izleyiciyi tutan an)</small></span>
            <input name="hook" type="text" placeholder="Örn: '90 saniyede gerçek tereyağı baklavası nasıl yapılır'" value="${esc(initial.hook)}"/>
          </label>
          <label class="cmp-field">
            <span>CTA <small>(eylem çağrısı)</small></span>
            <input name="cta" type="text" placeholder="Örn: 'Bu akşam yapılan baklava — siparişler bio link'te'" value="${esc(initial.cta)}"/>
          </label>
        </div>

        <div class="cmp-section cmp-cta-section">
          <button class="cmp-expand" type="button">
            <span class="cmp-expand-ico">${icon('sparkle',18)}</span>
            <span class="cmp-expand-bd">
              <b>Otomatik İçerik Üret</b>
              <small>Caption, hashtag ve görsel konseptini senin için hazırlayalım</small>
            </span>
            <span class="cmp-expand-arrow">→</span>
          </button>
        </div>
      </section>

      <!-- SAĞ: önizleme -->
      <aside class="cmp-preview">
        <div class="cmp-preview-h">
          <span class="cmp-preview-dot"></span>
          <b>Canlı Önizleme</b>
          <span class="cmp-preview-platform" data-bind="platform">${esc(initial.platform)}</span>
        </div>
        <div class="cmp-preview-bd" data-empty="${currentExpanded ? 'false' : 'true'}">
          ${currentExpanded ? renderComposerPreview(currentExpanded, initial, currentImage) : `
            <div class="cmp-preview-empty">
              <div class="cmp-preview-empty-ico">${icon('sparkle',32)}</div>
              <h4>Henüz içerik yok</h4>
              <p>Sol taraftaki briefi doldur, <br><b>"Otomatik İçerik Üret"</b> butonuna bas.<br>Önizleme burada belirecek.</p>
            </div>
          `}
        </div>
      </aside>
    </div>

    <!-- Sticky alt aksiyon barı -->
    <footer class="cmp-foot">
      <div class="cmp-foot-l">
        <span class="cmp-foot-status" data-bind="status">${currentExpanded ? '✓ Taslak hazır' : 'Henüz üretilmedi'}</span>
      </div>
      <div class="cmp-foot-r">
        <button class="cmp-btn ghost cmp-cancel">İptal</button>
        <button class="cmp-btn primary cmp-save">${icon('check',13)} ${isCounterMode ? 'Karşı Hamleyi Kaydet' : 'Taslağa Kaydet'}</button>
      </div>
    </footer>
  `;
  v.appendChild(wrap);

  /* ─── Event handlers ─── */
  /* Chip seçim */
  wrap.querySelectorAll('.cmp-chips').forEach(group => {
    group.querySelectorAll('.cmp-chip').forEach(b => b.onclick = () => {
      group.querySelectorAll('.cmp-chip').forEach(x => x.classList.remove('on'));
      b.classList.add('on');
      isDirty = true;
      /* Platform değişti → preview header güncelle */
      if (group.dataset.name === 'platform') {
        const pf = wrap.querySelector('[data-bind="platform"]');
        if (pf) pf.textContent = b.dataset.val;
      }
    });
  });

  /* Input dirty tracking */
  wrap.querySelectorAll('.cmp-field input').forEach(inp => {
    inp.oninput = () => { isDirty = true; };
  });

  function readForm() {
    return {
      platform: wrap.querySelector('[data-name="platform"] .cmp-chip.on')?.dataset.val || 'instagram',
      format:   wrap.querySelector('[data-name="format"] .cmp-chip.on')?.dataset.val   || 'reel',
      tema:     wrap.querySelector('input[name="tema"]').value.trim(),
      hook:     wrap.querySelector('input[name="hook"]').value.trim(),
      cta:      wrap.querySelector('input[name="cta"]').value.trim(),
    };
  }

  /* Kampanya yazısı seçeneği modalı — kullanıcıdan metni alıp Gemini/Imagen'e yazdırır */
  function showCampaignOverlayModal() {
    const existing = document.querySelector('.cmp-overlay-modal');
    if (existing) existing.remove();
    
    const overlay = h('div', 'cmp-overlay-modal');
    overlay.innerHTML = `
      <div class="cmp-overlay-modal-dialog">
        <div class="cmp-overlay-modal-header">
          <h3>${icon('sparkle',16)} Görselde Yazı İster misin?</h3>
          <button class="cmp-overlay-modal-close">${icon('close',14)}</button>
        </div>
        <div class="cmp-overlay-modal-body">
          <p>Görselin üstüne yazı/kampanya metni eklemek istersen aşağıya yaz. Görsele otomatik işleyeceğiz.</p>
          <input type="text" class="cmp-overlay-input" placeholder="Örn: 180₺ · Şimdi Sipariş Ver  /  %20 İNDİRİM  /  Anneler Günü Özel" maxlength="80" />
          <small class="cmp-overlay-hint">Boş bırakırsan yazısız temiz görsel üretilir.</small>
          <div class="cmp-overlay-options">
            <button class="cmp-btn primary" data-overlay-choice="yes">
              ${icon('check',12)} Bu Yazıyla Üret
            </button>
            <button class="cmp-btn ghost" data-overlay-choice="no">
              Yazısız Üret
            </button>
          </div>
        </div>
      </div>
    `;
    
    const input = overlay.querySelector('.cmp-overlay-input');
    setTimeout(() => input?.focus(), 100);
    
    const submit = (withText) => {
      const text = (input?.value || '').trim();
      if (withText && !text) {
        input.classList.add('cmp-shake');
        setTimeout(() => input.classList.remove('cmp-shake'), 500);
        return;
      }
      overlay.remove();
      wrap.dataset.overlayText = withText ? text : '';
      /* Üretim butonunu programatik olarak tetikle */
      const genBtn = wrap.querySelector('[data-img-act="gen"]');
      if (genBtn) genBtn.click();
    };
    
    overlay.querySelector('.cmp-overlay-modal-close').onclick = () => overlay.remove();
    overlay.querySelector('[data-overlay-choice="yes"]').onclick = () => submit(true);
    overlay.querySelector('[data-overlay-choice="no"]').onclick = () => submit(false);
    input.onkeydown = (e) => { if (e.key === 'Enter') submit(true); };
    
    overlay.onclick = (e) => { if (e.target === overlay) overlay.remove(); };
    document.body.appendChild(overlay);
  }

  /* Görsel üret/yenile/indir butonları (her render'dan sonra yeniden bağlanır) */
  function attachImageButtonHandlers() {
    wrap.querySelectorAll('[data-img-act]').forEach(btn => {
      const act = btn.dataset.imgAct;
      btn.onclick = async (e) => {
        e.stopPropagation();
        if (act === 'download' && currentImage?.dataUrl) {
          const a = document.createElement('a');
          a.href = currentImage.dataUrl;
          const ext = (currentImage.mimeType || 'image/png').split('/')[1] || 'png';
          a.download = `post-${Date.now()}.${ext}`;
          document.body.appendChild(a); a.click(); a.remove();
          return;
        }
        if (act === 'gen' || act === 'regen') {
          if (!currentExpanded) {
            alert('Önce otomatik içerik üret.');
            return;
          }
          const data = readForm();
          
          /* İlk üretim — önce kampanya yazısı modalını göster (kullanıcı yazı tercihini belirleyene kadar tetiklenmez) */
          if (act === 'gen' && wrap.dataset.overlayText === undefined) {
            showCampaignOverlayModal();
            return;
          }
          
          const overlayText = wrap.dataset.overlayText || '';
          
          btn.disabled = true;
          btn.classList.add('loading');
          const origHTML = btn.innerHTML;
          btn.innerHTML = `${icon('refresh',12)} Üretiliyor…`;
          /* Eski hata mesajını temizle */
          const oldErr = wrap.querySelector('.cmp-img-error');
          if (oldErr) oldErr.remove();
          try {
            console.group('[Composer] Görsel üretimi');
            console.log('Brief:', { tema: data.tema, format: data.format, hasExpanded: !!currentExpanded, overlayText });
            /* Gemini bağlama göre İngilizce Imagen prompt'u üretiyor (image_prompt).
               overlayText varsa Imagen'e o yazıyı görselin içine render etmesi söylenir. */
            currentImage = await PostStudio.generateImage({
              imagePrompt:   currentExpanded.image_prompt,
              visualConcept: currentExpanded.visual_concept,
              tema: data.tema,
              format: data.format,
              overlayText,
            });
            console.log('Başarılı:', { model: currentImage.model, costUsd: currentImage.costUsd, aspect: currentImage.aspectRatio });
            console.groupEnd();
            isDirty = true;
            const previewBd = wrap.querySelector('.cmp-preview-bd');
            previewBd.innerHTML = renderComposerPreview(currentExpanded, data, currentImage);
            attachImageButtonHandlers();
            const status = wrap.querySelector('[data-bind="status"]');
            const overlayInfo = overlayText ? ` · "${overlayText}" yazılı` : '';
            if (status) status.textContent = `✓ Görsel hazır${overlayInfo}`;
          } catch (err) {
            console.error('[Composer] Görsel üretim hatası:', err);
            console.groupEnd();
            btn.disabled = false;
            btn.classList.remove('loading');
            btn.innerHTML = origHTML;
            const status = wrap.querySelector('[data-bind="status"]');
            if (status) status.textContent = '⚠ Görsel üretilemedi · taslak hazır';
            /* Inline hata mesajı — alert kapatılırsa kaybolmaz */
            const errBox = document.createElement('div');
            errBox.className = 'cmp-img-error';
            errBox.innerHTML = `
              <strong>${icon('flame',12)} Görsel üretilemedi</strong>
              <pre>${esc(String(err.message || err))}</pre>
              <small>Yeniden denemek için "Yeniden Üret"e basın. Sorun sürerse yöneticinizle iletişime geçin.</small>
            `;
            const phoneEl = wrap.querySelector('.cmp-phone');
            if (phoneEl) phoneEl.insertAdjacentElement('afterend', errBox);
          }
        }
      };
    });
  }
  /* İlk render'da (başlangıçta zaten görsel/expanded varsa) bağla */
  attachImageButtonHandlers();

  /* Gemini Genişlet */
  wrap.querySelector('.cmp-expand').onclick = async (e) => {
    const btn = e.currentTarget;
    const data = readForm();
    if (!data.tema) {
      const inp = wrap.querySelector('input[name="tema"]');
      inp.focus();
      inp.classList.add('cmp-shake');
      setTimeout(() => inp.classList.remove('cmp-shake'), 500);
      return;
    }
    btn.disabled = true;
    btn.classList.add('loading');
    btn.querySelector('.cmp-expand-bd b').textContent = 'Hazırlanıyor…';
    btn.querySelector('.cmp-expand-bd small').textContent = 'Caption ve hashtag üretiliyor (~8 sn)';
    try {
      currentExpanded = await PostStudio.expandWithGemini({
        ...data,
        /* Counter modda: rakip tema + caption ipucunu geç. 
           NOT: counter.angle/edge OTOMATİK üretiliyor ve menü ürünü adı içerdiği için 
           (örn. "Margherita üzerinden anlat") Gemini'yi yanlış yönlendiriyor → geçmiyoruz. */
        fromCounter: opts.fromCounter ? {
          competitor: opts.fromCounter.competitor.name,
          rivalTema: opts.fromCounter.post.tema,
          rivalIpucu: opts.fromCounter.post.ipucu || opts.fromCounter.post.caption || '',
          rivalFormat: opts.fromCounter.post.icerik_tipi || '',
        } : null,
        similarTo: isSimilarMode && opts.similarTo ? {
          competitor: opts.similarTo.competitor.name,
          rivalTema: opts.similarTo.post.tema,
          rivalIpucu: opts.similarTo.post.ipucu || opts.similarTo.post.caption || '',
          rivalFormat: opts.similarTo.post.icerik_tipi || '',
        } : null,
      });
      isDirty = true;
      const previewBd = wrap.querySelector('.cmp-preview-bd');
      previewBd.dataset.empty = 'false';
      previewBd.innerHTML = renderComposerPreview(currentExpanded, data, currentImage);
      attachImageButtonHandlers();
      const status = wrap.querySelector('[data-bind="status"]');
      if (status) status.textContent = '✓ Taslak hazır · görsel üretiliyor…';
      /* Sağ panele scroll */
      previewBd.scrollIntoView({ behavior: 'smooth', block: 'start' });
      /* Otomatik görsel üretimi — kullanıcı butona basmaya gerek kalmadan */
      if (!currentImage) {
        const genBtn = wrap.querySelector('[data-img-act="gen"]');
        if (genBtn) {
          /* Programmatic click — handler aynı flow'u çalıştırır */
          setTimeout(() => genBtn.click(), 100);
        }
      }
    } catch (err) {
      alert('İçerik üretilemedi: ' + (err.message || err));
    } finally {
      btn.disabled = false;
      btn.classList.remove('loading');
      btn.querySelector('.cmp-expand-bd b').textContent = currentExpanded ? 'Yeniden Üret' : 'Otomatik İçerik Üret';
      btn.querySelector('.cmp-expand-bd small').textContent = 'Caption, hashtag ve görsel konseptini senin için hazırlayalım';
    }
  };

  /* İptal */
  wrap.querySelector('.cmp-cancel').onclick = () => {
    if (isDirty && !confirm('Kaydedilmemiş değişiklikler var. Çıkmak istediğine emin misin?')) return;
    state.composerOpts = null;
    navigate('agent', { agentId: 9 });
  };

  /* Kaydet */
  wrap.querySelector('.cmp-save').onclick = () => {
    const data = readForm();
    if (!data.tema) {
      const inp = wrap.querySelector('input[name="tema"]');
      inp.focus();
      inp.classList.add('cmp-shake');
      setTimeout(() => inp.classList.remove('cmp-shake'), 500);
      return;
    }
    if (isCounterMode) {
      PostStudio.updateCounter(opts.counterId, {
        generatedDraft: currentExpanded,
        generatedImage: currentImage,
        status: currentExpanded ? 'drafted' : 'todo',
      });
    } else {
      /* Similar mode → kaynak rakip postunu inspiredBy olarak ilişkilendir */
      PostStudio.saveDraft({
        id: opts.draftId,
        ...data,
        expanded: currentExpanded,
        generatedImage: currentImage,
        status: currentExpanded ? 'drafted' : 'draft',
        inspiredBy: isSimilarMode && opts.similarTo ? {
          competitor: opts.similarTo.competitor.name,
          handle: opts.similarTo.competitor.handle,
          tema: opts.similarTo.post.tema,
          thumbnail: opts.similarTo.post.thumbnail,
          counterId: opts.similarTo.id,
        } : null,
      });
    }
    isDirty = false;
    state.composerOpts = null;
    navigate('agent', { agentId: 9 });
  };
}

/* Sağ panel — telefon mockup'lı önizleme */
function renderComposerPreview(ex, data, generatedImage) {
  if (!ex) return '';
  const platform = (data?.platform || 'instagram');
  const ourBrand = '@baklavapizzakafe';
  return `
    <div class="cmp-phone">
      <div class="cmp-phone-frame">
        <div class="cmp-phone-media ${generatedImage ? 'has-image' : ''}">
          ${generatedImage ? `
            <img class="cmp-phone-image" src="${esc(generatedImage.dataUrl)}" alt="Üretilen görsel"/>
            <!-- Görsel üzerine overlay buton barı -->
            <div class="cmp-phone-imgactions overlay">
              <button class="cmp-img-btn" data-img-act="regen" title="Yeniden üret">
                ${icon('refresh', 12)} Yeniden Üret
              </button>
              <button class="cmp-img-btn ghost" data-img-act="download" title="İndir">
                ${icon('check', 12)} İndir
              </button>
            </div>
          ` : `
            <div class="cmp-phone-concept">
              <em>Görsel Konsepti</em>
              <p>${esc(ex.visual_concept || '—')}</p>
              <button class="cmp-img-btn cmp-img-btn-big" data-img-act="gen" title="Görsele dönüştür">
                ${icon('sparkle', 14)} Görsele Dönüştür
              </button>
            </div>
          `}
        </div>
        <div class="cmp-phone-caption">
          <p><b>${esc(ourBrand)}</b> ${esc(ex.caption || '')}</p>
          ${ex.hashtags?.length ? `
            <div class="cmp-phone-tags">${ex.hashtags.slice(0,12).map(t=>`<span>${esc(t)}</span>`).join('')}</div>
          ` : ''}
        </div>
      </div>
    </div>

    <div class="cmp-meta-grid">
      <div class="cmp-meta-row">
        <div class="cmp-pill"><em>📱 Platform</em><span>${esc(platform)}</span></div>
      </div>
    </div>
  `;
}

function openInstagramModal(c, deep, scrapedProfile) {
  const existing = document.querySelector('.ri-modal-overlay');
  if (existing) existing.remove();
  const overlay = h('div','ri-modal-overlay');
  overlay.dataset.cName = c.name;
  overlay.onclick = (e) => { if (e.target === overlay) overlay.remove(); };

  const r = (typeof MenuSpy !== 'undefined') ? MenuSpy.loadResearch(c) : null;
  const ig = r?.sosyal_medya;

  /* Backend scraper'dan gerçek post verisi (varsa). Bu fonksiyon
     `scrapedProfile` parametresi verilmemişse arka planda paralel
     fetch eder ve gelince modal'daki posta kısmını günceller. */
  const igHandle = ig?.instagram_handle?.replace(/^@/, '');
  let realPosts = (scrapedProfile && !scrapedProfile.not_found && Array.isArray(scrapedProfile.posts))
    ? scrapedProfile.posts
    : [];

  /* InstagramIntel profil kaydı (deep ile birlikte) */
  const profile = {
    c, imza: r?.imza_urunler || [],
    konsept: r?.marka_profili?.konsept || '',
    atmosfer: r?.marka_profili?.atmosfer || [],
  };

  /* Post + karşı-hamle çiftleri — ÖNCELİK:
     1. Gerçek scraped post varsa (en iyi) — caption'dan tema çıkar
     2. Gemini deep analiz varsa
     3. Menü Casusu tema metinleri (en zayıf fallback) */
  function postFromReal(rp) {
    /* Caption'dan kısa tema çıkar: ilk cümle/anlam-yoğun ilk 60 karakter */
    const cap = (rp.caption || '').replace(/\s+/g, ' ').trim();
    const tema = cap ? cap.split(/[.!?\n]/)[0].slice(0, 80) : '(görsel post)';
    const eng = rp.likes > 5000 ? 'yuksek' : rp.likes > 500 ? 'orta' : 'dusuk';
    return {
      tema, icerik_tipi: rp.type, tahmini_etkilesim: eng,
      ipucu: cap.slice(0, 200),
      post_url: rp.url, thumbnail: rp.thumbnail, display_url: rp.display_url,
      likes: rp.likes, comments: rp.comments, is_video: rp.is_video,
    };
  }

  let postPairs = [];
  if (realPosts.length) {
    postPairs = realPosts.map(rp => {
      const post = postFromReal(rp);
      return { post, counter: InstagramIntel.buildCounterForPost(post, profile) };
    }).sort((a, b) => b.counter.priority - a.counter.priority);
  } else if (deep?.posts?.length) {
    postPairs = deep.posts.map(p => ({
      post: p,
      counter: InstagramIntel.buildCounterForPost(p, profile),
    })).sort((a, b) => b.counter.priority - a.counter.priority);
  } else if (ig?.son_post_temalari?.length) {
    postPairs = ig.son_post_temalari.map(t => {
      const post = { tema: t, icerik_tipi: 'reel', tahmini_etkilesim: 'orta', ipucu: '' };
      return { post, counter: InstagramIntel.buildCounterForPost(post, profile) };
    }).sort((a, b) => b.counter.priority - a.counter.priority);
  }

  const headerStats = `
    <div class="ri-mx-stats">
      <div><b>${scrapedProfile?.followers != null ? formatCount(scrapedProfile.followers) : esc(ig?.tahmini_takipci || '—')}</b><span>Takipçi</span></div>
      <div><b>${scrapedProfile?.posts_count != null ? formatCount(scrapedProfile.posts_count) : esc(ig?.post_sikligi || '—')}</b><span>${scrapedProfile?.posts_count != null ? 'Toplam post' : 'Post sıklığı'}</span></div>
      <div><b>${postPairs.length || (ig?.son_post_temalari || []).length}</b><span>Analiz post</span></div>
      <div><b>${esc(r?.tehdit_seviyesi || '—')}</b><span>Tehdit seviyesi</span></div>
    </div>
  `;

  const insightStrip = deep ? `
    <div class="ri-mx-insights">
      ${deep.icerik_stili ? `<div class="ri-mx-ins"><em>İçerik Stili</em><span>${esc(deep.icerik_stili)}</span></div>` : ''}
      ${deep.guclu_yon  ? `<div class="ri-mx-ins"><em>Güçlü Yönü</em><span>${esc(deep.guclu_yon)}</span></div>` : ''}
      ${deep.frsat      ? `<div class="ri-mx-ins highlight"><em>Bizim Fırsatımız</em><span>${esc(deep.frsat)}</span></div>` : ''}
    </div>
  ` : '';

  const pairsHTML = postPairs.length ? `
    <div class="ri-mx-list">
      ${postPairs.map((pp, i) => {
        const eng = (pp.post.tahmini_etkilesim || 'orta').toLowerCase();
        return `
        <div class="ri-pair">
          <!-- SOL: Rakip post -->
          <div class="ri-pair-post">
            <div class="ri-pair-post-h">
              <span class="ri-pair-num">${i+1}</span>
              <span class="ri-pair-tip">${esc(pp.post.icerik_tipi || 'post')}</span>
              <span class="ri-pair-eng eng-${eng}">${eng === 'yuksek' ? '↑ Yüksek' : eng === 'dusuk' ? '↓ Düşük' : '· Orta'} etkileşim</span>
            </div>
            <div class="ri-pair-post-tema">${esc(pp.post.tema)}</div>
            ${pp.post.ipucu ? `<div class="ri-pair-post-tip">"${esc(pp.post.ipucu)}"</div>` : ''}
            ${(() => {
              const hasRealImage = pp.post.display_url || pp.post.thumbnail;
              const igUrl = pp.post.post_url && /^https?:\/\/(www\.)?instagram\.com\/(p|reel|tv)\//i.test(pp.post.post_url) ? pp.post.post_url : null;
              if (hasRealImage) {
                /* GERÇEK Instagram görseli (backend scraper'dan) */
                const imgSrc = pp.post.display_url || pp.post.thumbnail;
                return `
                  <a class="ri-realpost" href="${esc(igUrl || ig?.instagram_url || '#')}" target="_blank" rel="noopener">
                    <div class="ri-realpost-h">
                      ${scrapedProfile?.profile_pic_url ? `
                        <img class="ri-realpost-avatar" src="${esc(scrapedProfile.profile_pic_url)}" alt="" referrerpolicy="no-referrer" onerror="this.style.display='none'"/>
                      ` : `
                        <div class="ri-realpost-avatar fb">${esc((c.name||'?').charAt(0).toUpperCase())}</div>
                      `}
                      <div class="ri-realpost-id">
                        <b>${igHandle ? '@' + esc(igHandle) : esc(c.name)}</b>
                        <span>${esc(pp.post.icerik_tipi || 'post')}${pp.post.is_video ? ' · ▶' : ''}</span>
                      </div>
                      ${icon('instagram',14)}
                    </div>
                    <div class="ri-realpost-img-wrap">
                      <img class="ri-realpost-img" src="${esc(imgSrc)}" alt="${esc(pp.post.tema)}" referrerpolicy="no-referrer" loading="lazy" onerror="this.parentElement.classList.add('img-err')"/>
                      ${pp.post.is_video ? `<div class="ri-realpost-play">${icon('play',24)}</div>` : ''}
                    </div>
                    ${pp.post.ipucu ? `<div class="ri-realpost-caption">${esc(pp.post.ipucu)}</div>` : ''}
                    <div class="ri-realpost-foot">
                      <span class="ri-realpost-stat">♥ ${formatCount(pp.post.likes || 0)}</span>
                      <span class="ri-realpost-stat">💬 ${formatCount(pp.post.comments || 0)}</span>
                      <span class="ri-realpost-open">Instagram'da aç →</span>
                    </div>
                  </a>
                `;
              }
              if (igUrl) {
                return `
                  <div class="ri-pair-embed">
                    <blockquote class="instagram-media" data-instgrm-permalink="${esc(igUrl)}" data-instgrm-version="14" style="margin:0;min-width:260px;width:100%;background:#fff;border:0;border-radius:6px;box-shadow:none;">
                      <a href="${esc(igUrl)}" target="_blank" rel="noopener" style="display:block;padding:14px;text-align:center;font-size:11.5px;color:#6b3f8c;text-decoration:none;">
                        ${icon('instagram',14)} Instagram'da yükleniyor…
                      </a>
                    </blockquote>
                  </div>
                `;
              }
              return `
                <div class="ri-mockpost ${themeClass(pp.post.tema)}">
                  <div class="ri-mockpost-h">
                    <div class="ri-mockpost-avatar">${esc((c.name||'?').charAt(0).toUpperCase())}</div>
                    <div class="ri-mockpost-id">
                      <b>${igHandle ? '@' + esc(igHandle) : esc(c.name)}</b>
                      <span>${esc(pp.post.icerik_tipi || 'post')}</span>
                    </div>
                    ${icon('instagram',14)}
                  </div>
                  <div class="ri-mockpost-visual">
                    <div class="ri-mockpost-emoji">${themeEmoji(pp.post.tema)}</div>
                    <div class="ri-mockpost-tema-overlay">${esc(pp.post.tema)}</div>
                  </div>
                  <div class="ri-mockpost-foot">
                    <span class="ri-mockpost-eng eng-${eng}">
                      ${eng === 'yuksek' ? '♥ Yüksek' : eng === 'dusuk' ? '○ Düşük' : '◐ Orta'} etkileşim
                    </span>
                    ${ig?.instagram_url ? `
                      <a href="${esc(ig.instagram_url)}" target="_blank" rel="noopener" class="ri-mockpost-link">Profilde aç →</a>
                    ` : ''}
                  </div>
                </div>
              `;
            })()}
          </div>

          <!-- Ok -->
          <div class="ri-pair-arrow">${icon('chevron',16)}</div>

          <!-- SAĞ: Bizim karşı hamle -->
          <div class="ri-pair-counter kind-${pp.counter.kind}">
            <div class="ri-pair-counter-h">
              <span class="ri-pair-counter-kind">${counterKindLabel(pp.counter.kind)}</span>
              <b>${esc(pp.counter.title)}</b>
            </div>
            <div class="ri-pair-counter-angle">${esc(pp.counter.angle)}</div>
            <div class="ri-pair-counter-grid">
              <div><em>Format</em><span>${esc(pp.counter.format)}</span></div>
              <div><em>Hook</em><span>${esc(pp.counter.hook)}</span></div>
              <div><em>CTA</em><span>${esc(pp.counter.cta)}</span></div>
            </div>
            <div class="ri-pair-counter-edge"><b>Avantajımız:</b> ${esc(pp.counter.edge)}</div>
            <button class="ri-pair-add">${icon('check',12)} Reels Studio'ya Ekle</button>
          </div>
        </div>
      `;
      }).join('')}
    </div>
  ` : (deep ? `<div class="ri-mx-empty">Bu rakipte spesifik post verisi bulunamadı.</div>` : `
    <div class="ri-mx-empty pad">
      <div class="ri-mx-empty-icon">${icon('refresh',24)}</div>
      <h4>Instagram içeriği analiz ediliyor…</h4>
      <p>Gemini bu rakibin son 8-12 post'unu Google Search ile inceliyor. ~30 saniye içinde postlar ve karşı hamlelerimiz görünecek.</p>
      <button class="ri-deep-btn">${icon('sparkle',12)} Manuel Derinleştir</button>
    </div>
  `);

  overlay.innerHTML = `
    <div class="ri-modal-x" onclick="event.stopPropagation()">
      <div class="ri-mx-head">
        <div class="ri-mx-head-id">
          ${scrapedProfile?.profile_pic_url ? `
            <img class="ri-mx-avatar img" src="${esc(scrapedProfile.profile_pic_url)}" referrerpolicy="no-referrer" alt="" onerror="this.outerHTML='<div class=&quot;ri-mx-avatar&quot;>${esc((c.name||'?').charAt(0).toUpperCase())}</div>'"/>
          ` : `
            <div class="ri-mx-avatar">${esc((c.name||'?').charAt(0).toUpperCase())}</div>
          `}
          <div>
            <h3>${esc(scrapedProfile?.full_name || c.name)} ${scrapedProfile?.is_verified ? '<span class="ri-mx-verified" title="Doğrulanmış">✓</span>' : ''}</h3>
            ${ig?.instagram_handle ? `<a href="${esc(ig.instagram_url)}" target="_blank">${icon('instagram',12)} @${esc(ig.instagram_handle.replace(/^@/,''))}</a>` : '<span class="ri-mx-no-ig">Instagram bilgisi yok</span>'}
            ${scrapedProfile?.biography ? `<div class="ri-mx-konsept">${esc(scrapedProfile.biography.slice(0, 140))}</div>` : (profile.konsept ? `<div class="ri-mx-konsept">${esc(profile.konsept)}</div>` : '')}
            ${scrapedProfile && !scrapedProfile.not_found ? `<div class="ri-mx-livebadge">${icon('check',10)} Canlı Instagram verisi</div>` : ''}
          </div>
        </div>
        <button class="ri-modal-close" aria-label="Kapat">${icon('close',16)}</button>
      </div>

      <div class="ri-mx-body">
        ${headerStats}
        ${insightStrip}

        ${postPairs.length ? `
          <div class="ri-mx-section-h">
            ${icon('flame',14)} <h4>Son Postları & Bizim Karşı Hamlelerimiz</h4>
            <span>${postPairs.length} eşleşme · öncelik sırasına göre</span>
          </div>
        ` : ''}
        ${(!deep && postPairs.length) ? `
          <div class="ri-mx-cta-banner">
            <div class="ri-mx-cta-bd">
              <div class="ri-mx-cta-icon">${icon('sparkle',16)}</div>
              <div>
                <b>Daha zengin post analizi</b>
                <span>Gemini Google Search ile bu rakibin son <b>8-12 post'unu</b> tek tek inceler — her post için tema, içerik tipi, etkileşim seviyesi ve ipucu gelir. (Instagram, post permalinklerinin Google'da indekslenmesini engellediği için her zaman görsel embed yüklenemez.)</span>
              </div>
            </div>
            <button class="ri-mx-cta-btn ri-deep-btn">${icon('sparkle',13)} Derin Analiz Yap (~30 sn)</button>
          </div>
        ` : ''}
        ${pairsHTML}

        ${postPairs.length ? `
          <div class="ri-mx-foot">
            <button class="ri-mx-bulk">${icon('sparkle',12)} Tüm Karşı Hamleleri Reels Studio'ya Aktar (${postPairs.length})</button>
            ${!deep ? `<button class="ri-deep-btn ghost">${icon('refresh',12)} Daha Derin Analiz</button>` : `
              <button class="ri-deep-btn ghost">${icon('refresh',12)} Yeniden Analiz</button>
            `}
          </div>
        ` : ''}
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

  /* Instagram embed'leri render et (script async yüklü, hazırsa hemen çağır;
     değilse 600ms sonra tekrar dene — embed.js geç gelirse bile yakalansın) */
  const tryProcessEmbeds = () => {
    if (window.instgrm?.Embeds?.processEmbeds) {
      window.instgrm.Embeds.processEmbeds();
    }
  };
  tryProcessEmbeds();
  setTimeout(tryProcessEmbeds, 600);
  setTimeout(tryProcessEmbeds, 1800);

  overlay.querySelector('.ri-modal-close').onclick = () => overlay.remove();

  /* ESC ile kapat */
  const escHandler = (e) => { if (e.key === 'Escape') { overlay.remove(); document.removeEventListener('keydown', escHandler); } };
  document.addEventListener('keydown', escHandler);

  /* Bireysel "ekle" butonları — PostStudio'ya gerçekten kaydet */
  overlay.querySelectorAll('.ri-pair-add').forEach((b, i) => b.onclick = (e) => {
    e.stopPropagation();
    const pp = postPairs[i];
    if (!pp) return;
    const cWithHandle = { ...c, _handle: igHandle };
    PostStudio.saveCounter(cWithHandle, pp.post, pp.counter);
    b.innerHTML = `${icon('check',12)} Eklendi`;
    b.classList.add('done');
  });

  /* Toplu aktarım — hepsini PostStudio'ya kaydet */
  const bulk = overlay.querySelector('.ri-mx-bulk');
  if (bulk) bulk.onclick = () => {
    const cWithHandle = { ...c, _handle: igHandle };
    overlay.querySelectorAll('.ri-pair-add:not(.done)').forEach((b, i) => {
      const pp = postPairs[i];
      if (pp) PostStudio.saveCounter(cWithHandle, pp.post, pp.counter);
      b.innerHTML = `${icon('check',12)} Eklendi`;
      b.classList.add('done');
    });
    bulk.innerHTML = `${icon('check',12)} ${postPairs.length} karşı hamle aktarıldı`;
    bulk.classList.add('done');
  };

  /* Derinleştir — birden fazla buton olabilir (banner + foot + empty state) */
  overlay.querySelectorAll('.ri-deep-btn').forEach(btn => {
    btn.onclick = async () => {
      const allBtns = overlay.querySelectorAll('.ri-deep-btn');
      allBtns.forEach(b => { b.disabled = true; });
      btn.innerHTML = `${icon('refresh',12)} Araştırılıyor… (~30 sn)`;
      try {
        const fresh = await InstagramIntel.deepResearch(c, { force: !!deep });
        overlay.remove();
        document.removeEventListener('keydown', escHandler);
        openInstagramModal(c, fresh);
      } catch (e) {
        alert('Hata: ' + (e.message || e));
        allBtns.forEach(b => { b.disabled = false; });
        btn.innerHTML = `${icon('sparkle',12)} Tekrar Dene`;
      }
    };
  });
}

function formatCount(n) {
  n = Number(n) || 0;
  if (n >= 1_000_000) return (n/1_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
  if (n >= 1_000)     return (n/1_000).toFixed(n >= 10_000 ? 0 : 1).replace(/\.0$/, '') + 'K';
  return String(n);
}

function counterKindLabel(kind) {
  return ({
    counter: 'Karşı Hamle',
    overlap: 'Aynı Trende Bin',
    differentiate: 'Farklılaş',
    mirror: 'Aynı Format, Bizim Açımız',
  }[kind]) || 'Hamle';
}

/* Tema → renk sınıfı (mockpost arka plan gradient'i için) */
function themeClass(tema) {
  const t = (tema || '').toLowerCase();
  if (/kampanya|indirim|özel\s*fiyat|fırsat|set/.test(t))           return 'theme-promo';
  if (/yeni|lansman|launch/.test(t))                                 return 'theme-launch';
  if (/mekan|atmosfer|ambiyans|terasi?|salon|dekor/.test(t))         return 'theme-place';
  if (/müşteri|yorum|memnun|aile|grup|kutlama/.test(t))              return 'theme-people';
  if (/mutfak|hazırlık|el\s*yapımı|fırın|şef|proses/.test(t))        return 'theme-craft';
  if (/trend|akım|viral|challenge|tiktok/.test(t))                   return 'theme-trend';
  if (/tatlı|pasta|dessert|baklava|kek|cheesecake/.test(t))          return 'theme-sweet';
  if (/kahve|coffee|espresso|latte/.test(t))                         return 'theme-coffee';
  return 'theme-default';
}

/* Tema → emoji ipucu (mockpost ortasında dev görsel) */
function themeEmoji(tema) {
  const t = (tema || '').toLowerCase();
  if (/kampanya|indirim|fırsat|set/.test(t))                         return '🎯';
  if (/yeni|lansman|launch/.test(t))                                  return '✨';
  if (/mekan|atmosfer|ambiyans|terasi?|salon|dekor/.test(t))         return '🪑';
  if (/müşteri|yorum|memnun|aile|grup|kutlama/.test(t))              return '🥂';
  if (/mutfak|hazırlık|el\s*yapımı|fırın|şef|proses/.test(t))        return '👨‍🍳';
  if (/trend|akım|viral|challenge/.test(t))                          return '🔥';
  if (/pasta|kek|cheesecake|tatlı|dessert/.test(t))                  return '🍰';
  if (/baklava|şerbet/.test(t))                                       return '🥮';
  if (/kahve|coffee|espresso|latte/.test(t))                         return '☕';
  if (/pizza/.test(t))                                                return '🍕';
  if (/burger|hamburger/.test(t))                                     return '🍔';
  if (/kebap|et|grill/.test(t))                                       return '🍖';
  if (/balık|deniz/.test(t))                                          return '🐟';
  if (/salata|vegan|vejetaryen/.test(t))                              return '🥗';
  if (/kahvaltı|breakfast|brunch/.test(t))                            return '🍳';
  return '📸';
}

/* ─── Web menü araştırma sonucu modalı ─── */
function openResearchModal(c, res) {
  const existing = document.querySelector('.ms-modal-overlay');
  if (existing) existing.remove();

  const overlay = h('div','ms-modal-overlay');
  overlay.onclick = (e) => { if (e.target === overlay) overlay.remove(); };
  const modal = h('div','ms-modal');
  overlay.appendChild(modal);

  const menu = res.menu || [];
  const byCat = {};
  menu.forEach(m => {
    const cat = m.kategori || MenuSpy.categorize(m.ad);
    byCat[cat] = byCat[cat] || [];
    byCat[cat].push(m);
  });

  const reliabilityClass = ({ yuksek:'ok', orta:'mid', dusuk:'bad' })[res.guvenirlik] || 'mid';
  const reliabilityLabel = ({ yuksek:'Yüksek', orta:'Orta', dusuk:'Düşük' })[res.guvenirlik] || (res.guvenirlik || '—');

  const ourPriceMap = new Map(MenuSpy.OUR_MENU.map(m => [MenuSpy.normalizeName(m.ad), m.fiyat]));

  const mp = res.marka_profili || {};
  const sm = res.sosyal_medya || {};
  const ds = res.diyet_secenekleri || {};
  const ps = res.paket_servis || {};
  const fz = res.fiziksel || {};
  const fa = res.fiyat_araligi_per_kisi || {};
  const vsKey = Object.keys(res).find(k => k.startsWith('vs_'));
  const vs   = vsKey ? res[vsKey] : null;

  const dietList = Object.entries(ds).filter(([,v]) => v === true).map(([k]) => k);
  const dietLabelMap = {
    vejetaryen:'Vejetaryen', vegan:'Vegan', glutensiz:'Glutensiz',
    laktozsuz:'Laktozsuz', cocuk_menusu:'Çocuk Menüsü',
  };

  modal.innerHTML = `
    <button class="ms-modal-close" aria-label="Kapat">${icon('close',16)}</button>
    <div class="ms-modal-head">
      <div class="ms-modal-eyebrow">${icon('sparkle',12)} GEMINI + GOOGLE SEARCH 360° İSTİHBARAT ${res.fromCache ? '· Cache' : '· Canlı'}</div>
      <h2 class="ms-modal-title">${esc(c.name)}</h2>
      <div class="ms-modal-meta">
        <span class="ms-tag ms-tag-rel rel-${reliabilityClass}">${icon('shield',11)} Güven: ${esc(reliabilityLabel)}</span>
        ${mp.konum ? `<span class="ms-tag ms-tag-konum">${esc(mp.konum)}</span>` : ''}
        ${res.kaynak ? `<span class="ms-tag">Kaynak: ${esc(res.kaynak)}</span>` : ''}
        ${res.kaynak_url ? `<a class="ms-tag link" href="${esc(res.kaynak_url)}" target="_blank">${icon('external',11)} Aç</a>` : ''}
        <span class="ms-tag">${menu.length} kalem</span>
        ${fa.min && fa.max ? `<span class="ms-tag">${fa.min}–${fa.max} ₺ / kişi</span>` : ''}
      </div>
      ${res.ozet ? `<p class="ms-modal-summary">${esc(res.ozet)}</p>` : ''}
      ${res.guvenirlik_aciklama ? `<p class="ms-modal-note"><b>Not:</b> ${esc(res.guvenirlik_aciklama)}</p>` : ''}
    </div>
    <div class="ms-modal-body">

      <!-- MARKA PROFİLİ -->
      ${(mp.konsept || mp.hedef_kitle || mp.atmosfer?.length) ? `
        <div class="ms-mcat">
          <div class="ms-mcat-h">${icon('award',13)} <span>Marka Profili</span></div>
          <div class="ms-prof-grid">
            ${mp.konsept ? `<div class="ms-prof-cell"><div class="ms-prof-l">Konsept</div><div class="ms-prof-v">${esc(mp.konsept)}</div></div>` : ''}
            ${mp.hedef_kitle ? `<div class="ms-prof-cell"><div class="ms-prof-l">Hedef Kitle</div><div class="ms-prof-v">${esc(mp.hedef_kitle)}</div></div>` : ''}
          </div>
          ${mp.atmosfer?.length ? `<div class="ms-prof-tags">${mp.atmosfer.map(t => `<span class="ms-rr-pill atm">${esc(t)}</span>`).join('')}</div>` : ''}
        </div>
      ` : ''}

      <!-- 2 KOLON: IG + DİYET/FİZİKSEL -->
      <div class="ms-modal-2col">
        ${(sm.instagram_handle || sm.son_post_temalari?.length) ? `
          <div class="ms-mcat ms-mcat-ig">
            <div class="ms-mcat-h">${icon('instagram',13)} <span>Instagram & Sosyal Medya</span></div>
            ${sm.instagram_handle ? `
              <a href="${esc(sm.instagram_url || '#')}" target="_blank" class="ms-ig-block">
                <div class="ms-ig-handle">${icon('instagram',16)} ${esc(sm.instagram_handle)}</div>
                <div class="ms-ig-stats">
                  ${sm.tahmini_takipci ? `<span><b>${esc(sm.tahmini_takipci)}</b> takipçi</span>` : ''}
                  ${sm.post_sikligi ? `<span>${esc(sm.post_sikligi)} post</span>` : ''}
                </div>
              </a>` : ''}
            ${sm.son_post_temalari?.length ? `
              <div class="ms-ig-themes">
                <div class="ms-ig-themes-l">Son post temaları:</div>
                <div class="ms-ig-themes-list">${sm.son_post_temalari.map(t => `<span class="ms-rr-pill atm">${esc(t)}</span>`).join('')}</div>
              </div>` : ''}
            ${sm.facebook_url ? `<a href="${esc(sm.facebook_url)}" target="_blank" class="ms-sm-link">${icon('external',10)} Facebook</a>` : ''}
            ${sm.tiktok_handle ? `<span class="ms-sm-link">TikTok: ${esc(sm.tiktok_handle)}</span>` : ''}
          </div>
        ` : `<div class="ms-mcat ms-mcat-ig"><div class="ms-mcat-h">${icon('instagram',13)} <span>Sosyal Medya</span></div><div class="ms-empty-sm">Sosyal medya kaydı bulunamadı.</div></div>`}

        <div class="ms-mcat">
          <div class="ms-mcat-h">${icon('shield',13)} <span>Diyet & Fiziksel</span></div>
          ${dietList.length ? `
            <div class="ms-prof-tags">${dietList.map(d => `<span class="ms-rr-pill diet">${icon('check',10)} ${esc(dietLabelMap[d] || d)}</span>`).join('')}</div>
          ` : '<div class="ms-empty-sm" style="margin-bottom:8px">Diyet bilgisi yok.</div>'}
          <div class="ms-fz-list">
            ${fz.kapasite_tahmini ? `<div class="ms-fz-row"><span>Kapasite</span><b>${esc(fz.kapasite_tahmini)}</b></div>` : ''}
            ${fz.rezervasyon != null ? `<div class="ms-fz-row"><span>Rezervasyon</span><b>${fz.rezervasyon ? '✓ Var' : '× Yok'}</b></div>` : ''}
            ${fz.park_yeri  != null ? `<div class="ms-fz-row"><span>Park yeri</span><b>${fz.park_yeri  ? '✓ Var' : '× Yok'}</b></div>` : ''}
            ${fz.açik_alan  != null ? `<div class="ms-fz-row"><span>Açık alan</span><b>${fz.açik_alan  ? '✓ Var' : '× Yok'}</b></div>` : ''}
          </div>
        </div>
      </div>

      <!-- PAKET SERVİS -->
      ${ps.platformlar?.length ? `
        <div class="ms-mcat">
          <div class="ms-mcat-h">${icon('truck',13)} <span>Paket Servis Kanalları</span></div>
          <div class="ms-prof-tags">${ps.platformlar.map(p => `<span class="ms-rr-pill plat plat-${esc(p)}">${esc(p)}</span>`).join('')}</div>
          <div class="ms-fz-list" style="margin-top:8px">
            ${ps.kendi_paket_sitesi ? `<div class="ms-fz-row"><span>Kendi sipariş sitesi</span><a href="${esc(ps.kendi_paket_sitesi)}" target="_blank">${icon('external',10)} Aç</a></div>` : ''}
            ${ps.min_sepet ? `<div class="ms-fz-row"><span>Min sepet</span><b>${esc(ps.min_sepet)} ₺</b></div>` : ''}
            ${ps.teslimat_ucreti ? `<div class="ms-fz-row"><span>Teslimat</span><b>${esc(ps.teslimat_ucreti)} ₺</b></div>` : ''}
          </div>
        </div>
      ` : ''}

      <!-- İMZA ÜRÜNLER + YENİ EKLENENLER + SEZONLUK -->
      ${(res.imza_urunler?.length || res.yeni_eklenenler?.length || res.sezonluk?.length) ? `
        <div class="ms-mcat">
          <div class="ms-mcat-h">${icon('flame',13)} <span>İmza · Yeni · Sezonluk</span></div>
          <div class="ms-prof-grid">
            ${res.imza_urunler?.length ? `<div class="ms-prof-cell"><div class="ms-prof-l">İmza ürünler</div><div class="ms-prof-tags">${res.imza_urunler.map(p => `<span class="ms-rr-pill imza">${esc(p)}</span>`).join('')}</div></div>` : ''}
            ${res.yeni_eklenenler?.length ? `<div class="ms-prof-cell"><div class="ms-prof-l">Yeni eklenenler</div><div class="ms-prof-tags">${res.yeni_eklenenler.map(p => `<span class="ms-rr-pill yeni">${icon('sparkle',10)} ${esc(p)}</span>`).join('')}</div></div>` : ''}
            ${res.sezonluk?.length ? `<div class="ms-prof-cell"><div class="ms-prof-l">Sezonluk</div><div class="ms-prof-tags">${res.sezonluk.map(p => `<span class="ms-rr-pill sezon">${esc(p)}</span>`).join('')}</div></div>` : ''}
          </div>
        </div>
      ` : ''}

      <!-- GÜÇLÜ / ZAYIF SİNYALLER -->
      ${(res.guclu_sinyaller?.length || res.zayif_sinyaller?.length) ? `
        <div class="ms-modal-2col">
          ${res.guclu_sinyaller?.length ? `
            <div class="ms-mcat">
              <div class="ms-mcat-h ms-h-pos">${icon('award',13)} <span>Güçlü Yönler</span></div>
              <ul class="ms-bullet pos">${res.guclu_sinyaller.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
            </div>
          ` : ''}
          ${res.zayif_sinyaller?.length ? `
            <div class="ms-mcat">
              <div class="ms-mcat-h ms-h-warn">${icon('alert',13)} <span>Zayıf Yönler</span></div>
              <ul class="ms-bullet warn">${res.zayif_sinyaller.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
            </div>
          ` : ''}
        </div>
      ` : ''}

      <!-- VS BİZ -->
      ${vs ? `
        <div class="ms-mcat ms-vs">
          <div class="ms-mcat-h">${icon('target',13)} <span>Bize Göre Konum</span></div>
          <div class="ms-vs-grid">
            <div class="ms-vs-cell"><div class="ms-vs-l">Fiyat</div><div class="ms-vs-v vs-${(vs.fiyat||'').replace(/\s/g,'_')}">${esc(vs.fiyat||'—')}</div></div>
            <div class="ms-vs-cell"><div class="ms-vs-l">Menü Genişliği</div><div class="ms-vs-v vs-${(vs.menu_genisligi||'').replace(/\s/g,'_')}">${esc(vs.menu_genisligi||'—')}</div></div>
            <div class="ms-vs-cell"><div class="ms-vs-l">Marka Gücü</div><div class="ms-vs-v vs-${(vs.marka_gucu||'').replace(/\s/g,'_')}">${esc(vs.marka_gucu||'—')}</div></div>
          </div>
          ${vs.ozet ? `<p class="ms-vs-ozet">${esc(vs.ozet)}</p>` : ''}
        </div>
      ` : ''}

      <!-- MENÜ -->
      ${menu.length ? `
        ${Object.entries(byCat).map(([cat, items]) => `
          <div class="ms-mcat">
            <div class="ms-mcat-h">
              ${icon(({pizza:'utensils',makarna:'utensils',kahve:'coffee',icecek:'coffee',salata:'tree',tatli:'sparkle',sandwic:'package',kahvalti:'sparkle',aperatif:'zap',diger:'list'})[cat]||'list', 13)}
              <span>${esc(MenuSpy.categoryLabel(cat))}</span>
              <span class="ms-mcat-cnt">${items.length}</span>
            </div>
            <div class="ms-mtable">
              ${items.map(m => {
                const ourFiyat = ourPriceMap.get(MenuSpy.normalizeName(m.ad));
                let diff = '';
                if (ourFiyat && m.fiyat) {
                  const pct = ((m.fiyat - ourFiyat) / ourFiyat) * 100;
                  const sign = pct > 0 ? '+' : '';
                  const cls = Math.abs(pct) < 5 ? 'eq' : pct > 0 ? 'higher' : 'lower';
                  diff = `<span class="ms-pdiff ${cls}">${sign}${pct.toFixed(0)}% vs biz</span>`;
                }
                return `
                  <div class="ms-mrow">
                    <div class="ms-mname">${esc(m.ad)}${m.not ? `<small>${esc(m.not)}</small>` : ''}</div>
                    <div class="ms-mprice">
                      ${m.fiyat != null ? `<b>${m.fiyat}</b> ${esc(m.para||'TL')}` : '<span class="ms-mna">—</span>'}
                      ${diff}
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `).join('')}
      ` : `
        <div class="ms-modal-empty">
          <div class="ms-modal-empty-ic">${icon('alert',24)}</div>
          <b>Web'de menü/fiyat bulunamadı.</b>
          <p>Bu işletme için Yemeksepeti / Trendyol / Getir gibi platformlarda erişilebilir bir menü yok ya da Gemini bulamadı.</p>
        </div>
      `}

      ${res.kampanya?.length ? `
        <div class="ms-mcat">
          <div class="ms-mcat-h">${icon('zap',13)} <span>Aktif Kampanyalar</span></div>
          <ul class="ms-camp">
            ${res.kampanya.map(k => `<li>${esc(k)}</li>`).join('')}
          </ul>
        </div>
      ` : ''}

      ${res.ortalama_fiyat ? `
        <div class="ms-mcat">
          <div class="ms-mcat-h">${icon('trend',13)} <span>Kategori Ortalama Fiyatları</span></div>
          <div class="ms-avg-grid">
            ${Object.entries(res.ortalama_fiyat).map(([cat, p]) => `
              <div class="ms-avg-cell">
                <div class="ms-avg-l">${esc(MenuSpy.categoryLabel(cat))}</div>
                <div class="ms-avg-v">${p ?? '—'} ₺</div>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      ${res.aksiyon_onerileri?.length ? `
        <div class="ms-mcat ms-actions">
          <div class="ms-mcat-h">${icon('target',13)} <span>Bize Aksiyon Önerileri</span></div>
          <ol class="ms-act-list">
            ${res.aksiyon_onerileri.map(a => `<li>${esc(a)}</li>`).join('')}
          </ol>
        </div>
      ` : ''}

      ${res.sources?.length ? `
        <div class="ms-mcat">
          <div class="ms-mcat-h">${icon('globe',13)} <span>Kaynaklar (Gemini grounding)</span></div>
          <ul class="ms-srclist">
            ${res.sources.slice(0,8).map(s => `<li><a href="${esc(s.url)}" target="_blank">${esc(s.title || s.url)}</a></li>`).join('')}
          </ul>
        </div>
      ` : ''}
    </div>
    <div class="ms-modal-foot">
      <small>${res.fromCache ? 'Cache: ' : 'Çalıştırıldı: '} ${esc(res.ranAt ? new Date(res.ranAt).toLocaleString('tr-TR') : '—')}</small>
      <button class="ms-modal-redo">${icon('refresh',12)} Tekrar Çalıştır</button>
    </div>
  `;

  document.body.appendChild(overlay);
  modal.querySelector('.ms-modal-close').onclick = () => overlay.remove();
  modal.querySelector('.ms-modal-redo').onclick = async () => {
    const btn = modal.querySelector('.ms-modal-redo');
    btn.disabled = true;
    btn.innerHTML = `${icon('refresh',12)} Çalışıyor…`;
    try {
      const fresh = await MenuSpy.researchOnline(c, { force: true });
      overlay.remove();
      openResearchModal(c, fresh);
    } catch (e) {
      alert('Tekrar çalıştırma başarısız: ' + (e.message || e));
      btn.disabled = false;
      btn.innerHTML = `${icon('refresh',12)} Tekrar Çalıştır`;
    }
  };
  // ESC
  const escH = e => { if (e.key === 'Escape') { overlay.remove(); document.removeEventListener('keydown', escH); } };
  document.addEventListener('keydown', escH);
}

/* ─── Tümünü Gör Pop-up · tüm rakip listesi tablo görünümünde ─── */
function openCompetitorListModal(list, popularIds = new Set()) {
  const existing = document.querySelector('.cl-overlay');
  if (existing) existing.remove();

  const overlay = h('div','cl-overlay cd-overlay');
  overlay.onclick = (e) => { if (e.target === overlay) overlay.remove(); };

  const modal = h('div','cl-modal');
  overlay.appendChild(modal);

  const statusLabel = (s) => ({tehdit:'Tehdit', rakip:'Rakip', fırsat:'Fırsat', izle:'İzle'})[s] || s;
  const statusPill  = (s) => ({tehdit:'seg-Risk', rakip:'seg-VIP', fırsat:'seg-Sadık', izle:'seg-Yeni'})[s] || 'seg-Yeni';
  const fmt = (n) => n >= 1000 ? (n/1000).toFixed(1).replace('.0','') + 'B' : String(n);

  modal.innerHTML = `
    <div class="cl-head">
      <div>
        <div class="cl-title">Tüm Rakipler</div>
        <div class="cl-sub">Bulunan ${list.length} işletme · mesafeye göre sıralı</div>
      </div>
      <div class="cl-tools">
        <input type="search" class="cl-search" placeholder="Ada göre ara…" />
        <button class="cl-close" title="Kapat">✕</button>
      </div>
    </div>
    <div class="cl-body">
      <table class="t live-table cl-table">
        <thead><tr>
          <th>#</th>
          <th>İsim</th>
          <th>Google Puan</th>
          <th>Tip</th>
          <th>Mesafe</th>
          <th>Durum</th>
        </tr></thead>
        <tbody>
          ${list.map((c,i) => {
            const g = c.google || null;
            const id = c.id || `${c.lat},${c.lng}`;
            const isPop = popularIds.has(id);
            const rateCell = !g ? '<span class="lr-rate-empty">—</span>'
              : (g.notFound ? '<span class="lr-rate-empty">yok</span>'
              : (!g.rating ? '<span class="lr-rate-empty">puansız</span>'
              : `<b>${g.rating.toFixed(1)}</b> ★ <span class="lr-rate-count">${fmt(g.reviewCount||0)}</span>`));
            return `
              <tr data-idx="${i}" class="lr-row${isPop?' lr-pop':''}">
                <td class="cl-num">${i+1}</td>
                <td><div class="lr-name"><b>${esc(c.name)}</b>${isPop?' <span class="lr-pop-badge">POPÜLER</span>':''}</div>
                  <div class="lr-sub">${esc(c.cuisine || c.type || '')}</div></td>
                <td>${rateCell}</td>
                <td>${esc(c.type || '—')}</td>
                <td><b>${c.dist} m</b></td>
                <td><span class="seg-pill ${statusPill(c.status)}">${statusLabel(c.status)}</span></td>
              </tr>`;
          }).join('')}
        </tbody>
      </table>
    </div>
  `;

  modal.querySelector('.cl-close').onclick = () => overlay.remove();
  const search = modal.querySelector('.cl-search');
  search.oninput = () => {
    const q = search.value.trim().toLowerCase();
    modal.querySelectorAll('.cl-table tbody tr').forEach((tr,i) => {
      const c = list[i];
      const hit = !q || (c.name||'').toLowerCase().includes(q) || (c.type||'').toLowerCase().includes(q);
      tr.style.display = hit ? '' : 'none';
    });
  };
  modal.querySelectorAll('.lr-row').forEach(tr => {
    tr.onclick = () => {
      const idx = +tr.dataset.idx;
      overlay.remove();
      openCompetitorDetail(list[idx]);
    };
  });

  const escH = (e) => { if (e.key === 'Escape') { overlay.remove(); document.removeEventListener('keydown', escH); } };
  document.addEventListener('keydown', escH);

  document.body.appendChild(overlay);
}

/* ─── Atmosfer Modal · belirli atmosfer etiketini içeren rakipler ─── */
function openAtmosphereModal(tag) {
  const existing = document.querySelector('.cl-overlay');
  if (existing) existing.remove();

  const overlay = h('div','cl-overlay cd-overlay');
  overlay.onclick = (e) => { if (e.target === overlay) overlay.remove(); };

  const modal = h('div','cl-modal atm-modal');
  overlay.appendChild(modal);

  // Aynı rakip birden fazla yorumda geçebilir — uniq
  const seen = new Set();
  const comps = (tag.comps || []).filter(s => {
    const k = s.c?.id || s.c?.name;
    if (!k || seen.has(k)) return false;
    seen.add(k); return true;
  });

  const prettyName = (tag.name || '').replace(/_/g,' ');

  modal.innerHTML = `
    <div class="cl-head atm-head">
      <div>
        <div class="cl-title">
          <span class="atm-badge">${esc(prettyName)}</span>
          atmosferli rakipler
        </div>
        <div class="cl-sub">${comps.length} işletmenin yorumlarında bu etiket geçiyor</div>
      </div>
      <button class="cl-close" title="Kapat">✕</button>
    </div>
    <div class="cl-body atm-body">
      <div class="atm-grid">
        ${comps.map((s,i) => {
          const place = s.place;
          const c = s.c;
          const photo = place?.photos?.[0] ? GoogleServices.photoUrl(place.photos[0].name, 320) : '';
          const rating = place?.rating;
          const reviews = place?.reviewCount;
          const otherTags = (s.ai?.atmosfer_etiketleri || [])
            .filter(x => x && x !== tag.name).slice(0, 4);
          return `
            <button class="atm-card" data-i="${i}">
              ${photo
                ? `<div class="atm-photo"><img src="${photo}" alt="" loading="lazy" /></div>`
                : `<div class="atm-photo atm-photo-empty">${esc((c.name||'?')[0])}</div>`}
              <div class="atm-info">
                <div class="atm-name">${esc(c.name||'')}</div>
                <div class="atm-meta">
                  ${rating ? `<span class="atm-rate">${rating.toFixed(1)}★</span>` : ''}
                  ${reviews ? `<span>${reviews.toLocaleString('tr-TR')} yorum</span>` : ''}
                  ${c.dist ? `<span>${c.dist} m</span>` : ''}
                </div>
                ${otherTags.length ? `
                  <div class="atm-othertags">
                    ${otherTags.map(t => `<span class="atm-mini">${esc((t||'').replace(/_/g,' '))}</span>`).join('')}
                  </div>` : ''}
              </div>
            </button>
          `;
        }).join('')}
      </div>
    </div>
  `;

  modal.querySelector('.cl-close').onclick = () => overlay.remove();
  modal.querySelectorAll('.atm-card').forEach(card => {
    card.onclick = () => {
      const i = +card.dataset.i;
      const c = comps[i]?.c;
      overlay.remove();
      if (c) openCompetitorDetail(c);
    };
  });

  const escH = (e) => { if (e.key === 'Escape') { overlay.remove(); document.removeEventListener('keydown', escH); } };
  document.addEventListener('keydown', escH);

  document.body.appendChild(overlay);
}

/* ─── Rakip Detay Drawer · tehdit analizi + Google embed ─── */
function openCompetitorDetail(c) {
  // Var olanı kapat
  const existing = document.querySelector('.cd-overlay');
  if (existing) existing.remove();

  const me = (typeof OurRestaurant !== 'undefined' && OurRestaurant.get()) || MOCK.restaurantLocation;
  const ourCuisine = ['pizza','italian','coffee_shop'];
  const theirCuisine = (c.cuisineRaw || '').split(';').map(x => x.trim()).filter(Boolean);
  const overlap = theirCuisine.filter(x => ourCuisine.includes(x));

  /* ─── TEHDIT SKORU HESABI (gerçek veri üzerinden) ─── */
  const factors = [];

  // 1. Mesafe (yakın olmak = tehdit)
  let distScore = 0;
  if (c.dist < 200)       { distScore = 30; factors.push({ ic:'mapPin', l:`Çok yakın (${c.dist} m)`, s:30, why:'200 metreden yakın işletmeler doğrudan rakip kabul edilir.' }); }
  else if (c.dist < 500)  { distScore = 20; factors.push({ ic:'mapPin', l:`Yakın (${c.dist} m)`, s:20, why:'500 m içinde — yürüyüş mesafesinde, müşteri kararını etkiler.' }); }
  else if (c.dist < 1000) { distScore = 10; factors.push({ ic:'mapPin', l:`Orta mesafe (${c.dist} m)`, s:10, why:'1 km içinde — paket servis ve araç müşterisi rekabeti.' }); }
  else                    { distScore = 3;  factors.push({ ic:'mapPin', l:`Uzak (${c.dist} m)`, s:3,  why:'1 km üzeri — sınırlı doğrudan rekabet.' }); }

  // 2. Mutfak örtüşmesi
  let cuisineScore = 0;
  if (overlap.length >= 2) { cuisineScore = 30; factors.push({ ic:'utensils', l:`Aynı mutfaktan ${overlap.length} kategori`, s:30, why:`Bizimle ortak: ${overlap.join(', ')}. Hedef kitle birebir aynı.` }); }
  else if (overlap.length === 1) { cuisineScore = 20; factors.push({ ic:'utensils', l:`1 kategori örtüşme: ${overlap[0]}`, s:20, why:'Müşterimizi seçim aşamasında çalabilir.' }); }
  else if (c.cuisineRaw)   { cuisineScore = 5;  factors.push({ ic:'utensils', l:`Farklı mutfak: ${c.cuisine}`, s:5,  why:'Farklı kategori — direkt rakip değil, ama atıştırmalık zamanı çekilebilir.' }); }
  else                     { factors.push({ ic:'alert', l:'Mutfak bilgisi yok', s:0, why:'Kayıtlarda mutfak türü belirtilmemiş.' }); }

  // 3. Servis paritesi
  let svcScore = 0;
  const svcOverlap = [];
  if (c.delivery) { svcScore += 8;  svcOverlap.push('Paket servis'); }
  if (c.takeaway) { svcScore += 5;  svcOverlap.push('Take-away'); }
  if (c.outdoor)  { svcScore += 4;  svcOverlap.push('Açık alan'); }
  if (c.wifi)     { svcScore += 3;  svcOverlap.push('WiFi'); }
  if (svcScore) factors.push({ ic:'truck', l:`${svcOverlap.length} ortak servis`, s:svcScore, why:'Aynı kanal/servisi sunduğu için müşteri tercihi sıkışır.' });

  // 4. Tip ağırlığı
  let typeScore = 0;
  if (c.amenity === 'restaurant') { typeScore = 12; factors.push({ ic:'utensils', l:'Tam servis restoran', s:12, why:'Restoran kategorisi en yüksek ortalama sepet içerir.' }); }
  else if (c.amenity === 'fast_food') { typeScore = 10; factors.push({ ic:'zap', l:'Fast food (hız avantajı)', s:10, why:'Hızlı servis bekleyen müşteriyi çeker.' }); }
  else if (c.amenity === 'cafe') { typeScore = 6; factors.push({ ic:'coffee', l:'Kafe', s:6, why:'Kahve + makarna kategorimizle çakışıyor.' }); }
  else { typeScore = 3; }

  const totalScore = distScore + cuisineScore + svcScore + typeScore;
  const threatLevel = totalScore >= 60 ? 'YÜKSEK' : totalScore >= 35 ? 'ORTA' : totalScore >= 15 ? 'DÜŞÜK' : 'MİNİMUM';
  const threatColor = totalScore >= 60 ? 'var(--danger)' : totalScore >= 35 ? '#a87a1f' : totalScore >= 15 ? '#9bcc4f' : 'var(--muted)';

  /* ─── STRATEJİ ÖNERİLERİ (veriye göre dinamik) ─── */
  const strategies = [];
  if (overlap.length >= 1 && c.dist < 500) {
    strategies.push({ ic:'target', t:'Doğrudan kampanya', d:`${c.name} ile aynı mutfaktan + ${c.dist}m mesafede. ${overlap.includes('pizza')?'Pizza':'Aynı kategorideki'} ürünlerimizde "ilk siparişe %20" indirimi öner.` });
  }
  if (c.delivery && me) {
    strategies.push({ ic:'truck', t:'Paket servis savunması', d:`Rakip de paket servis veriyor. Kendi paket teslimat süremizi 25dk altına çekip "30 dk garantisi" reklamı yap.` });
  }
  if (c.amenity === 'cafe' && overlap.includes('coffee_shop')) {
    strategies.push({ ic:'coffee', t:'Kahve sadakat',    d:`Kahve müşterimiz buraya kayabilir. Sensei kahve kart programı (10 kahve = 1 ücretsiz) öner.` });
  }
  if (c.outdoor && !me.outdoor) {
    strategies.push({ ic:'tree', t:'Açık alan zaafı', d:`Rakipte açık alan oturma var, bizde yok. Yaz aylarında teras eklenebilir mi?` });
  }
  if (c.dist > 800) {
    strategies.push({ ic:'check', t:'Düşük öncelik', d:`${c.dist}m mesafede; doğrudan tehdit minimum. Şimdilik sadece izleme listesinde tut.` });
  }
  if (!strategies.length) {
    strategies.push({ ic:'trend', t:'Rutin izleme', d:`Şu an aktif strateji önerisi yok. Bu rakibi haftalık taramada izle.` });
  }

  /* ─── DRAWER UI ─── */
  const overlay = h('div','cd-overlay');
  overlay.onclick = (e) => { if (e.target === overlay) overlay.remove(); };

  const draw = h('div','cd-drawer');
  overlay.appendChild(draw);

  const services = [];
  if (c.delivery) services.push({ ic:'truck',   l:'Paket servis' });
  if (c.takeaway) services.push({ ic:'package', l:'Take-away' });
  if (c.outdoor)  services.push({ ic:'tree',    l:'Açık alan' });
  if (c.wifi)     services.push({ ic:'wifi',    l:'WiFi' });
  if (c.smoking === 'no')      services.push({ ic:'check', l:'Sigara yasak' });
  if (c.smoking === 'outside') services.push({ ic:'flame', l:'Dışarı sigara' });

  // Google verileri (cache'ten gelmiş olabilir)
  const cache = cdCacheLoad(c) || {};
  const place = cache.place || (c.google ? { rating: c.google.rating, reviewCount: c.google.reviewCount, priceLevel: c.google.priceLevel, photos: c.google.thumbName ? [{ name: c.google.thumbName }] : null } : null);
  const heroPhoto = place?.photos?.[0]?.name ? GoogleServices.photoUrl(place.photos[0].name, 800) : '';
  const rating = place?.rating || 0;
  const reviews = place?.reviewCount || 0;
  const openNow = c.google?.openNow;

  draw.innerHTML = `
    <button class="cd-close" aria-label="Kapat">${icon('close', 18)}</button>

    <!-- HERO -->
    <div class="cd-hero ${heroPhoto ? 'has-photo' : ''}">
      ${heroPhoto ? `<div class="cd-hero-bg" style="background-image:url('${heroPhoto}')"></div>` : ''}
      <div class="cd-hero-shade"></div>
      <div class="cd-hero-content">
        <div class="cd-hero-chips">
          <span class="cd-chip cd-chip-type">${esc((c.type || c.amenity || '').replace(/_/g,' '))}</span>
          ${c.cuisine ? `<span class="cd-chip cd-chip-cuisine">${esc(c.cuisine)}</span>` : ''}
          ${openNow === true  ? `<span class="cd-chip cd-chip-open">${icon('check',12)} Açık</span>` : ''}
          ${openNow === false ? `<span class="cd-chip cd-chip-closed">Kapalı</span>` : ''}
        </div>
        <h2 class="cd-hero-name">${esc(c.name)}</h2>
        <div class="cd-hero-meta">
          <span class="cd-hm">${icon('mapPin',13)}<b>${c.dist} m</b> uzakta</span>
          ${rating ? `<span class="cd-hm">${icon('star',13)}<b>${rating.toFixed(1)}</b> · ${reviews >= 1000 ? (reviews/1000).toFixed(1).replace('.0','')+'B' : reviews} yorum</span>` : ''}
          ${c.address ? `<span class="cd-hm cd-hm-addr">${esc(c.address)}</span>` : ''}
        </div>
      </div>
    </div>

    <div class="cd-body">

      <!-- TEHDIT GAUGE -->
      <div class="cd-threat-card" data-level="${threatLevel.toLowerCase()}">
        <div class="cd-threat-row">
          <div class="cd-threat-text">
            <div class="cd-threat-lbl">${icon('shield',12)} Tehdit Seviyesi</div>
            <div class="cd-threat-lvl">${threatLevel}</div>
          </div>
          <div class="cd-threat-score">
            <span class="cd-score-num">${totalScore}</span><span class="cd-score-max">/100</span>
          </div>
        </div>
        <div class="cd-threat-bar">
          <div class="cd-threat-fill" style="width:${Math.min(totalScore,100)}%"></div>
        </div>
      </div>

      <!-- 2-COL: FAKTÖRLER + BİLGİLER -->
      <div class="cd-grid">
        <div class="cd-card">
          <div class="cd-card-h">${icon('flame',13)} <span>Tehdit Faktörleri</span></div>
          <div class="cd-factors">
            ${factors.filter(f => f.s > 0).map(f => `
              <div class="cd-factor" title="${esc(f.why)}">
                <div class="cd-fic">${icon(f.ic, 15)}</div>
                <div class="cd-fl">
                  <div class="cd-fl-t">${esc(f.l)}</div>
                  <div class="cd-fl-bar"><div style="width:${Math.min((f.s/30)*100,100)}%"></div></div>
                </div>
                <div class="cd-fs">+${f.s}</div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="cd-card">
          <div class="cd-card-h">${icon('list',13)} <span>İletişim & Bilgi</span></div>
          <div class="cd-info-list">
            ${c.phone ? `<a class="cd-info-row" href="tel:${esc(c.phone)}"><span class="cd-info-ic">${icon('phone',14)}</span><span class="cd-info-l">Telefon</span><span class="cd-info-v">${esc(c.phone)}</span></a>` : ''}
            ${c.website ? `<a class="cd-info-row" href="${esc(c.website)}" target="_blank"><span class="cd-info-ic">${icon('globe',14)}</span><span class="cd-info-l">Web</span><span class="cd-info-v">${esc(c.website.replace(/^https?:\/\//,'').replace(/\/$/,'').slice(0,32))}</span><span class="cd-info-ext">${icon('external',11)}</span></a>` : ''}
            ${c.hours ? `<div class="cd-info-row"><span class="cd-info-ic">${icon('clock',14)}</span><span class="cd-info-l">Saatler</span><span class="cd-info-v">${esc(c.hours)}</span></div>` : ''}
            ${c.brand && c.brand !== c.name ? `<div class="cd-info-row"><span class="cd-info-ic">${icon('award',14)}</span><span class="cd-info-l">Marka</span><span class="cd-info-v">${esc(c.brand)}</span></div>` : ''}
            <div class="cd-info-row"><span class="cd-info-ic">${icon('mapPin',14)}</span><span class="cd-info-l">Koordinat</span><span class="cd-info-v cd-mono">${c.lat.toFixed(5)}, ${c.lng.toFixed(5)}</span></div>
          </div>
          ${services.length ? `
            <div class="cd-services">
              ${services.map(s => `<span class="cd-svc">${icon(s.ic,11)} ${esc(s.l)}</span>`).join('')}
            </div>` : ''}
        </div>
      </div>

      <!-- STRATEJİLER -->
      <div class="cd-card">
        <div class="cd-card-h">${icon('target',13)} <span>Strateji Önerileri</span><span class="cd-h-cnt">${strategies.length}</span></div>
        <div class="cd-strats">
          ${strategies.map(s => `
            <div class="cd-strat">
              <div class="cd-strat-ic">${icon(s.ic, 16)}</div>
              <div class="cd-strat-body">
                <div class="cd-strat-t">${esc(s.t)}</div>
                <div class="cd-strat-d">${esc(s.d)}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- GOOGLE REVIEWS + AI -->
      <div class="cd-card cd-google-section">
        <div class="cd-card-h">${icon('star',13)} <span>Google Yorumları</span><span class="cd-h-tag">CANLI</span></div>
        <div class="cd-reviews-host"></div>

        <div class="cd-card-h cd-card-h-spaced">${icon('sparkle',13)} <span>Yapay Zekâ Analizi</span></div>
        <div class="cd-ai-host"></div>
      </div>
    </div>

    <!-- STICKY ACTIONS -->
    <div class="cd-foot">
      <a class="cd-btn cd-btn-primary" target="_blank"
         href="https://www.google.com/maps/dir/?api=1&origin=${me.lat},${me.lng}&destination=${c.lat},${c.lng}">
        ${icon('navigate',14)} Yol Tarifi
      </a>
      <a class="cd-btn cd-btn-ghost" target="_blank"
         href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.name)}">
        ${icon('external',14)} Maps'te Aç
      </a>
    </div>
  `;

  document.body.appendChild(overlay);
  draw.querySelector('.cd-close').onclick = () => overlay.remove();
  // ESC ile kapat
  const escHandler = e => { if (e.key === 'Escape') { overlay.remove(); document.removeEventListener('keydown', escHandler); } };
  document.addEventListener('keydown', escHandler);

  // Yorumlar + AI bölümlerini canlıya bağla
  setupGoogleReviewsSection(draw, c);

  // Animasyon
  requestAnimationFrame(() => draw.classList.add('open'));
}

/* ─── Google Reviews + Gemini AI Analiz ─── */
const CD_CACHE_TTL_MS = 21 * 24 * 60 * 60 * 1000; // 21 gün
function cdCacheKey(c) {
  return `baklava.gcache.${c.osmId || c.id || (c.name + ':' + c.lat + ',' + c.lng)}`;
}
function cdCacheLoad(c) {
  try {
    const raw = localStorage.getItem(cdCacheKey(c));
    if (!raw) return null;
    const v = JSON.parse(raw);
    if (!v || !v.ts || (Date.now() - v.ts) > CD_CACHE_TTL_MS) return null;
    return v;
  } catch { return null; }
}
function cdCacheSave(c, patch) {
  try {
    const cur = cdCacheLoad(c) || { ts: Date.now() };
    const next = { ...cur, ...patch, ts: Date.now() };
    localStorage.setItem(cdCacheKey(c), JSON.stringify(next));
    // Supabase'e fire-and-forget yansıt (UI'yı bloklamaz)
    if (typeof SupabaseSync !== 'undefined') SupabaseSync.upsert(c, next);
  } catch {}
}
function cdCacheClear(c) {
  try { localStorage.removeItem(cdCacheKey(c)); } catch {}
}

function setupGoogleReviewsSection(draw, c) {
  const reviewsHost = draw.querySelector('.cd-reviews-host');
  const aiHost = draw.querySelector('.cd-ai-host');

  let placeData = null;

  function renderLoadingReviews() {
    reviewsHost.innerHTML = `<div class="cd-loading"><span class="spinner"></span> Yorumlar yükleniyor…</div>`;
  }

  function renderReviewsError(err) {
    reviewsHost.innerHTML = `
      <div class="cd-err">
        Yorumlar getirilemedi.
        <div class="cd-err-msg">${esc(err.message || String(err))}</div>
        <button class="cd-retry">Tekrar dene</button>
      </div>
    `;
    reviewsHost.querySelector('.cd-retry').onclick = () => loadReviews(true);
  }

  function renderReviews(p) {
    placeData = p;

    // Hero foto (ilk foto, geniş)
    const heroPhoto = p.photos && p.photos[0]
      ? GoogleServices.photoUrl(p.photos[0].name, 800)
      : '';
    // Galeri (sonraki 5 foto)
    const galleryPhotos = (p.photos || []).slice(1, 9);

    if (!p.reviews.length && !p.rating) {
      reviewsHost.innerHTML = `<div class="cd-empty">Bu yer için Google'da görünür veri yok.</div>`;
      return;
    }

    reviewsHost.innerHTML = `
      ${heroPhoto ? `
        <div class="cd-hero-photo">
          <img src="${heroPhoto}" loading="lazy" alt="${esc(p.name)}" />
          <div class="cd-hero-overlay">
            <div class="cd-rating-num">${p.rating ? p.rating.toFixed(1) : '—'}</div>
            <div class="cd-hero-meta">
              <div class="cd-stars-big">${'★'.repeat(Math.round(p.rating||0))}<span class="off">${'★'.repeat(5-Math.round(p.rating||0))}</span></div>
              <div>${p.reviewCount.toLocaleString('tr-TR')} Google oyu${p.priceLevel ? ` · ${'₺'.repeat(({PRICE_LEVEL_INEXPENSIVE:1,PRICE_LEVEL_MODERATE:2,PRICE_LEVEL_EXPENSIVE:3,PRICE_LEVEL_VERY_EXPENSIVE:4})[p.priceLevel]||2)}`:''}</div>
            </div>
          </div>
        </div>
      ` : `
        <div class="cd-rating-summary">
          <div class="cd-rating-num">${p.rating ? p.rating.toFixed(1) : '—'}</div>
          <div>
            <div class="cd-stars-big">${'★'.repeat(Math.round(p.rating||0))}<span class="off">${'★'.repeat(5-Math.round(p.rating||0))}</span></div>
            <div class="cd-rating-count">${p.reviewCount.toLocaleString('tr-TR')} Google oyu</div>
          </div>
          ${p.priceLevel ? `<div class="cd-price">${'₺'.repeat(({PRICE_LEVEL_INEXPENSIVE:1,PRICE_LEVEL_MODERATE:2,PRICE_LEVEL_EXPENSIVE:3,PRICE_LEVEL_VERY_EXPENSIVE:4})[p.priceLevel] || 2)}</div>`:''}
        </div>
      `}

      ${galleryPhotos.length ? `
        <div class="cd-gallery">
          ${galleryPhotos.map(ph => `
            <div class="cd-gal-cell">
              <img src="${GoogleServices.photoUrl(ph.name, 240)}" loading="lazy" alt="" />
            </div>
          `).join('')}
        </div>
      ` : ''}

      ${p.reviews.length ? `
        <div class="cd-reviews">
          ${p.reviews.map(r => `
            <div class="cd-review">
              <div class="cd-review-head">
                ${r.photo ? `<img src="${esc(r.photo)}" class="cd-rev-avatar" loading="lazy" referrerpolicy="no-referrer" />` : `<div class="cd-rev-avatar fallback">${esc((r.author||'?')[0])}</div>`}
                <div class="cd-rev-meta">
                  <b>${esc(r.author)}</b>
                  <span>${'★'.repeat(r.rating)}<span class="off">${'★'.repeat(5-r.rating)}</span> · ${esc(r.relativeTime)}</span>
                </div>
              </div>
              <div class="cd-review-body">${esc(r.text)}</div>
            </div>
          `).join('')}
        </div>
      ` : `<div class="cd-empty">Yorum metni yok (sadece puan var).</div>`}
    `;
  }

  async function loadReviews(forceRefresh = false) {
    // 1) Cache'ten yükle
    if (!forceRefresh) {
      const cached = cdCacheLoad(c);
      if (cached && cached.place) {
        renderReviews(cached.place);
        if (cached.ai) {
          renderAi(cached.ai, true);
        } else if (cached.place.reviews && cached.place.reviews.length) {
          runAi(cached.place);
        } else {
          aiHost.innerHTML = `<div class="cd-muted">Analiz için yorum yok.</div>`;
        }
        return;
      }
    }
    // 2) Canlı çek
    renderLoadingReviews();
    aiHost.innerHTML = `<div class="cd-muted">Yorumlar yüklendikten sonra analiz başlar…</div>`;
    try {
      const data = await GoogleServices.fetchFor(c.name, c.lat, c.lng);
      if (!data) {
        reviewsHost.innerHTML = `<div class="cd-empty">Google'da bu işletme bulunamadı.<br><small>Kayıtlardaki ad ile Google'daki ad farklı olabilir.</small></div>`;
        aiHost.innerHTML = `<div class="cd-muted">Yorum bulunmadığı için analiz yapılamaz.</div>`;
        return;
      }
      cdCacheSave(c, { place: data });
      renderReviews(data);
      if (data.reviews && data.reviews.length) {
        runAi(data);
      } else {
        aiHost.innerHTML = `<div class="cd-muted">Analiz için yorum yok.</div>`;
      }
    } catch (e) {
      console.error(e);
      renderReviewsError(e);
      aiHost.innerHTML = `<div class="cd-muted">Yorumlar yüklenemediği için analiz devre dışı.</div>`;
    }
  }

  async function runAi(p) {
    aiHost.innerHTML = `<div class="cd-loading"><span class="spinner"></span> Yorumlar yapay zekâ ile analiz ediliyor…</div>`;
    try {
      const out = await GoogleServices.analyzeReviews(p.reviews, c.name);
      cdCacheSave(c, { ai: out });
      renderAi(out, false);
    } catch (e) {
      console.error(e);
      aiHost.innerHTML = `
        <div class="cd-err">
          AI analizi başarısız: <span class="cd-err-msg">${esc(e.message)}</span>
          <button class="cd-retry">Tekrar dene</button>
        </div>`;
      aiHost.querySelector('.cd-retry').onclick = () => runAi(p);
    }
  }

  function renderAi(a, fromCache = false) {
    const sent = a.sentiment || { olumlu:0, notr:0, olumsuz:0 };
    const tehLvl = (a.tehdit_seviyesi||'').toLowerCase();
    const tehTone = tehLvl==='yüksek' ? 'high' : tehLvl==='orta' ? 'mid' : 'low';
    aiHost.innerHTML = `
      <div class="cd-ai-card">

        <div class="cd-ai-hero ${tehTone}">
          <div class="cd-ai-hero-l">
            <div class="cd-ai-hero-lbl">Tehdit Seviyesi</div>
            <div class="cd-ai-hero-val">${esc((a.tehdit_seviyesi||'bilinmiyor').toUpperCase())}</div>
            ${a.tehdit_gerekce ? `<div class="cd-ai-hero-desc">${esc(a.tehdit_gerekce)}</div>` : ''}
          </div>
          <div class="cd-ai-hero-r">
            <div class="cd-ai-hero-num">${sent.olumlu||0}<span>%</span></div>
            <div class="cd-ai-hero-sub">olumlu yorum</div>
          </div>
        </div>

        ${a.ozet ? `
        <div class="cd-ai-section">
          <div class="cd-ai-section-h">Genel Değerlendirme</div>
          <p class="cd-ai-lead">${esc(a.ozet)}</p>
        </div>` : ''}

        <div class="cd-ai-section">
          <div class="cd-ai-section-h">Müşteri Algısı</div>
          <div class="cd-sent-bar">
            <span class="seg pos" style="width:${sent.olumlu||0}%" title="Olumlu %${sent.olumlu||0}"></span>
            <span class="seg neu" style="width:${sent.notr||0}%" title="Nötr %${sent.notr||0}"></span>
            <span class="seg neg" style="width:${sent.olumsuz||0}%" title="Olumsuz %${sent.olumsuz||0}"></span>
          </div>
          <div class="cd-sent-leg">
            <span><i class="dot pos"></i>Olumlu %${sent.olumlu||0}</span>
            <span><i class="dot neu"></i>Nötr %${sent.notr||0}</span>
            <span><i class="dot neg"></i>Olumsuz %${sent.olumsuz||0}</span>
          </div>
        </div>

        <div class="cd-ai-section">
          <div class="cd-ai-section-h">Operasyonel Profil</div>
          <div class="cd-ai-grid">
            <div class="cd-ai-cell">
              <div class="cd-ai-cell-l">Fiyat algısı</div>
              <div class="cd-ai-cell-v">${esc(a.fiyat_algisi || '—')}</div>
            </div>
            <div class="cd-ai-cell">
              <div class="cd-ai-cell-l">Servis hızı</div>
              <div class="cd-ai-cell-v">${esc(a.servis_hizi || '—')}</div>
            </div>
            <div class="cd-ai-cell">
              <div class="cd-ai-cell-l">Yorum sayısı</div>
              <div class="cd-ai-cell-v" style="text-transform:none">${(placeData?.reviewCount||0).toLocaleString('tr-TR')}</div>
            </div>
          </div>
        </div>

        ${((a.guclu_yonler && a.guclu_yonler.length) || (a.zayif_yonler && a.zayif_yonler.length)) ? `
        <div class="cd-ai-section">
          <div class="cd-ai-section-h">Güçlü ve Zayıf Yönler</div>
          <div class="cd-ai-twocol">
            <div>
              <div class="cd-ai-mini-h pos">Güçlü Yönler</div>
              ${(a.guclu_yonler && a.guclu_yonler.length) ? `
                <ul class="cd-ai-list">${a.guclu_yonler.map(x => `
                  <li><b>${esc(x.baslik||'')}</b>${x.kanit?`<span class="cd-ai-evi">${esc(x.kanit)}</span>`:''}</li>
                `).join('')}</ul>
              ` : `<div class="cd-ai-mini-empty">Belirgin güçlü yön bulunamadı.</div>`}
            </div>
            <div>
              <div class="cd-ai-mini-h neg">Zayıf Yönler</div>
              ${(a.zayif_yonler && a.zayif_yonler.length) ? `
                <ul class="cd-ai-list">${a.zayif_yonler.map(x => `
                  <li><b>${esc(x.baslik||'')}</b>${x.kanit?`<span class="cd-ai-evi">${esc(x.kanit)}</span>`:''}</li>
                `).join('')}</ul>
              ` : `<div class="cd-ai-mini-empty">Belirgin zayıf yön bulunamadı.</div>`}
            </div>
          </div>
        </div>` : ''}

        ${(a.siklikla_bahsedilen_urunler && a.siklikla_bahsedilen_urunler.length) ? `
        <div class="cd-ai-section">
          <div class="cd-ai-section-h">Öne Çıkan Ürünler</div>
          <div class="cd-ai-chips">${a.siklikla_bahsedilen_urunler.map(p => `<span class="cd-ai-chip">${esc(p)}</span>`).join('')}</div>
        </div>` : ''}

        ${(a.bizim_icin_firsatlar && a.bizim_icin_firsatlar.length) ? `
        <div class="cd-ai-section">
          <div class="cd-ai-section-h">Bizim İçin Fırsatlar</div>
          <ul class="cd-ai-list">${a.bizim_icin_firsatlar.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
        </div>` : ''}

        ${(a.aksiyon_onerileri && a.aksiyon_onerileri.length) ? `
        <div class="cd-ai-section">
          <div class="cd-ai-section-h">Önerilen Aksiyonlar</div>
          <div class="cd-ai-actions">${a.aksiyon_onerileri.map((x,i) => `
            <div class="cd-ai-action">
              <div class="cd-ai-action-num">${i+1}</div>
              <div class="cd-ai-action-body">
                <div class="cd-ai-action-t">${esc(x.baslik||'')}</div>
                ${x.neden?`<div class="cd-ai-action-d"><b>Neden:</b> ${esc(x.neden)}</div>`:''}
                ${x.etki?`<div class="cd-ai-action-d"><b>Beklenen etki:</b> ${esc(x.etki)}</div>`:''}
              </div>
            </div>
          `).join('')}</div>
        </div>` : ''}

        <div class="cd-ai-foot">
          <span>${fromCache ? 'Önbellekten · 21 gün geçerli' : 'Gemini Flash · taze analiz'}</span>
          <button class="cd-ai-redo">${icon('refresh',12)} Yeniden analiz</button>
        </div>
      </div>
    `;
    aiHost.querySelector('.cd-ai-redo').onclick = () => {
      cdCacheClear(c);
      loadReviews(true);
    };
  }

  loadReviews();
}

/* ─── Sidebar render ─── */
function renderSidebar() {
  const el = document.querySelector('.sidebar-nav');
  el.innerHTML = '';

  const section = (label, routes) => {
    const sec = h('div', 'nav-section');
    if (label) sec.appendChild(h('div', 'label', label));
    routes.forEach(r => {
      const b = h('button', 'nav-item' + (state.route === r.id ? ' active' : ''));
      b.innerHTML = `<span class="ico">${icon(r.icon, 18)}</span><span class="lbl">${r.name}</span>` +
        (r.badge ? `<span class="badge">${r.badge}</span>` : '');
      b.onclick = () => navigate(r.id);
      sec.appendChild(b);
    });
    el.appendChild(sec);
  };

  section('Genel', ROUTES.slice(0,1));
  section('Yönetim', ROUTES.slice(1,4));

  // ── AGENT_INTENTS butonlarını Yönetim section'ına ekle ──
  const INTENT_ICONS = { compete:'target', revenue:'trend', customer:'users', content:'sparkle' };
  const yonetimSec = el.querySelector('.nav-section:nth-child(2)');
  AGENT_INTENTS.forEach(intent => {
    const b = h('button', 'nav-item nav-intent-btn');
    b.innerHTML = `<span class="ico">${icon(INTENT_ICONS[intent.id] || 'zap', 18)}</span><span class="lbl">${esc(intent.title)}</span>`;
    b.onclick = () => navigate('agent', { agentId: intent.primaryAgentId });
    yonetimSec.appendChild(b);
  });

  section('Analiz', ROUTES.slice(4,5));
  section('Sistem', ROUTES.slice(5,6));
}

function navigate(id, opts) {
  _applyRoute(id, opts);
  // URL hash güncelle — geri/ileri + yenile destek
  const newHash = _routeToHash(state.route, state.selectedAgent);
  if (location.hash !== newHash) {
    location.hash = newHash;
  }
}

function _applyRoute(id, opts) {
  if (id !== 'agent') state.prevRoute = null;
  if (id === 'agent') {
    state.prevRoute = state.route;
    state.selectedAgent = opts && opts.agentId !== undefined ? opts.agentId : 0;
  } else {
    state.selectedAgent = null;
    if (id === 'agents') state.agentTab = 'all';
  }
  state.route = id;
  renderSidebar();
  renderView();
  const v = document.querySelector('.view');
  if (v) v.scrollTop = 0;
}

function _routeToHash(route, agentId) {
  if (route === 'agent' && agentId !== null && agentId !== undefined) {
    return `#/agent/${agentId}`;
  }
  return `#/${route}`;
}

function _hashToRoute(hash) {
  const m = (hash || '').replace(/^#\/?/, '').split('/');
  const route = m[0] || 'dashboard';
  if (route === 'agent') {
    const agentId = parseInt(m[1], 10);
    return { route: 'agent', agentId: isNaN(agentId) ? 0 : agentId };
  }
  // Geçerli mi kontrol et
  const valid = ['dashboard','agents','customers','market','social','reports','settings','composer'];
  return { route: valid.includes(route) ? route : 'dashboard' };
}

function _onHashChange() {
  const r = _hashToRoute(location.hash);
  // Zaten aynı route'taysak yeniden render etme (navigate'in tetiklediği hashchange'i yutar)
  if (r.route === 'agent') {
    if (state.route === 'agent' && state.selectedAgent === r.agentId) return;
    _applyRoute('agent', { agentId: r.agentId });
  } else {
    if (state.route === r.route) return;
    _applyRoute(r.route);
  }
}

window.addEventListener('hashchange', _onHashChange);

/* ─── Main view dispatcher ─── */
function renderView() {
  const v = document.querySelector('.view');
  v.innerHTML = '';
  ({
    dashboard: viewDashboard,
    agents:    viewAgents,
    agent:     viewAgent,
    customers: viewCustomers,
    market:    viewMarket,
    social:    viewSocial,
    reports:   viewReports,
    settings:  viewSettings,
    composer:  viewComposer,
  })[state.route](v);
}

/* ─────────── DASHBOARD ─────────── */
function viewDashboard(v) {
  v.appendChild(headBlock(
    'Genel <span class="accent">Bakış</span>',
    ''
  ));

  // ─── Bizim restoranın profil kartı (Google Places) ───
  v.appendChild(dashRestaurantHero());

  // Hızlı aksiyonlar — gerçek ajanlara navigate
  const quick = h('div','dash-quick-row');
  [
    { id: 18, label: '🔍 Rakipleri tara' },
    { id: 9,  label: '📱 Reels üret' },
    { id: 10, label: '💬 Yorumları yanıtla' },
    { id: 19, label: '⛏️ Yorum madeni' },
  ].forEach(q => {
    const b = h('button','dash-quick-btn');
    b.textContent = q.label;
    b.onclick = () => navigate('agent', { agentId: q.id });
    quick.appendChild(b);
  });
  v.appendChild(quick);

  // ─── Bölge Rakip İstihbaratı (agent 18'in dashboard widget'ları) ───
  const compHead = h('div','dash-section-head');
  compHead.innerHTML = `
    <div>
      <div class="dash-section-title">🗺️ Bölge Rakip İstihbaratı</div>
      <div class="dash-section-sub">2 km yarıçapındaki rakiplerin canlı analizi</div>
    </div>
    <button class="dash-section-more">Tam analizi aç →</button>
  `;
  compHead.querySelector('.dash-section-more').onclick = () => navigate('agent', { agentId: 18 });
  v.appendChild(compHead);

  const compGrid = h('div','dash-comp-grid');
  compGrid.appendChild(dashCardCompetitorPulse());
  compGrid.appendChild(dashCardHighRisk());
  compGrid.appendChild(dashCardAtmosphere());
  compGrid.appendChild(dashCardActions());
  v.appendChild(compGrid);

  // Veriyi arka planda yükle (widget'lar subscribe oluyor)
  loadDashboardCompetitorData();

}

/* ─── Dashboard · Restoran profil kartı (Google Places verileri) ─── */
function dashRestaurantHero() {
  const card = h('div','dash-rest-hero');

  function renderEmpty() {
    card.classList.add('drh-is-empty');
    card.innerHTML = `
      <div class="drh-empty">
        <div class="drh-empty-icon">🏪</div>
        <div class="drh-empty-body">
          <div class="drh-empty-title">Henüz restoran seçilmedi</div>
          <div class="drh-empty-sub">Ayarlardan Google Places üzerinden restoranını bul ve seç.</div>
        </div>
        <button class="drh-empty-btn">Ayarlara git →</button>
      </div>
    `;
    card.querySelector('.drh-empty-btn').onclick = () => navigate('settings');
  }

  const r = (typeof OurRestaurant !== 'undefined') ? OurRestaurant.get() : null;
  if (!r || !r.lat) { renderEmpty(); return card; }

  function placeUrlFor(rec) {
    if (rec.googleUrl) return rec.googleUrl;
    if (rec.placeId) return `https://www.google.com/maps/place/?q=place_id:${encodeURIComponent(rec.placeId)}`;
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent((rec.name||'')+' '+(rec.address||''))}`;
  }

  function renderInfo(rec, opts = {}) {
    const isLoading = opts.loading;
    card.innerHTML = `
      <div class="drh-photo">
        <span class="drh-photo-fallback">🍽️</span>
      </div>
      <div class="drh-info">
        <div class="drh-name">${esc(rec.name || 'İsimsiz Restoran')}${isLoading ? ' <span class="drh-syncing">↻ Google\'dan güncelleniyor…</span>' : ''}</div>
        ${rec.address ? `<div class="drh-addr">📍 ${esc(rec.address)}</div>` : ''}
        <div class="drh-stats">
          <span class="drh-stat drh-rating">${rec.rating ? `⭐ <b>${(+rec.rating).toFixed(1)}</b>` : '⭐ —'}</span>
          <span class="drh-stat">${rec.reviewCount ? `${(+rec.reviewCount).toLocaleString('tr-TR')} yorum` : 'Henüz yorum verisi yok'}</span>
          ${rec.priceLevel ? `<span class="drh-stat drh-cuisine">${'₺'.repeat(Math.max(1, rec.priceLevel))}</span>` : ''}
        </div>
        <div class="drh-actions">
          <a class="drh-act drh-act-primary" target="_blank" rel="noopener" href="${placeUrlFor(rec)}">🔗 Google Profili</a>
          ${rec.website ? `<a class="drh-act" target="_blank" rel="noopener" href="${esc(rec.website)}">🌐 Web sitesi</a>` : ''}
          ${rec.phone ? `<a class="drh-act" href="tel:${esc(rec.phone)}">📞 ${esc(rec.phone)}</a>` : ''}
          <button class="drh-act drh-edit">⚙️ Değiştir</button>
        </div>
      </div>
    `;
    card.querySelector('.drh-edit').onclick = () => navigate('settings');

    // Foto varsa ekle
    if (rec._photoUrl) {
      const ph = card.querySelector('.drh-photo');
      const img = new Image();
      img.onload = () => {
        ph.style.backgroundImage = `url("${rec._photoUrl}")`;
        ph.classList.add('drh-photo-loaded');
      };
      img.src = rec._photoUrl;
    }
  }

  // İlk render — localStorage / data.js'den
  renderInfo(r, { loading: true });

  // Async: Google Places'tan SADECE basic details (yorumsuz, CORS yok) çek ve override et
  (async () => {
    if (typeof GoogleServices === 'undefined') return;
    try {
      let d = null;
      if (r.placeId && GoogleServices.getDetails) {
        d = await GoogleServices.getDetails(r.placeId);
      } else if (GoogleServices.fetchFor) {
        d = await GoogleServices.fetchFor(r.name, r.lat, r.lng);
      }
      if (!d) { renderInfo(r, { loading: false }); return; }

      const merged = {
        ...r,
        name:        d.name        || r.name,
        address:     d.address     || r.address,
        rating:      d.rating      || r.rating,
        reviewCount: d.reviewCount || r.reviewCount,
        phone:       d.phone       || r.phone,
        website:     d.website     || r.website,
        priceLevel:  d.priceLevel  || r.priceLevel,
        placeId:     d.id          || r.placeId,
        googleUrl:   d.googleUrl   || '',
      };
      const photoName = d.photos?.[0]?.name;
      if (photoName && GoogleServices.photoUrl) {
        merged._photoUrl = GoogleServices.photoUrl(photoName, 800);
      }
      // Yeni resolve edilen placeId'yi localStorage'a yansıt (sonraki açılışlar için)
      if (d.id && !r.placeId && typeof OurRestaurant !== 'undefined' && OurRestaurant.set) {
        try { OurRestaurant.set({ ...r, placeId: d.id, name: merged.name, address: merged.address }); } catch {}
      }
      renderInfo(merged, { loading: false });
    } catch (e) {
      console.warn('[dashRestaurantHero] Google detayı alınamadı:', e.message);
      renderInfo(r, { loading: false });
    }
  })();

  return card;
}

/* ─── Dashboard için minimal AI özetleyici (cdCacheLoad'dan okur) ─── */
function dashAggregateAi(competitors) {
  if (!Array.isArray(competitors) || typeof cdCacheLoad !== 'function') return null;
  const items = competitors
    .map(c => ({ c, cache: cdCacheLoad(c) }))
    .filter(x => x.cache && x.cache.ai);
  if (!items.length) return { atmosphere: [], actions: [], total: 0 };

  const norm = s => (s||'').toString().trim().toLowerCase()
    .replace(/[.,!?;:]/g,'').replace(/\s+/g,' ');
  const atmosphereMap = new Map();
  const actionMap = new Map();

  for (const { c, cache } of items) {
    const a = cache.ai;
    (a.atmosfer_etiketleri || []).forEach(t => {
      const k = norm(t); if (!k) return;
      const cur = atmosphereMap.get(k) || { name: t, count: 0, comps: [] };
      cur.count++;
      cur.comps.push({ c, place: cache.place, ai: a });
      atmosphereMap.set(k, cur);
    });
    (a.aksiyon_onerileri || []).forEach(x => {
      const k = norm(x.baslik); if (!k) return;
      const cur = actionMap.get(k) || { baslik: x.baslik, count: 0, neden: x.neden||'', etki: x.etki||'' };
      cur.count++;
      if (!cur.neden && x.neden) cur.neden = x.neden;
      if (!cur.etki && x.etki) cur.etki = x.etki;
      actionMap.set(k, cur);
    });
  }
  const byCount = m => Array.from(m.values()).sort((a,b) => b.count - a.count);
  return {
    total: items.length,
    atmosphere: byCount(atmosphereMap),
    actions: byCount(actionMap),
  };
}

/* ─── Dashboard rakip widget'ları için paylaşılan data yükleyici ─── */
let _dashCompData = null;
let _dashCompPromise = null;
const _dashCompSubscribers = new Set();

function loadDashboardCompetitorData() {
  if (_dashCompData) {
    _dashCompSubscribers.forEach(fn => { try { fn(_dashCompData); } catch(_) {} });
    return Promise.resolve(_dashCompData);
  }
  if (_dashCompPromise) return _dashCompPromise;
  _dashCompPromise = (async () => {
    if (typeof CompetitorScan === 'undefined') {
      _dashCompData = { error: 'CompetitorScan modülü yüklü değil.' };
    } else {
      const loc = (typeof OurRestaurant !== 'undefined' && OurRestaurant.get()) || MOCK.restaurantLocation;
      try {
        const list = await CompetitorScan.scan(loc.lat, loc.lng, 1500, {
          ourCuisine: 'pizza;italian;coffee_shop',
        });
        if (typeof SupabaseSync !== 'undefined') {
          try { await SupabaseSync.hydrate(list); } catch(_) {}
        }
        const agg = dashAggregateAi(list);
        _dashCompData = { list, agg };
      } catch (e) {
        _dashCompData = { error: e.message || String(e) };
      }
    }
    _dashCompSubscribers.forEach(fn => { try { fn(_dashCompData); } catch(_) {} });
    return _dashCompData;
  })();
  return _dashCompPromise;
}

function subscribeDashboardComp(fn) {
  if (_dashCompData) { fn(_dashCompData); return; }
  _dashCompSubscribers.add(fn);
}

/* Widget 1: Rakip Nabzı (KPI + dağılım barı) */
function dashCardCompetitorPulse() {
  const card = h('div','card dash-mini dash-mini-pulse');
  card.innerHTML = `
    <div class="card-head">
      <h3>🔥 Rakip Nabzı <span class="live-tag">CANLI</span></h3>
      <button class="dash-mini-link">Detay →</button>
    </div>
    <div class="dash-mini-body">
      <div class="dash-loading"><span class="spinner"></span> Bölge taranıyor…</div>
    </div>
  `;
  card.querySelector('.dash-mini-link').onclick = () => navigate('agent', { agentId: 18 });
  const body = card.querySelector('.dash-mini-body');
  subscribeDashboardComp(data => {
    if (data.error) { body.innerHTML = `<div class="dash-error">${esc(data.error)}</div>`; return; }
    const list = data.list || [];
    const total = list.length || 1;
    const tehdit = list.filter(c => c.status === 'tehdit').length;
    const rakip  = list.filter(c => c.status === 'rakip').length;
    const izle   = list.filter(c => c.status === 'izle').length;
    const within500 = list.filter(c => c.dist <= 500).length;
    const analyzed = (typeof MenuSpy !== 'undefined' && MenuSpy.loadResearch)
      ? list.filter(c => MenuSpy.loadResearch(c)).length : 0;
    body.innerHTML = `
      <div class="dash-kpis">
        <div class="dash-kpi"><b>${list.length}</b><span>Toplam</span></div>
        <div class="dash-kpi danger"><b>${tehdit}</b><span>Tehdit</span></div>
        <div class="dash-kpi warn"><b>${rakip}</b><span>Rakip</span></div>
        <div class="dash-kpi ok"><b>${within500}</b><span>500m içi</span></div>
      </div>
      <div class="dash-bar">
        <span class="seg high" style="width:${(tehdit/total*100).toFixed(1)}%" title="Tehdit ${tehdit}"></span>
        <span class="seg mid"  style="width:${(rakip/total*100).toFixed(1)}%" title="Rakip ${rakip}"></span>
        <span class="seg low"  style="width:${(izle/total*100).toFixed(1)}%" title="İzle ${izle}"></span>
      </div>
      <div class="dash-bar-leg">
        <span><i class="dot high"></i>Tehdit ${tehdit}</span>
        <span><i class="dot mid"></i>Rakip ${rakip}</span>
        <span><i class="dot low"></i>İzle ${izle}</span>
        ${analyzed ? `<span class="dash-ai-hint">🤖 ${analyzed} AI analizli</span>` : ''}
      </div>
    `;
  });
  return card;
}

/* Widget 2: Yüksek Riskli Rakipler (top 5) */
function dashCardHighRisk() {
  const card = h('div','card dash-mini');
  card.innerHTML = `
    <div class="card-head">
      <h3>⚠️ Takip Edilecek Rakipler</h3>
      <span class="more">yorum × puan × yakınlık</span>
    </div>
    <div class="dash-mini-body">
      <div class="dash-loading"><span class="spinner"></span> Yükleniyor…</div>
    </div>
  `;
  const body = card.querySelector('.dash-mini-body');
  subscribeDashboardComp(data => {
    if (data.error) { body.innerHTML = `<div class="dash-error">${esc(data.error)}</div>`; return; }
    const list = (data.list || []).slice();
    const score = (c) => {
      const g = c.google || {};
      const rating = g.rating || 0;
      const revs = Math.log10((g.reviewCount || 0) + 1);
      const closeness = Math.max(0, 1500 - (c.dist || 0)) / 1500;
      const boost = c.status === 'tehdit' ? 2 : c.status === 'rakip' ? 1 : 0;
      return rating * revs * (0.6 + closeness * 0.8) + boost;
    };
    const ranked = list
      .filter(c => c.google && (c.google.reviewCount || 0) > 20)
      .sort((a,b) => score(b) - score(a))
      .slice(0, 5);
    if (!ranked.length) {
      body.innerHTML = `<div class="dash-empty">Yeterli Google verisi olan rakip yok.</div>`;
      return;
    }
    body.innerHTML = `
      <div class="dash-risk-list">
        ${ranked.map((c,i) => {
          const g = c.google || {};
          const stLabel = ({tehdit:'Tehdit',rakip:'Rakip',fırsat:'Fırsat',izle:'İzle'})[c.status] || c.status;
          const stPill  = ({tehdit:'seg-Risk',rakip:'seg-VIP',fırsat:'seg-Sadık',izle:'seg-Yeni'})[c.status] || 'seg-Yeni';
          return `
            <button class="dash-risk-row" data-i="${i}">
              <div class="dash-risk-rank">${i+1}</div>
              <div class="dash-risk-main">
                <div class="dash-risk-name">${esc(c.name||'')}</div>
                <div class="dash-risk-meta">
                  ${g.rating ? `<span class="dash-risk-rate">${g.rating.toFixed(1)}★</span>` : ''}
                  ${g.reviewCount ? `<span>${g.reviewCount.toLocaleString('tr-TR')} yorum</span>` : ''}
                  <span>${c.dist} m</span>
                </div>
              </div>
              <span class="seg-pill ${stPill}">${stLabel}</span>
            </button>
          `;
        }).join('')}
      </div>
    `;
    body.querySelectorAll('.dash-risk-row').forEach(b => {
      b.onclick = () => {
        const i = +b.dataset.i;
        if (typeof openCompetitorDetail === 'function') openCompetitorDetail(ranked[i]);
        else navigate('agent', { agentId: 18 });
      };
    });
  });
  return card;
}

/* Widget 3: Bölge Atmosferi (chips → tıklayınca rakipler) */
function dashCardAtmosphere() {
  const card = h('div','card dash-mini');
  card.innerHTML = `
    <div class="card-head">
      <h3>🌟 Bölge Atmosferi</h3>
      <span class="more">tıkla → hangi rakipte</span>
    </div>
    <div class="dash-mini-body">
      <div class="dash-loading"><span class="spinner"></span> AI özetleri yükleniyor…</div>
    </div>
  `;
  const body = card.querySelector('.dash-mini-body');
  subscribeDashboardComp(data => {
    if (data.error) { body.innerHTML = `<div class="dash-error">${esc(data.error)}</div>`; return; }
    const agg = data.agg;
    const atms = (agg && agg.atmosphere) ? agg.atmosphere.slice(0, 12) : [];
    if (!atms.length) {
      body.innerHTML = `<div class="dash-empty">Henüz atmosfer verisi yok. <a class="dash-empty-link" href="#">AI taramasını başlat →</a></div>`;
      const link = body.querySelector('.dash-empty-link');
      if (link) link.onclick = (e) => { e.preventDefault(); navigate('agent', { agentId: 18 }); };
      return;
    }
    body.innerHTML = `
      <div class="dash-chips">
        ${atms.map((t,i) => `
          <button class="dash-chip" data-i="${i}">
            ${esc((t.name||'').replace(/_/g,' '))}
            <em>×${t.count}</em>
          </button>
        `).join('')}
      </div>
    `;
    body.querySelectorAll('.dash-chip').forEach(b => {
      b.onclick = () => {
        const i = +b.dataset.i;
        if (typeof openAtmosphereModal === 'function') openAtmosphereModal(atms[i]);
        else navigate('agent', { agentId: 18 });
      };
    });
  });
  return card;
}

/* Widget 4: Stratejik Aksiyon Önerileri (top 3) */
function dashCardActions() {
  const card = h('div','card dash-mini');
  card.innerHTML = `
    <div class="card-head">
      <h3>🎯 Stratejik Aksiyonlar</h3>
      <span class="more">AI önerisi</span>
    </div>
    <div class="dash-mini-body">
      <div class="dash-loading"><span class="spinner"></span> Öneriler hazırlanıyor…</div>
    </div>
  `;
  const body = card.querySelector('.dash-mini-body');
  subscribeDashboardComp(data => {
    if (data.error) { body.innerHTML = `<div class="dash-error">${esc(data.error)}</div>`; return; }
    const acts = (data.agg && data.agg.actions) ? data.agg.actions.slice(0, 3) : [];
    if (!acts.length) {
      body.innerHTML = `<div class="dash-empty">AI aksiyon önerisi henüz yok. <a class="dash-empty-link" href="#">Rakip Analizi'ni aç →</a></div>`;
      const link = body.querySelector('.dash-empty-link');
      if (link) link.onclick = (e) => { e.preventDefault(); navigate('agent', { agentId: 18 }); };
      return;
    }
    body.innerHTML = `
      <ol class="dash-actions">
        ${acts.map((a,i) => `
          <li class="dash-action">
            <div class="dash-action-num">${i+1}</div>
            <div class="dash-action-body">
              <div class="dash-action-title">${esc(a.baslik || '')} <span class="dash-action-cnt">${a.count ? '×'+a.count+' rakipte' : ''}</span></div>
              ${a.neden ? `<div class="dash-action-line"><b>Neden:</b> ${esc(a.neden)}</div>` : ''}
              ${a.etki ? `<div class="dash-action-line"><b>Etki:</b> ${esc(a.etki)}</div>` : ''}
            </div>
          </li>
        `).join('')}
      </ol>
      <button class="dash-actions-more">Tüm önerileri gör →</button>
    `;
    body.querySelector('.dash-actions-more').onclick = () => navigate('agent', { agentId: 18 });
  });
  return card;
}

/* ─────────── AGENTS ─────────── */
/* Kullanıcı niyeti bazlı süper-gruplar — "ne yapmak istiyorum?" sorusuna cevap.
   Teknik kategoriler (data/ops/world…) yerine görev odaklı 4 blok. */
const AGENT_INTENTS = [
  {
    id: 'compete',
    title: 'Rakipleri İzle',
    icon: '🏆',
    color: '#0d6e3b',
    desc: 'Bölgendeki rakiplerin tamamı tek panelde — harita, yorum analizi ve kampanya takibi bir arada.',
    primaryAgentId: 18,
    merge: true,
    bullets: [
      'Çevredeki restoranların canlı haritası ve listesi',
      'Rakip Google yorumlarından zayıflık/güç çıkarımı',
      'Rakip indirim ve kampanyalarının zaman çizelgesi',
    ],
    agentIds: [18, 19, 23],
  },
  {
    id: 'revenue',
    title: 'Geliri Büyüt',
    icon: '💰',
    color: '#d4a24a',
    desc: 'Fiyat, menü, kampanya ve talep tahmini — cironu maksimize eden kararları tek panelde al.',
    primaryAgentId: 1,
    merge: true,
    bullets: [
      'Dinamik fiyat önerileri (maliyet × rakip × elastisite)',
      'Menü mühendisliği: yıldız/kuyu ürünleri ayırt et',
      'Düşük talep saatleri için kampanya kurgusu',
      'Saatlik talep tahmini ve sipariş başına öneri',
    ],
    agentIds: [1, 2, 11, 33, 36],
  },
  {
    id: 'customer',
    title: 'Müşteriyi Tut',
    icon: '🤝',
    color: '#15833f',
    desc: 'Yorumlara markanın tonuyla yanıt ver, müşteri sesini boyut bazında anla, itibarı koru.',
    primaryAgentId: 10,
    merge: true,
    bullets: [
      'Tüm platform yorumlarına otomatik taslak yanıt',
      'Yemek / servis / fiyat / hız boyutlarında somut puan',
    ],
    agentIds: [10, 31],
  },
  {
    id: 'content',
    title: 'İçerik Üret',
    icon: '🎨',
    color: '#9bcc4f',
    desc: 'Sosyal medya için görsel ve reels üret, rakip içeriklerinden ilham al.',
    primaryAgentId: 9,
    merge: true,
    bullets: [
      'Profesyonel tabak ve platform görselleri',
      'Rakip Instagram analizinden Reels fikirleri',
    ],
    agentIds: [8, 9],
  },
];

function viewAgents(v) {
  const total  = AGENTS.length;
  const active = AGENTS.filter(a => a.state === 'active').length;

  v.appendChild(headBlock(
    '<span class="accent">Ajanlar</span>',
    `${total} otonom yapı · ${active} aktif · ne yapmak istediğine göre seç`
  ));

  // 2×2 grid wrapper
  const grid = h('div','agent-intent-grid');
  const placed = new Set();

  AGENT_INTENTS.forEach(intent => {
    const list = intent.agentIds
      .map(id => AGENTS.find(a => a.id === id))
      .filter(Boolean);
    if (!list.length) return;
    list.forEach(a => placed.add(a.id));
    grid.appendChild(buildIntentSection(intent, list));
  });

  // Hiçbir niyet bloğuna girmemiş ajan varsa "Diğer" altında göster
  const orphans = AGENTS.filter(a => !placed.has(a.id));
  if (orphans.length) {
    grid.appendChild(buildIntentSection({
      id: 'other', title: 'Diğer', icon: '🧩', color: '#7a8c80',
      desc: 'Henüz bir görev grubuna atanmamış ajanlar.',
    }, orphans));
  }
  v.appendChild(grid);
}

function buildIntentSection(intent, agents) {
  const wrap = h('section','agent-intent');
  wrap.style.setProperty('--grp-color', intent.color);

  // ── Merge modu: bütün alt-ajanlar tek hero kart olarak gösterilir ──
  if (intent.merge) {
    const primaryId = intent.primaryAgentId || agents[0]?.id;
    wrap.classList.add('agent-intent-merged');
    wrap.innerHTML = `
      <div class="agent-intent-hero">
        <div class="agent-intent-ico" style="background:${intent.color}1a;color:${intent.color}">${intent.icon}</div>
        <div class="agent-intent-hero-body">
          <h3>${esc(intent.title)}</h3>
          <p>${esc(intent.desc)}</p>
          ${intent.bullets?.length ? `<ul class="agent-intent-bullets">
            ${intent.bullets.map(b => `<li>${esc(b)}</li>`).join('')}
          </ul>` : ''}
        </div>
        <button class="agent-intent-cta" style="background:${intent.color}">Aç →</button>
      </div>
    `;
    wrap.querySelector('.agent-intent-cta').onclick = () => navigate('agent', { agentId: primaryId });
    wrap.querySelector('.agent-intent-hero').onclick = (e) => {
      if (e.target.closest('.agent-intent-cta')) return;
      navigate('agent', { agentId: primaryId });
    };
    return wrap;
  }

  // ── Normal: header + agent grid ──
  const activeCt = agents.filter(a => a.state === 'active').length;
  wrap.innerHTML = `
    <div class="agent-intent-head">
      <div class="agent-intent-ico" style="background:${intent.color}1a;color:${intent.color}">${intent.icon}</div>
      <div class="agent-intent-text">
        <h3>${esc(intent.title)} <span class="agent-intent-count">${agents.length} ajan · ${activeCt} aktif</span></h3>
        <p>${esc(intent.desc)}</p>
      </div>
    </div>
  `;
  const grid = h('div','agent-grid');
  agents.forEach(a => grid.appendChild(agentCard(a)));
  wrap.appendChild(grid);
  return wrap;
}

function agentCard(a) {
  const c = h('div','agent-card' + (a.state === 'idle' ? ' idle' : ''));
  c.innerHTML = `
    <div class="top">
      <span class="state ${a.state}"><span class="blink"></span>${a.state==='active'?'çalışıyor':'beklemede'}</span>
    </div>
    <h4>${esc(a.name)}</h4>
    <p class="desc">${esc(a.desc)}</p>
    <div class="foot">
      <span class="arrow">Aç →</span>
    </div>
  `;
  c.onclick = () => navigate('agent', {agentId: a.id});
  return c;
}

/* ─────────── AGENT DETAY SAYFASI ─────────── */
function viewAgent(v) {
  const a = AGENTS.find(x => x.id === state.selectedAgent);
  if (!a) { navigate('agents'); return; }
  const grp = GROUPS.find(g => g.id === a.group);
  const d = AGENT_DETAILS[a.id] || {};

  /* GUARD — Restoran konumu gereken ajanlara giriş kontrolü.
     Şimdilik: 10 (Yorum Yanıt Botu) — kendi restoranımızın yorumlarını çekiyor.
     Konum yoksa kullanıcıyı doğrudan Ayarlar'a yönlendir. */
  const NEEDS_OUR_LOCATION = new Set([10]);
  if (NEEDS_OUR_LOCATION.has(a.id) &&
      typeof OurRestaurant !== 'undefined' &&
      !OurRestaurant.isConfigured()) {
    state.settingsHighlight = 'location';
    /* Hafif bilgilendirme — sessizce yönlendirmeyelim */
    setTimeout(() => {
      try {
        alert(`"${a.name}" çalışabilmek için önce restoranını seçmelisin. Ayarlar açılıyor…`);
      } catch (_) {}
    }, 0);
    navigate('settings');
    return;
  }

  // Back + breadcrumb
  const back = h('button','agent-back');
  back.innerHTML = `← Ajanlar`;
  back.onclick = () => navigate(state.prevRoute || 'agents');
  v.appendChild(back);

  // ── Merged intent kardeş tabları ──
  // Bu ajan, birden fazla alt-ajan barındıran bir intent'in parçasıysa,
  // kardeşlerini tab olarak göster ki kullanıcı diğer "sayfalara" geçebilsin.
  const intent = (typeof AGENT_INTENTS !== 'undefined') &&
    AGENT_INTENTS.find(i => i.merge && Array.isArray(i.agentIds) && i.agentIds.includes(a.id) && i.agentIds.length > 1);
  if (intent) {
    const tabs = h('div','agent-sub-tabs');
    intent.agentIds.forEach(id => {
      const sib = AGENTS.find(x => x.id === id);
      if (!sib) return;
      const btn = h('button','agent-sub-tab' + (sib.id === a.id ? ' active' : ''));
      if (sib.id === a.id) {
        btn.style.background = intent.color;
        btn.style.borderColor = intent.color;
      }
      btn.innerHTML = `<span class="agent-sub-tab-name">${esc(sib.name)}</span>`;
      btn.onclick = () => { if (sib.id !== a.id) navigate('agent', { agentId: sib.id }); };
      tabs.appendChild(btn);
    });
    v.appendChild(tabs);
  }

  // HERO
  const hero = h('div','agent-hero' + (d.minimal ? ' agent-hero-minimal' : ''));
  if (!d.minimal) {
    hero.style.background = `linear-gradient(135deg, ${grp.color}f0 0%, ${grp.color}b0 100%)`;
  }
  if (d.minimal) {
    hero.innerHTML = `
      <h1>${esc(a.name)}</h1>
      <p class="agent-hero-desc">${esc(a.desc)}</p>
    `;
  } else {
    hero.innerHTML = `
      <div class="agent-hero-top">
        <div class="agent-hero-id">
          <span class="num">#${String(a.id).padStart(2,'0')}</span>
          <span class="grp">${grp.icon} ${esc(grp.name)}</span>
        </div>
        <div class="agent-hero-actions">
          <button class="btn-hero-ghost">Yapılandır</button>
          <button class="btn-hero-primary">Şimdi Çalıştır</button>
        </div>
      </div>
      <h1>${esc(a.name)}${d.live ? ' <span class="live-badge-hero"><span class="lbh-dot"></span>Canlı</span>' : ''}</h1>
      <div class="agent-hero-tag">${esc(a.tag)}</div>
      <p class="agent-hero-desc">${esc(a.desc)}</p>
      <div class="agent-hero-foot">
        <span class="hero-pill"><span class="hero-pill-dot ${a.state}"></span>${a.state==='active'?'Çalışıyor':'Beklemede'}</span>
        <span class="hero-pill">${esc(a.tech)}</span>
        <span class="hero-pill">Son: ${esc(a.activity)}</span>
      </div>
    `;
  }
  v.appendChild(hero);

  // KPI Grid
  if (d.kpis && d.kpis.length) {
    const mg = h('div','metric-grid');
    mg.style.marginTop = '20px';
    d.kpis.forEach(k => {
      const c = h('div','metric');
      c.innerHTML = `<div class="lbl">${esc(k.label)}</div><div class="val">${esc(k.value)}</div><div class="delta ${k.tone}">${esc(k.delta)}</div>`;
      mg.appendChild(c);
    });
    v.appendChild(mg);
  }

  // Verebileceğin Komutlar
  if (d.commands && d.commands.length) {
    const card = h('div','card');
    card.innerHTML = `<div class="card-head"><h3>Verebileceğin Komutlar</h3><span class="more">doğal Türkçe ile</span></div>`;
    const cmdBar = h('div','agent-cmd-bar');
    cmdBar.innerHTML = `
      <input placeholder="${esc(d.commands[0].prompt)}" />
      <button>Gönder</button>
    `;
    card.appendChild(cmdBar);
    const chips = h('div','agent-cmd-chips');
    d.commands.forEach(c => {
      const b = h('button','agent-cmd-chip');
      b.textContent = c.label;
      b.onclick = () => { card.querySelector('input').value = c.prompt; card.querySelector('input').focus(); };
      chips.appendChild(b);
    });
    card.appendChild(chips);
    v.appendChild(card);
  }

  // Widgets
  if (d.widgets) {
    d.widgets.forEach(w => {
      const card = h('div','card');
      card.style.marginTop = '20px';
      card.innerHTML = `<div class="card-head"><h3>${esc(w.title)}</h3></div>`;
      const widget = renderWidget(w, a);
      if (widget) card.appendChild(widget);
      v.appendChild(card);
    });
  }

  // History
  if (d.history && d.history.length) {
    const card = h('div','card');
    card.style.marginTop = '20px';
    card.innerHTML = `<div class="card-head"><h3>Aktivite Geçmişi</h3><span class="more">son ${d.history.length} olay</span></div>`;
    const feed = h('div','feed');
    d.history.forEach(it => {
      const i = h('div','feed-item');
      i.innerHTML = `
        <div class="time">${esc(it.time)}</div>
        <div class="body"><b>${esc(it.action)}</b><p>${esc(it.result)}</p></div>
        <div class="tag-state ${it.status}">${it.status==='pending'?'onay':it.status==='done'?'✓':it.status==='warn'?'!':'i'}</div>
      `;
      feed.appendChild(i);
    });
    card.appendChild(feed);
    v.appendChild(card);
  }

  // Sources & Outputs
  if (d.sources || d.outputs) {
    const split = h('div','grid-2');
    split.style.marginTop = '20px';
    if (d.sources) {
      const s = h('div','card');
      s.innerHTML = `<div class="card-head"><h3>Veri Kaynakları</h3></div>`;
      const list = h('div'); list.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px';
      d.sources.forEach(x => { const t = h('span','tech-pill'); t.textContent = x; list.appendChild(t); });
      s.appendChild(list);
      split.appendChild(s);
    }
    if (d.outputs) {
      const o = h('div','card');
      o.innerHTML = `<div class="card-head"><h3>Çıktı Hedefleri</h3></div>`;
      const list = h('div'); list.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px';
      d.outputs.forEach(x => { const t = h('span','tech-pill'); t.style.background = 'var(--gold-soft)'; t.style.color = 'var(--syrup)'; t.textContent = x; list.appendChild(t); });
      o.appendChild(list);
      split.appendChild(o);
    }
    v.appendChild(split);
  }
}

/* ═════════════════════════════════════════════════════════════════
   FORECAST ENGINE · 14g talep endeksi · hava + etkinlik + çevre
   ═════════════════════════════════════════════════════════════════ */
function forecastEngineWidget(opts = {}) {
  const radius = opts.radius || 1500;
  const wrap = h('div', 'fe');
  wrap.innerHTML = `
    <header class="fe-head">
      <div>
        <h3>14 Günlük Talep Tahmini</h3>
        <p>Hava durumu, ulusal/dini takvim ve ${radius} metre yarıçaptaki rakip dağılımı sentezlenmiştir.</p>
      </div>
      <button class="fe-refresh" type="button">Yenile</button>
    </header>
    <div class="fe-state">Veriler hazırlanıyor…</div>
    <div class="fe-body" hidden></div>
  `;

  /* ── Profesyonel, monokrom stil ──────────────────────────────── */
  if (!document.getElementById('fe-styles')) {
    const style = document.createElement('style');
    style.id = 'fe-styles';
    style.textContent = `
      .fe { --fe-bg:#fff; --fe-bg2:#fafaf8; --fe-line:#e6e4dd; --fe-ink:#1a1a17; --fe-muted:#7a7a72; --fe-accent:#0d6e3b; --fe-warn:#a8761c; --fe-down:#a93f2c;
            font-family:'Inter',system-ui,sans-serif; color:var(--fe-ink); display:flex; flex-direction:column; gap:18px; }
      .fe-head { display:flex; justify-content:space-between; align-items:flex-start; gap:16px; padding-bottom:14px; border-bottom:1px solid var(--fe-line); }
      .fe-head h3 { margin:0 0 4px; font-size:16px; font-weight:600; letter-spacing:-.01em; }
      .fe-head p  { margin:0; font-size:12.5px; color:var(--fe-muted); max-width:560px; line-height:1.5; }
      .fe-refresh { padding:7px 14px; font-size:12px; font-weight:500; color:var(--fe-ink); background:var(--fe-bg); border:1px solid var(--fe-line); border-radius:6px; cursor:pointer; transition:border-color .15s; }
      .fe-refresh:hover { border-color:var(--fe-ink); }
      .fe-state { padding:32px; text-align:center; color:var(--fe-muted); font-size:13px; background:var(--fe-bg2); border:1px solid var(--fe-line); border-radius:8px; }
      .fe-state.error { color:var(--fe-down); }

      .fe-kpis { display:grid; grid-template-columns:repeat(4,1fr); gap:1px; background:var(--fe-line); border:1px solid var(--fe-line); border-radius:8px; overflow:hidden; }
      .fe-kpi { padding:14px 16px; background:var(--fe-bg); }
      .fe-kpi-l { font-size:10.5px; font-weight:500; color:var(--fe-muted); text-transform:uppercase; letter-spacing:.06em; margin-bottom:6px; }
      .fe-kpi-v { font-size:22px; font-weight:600; letter-spacing:-.02em; line-height:1; }
      .fe-kpi-s { font-size:11.5px; color:var(--fe-muted); margin-top:4px; }
      .fe-kpi-v.up   { color:var(--fe-accent); }
      .fe-kpi-v.down { color:var(--fe-down); }

      .fe-card { border:1px solid var(--fe-line); border-radius:8px; padding:18px 20px; background:var(--fe-bg); }
      .fe-card-h { display:flex; justify-content:space-between; align-items:baseline; margin-bottom:14px; gap:12px; }
      .fe-card-h h4 { margin:0; font-size:13.5px; font-weight:600; letter-spacing:-.005em; }
      .fe-card-h span { font-size:11.5px; color:var(--fe-muted); }

      /* 14 günlük bar */
      .fe-bars { display:flex; gap:6px; align-items:flex-end; height:180px; padding-top:18px; }
      .fe-bar { flex:1; cursor:pointer; display:flex; flex-direction:column; justify-content:flex-end; align-items:center; gap:6px; padding:4px 2px 0; min-width:0; position:relative; border-bottom:1px solid var(--fe-line); }
      .fe-bar:hover .fe-bar-body { background:var(--fe-ink); }
      .fe-bar.sel .fe-bar-body { background:var(--fe-accent); }
      .fe-bar.sel { background:linear-gradient(180deg,transparent 0,var(--fe-bg2) 100%); }
      .fe-bar-body { width:18px; max-width:60%; background:#c8c5bb; border-radius:2px 2px 0 0; min-height:4px; transition:background .15s; }
      .fe-bar.peak  .fe-bar-body { background:#0a5a30; }
      .fe-bar.high  .fe-bar-body { background:#3e8c52; }
      .fe-bar.normal .fe-bar-body { background:#a8a79e; }
      .fe-bar.low   .fe-bar-body { background:#c98a2a; }
      .fe-bar.crash .fe-bar-body { background:#a93f2c; }
      .fe-bar.sel.peak  .fe-bar-body,.fe-bar.sel.high .fe-bar-body,
      .fe-bar.sel.normal .fe-bar-body,.fe-bar.sel.low .fe-bar-body,
      .fe-bar.sel.crash .fe-bar-body { background:var(--fe-ink); }
      .fe-bar-d { font-size:10.5px; color:var(--fe-muted); text-align:center; line-height:1.2; }
      .fe-bar-d b { display:block; color:var(--fe-ink); font-weight:600; font-size:11px; margin-bottom:1px; }
      .fe-bar-tag { position:absolute; top:-14px; left:50%; transform:translateX(-50%); font-size:9.5px; font-weight:600; color:var(--fe-warn); white-space:nowrap; }
      .fe-bar-v  { position:absolute; top:-14px; left:50%; transform:translateX(-50%); font-size:9.5px; font-weight:600; color:var(--fe-muted); }
      .fe-bar.sel .fe-bar-v { color:var(--fe-ink); }

      /* Gün detayı */
      .fe-day { display:grid; grid-template-columns:280px 1fr; gap:24px; padding-top:6px; }
      .fe-day-l small { display:block; font-size:11.5px; color:var(--fe-muted); text-transform:uppercase; letter-spacing:.05em; margin-bottom:6px; }
      .fe-day-i { font-size:42px; font-weight:600; letter-spacing:-.03em; line-height:1; }
      .fe-day-i.up   { color:var(--fe-accent); }
      .fe-day-i.down { color:var(--fe-down); }
      .fe-day-i sup { font-size:14px; font-weight:500; color:var(--fe-muted); margin-left:4px; }
      .fe-day-d  { font-size:12.5px; color:var(--fe-muted); margin-top:8px; line-height:1.55; }
      .fe-day-d b { color:var(--fe-ink); font-weight:600; }
      .fe-day-load { display:inline-block; padding:3px 9px; font-size:10.5px; font-weight:600; border-radius:3px; text-transform:uppercase; letter-spacing:.06em; margin-top:10px; }
      .fe-day-load.peak  { background:#e8f5ee; color:#0a5a30; }
      .fe-day-load.high  { background:#eef6ee; color:#3e8c52; }
      .fe-day-load.normal{ background:#f3f1ea; color:#7a7a72; }
      .fe-day-load.low   { background:#fdf3df; color:#a8761c; }
      .fe-day-load.crash { background:#fbe6e1; color:#a93f2c; }
      .fe-factors { display:flex; flex-direction:column; gap:1px; background:var(--fe-line); border:1px solid var(--fe-line); border-radius:6px; overflow:hidden; }
      .fe-fac { display:grid; grid-template-columns:1fr auto; padding:9px 12px; background:var(--fe-bg); font-size:12px; gap:10px; align-items:center; }
      .fe-fac-l { color:var(--fe-ink); }
      .fe-fac-l small { display:block; color:var(--fe-muted); font-size:11px; margin-top:2px; }
      .fe-fac-v { font-weight:600; font-variant-numeric:tabular-nums; }
      .fe-fac-v.up   { color:var(--fe-accent); }
      .fe-fac-v.down { color:var(--fe-down); }
      .fe-fac-v.flat { color:var(--fe-muted); }

      .fe-day-r { display:flex; flex-direction:column; gap:14px; }
      .fe-narr small { display:block; font-size:11.5px; color:var(--fe-muted); text-transform:uppercase; letter-spacing:.05em; margin-bottom:8px; }
      .fe-narr p { margin:0 0 12px; font-size:13.5px; line-height:1.55; color:var(--fe-ink); padding:12px 14px; background:var(--fe-bg2); border-left:3px solid var(--fe-ink); border-radius:0 4px 4px 0; }
      .fe-reasons { list-style:none; margin:0; padding:0; display:flex; flex-direction:column; gap:1px; background:var(--fe-line); border:1px solid var(--fe-line); border-radius:6px; overflow:hidden; }
      .fe-reasons li { display:block; padding:10px 14px; background:var(--fe-bg); }
      .fe-reasons li b { display:block; font-size:12px; font-weight:600; color:var(--fe-ink); margin-bottom:3px; }
      .fe-reasons li span { font-size:12px; color:var(--fe-muted); line-height:1.5; }
      .fe-fac-wrap { border:1px solid var(--fe-line); border-radius:6px; }
      .fe-fac-wrap summary { cursor:pointer; padding:9px 14px; font-size:11.5px; font-weight:500; color:var(--fe-muted); text-transform:uppercase; letter-spacing:.05em; list-style:none; }
      .fe-fac-wrap summary::-webkit-details-marker { display:none; }
      .fe-fac-wrap summary::after { content:'›'; float:right; transition:transform .15s; font-size:14px; }
      .fe-fac-wrap[open] summary::after { transform:rotate(90deg); }
      .fe-fac-wrap[open] summary { border-bottom:1px solid var(--fe-line); }
      .fe-fac-wrap .fe-factors { border:none; border-radius:0; }

      /* Popüler saatler histogramı */
      .fe-popgrid { display:grid; grid-template-columns:200px 1fr; gap:24px; align-items:end; }
      @media (max-width:760px) { .fe-popgrid { grid-template-columns:1fr; } }
      .fe-popstats { display:flex; flex-direction:column; gap:1px; background:var(--fe-line); border:1px solid var(--fe-line); border-radius:6px; overflow:hidden; }
      .fe-pst { background:var(--fe-bg); padding:8px 12px; }
      .fe-pst small { display:block; font-size:10.5px; color:var(--fe-muted); text-transform:uppercase; letter-spacing:.05em; }
      .fe-pst b { font-size:18px; font-weight:600; font-variant-numeric:tabular-nums; letter-spacing:-.01em; }
      .fe-pst.live b { color:var(--fe-accent); }
      .fe-pophist { display:flex; gap:2px; align-items:flex-end; height:120px; padding-top:6px; border-bottom:1px solid var(--fe-line); }
      .fe-poh { flex:1; min-width:0; display:flex; flex-direction:column; align-items:center; gap:3px; font-size:10px; }
      .fe-poh-bar { width:100%; max-width:14px; background:#c8c5bb; border-radius:1px; min-height:0; transition:background .15s; }
      .fe-poh.peak .fe-poh-bar { background:var(--fe-ink); }
      .fe-poh:hover .fe-poh-bar { background:var(--fe-accent); }
      .fe-poh-h { color:var(--fe-muted); font-variant-numeric:tabular-nums; }

      /* Saatlik sıcaklık */
      .fe-hourly { display:flex; gap:2px; align-items:flex-end; height:90px; }
      .fe-hr { flex:1; min-width:0; display:flex; flex-direction:column; align-items:center; gap:3px; font-size:10px; }
      .fe-hr-bar { width:100%; max-width:14px; background:#c8c5bb; border-radius:1px; min-height:3px; }
      .fe-hr-bar.rain { background:#6090b8; }
      .fe-hr-t { color:var(--fe-ink); font-weight:500; font-variant-numeric:tabular-nums; }
      .fe-hr-h { color:var(--fe-muted); font-variant-numeric:tabular-nums; }

      /* Aksiyonlar */
      .fe-recs { display:grid; grid-template-columns:repeat(auto-fill,minmax(300px,1fr)); gap:12px; }
      .fe-rec { padding:14px 16px; background:var(--fe-bg); border:1px solid var(--fe-line); border-radius:6px; display:flex; flex-direction:column; gap:8px; }
      .fe-rec.urgent { border-color:var(--fe-down); border-left:3px solid var(--fe-down); }
      .fe-rec-tag { display:inline-block; align-self:flex-start; padding:2px 8px; font-size:10px; font-weight:600; text-transform:uppercase; letter-spacing:.06em; color:var(--fe-muted); border:1px solid var(--fe-line); border-radius:3px; }
      .fe-rec.urgent .fe-rec-tag { color:var(--fe-down); border-color:var(--fe-down); }
      .fe-rec-t { font-size:13.5px; font-weight:600; line-height:1.35; letter-spacing:-.005em; }
      .fe-rec-d { font-size:12.5px; color:var(--fe-muted); line-height:1.55; }
      .fe-rec-cta { align-self:flex-start; padding:6px 12px; font-size:11.5px; font-weight:500; background:var(--fe-ink); color:#fff; border:none; border-radius:5px; cursor:pointer; transition:opacity .15s; }
      .fe-rec-cta:hover { opacity:.85; }
      .fe-rec-cta.done { background:var(--fe-accent); }

      /* Çevre rakip */
      .fe-mix { display:grid; grid-template-columns:1fr 1fr; gap:24px; }
      .fe-mix-list { display:flex; flex-direction:column; gap:1px; background:var(--fe-line); border:1px solid var(--fe-line); border-radius:6px; overflow:hidden; }
      .fe-mix-row { display:grid; grid-template-columns:1fr auto; padding:10px 14px; background:var(--fe-bg); align-items:center; gap:12px; }
      .fe-mix-row.ours { background:#f4faf6; }
      .fe-mix-row b { font-size:12.5px; font-weight:600; }
      .fe-mix-row b em { font-style:normal; font-weight:500; color:var(--fe-accent); font-size:11px; margin-left:6px; }
      .fe-mix-names { font-size:11px; color:var(--fe-muted); margin-top:3px; line-height:1.4; }
      .fe-mix-bar { height:3px; background:var(--fe-line); border-radius:2px; overflow:hidden; margin-top:6px; }
      .fe-mix-bar > div { height:100%; background:var(--fe-muted); }
      .fe-mix-row.ours .fe-mix-bar > div { background:var(--fe-accent); }
      .fe-mix-cnt { font-size:14px; font-weight:600; font-variant-numeric:tabular-nums; min-width:24px; text-align:right; }

      @media (max-width:860px) {
        .fe-kpis { grid-template-columns:repeat(2,1fr); }
        .fe-day  { grid-template-columns:1fr; }
        .fe-mix  { grid-template-columns:1fr; }
      }
    `;
    document.head.appendChild(style);
  }

  const stateEl   = wrap.querySelector('.fe-state');
  const bodyEl    = wrap.querySelector('.fe-body');
  const refreshBtn= wrap.querySelector('.fe-refresh');

  let fcData = null;
  let mixData = null;
  let popData = null;          // PopularTimes verisi (bizim mekân)
  let selectedIdx = 0;

  const LOAD_LABEL = { peak:'Pik', high:'Yüksek', normal:'Normal', low:'Düşük', crash:'Çok Düşük' };

  async function load(force = false) {
    stateEl.hidden = false;
    bodyEl.hidden  = true;
    stateEl.classList.remove('error');
    stateEl.textContent = 'Hava durumu, takvim ve çevre rakip verileri çekiliyor…';
    refreshBtn.disabled = true;
    try {
      const loc = (typeof OurRestaurant !== 'undefined' && OurRestaurant.get()) || MOCK.restaurantLocation;

      /* placeId yoksa otomatik çöz: önce client GoogleServices, sonra sunucu fallback */
      let placeId = loc.placeId || '';
      if (!placeId && loc.name) {
        try {
          if (typeof GoogleServices !== 'undefined' && GoogleServices.keys?.places) {
            const found = await GoogleServices.findPlace(loc.name, loc.lat, loc.lng);
            if (found?.id) placeId = found.id;
          }
          /* Client başarısızsa sunucu üzerinden dene */
          if (!placeId && typeof PopularTimes !== 'undefined') {
            placeId = await PopularTimes.resolvePlaceId(loc.name, loc.lat, loc.lng);
          }
          if (placeId) {
            try {
              if (typeof OurRestaurant !== 'undefined' && OurRestaurant.get()) {
                OurRestaurant.set({ ...loc, placeId });
              }
            } catch {}
          }
        } catch (err) { console.warn('[Forecast] placeId çözülemedi:', err.message); }
      }

      const [fc, list, pop] = await Promise.all([
        ForecastEngine.forecast14(loc, { force }),
        CompetitorScan.scan(loc.lat, loc.lng, radius, { ourCuisine: 'pizza;italian;coffee_shop' }).catch(() => []),
        placeId
          ? PopularTimes.fetch(placeId, { force }).catch(err => { console.warn('[Forecast] popular times alınamadı:', err.message); return null; })
          : Promise.resolve(null),
      ]);

      fcData  = fc;
      mixData = ForecastEngine.competitorMix(list || [], 'pizza;italian;coffee_shop');
      popData = pop && pop.available ? pop : null;
      console.info('[Forecast] placeId=', placeId || '(yok)', '· popular times:', popData ? 'OK' : 'yok');
      selectedIdx = 0;
      render();
      stateEl.hidden = true;
      bodyEl.hidden  = false;
    } catch (e) {
      stateEl.classList.add('error');
      stateEl.textContent = `Veriler yüklenemedi: ${e.message || e}. Lütfen biraz sonra tekrar deneyin.`;
    } finally {
      refreshBtn.disabled = false;
    }
  }

  refreshBtn.onclick = () => load(true);

  /* ── Render ──────────────────────────────────────────────────── */
  function render() {
    const days = fcData.days;
    const peakDay   = days.slice().sort((a, b) => b.index - a.index)[0];
    const lowDay    = days.slice().sort((a, b) => a.index - b.index)[0];
    const overall   = Math.round(days.reduce((s, d) => s + d.delta, 0) / days.length);
    const holidays  = days.filter(d => d.holiday).length;
    const wetDays   = days.filter(d => ['rain','storm','snow'].includes(d.weather.kind)).length;

    bodyEl.innerHTML = `
      <div class="fe-kpis">
        <div class="fe-kpi">
          <div class="fe-kpi-l">14 gün ortalama sapma</div>
          <div class="fe-kpi-v ${overall >= 3 ? 'up' : overall <= -3 ? 'down' : ''}">${overall >= 0 ? '+' : ''}${overall}%</div>
          <div class="fe-kpi-s">Haftalık baseline = 100</div>
        </div>
        <div class="fe-kpi">
          <div class="fe-kpi-l">En yüksek talep günü</div>
          <div class="fe-kpi-v">${peakDay.dowFull}</div>
          <div class="fe-kpi-s">Endeks ${peakDay.index} · ${peakDay.weather.name.toLowerCase()}</div>
        </div>
        <div class="fe-kpi">
          <div class="fe-kpi-l">Takvim olayları</div>
          <div class="fe-kpi-v">${holidays}</div>
          <div class="fe-kpi-s">14 gün içinde resmi/dini gün</div>
        </div>
        <div class="fe-kpi">
          <div class="fe-kpi-l">Yağışlı gün sayısı</div>
          <div class="fe-kpi-v ${wetDays >= 4 ? 'down' : ''}">${wetDays}</div>
          <div class="fe-kpi-s">Paket talebi yukarı kayar</div>
        </div>
      </div>

      <section class="fe-card">
        <div class="fe-card-h">
          <h4>14 Günlük Talep Endeksi</h4>
          <span>Bir gün seçin · detay ve aksiyonlar aşağıda güncellenir</span>
        </div>
        <div class="fe-bars" id="fe-bars"></div>
      </section>

      <section class="fe-card">
        <div class="fe-card-h">
          <h4 id="fe-day-title">Gün detayı</h4>
          <span id="fe-day-meta"></span>
        </div>
        <div id="fe-day"></div>
      </section>

      <section class="fe-card">
        <div class="fe-card-h">
          <h4>Saatlik Hava Tahmini</h4>
          <span id="fe-hourly-meta"></span>
        </div>
        <div id="fe-hourly"></div>
      </section>

      ${popData ? `
        <section class="fe-card">
          <div class="fe-card-h">
            <h4 id="fe-pop-title">Saatlik Yoğunluk Profili</h4>
            <span id="fe-pop-meta"></span>
          </div>
          <div id="fe-pop"></div>
        </section>
      ` : ''}

      <section class="fe-card">
        <div class="fe-card-h">
          <h4 id="fe-recs-title">Önerilen Aksiyonlar</h4>
          <span>Hava, takvim ve çevre faktörlerinden türetilmiştir</span>
        </div>
        <div class="fe-recs" id="fe-recs"></div>
      </section>

      <section class="fe-card">
        <div class="fe-card-h">
          <h4>Çevredeki İşletme Dağılımı</h4>
          <span>${mixData ? mixData.total + ' işletme · ' + radius + ' m yarıçap' : 'Tarama yapılamadı'}</span>
        </div>
        <div id="fe-mix"></div>
      </section>
    `;

    drawBars();
    drawDay();
    drawHourly();
    drawPopular();
    drawRecs();
    drawMix();
  }

  function drawPopular() {
    if (!popData) return;
    const cont = bodyEl.querySelector('#fe-pop');
    if (!cont) return;
    const d = fcData.days[selectedIdx];
    const arr = popData.days?.[d.dow];
    const dayLabel = selectedIdx === 0 ? 'Bugün' : selectedIdx === 1 ? 'Yarın' : d.dowFull;

    if (!arr || !arr.some(v => v != null)) {
      cont.innerHTML = `<div style="font-size:12px;color:var(--fe-muted)">${dayLabel} için Google Maps geçmiş yoğunluk verisi bulunamadı.</div>`;
      bodyEl.querySelector('#fe-pop-meta').textContent = '';
      return;
    }

    const peakHours = PopularTimes.peakHours(popData, d.dow);
    const lunch = PopularTimes.rangeAverage(popData, d.dow, 12, 14);
    const dinner = PopularTimes.rangeAverage(popData, d.dow, 19, 22);
    const dayAvg = PopularTimes.dayAverage(popData, d.dow);

    bodyEl.querySelector('#fe-pop-title').textContent = `${dayLabel} · Saatlik Yoğunluk Profili`;
    bodyEl.querySelector('#fe-pop-meta').textContent =
      `Google Maps geçmiş veri · gün ortalaması %${dayAvg ?? '—'} · pik ${peakHours.map(p => String(p.h).padStart(2,'0') + ':00').join(', ')}`;

    cont.innerHTML = `
      <div class="fe-popgrid">
        <div class="fe-popstats">
          <div class="fe-pst"><small>Öğle (12-14)</small><b>%${lunch ?? '—'}</b></div>
          <div class="fe-pst"><small>Akşam (19-22)</small><b>%${dinner ?? '—'}</b></div>
          <div class="fe-pst"><small>Gün ortalaması</small><b>%${dayAvg ?? '—'}</b></div>
          ${popData.live != null ? `<div class="fe-pst live"><small>Şu anda</small><b>%${popData.live}</b></div>` : ''}
        </div>
        <div class="fe-pophist">
          ${arr.map((v, h) => {
            const val = v == null ? 0 : v;
            const showLabel = h % 3 === 0;
            const isPeak = peakHours.some(p => p.h === h);
            return `
              <div class="fe-poh ${isPeak ? 'peak' : ''}" title="${String(h).padStart(2,'0')}:00 — %${v == null ? '—' : v}">
                <div class="fe-poh-bar" style="height:${val}%"></div>
                <span class="fe-poh-h">${showLabel ? String(h).padStart(2,'0') : ''}</span>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  function drawBars() {
    const cont = bodyEl.querySelector('#fe-bars');
    cont.innerHTML = '';
    const max = Math.max(...fcData.days.map(d => d.index));
    fcData.days.forEach((d, i) => {
      const sel = i === selectedIdx;
      const b = h('div', `fe-bar ${d.load}${sel ? ' sel' : ''}`);
      const heightPx = Math.max(6, (d.index / max) * 140);
      b.innerHTML = `
        ${d.holiday ? `<span class="fe-bar-tag">${esc(shortenHoliday(d.holiday.name))}</span>` :
          (sel ? `<span class="fe-bar-v">${d.delta >= 0 ? '+' : ''}${d.delta}%</span>` : '')}
        <div class="fe-bar-body" style="height:${heightPx}px"></div>
        <div class="fe-bar-d">
          <b>${d.dowLabel}</b>${d.date.slice(8,10)}.${d.date.slice(5,7)}
        </div>
      `;
      b.title = `${d.dowFull} · ${formatDate(d.date)}\nTalep endeksi: ${d.index} (${d.delta >= 0 ? '+' : ''}${d.delta}%)\nHava: ${d.weather.name}, ${d.weather.tmin}° / ${d.weather.tmax}°${d.holiday ? '\nTakvim: ' + d.holiday.name : ''}`;
      b.onclick = () => { selectedIdx = i; render(); };
      cont.appendChild(b);
    });
  }

  function drawDay() {
    const d = fcData.days[selectedIdx];
    const cont = bodyEl.querySelector('#fe-day');
    const dayLabel = selectedIdx === 0 ? 'Bugün' : selectedIdx === 1 ? 'Yarın' : d.dowFull;

    bodyEl.querySelector('#fe-day-title').textContent = `${dayLabel} · ${formatDate(d.date)}`;
    bodyEl.querySelector('#fe-day-meta').textContent  = d.weather.name + ' · ' + d.weather.tmin + '° / ' + d.weather.tmax + '°';

    const factors = [
      ...d.factors,
      { k:'split', label:'Salon / paket dağılımı', sub:'Hava etkisine göre yeniden dağılım', val: `${Math.round(d.weather.dineMult * 100)} / ${Math.round(d.weather.deliMult * 100)}`, raw:0 },
    ];

    const narr = ForecastEngine.narrative(d);

    /* Popüler saatler verisini "neden" listesine ekle */
    if (popData && popData.days?.[d.dow]) {
      const peaks = PopularTimes.peakHours(popData, d.dow);
      const dinner = PopularTimes.rangeAverage(popData, d.dow, 19, 22);
      const dayAvg = PopularTimes.dayAverage(popData, d.dow);
      if (peaks.length && dayAvg != null) {
        const peakStr = peaks.map(p => String(p.h).padStart(2,'0') + ':00').join(', ');
        narr.reasons.push({
          label: 'Google Maps geçmiş yoğunluk',
          detail: `${d.dowFull} günleri Google Maps verisine göre gün ortalaması %${dayAvg}, pik saatler ${peakStr}. Akşam (19-22) ortalama doluluk %${dinner ?? '—'} — bu profil tahminin saatlik dağılımıyla örtüşüyor.`,
        });
      }
    }

    cont.innerHTML = `
      <div class="fe-day">
        <div class="fe-day-l">
          <small>${dayLabel} · Talep Endeksi</small>
          <div class="fe-day-i ${d.delta >= 3 ? 'up' : d.delta <= -3 ? 'down' : ''}">${d.index}<sup>/100</sup></div>
          <span class="fe-day-load ${d.load}">${LOAD_LABEL[d.load]}</span>
          <div class="fe-day-d">
            Haftalık baseline'a göre <b>${d.delta >= 0 ? '+' : ''}${d.delta}%</b> sapma.<br>
            Yağış: ${d.weather.precip} mm · Rüzgâr: ${d.weather.wind} km/sa
            ${d.holiday ? `<br>Takvim: <b>${esc(d.holiday.name)}</b>` : ''}
            ${d.ramadan && !d.holiday ? '<br>Ramazan ayı (iftar piki)' : ''}
          </div>
        </div>
        <div class="fe-day-r">
          <div class="fe-narr">
            <small>Neden bu talep bekleniyor?</small>
            <p>${esc(narr.summary)}</p>
            <ul class="fe-reasons">
              ${narr.reasons.map(r => `
                <li>
                  <b>${esc(r.label)}</b>
                  <span>${esc(r.detail)}</span>
                </li>
              `).join('')}
            </ul>
          </div>
          <details class="fe-fac-wrap">
            <summary>Sayısal Faktör Katkıları</summary>
            <div class="fe-factors">
              ${factors.map(f => `
                <div class="fe-fac">
                  <div class="fe-fac-l">
                    ${esc(f.label)}
                    ${f.sub ? `<small>${esc(f.sub)}</small>` : ''}
                  </div>
                  <div class="fe-fac-v ${f.val ? 'flat' : f.pct > 0 ? 'up' : f.pct < 0 ? 'down' : 'flat'}">${f.val ? f.val : (f.pct === 0 ? '—' : (f.pct > 0 ? '+' : '') + f.pct + '%')}</div>
                </div>
              `).join('')}
            </div>
          </details>
        </div>
      </div>
    `;
  }

  function drawHourly() {
    const cont = bodyEl.querySelector('#fe-hourly');
    if (!fcData.hourly || !fcData.hourly.length) {
      cont.innerHTML = '<div style="font-size:12px;color:var(--fe-muted)">Saatlik veri yok.</div>';
      return;
    }
    const dayKey = fcData.days[selectedIdx]?.date;
    let hours = fcData.hourly.filter(hh => hh.date === dayKey);
    if (!hours.length) hours = fcData.hourly.slice(0, 24);

    const tmin = Math.min(...hours.map(x => x.temp));
    const tmax = Math.max(...hours.map(x => x.temp));
    const range = Math.max(1, tmax - tmin);
    const totalRain = hours.reduce((s, h) => s + (h.precip || 0), 0).toFixed(1);

    bodyEl.querySelector('#fe-hourly-meta').textContent =
      `${formatDate(hours[0].date)} · sıcaklık ${tmin}° → ${tmax}° · toplam yağış ${totalRain} mm`;

    cont.innerHTML = `
      <div class="fe-hourly">
        ${hours.map((hh, idx) => {
          const heightPct = ((hh.temp - tmin) / range) * 75 + 15;
          const showLabel = idx % 3 === 0;
          return `
            <div class="fe-hr" title="${hh.time.slice(11,16)} · ${hh.temp}° · ${hh.precip} mm">
              <span class="fe-hr-t">${showLabel ? hh.temp + '°' : ''}</span>
              <div class="fe-hr-bar ${hh.precip > 0.1 ? 'rain' : ''}" style="height:${heightPct}%"></div>
              <span class="fe-hr-h">${showLabel ? String(hh.hour).padStart(2,'0') : ''}</span>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function drawRecs() {
    const d = fcData.days[selectedIdx];
    const cont = bodyEl.querySelector('#fe-recs');
    const dayLabel = selectedIdx === 0 ? 'Bugün' : selectedIdx === 1 ? 'Yarın' : d.dowFull;
    bodyEl.querySelector('#fe-recs-title').textContent = `${dayLabel} İçin Önerilen Aksiyonlar`;
    const recs = ForecastEngine.recommend(d, mixData);

    /* Popüler saatler verisinden saat-bazlı vardiya önerisi türet */
    if (popData && popData.days?.[d.dow]) {
      const peaks = PopularTimes.peakHours(popData, d.dow);
      const morningAvg = PopularTimes.rangeAverage(popData, d.dow, 9, 11);
      const lunch = PopularTimes.rangeAverage(popData, d.dow, 12, 14);
      const dinner = PopularTimes.rangeAverage(popData, d.dow, 19, 22);
      if (peaks.length) {
        const peakStr = peaks.map(p => String(p.h).padStart(2, '0') + ':00').join(', ');
        recs.unshift({
          tag:'Yoğunluk',
          title:`Pik saatler: ${peakStr}`,
          desc:`Google Maps geçmiş verisine göre ${d.dowFull} günleri en yoğun saatler bunlar. Bu zaman aralıklarına +1 garson ve +1 mutfak ekleyin; rezervasyon kapasitesini bu saatlere kaydırın.`,
          cta:'Vardiyayı saatle hizala',
        });
      }
      if (lunch != null && lunch < 25 && morningAvg != null) {
        recs.push({
          tag:'Kampanya',
          title:`Öğle saatleri düşük (%${lunch})`,
          desc:`12-14 arası geçmiş veride doluluk %${lunch}. Öğle menüsü kampanyası ve ofis paket teslimat odağı bu boşluğu doldurur.`,
          cta:'Öğle kampanyası başlat',
        });
      }
      if (popData.live != null && popData.live >= 70 && selectedIdx === 0) {
        recs.unshift({
          tag:'Canlı',
          urgent:true,
          title:`Şu anda %${popData.live} dolu — kapasite gerilimde`,
          desc:'Beklenen pikten daha erken yoğunluk. Mutfağa hazırlık komutu, kuyruk yönetimi için sıra mesajı SMS ve garson rotasyonu gözden geçirilmeli.',
          cta:'Mutfağa uyarı gönder',
        });
      }
    }
    cont.innerHTML = recs.map(r => `
      <article class="fe-rec ${r.urgent ? 'urgent' : ''}">
        <span class="fe-rec-tag">${esc(r.tag)}</span>
        <div class="fe-rec-t">${esc(r.title)}</div>
        <div class="fe-rec-d">${esc(r.desc)}</div>
        <button class="fe-rec-cta" type="button">${esc(r.cta)}</button>
      </article>
    `).join('');
    cont.querySelectorAll('.fe-rec-cta').forEach((b, i) => {
      b.onclick = () => {
        const r = recs[i];
        if (r && /menu|menü/i.test(r.cta || '') && typeof MenuEngQueue !== 'undefined') {
          MenuEngQueue.push({
            source: 'Forecast Engine',
            tag: r.tag,
            title: r.title,
            desc: r.desc,
          });
          b.textContent = 'Menu Engineering\'e gönderildi';
        } else {
          b.textContent = 'Plana eklendi';
        }
        b.classList.add('done');
      };
    });
  }

  function drawMix() {
    const cont = bodyEl.querySelector('#fe-mix');
    if (!mixData || !mixData.breakdown.length) {
      cont.innerHTML = '<div style="font-size:12px;color:var(--fe-muted)">Çevre tarama verisi yok.</div>';
      return;
    }
    const max = Math.max(...mixData.breakdown.map(b => b.count));
    const list = mixData.breakdown.slice(0, 10);

    cont.innerHTML = `
      <div class="fe-mix">
        <div>
          <small style="display:block;font-size:11.5px;color:var(--fe-muted);text-transform:uppercase;letter-spacing:.05em;margin-bottom:10px">Mutfak Türü Dağılımı</small>
          <div class="fe-mix-list">
            ${list.map(b => `
              <div class="fe-mix-row${b.isOurs ? ' ours' : ''}">
                <div>
                  <b>${esc(cuisineLabel(b.key))}${b.isOurs ? ' <em>direkt rakip</em>' : ''}</b>
                  <div class="fe-mix-names">${esc(b.names.slice(0, 3).join(' · '))}${b.count > 3 ? ' +' + (b.count - 3) : ''}</div>
                  <div class="fe-mix-bar"><div style="width:${(b.count / max) * 100}%"></div></div>
                </div>
                <span class="fe-mix-cnt">${b.count}</span>
              </div>
            `).join('')}
          </div>
        </div>
        <div>
          <small style="display:block;font-size:11.5px;color:var(--fe-muted);text-transform:uppercase;letter-spacing:.05em;margin-bottom:10px">Öne Geçme Stratejileri</small>
          <div class="fe-recs" style="grid-template-columns:1fr">
            ${(mixData.suggestions || []).map(r => `
              <article class="fe-rec">
                <span class="fe-rec-tag">${esc(r.tag)}</span>
                <div class="fe-rec-t">${esc(r.title)}</div>
                <div class="fe-rec-d">${esc(r.desc)}</div>
                <button class="fe-rec-cta" type="button">${esc(r.cta)}</button>
              </article>
            `).join('') || '<div style="font-size:12px;color:var(--fe-muted)">Bu bölgede agresif rakip baskısı yok — standart konumlama yeterli.</div>'}
          </div>
        </div>
      </div>
    `;
    cont.querySelectorAll('.fe-rec-cta').forEach((b, i) => {
      b.onclick = () => {
        const r = (mixData.suggestions || [])[i];
        if (r && /menu|menü/i.test(r.cta || '') && typeof MenuEngQueue !== 'undefined') {
          MenuEngQueue.push({
            source: 'Forecast Engine · Çevre',
            tag: r.tag,
            title: r.title,
            desc: r.desc,
          });
          b.textContent = 'Menu Engineering\'e gönderildi';
        } else {
          b.textContent = 'Brief gönderildi';
        }
        b.classList.add('done');
      };
    });
  }

  /* ── Yardımcılar ─────────────────────────────────────────────── */
  function cuisineLabel(k) {
    const m = {
      pizza:'Pizza', italian:'İtalyan', burger:'Burger', turkish:'Türk Mutfağı', kebab:'Kebap',
      sushi:'Sushi', japanese:'Japon', chinese:'Çin', korean:'Kore', thai:'Tay',
      indian:'Hint', mexican:'Meksika', breakfast:'Kahvaltı', cafe:'Kafe', coffee_shop:'Kafe',
      dessert:'Tatlıcı', ice_cream:'Dondurma', bakery:'Fırın', sandwich:'Sandviç',
      vegan:'Vegan', vegetarian:'Vejetaryen', chicken:'Tavuk', fish:'Balık', seafood:'Deniz Ürünleri',
      steak_house:'Steakhouse', asian:'Asya Mutfağı', mediterranean:'Akdeniz', fast_food:'Fast Food',
      restaurant:'Restoran', bar:'Bar',
    };
    return m[k] || (k.charAt(0).toUpperCase() + k.slice(1));
  }
  function shortenHoliday(name) {
    if (name.length <= 12) return name;
    if (/Ramazan/.test(name)) return 'Ramazan B.';
    if (/Kurban/.test(name))  return 'Kurban B.';
    if (/Cumhuriyet/.test(name)) return 'Cumhuriyet';
    if (/Egemenlik/.test(name))  return '23 Nisan';
    if (/Gençlik/.test(name))    return '19 Mayıs';
    if (/Zafer/.test(name))      return '30 Ağustos';
    if (/Demokrasi/.test(name))  return '15 Temmuz';
    if (/Sevgililer/.test(name)) return 'Sevgililer';
    if (/Anneler/.test(name))    return 'Anneler G.';
    if (/Babalar/.test(name))    return 'Babalar G.';
    if (/Yılbaşı/.test(name))    return 'Yılbaşı';
    return name.slice(0, 12) + '…';
  }
  function formatDate(s) {
    const months = ['Oca','Şub','Mar','Nis','May','Haz','Tem','Ağu','Eyl','Eki','Kas','Ara'];
    const [y, m, d] = s.split('-');
    return `${parseInt(d,10)} ${months[parseInt(m,10)-1]} ${y}`;
  }

  load();
  return wrap;
}

/* ═════════════════════════════════════════════════════════════════
   MENU ENGINEERING · Rakip menü karşılaştırma + Boston matrix + Aksiyon
   ═════════════════════════════════════════════════════════════════ */
function menuEngineeringWidget(opts = {}) {
  const radius = opts.radius || 1500;
  const wrap = h('div', 'fe me-wrap');
  wrap.innerHTML = `
    <header class="fe-head">
      <div>
        <h3>Menü Mühendisliği</h3>
        <p>Bizim menümüz, çevre rakip menü zekâsı ve diğer ajanlardan gelen brief'ler tek panelde birleşir. Hangi ürünü öne çıkar, kaldır, fiyatla, ekle — somut karar listesi.</p>
      </div>
      <button class="fe-refresh" type="button">Yenile</button>
    </header>
    <div class="me-state">Çevre menü verileri ve gelen brief'ler hazırlanıyor…</div>
    <div class="me-body" hidden></div>
  `;

  /* ── Stil ──────────────────────────────────────────────────── */
  if (!document.getElementById('me-styles-v5')) {
    ['me-styles','me-styles-v2','me-styles-v3','me-styles-v4'].forEach(id => document.getElementById(id)?.remove());
    const style = document.createElement('style');
    style.id = 'me-styles-v5';
    style.textContent = `
      /* ── Modern tema (override fe defaults inside .me-wrap) ──── */
      .me-wrap {
        --fe-bg:#fafaf7; --fe-bg2:#f3f2ed; --fe-line:#e5e3dc; --fe-ink:#1a1a18; --fe-muted:#7a766c;
        --fe-accent:#0a8043; --fe-warn:#a8761c; --fe-down:#c4452f;
        --me-radius:14px; --me-radius-sm:10px;
        --me-shadow:0 1px 2px rgba(15,15,15,.04), 0 4px 16px rgba(15,15,15,.03);
        --me-shadow-lg:0 4px 14px rgba(15,15,15,.06), 0 12px 40px rgba(15,15,15,.06);
        background:#f7f6f1; padding:24px 28px; border-radius:var(--me-radius); color:var(--fe-ink); font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;
        overflow-x:hidden; max-width:100%; box-sizing:border-box;
      }
      .me-wrap * { box-sizing:border-box; min-width:0; }
      .me-wrap section.fe-card { overflow:hidden; }
      .me-wrap #me-table-wrap { overflow-x:auto; -webkit-overflow-scrolling:touch; border:1px solid var(--fe-line); border-radius:var(--me-radius-sm); }
      .me-wrap #me-table-wrap::-webkit-scrollbar { height:8px; }
      .me-wrap #me-table-wrap::-webkit-scrollbar-thumb { background:var(--fe-line); border-radius:4px; }
      .me-wrap .fe-head { display:flex; justify-content:space-between; align-items:flex-start; gap:20px; }
      .me-wrap .fe-head > div { flex:1; min-width:0; }
      .me-wrap .fe-head h3 { margin:0; color:var(--fe-ink); }
      .me-wrap .fe-head p { margin:6px 0 0; }
      .me-wrap .fe-refresh { background:var(--fe-bg); border:1px solid var(--fe-line); color:var(--fe-ink); cursor:pointer; white-space:nowrap; }
      .me-wrap .fe-head { padding-bottom:24px; border-bottom:1px solid var(--fe-line); margin-bottom:20px; }
      .me-wrap .fe-head h3 { font-size:24px; letter-spacing:-.02em; font-weight:700; }
      .me-wrap .fe-head p  { font-size:13px; line-height:1.6; max-width:680px; margin-top:6px; color:var(--fe-muted); }
      .me-wrap .fe-refresh { padding:9px 16px; font-size:12.5px; font-weight:500; border-radius:8px; transition:all .15s; }
      .me-wrap .fe-refresh:hover { background:var(--fe-ink); color:#fff; }

      .me-wrap section.fe-card { margin-top:18px; padding:22px 24px; border-radius:var(--me-radius); border:1px solid var(--fe-line); background:var(--fe-bg); box-shadow:var(--me-shadow); transition:box-shadow .2s ease; }
      .me-wrap section.fe-card:hover { box-shadow:var(--me-shadow-lg); }
      .me-wrap .fe-card-h { padding-bottom:16px; margin-bottom:18px; border-bottom:1px solid var(--fe-line); align-items:flex-end; }
      .me-wrap .fe-card-h h4 { font-size:16px; font-weight:600; letter-spacing:-.01em; color:var(--fe-ink); }
      .me-wrap .fe-card-h span { font-size:12px; color:var(--fe-muted); }

      .me-wrap .fe-kpis { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(220px,100%),1fr)); gap:14px; margin-bottom:18px; }
      .me-wrap .fe-kpi { padding:18px 20px; border-radius:var(--me-radius); background:linear-gradient(180deg, var(--fe-bg) 0%, var(--fe-bg2) 100%); border:1px solid var(--fe-line); box-shadow:var(--me-shadow); position:relative; overflow:hidden; display:flex; flex-direction:column; }
      .me-wrap .fe-kpi::before { content:''; position:absolute; left:0; top:0; bottom:0; width:3px; background:var(--fe-muted); opacity:.35; }
      .me-wrap .fe-kpi .fe-kpi-l { font-size:11px; font-weight:500; text-transform:uppercase; letter-spacing:.08em; color:var(--fe-muted); }
      .me-wrap .fe-kpi .fe-kpi-v { font-size:30px; font-weight:700; letter-spacing:-.025em; line-height:1.1; margin:6px 0 4px; color:var(--fe-ink); }
      .me-wrap .fe-kpi .fe-kpi-v.up   { color:#0a8043; }
      .me-wrap .fe-kpi .fe-kpi-v.down { color:#c4452f; }
      .me-wrap .fe-kpi .fe-kpi-s { font-size:11.5px; color:var(--fe-muted); }

      .me-wrap .fe-card-h { display:flex; justify-content:space-between; align-items:flex-end; gap:14px; flex-wrap:wrap; }
      .me-wrap .fe-recs { display:grid; grid-template-columns:repeat(auto-fill,minmax(min(300px,100%),1fr)); gap:14px; }
      .me-wrap .fe-rec { padding:16px 18px; background:var(--fe-bg); border:1px solid var(--fe-line); border-radius:var(--me-radius-sm); display:flex; flex-direction:column; gap:10px; box-shadow:var(--me-shadow); transition:all .2s; }
      .me-wrap .fe-rec:hover { transform:translateY(-2px); box-shadow:var(--me-shadow-lg); border-color:#cdc9bf; }
      .me-wrap .fe-rec.urgent { border-color:#f0c5bb; background:linear-gradient(180deg,#fbe6e1 0%,var(--fe-bg) 35%); }
      .me-wrap .fe-rec-tag { display:inline-block; align-self:flex-start; padding:4px 11px; font-size:10.5px; font-weight:600; text-transform:uppercase; letter-spacing:.06em; border-radius:999px; background:var(--fe-bg2); color:var(--fe-muted); }
      .me-wrap .fe-rec.urgent .fe-rec-tag { background:#fbe6e1; color:#a93f2c; }
      .me-wrap .fe-rec-t { font-size:14px; font-weight:600; line-height:1.4; color:var(--fe-ink); letter-spacing:-.01em; }
      .me-wrap .fe-rec-d { font-size:12.5px; color:var(--fe-muted); line-height:1.55; }
      .me-wrap .fe-rec-cta { margin-top:auto; align-self:flex-start; padding:8px 14px; font-size:12px; font-weight:500; background:var(--fe-bg); border:1px solid var(--fe-line); border-radius:8px; cursor:pointer; color:var(--fe-ink); transition:all .15s; }
      .me-wrap .fe-rec-cta:hover { transform:translateY(-1px); border-color:var(--fe-ink); box-shadow:var(--me-shadow); }
      .me-wrap .fe-rec-cta.done { background:linear-gradient(135deg,#0a8043,#0fa055); color:#fff; border-color:#0a8043; }

      .me-wrap .me-state { padding:48px 24px; text-align:center; color:var(--fe-muted); font-size:13.5px; background:linear-gradient(180deg,var(--fe-bg2),var(--fe-bg)); border:1px dashed var(--fe-line); border-radius:var(--me-radius); }
      .me-wrap .me-state.error { color:#a93f2c; background:#fbe6e1; border-style:solid; border-color:#f0c5bb; }

      /* Inbox */
      .me-inbox { display:flex; flex-direction:column; gap:8px; }
      .me-ix { display:grid; grid-template-columns:auto 1fr auto; gap:16px; padding:14px 16px; background:var(--fe-bg); border:1px solid var(--fe-line); border-radius:var(--me-radius-sm); align-items:center; transition:all .15s; }
      .me-ix:hover { border-color:#cdc9bf; box-shadow:var(--me-shadow); }
      .me-ix.done { background:linear-gradient(180deg,#f5f9f6,#f0f5f1); opacity:.85; border-color:#d8e6dc; }
      .me-ix.dismissed { opacity:.5; }
      .me-ix-tag { font-size:10px; font-weight:600; text-transform:uppercase; letter-spacing:.07em; padding:4px 9px; border-radius:999px; background:var(--fe-bg2); color:var(--fe-muted); white-space:nowrap; }
      .me-ix-tag.urgent { background:#fbe6e1; color:#a93f2c; }
      .me-ix-bd { min-width:0; }
      .me-ix-t  { font-size:13.5px; font-weight:600; line-height:1.4; color:var(--fe-ink); }
      .me-ix-d  { font-size:12px; color:var(--fe-muted); margin-top:4px; line-height:1.5; }
      .me-ix-meta { font-size:10px; color:var(--fe-muted); margin-top:6px; text-transform:uppercase; letter-spacing:.06em; font-weight:500; }
      .me-ix-act { display:flex; gap:6px; }
      .me-ix-act button { padding:7px 13px; font-size:11.5px; font-weight:500; border:1px solid var(--fe-line); background:var(--fe-bg); border-radius:7px; cursor:pointer; transition:all .15s; }
      .me-ix-act button.primary { background:var(--fe-ink); color:#fff; border-color:var(--fe-ink); }
      .me-ix-act button:hover { transform:translateY(-1px); box-shadow:var(--me-shadow); }
      .me-ix-empty { padding:36px 24px; text-align:center; color:var(--fe-muted); font-size:13px; background:linear-gradient(180deg,var(--fe-bg2),var(--fe-bg)); border:1px dashed var(--fe-line); border-radius:var(--me-radius); line-height:1.6; }

      /* Toolbar */
      .me-toolbar { display:flex; gap:10px; align-items:center; margin-bottom:18px; flex-wrap:wrap; padding:14px; background:linear-gradient(180deg,var(--fe-bg2),var(--fe-bg)); border:1px solid var(--fe-line); border-radius:var(--me-radius-sm); }
      .me-toolbar input[type=search],
      .me-toolbar select { padding:9px 13px; font-size:13px; border:1px solid var(--fe-line); border-radius:8px; background:var(--fe-bg); color:var(--fe-ink); font-family:inherit; min-width:180px; transition:all .15s; }
      .me-toolbar input[type=search]:focus,
      .me-toolbar select:focus { outline:none; border-color:var(--fe-ink); box-shadow:0 0 0 3px rgba(15,15,15,.06); }
      .me-pills { display:flex; gap:6px; margin-left:auto; flex-wrap:wrap; }
      .me-pill { padding:8px 14px; font-size:12px; font-weight:500; color:var(--fe-muted); background:var(--fe-bg); border:1px solid var(--fe-line); border-radius:999px; cursor:pointer; display:inline-flex; gap:7px; align-items:center; transition:all .15s; }
      .me-pill em { font-style:normal; font-weight:600; color:var(--fe-ink); font-size:11px; padding:2px 7px; background:var(--fe-bg2); border-radius:999px; }
      .me-pill:hover { border-color:var(--fe-ink); transform:translateY(-1px); }
      .me-pill.on { background:var(--fe-ink); color:#fff; border-color:var(--fe-ink); box-shadow:0 4px 12px rgba(15,15,15,.18); }
      .me-pill.on em { background:rgba(255,255,255,.22); color:#fff; }

      /* Performans tablosu */
      .me-tbl { width:100%; border-collapse:separate; border-spacing:0; font-size:13px; }
      .me-tbl thead th { text-align:left; padding:11px 14px; font-size:10.5px; font-weight:600; color:var(--fe-muted); text-transform:uppercase; letter-spacing:.07em; border-bottom:1px solid var(--fe-line); background:var(--fe-bg2); cursor:pointer; user-select:none; white-space:nowrap; transition:color .15s; position:sticky; top:0; }
      .me-tbl thead th:first-child { border-top-left-radius:var(--me-radius-sm); }
      .me-tbl thead th:last-child  { border-top-right-radius:var(--me-radius-sm); }
      .me-tbl thead th.num { text-align:right; }
      .me-tbl thead th:hover { color:var(--fe-ink); background:#ecebe6; }
      .me-tbl thead th.sorted { color:var(--fe-ink); }
      .me-tbl .me-sort { margin-left:5px; font-size:10px; }
      .me-tbl tbody td { padding:13px 14px; border-bottom:1px solid var(--fe-line); vertical-align:middle; font-variant-numeric:tabular-nums; }
      .me-tbl tbody td.num { text-align:right; }
      .me-tbl tbody td.muted { color:var(--fe-muted); font-size:12px; }
      .me-tbl tbody tr { transition:background .12s; }
      .me-tbl tbody tr:hover { background:linear-gradient(90deg,var(--fe-bg2),var(--fe-bg)); }
      .me-tbl tbody tr:last-child td { border-bottom:none; }

      /* Rakip profil kartları */
      .me-rivals { display:grid; grid-template-columns:repeat(auto-fill,minmax(min(320px,100%),1fr)); gap:14px; }
      .me-rv { background:var(--fe-bg); border:1px solid var(--fe-line); border-radius:var(--me-radius); padding:18px 20px; display:flex; flex-direction:column; gap:14px; box-shadow:var(--me-shadow); transition:all .2s; }
      .me-rv:hover { transform:translateY(-2px); box-shadow:var(--me-shadow-lg); border-color:#cdc9bf; }
      .me-rv > header { display:flex; justify-content:space-between; align-items:flex-start; gap:14px; padding-bottom:12px; border-bottom:1px solid var(--fe-line); }
      .me-rv h5 { font-size:15.5px; font-weight:600; margin:0 0 4px; color:var(--fe-ink); letter-spacing:-.01em; }
      .me-rv-konsept { font-size:11.5px; color:var(--fe-muted); text-transform:uppercase; letter-spacing:.04em; font-weight:500; }
      .me-rv-stats { display:flex; flex-direction:column; align-items:flex-end; gap:5px; font-size:11.5px; color:var(--fe-muted); white-space:nowrap; font-variant-numeric:tabular-nums; }
      .me-rv-stats span { padding:3px 8px; background:var(--fe-bg2); border-radius:6px; font-weight:500; }
      .me-rv-ozet { font-size:12px; color:var(--fe-muted); margin:0; line-height:1.55; padding:11px 13px; background:linear-gradient(180deg,var(--fe-bg2),var(--fe-bg)); border-left:3px solid var(--fe-ink); border-radius:8px; }
      .me-rv-row small { display:block; font-size:10px; text-transform:uppercase; letter-spacing:.07em; color:var(--fe-muted); margin-bottom:7px; font-weight:600; }
      .me-rv-tags { display:flex; flex-wrap:wrap; gap:5px; }
      .me-rv-tag { display:inline-block; padding:4px 10px; font-size:11.5px; border-radius:999px; border:1px solid var(--fe-line); background:var(--fe-bg2); color:var(--fe-ink); font-weight:500; }
      .me-rv-tag.have { background:#e8f5ee; color:#0a5a30; border-color:#bfe1cc; }
      .me-rv-tag.gap  { background:#fbe6e1; color:#a93f2c; border-color:#f0c5bb; }
      .me-rv-tag.muted { color:var(--fe-muted); }
      .me-rv > footer { margin-top:auto; padding-top:12px; border-top:1px solid var(--fe-line); display:flex; gap:8px; flex-wrap:wrap; }
      .me-rv > footer .me-li-act { text-decoration:none; }

      /* İnovasyon kartları */
      .me-innovate { display:grid; grid-template-columns:repeat(auto-fill,minmax(min(340px,100%),1fr)); gap:14px; }
      .me-innov { display:grid; grid-template-columns:auto 1fr; gap:18px; padding:20px 22px; background:linear-gradient(135deg,var(--fe-bg) 0%,var(--fe-bg2) 100%); border:1px solid var(--fe-line); border-radius:var(--me-radius); align-items:flex-start; box-shadow:var(--me-shadow); transition:all .2s; position:relative; overflow:hidden; }
      .me-innov::after { content:''; position:absolute; top:-30px; right:-30px; width:120px; height:120px; border-radius:50%; background:radial-gradient(circle,rgba(15,15,15,.04) 0%,transparent 70%); pointer-events:none; }
      .me-innov:hover { transform:translateY(-2px); box-shadow:var(--me-shadow-lg); border-color:#cdc9bf; }
      .me-innov-em { font-size:32px; line-height:1; padding:12px; background:#fff; border-radius:14px; box-shadow:var(--me-shadow); position:relative; z-index:1; }
      .me-innov-bd { position:relative; z-index:1; }
      .me-innov-bd h5 { font-size:14.5px; font-weight:600; margin:0 0 8px; color:var(--fe-ink); letter-spacing:-.01em; }
      .me-innov-bd p { font-size:12.5px; color:var(--fe-muted); line-height:1.6; margin:0 0 14px; }

      /* Durum rozetleri */
      .me-badge { display:inline-block; padding:4px 11px; font-size:10.5px; font-weight:600; text-transform:uppercase; letter-spacing:.06em; border-radius:999px; white-space:nowrap; }
      .me-badge.lider        { background:linear-gradient(135deg,#d8eedd,#c0e4c8); color:#0a5a30; }
      .me-badge.saglikli     { background:var(--fe-bg2); color:var(--fe-ink); border:1px solid var(--fe-line); }
      .me-badge.potansiyelli { background:linear-gradient(135deg,#fdf3df,#fbe7be); color:#8a5e15; }
      .me-badge.riskli       { background:linear-gradient(135deg,#fbe6e1,#f8d3cb); color:#a93f2c; }

      /* Kategori kapsama */
      .me-cov-list { display:flex; flex-direction:column; gap:8px; }
      .me-cov-row { display:grid; grid-template-columns:160px 1fr 1fr auto; gap:18px; padding:13px 16px; background:var(--fe-bg); border:1px solid var(--fe-line); border-radius:var(--me-radius-sm); align-items:center; font-size:13px; transition:all .15s; }
      .me-cov-row:hover { border-color:#cdc9bf; box-shadow:var(--me-shadow); }
      .me-cov-row b { font-weight:600; }
      .me-cov-bar { height:8px; background:var(--fe-bg2); border-radius:999px; overflow:hidden; position:relative; }
      .me-cov-bar > div { height:100%; border-radius:999px; transition:width .4s ease; }
      .me-cov-bar.ours > div  { background:linear-gradient(90deg,#0a8043,#0fa055); }
      .me-cov-bar.rivals > div{ background:linear-gradient(90deg,var(--fe-muted),#a8a59c); }
      .me-cov-cnt { font-weight:600; font-variant-numeric:tabular-nums; min-width:48px; text-align:right; font-size:12px; }
      .me-cov-head { display:grid; grid-template-columns:160px 1fr 1fr auto; gap:18px; padding:0 16px 8px; font-size:10.5px; text-transform:uppercase; letter-spacing:.07em; color:var(--fe-muted); font-weight:600; }

      /* AI Sağlık Skoru */
      .me-health { display:grid; grid-template-columns:auto 1fr; gap:24px; align-items:stretch; }
      .me-health-score { padding:24px; background:linear-gradient(180deg,var(--fe-bg2),var(--fe-bg)); border:1px solid var(--fe-line); border-radius:var(--me-radius); display:flex; flex-direction:column; align-items:center; justify-content:center; min-width:160px; box-shadow:var(--me-shadow); position:relative; }
      .me-health-score.good { background:linear-gradient(180deg,#e8f5ee,#fafff7); border-color:#bfe1cc; }
      .me-health-score.mid  { background:linear-gradient(180deg,#fdf3df,#fffbed); border-color:#ead9a8; }
      .me-health-score.bad  { background:linear-gradient(180deg,#fbe6e1,#fff5f0); border-color:#f0c5bb; }
      .me-health-grade { font-size:56px; font-weight:800; line-height:1; letter-spacing:-.04em; color:#1a1a18; }
      .me-health-score.good .me-health-grade { color:#0a8043; }
      .me-health-score.mid  .me-health-grade { color:#a8761c; }
      .me-health-score.bad  .me-health-grade { color:#c4452f; }
      .me-health-num { font-size:18px; font-weight:600; margin-top:6px; color:var(--fe-ink); font-variant-numeric:tabular-nums; }
      .me-health-num small { font-size:12px; color:var(--fe-muted); font-weight:500; }
      .me-health-label { font-size:11px; font-weight:600; text-transform:uppercase; letter-spacing:.07em; color:var(--fe-muted); margin-top:8px; }
      .me-health-dims { display:flex; flex-direction:column; gap:12px; }
      .me-hd { padding:12px 14px; background:var(--fe-bg); border:1px solid var(--fe-line); border-radius:var(--me-radius-sm); }
      .me-hd-h { display:flex; align-items:center; gap:10px; font-size:13px; margin-bottom:8px; }
      .me-hd-em { font-size:16px; }
      .me-hd-h b { flex:1; font-weight:600; }
      .me-hd-v { font-size:12px; font-weight:600; color:var(--fe-ink); padding:2px 8px; background:var(--fe-bg2); border-radius:6px; font-variant-numeric:tabular-nums; }
      .me-hd-bar { height:6px; background:var(--fe-bg2); border-radius:999px; overflow:hidden; }
      .me-hd-fill { height:100%; border-radius:999px; transition:width .4s ease; }
      .me-hd-fill.good { background:linear-gradient(90deg,#0a8043,#0fa055); }
      .me-hd-fill.mid  { background:linear-gradient(90deg,#a8761c,#d6a23a); }
      .me-hd-fill.bad  { background:linear-gradient(90deg,#c4452f,#e06352); }
      .me-hd-hint { font-size:11.5px; color:var(--fe-muted); margin-top:8px; line-height:1.5; }

      /* AI Kombo Üretici */
      .me-combos { display:grid; grid-template-columns:repeat(auto-fill,minmax(min(300px,100%),1fr)); gap:14px; }
      .me-combo { display:flex; flex-direction:column; gap:12px; padding:18px 20px; background:linear-gradient(135deg,#fff,var(--fe-bg2)); border:1px solid var(--fe-line); border-radius:var(--me-radius); box-shadow:var(--me-shadow); transition:all .2s; position:relative; overflow:hidden; }
      .me-combo::before { content:''; position:absolute; top:0; left:0; right:0; height:3px; background:linear-gradient(90deg,#0a8043,#0fa055); }
      .me-combo:hover { transform:translateY(-2px); box-shadow:var(--me-shadow-lg); border-color:#cdc9bf; }
      .me-combo > header { display:flex; align-items:center; gap:12px; }
      .me-combo-em { font-size:28px; line-height:1; padding:8px; background:#fff; border-radius:10px; box-shadow:var(--me-shadow); }
      .me-combo header h5 { font-size:14.5px; font-weight:600; margin:0; color:var(--fe-ink); letter-spacing:-.01em; }
      .me-combo-margin { font-size:11px; color:#0a8043; font-weight:600; margin-top:2px; }
      .me-combo-items { display:flex; flex-direction:column; gap:6px; }
      .me-combo-it { display:flex; justify-content:space-between; padding:8px 12px; background:var(--fe-bg); border:1px solid var(--fe-line); border-radius:8px; font-size:12.5px; }
      .me-combo-it-name { font-weight:500; }
      .me-combo-it-price { color:var(--fe-muted); font-variant-numeric:tabular-nums; }
      .me-combo-pricing { display:grid; grid-template-columns:repeat(3,1fr); gap:6px; padding:10px 12px; background:var(--fe-bg); border:1px solid var(--fe-line); border-radius:8px; }
      .me-combo-pricing > div { display:flex; flex-direction:column; gap:2px; font-size:10.5px; color:var(--fe-muted); text-transform:uppercase; letter-spacing:.06em; font-weight:500; }
      .me-combo-pricing > div b { font-size:14.5px; font-weight:700; color:var(--fe-ink); font-variant-numeric:tabular-nums; text-transform:none; letter-spacing:0; }
      .me-combo-strike { text-decoration:line-through; color:var(--fe-muted) !important; font-weight:500 !important; }
      .me-combo-final { color:#0a8043 !important; }
      .me-combo-why { font-size:12px; color:var(--fe-muted); margin:0; line-height:1.55; padding:10px 12px; background:var(--fe-bg); border-left:3px solid var(--fe-ink); border-radius:8px; }

      /* AI Fiyat Konumlama */
      .me-pmap { display:flex; flex-direction:column; gap:10px; }
      .me-pm-row { display:grid; grid-template-columns:180px 1fr 130px auto; gap:14px; padding:14px 16px; background:var(--fe-bg); border:1px solid var(--fe-line); border-radius:var(--me-radius-sm); align-items:center; transition:all .15s; }
      .me-pm-row:hover { border-color:#cdc9bf; box-shadow:var(--me-shadow); }
      .me-pm-info b { font-size:13px; font-weight:600; display:block; }
      .me-pm-info small { font-size:11px; color:var(--fe-muted); display:block; margin-top:3px; }
      .me-pm-scale { padding:12px 0 18px; }
      .me-pm-track { position:relative; height:4px; background:linear-gradient(90deg,#0a804340,#7a766c40,#c4452f40); border-radius:999px; }
      .me-pm-min, .me-pm-max, .me-pm-mid { position:absolute; top:10px; font-size:10px; color:var(--fe-muted); font-variant-numeric:tabular-nums; transform:translateX(-50%); white-space:nowrap; }
      .me-pm-min { left:0; transform:translateX(0); }
      .me-pm-max { right:0; transform:translateX(0); }
      .me-pm-marker { position:absolute; top:-6px; transform:translateX(-50%); display:flex; flex-direction:column; align-items:center; gap:2px; }
      .me-pm-marker i { display:block; width:16px; height:16px; background:var(--fe-ink); border:3px solid var(--fe-bg); border-radius:50%; box-shadow:var(--me-shadow); }
      .me-pm-marker em { font-style:normal; font-size:11px; font-weight:700; color:var(--fe-ink); white-space:nowrap; margin-top:-2px; position:absolute; bottom:-22px; left:50%; transform:translateX(-50%); padding:2px 7px; background:var(--fe-ink); color:#fff; border-radius:5px; font-variant-numeric:tabular-nums; }
      .me-pm-verdict { padding:6px 12px; font-size:11.5px; font-weight:600; text-transform:uppercase; letter-spacing:.04em; border-radius:999px; text-align:center; }

      /* Responsive */
      @media (max-width:780px) {
        .me-wrap { padding:16px; }
        .me-wrap section.fe-card { padding:16px; }
        .me-health { grid-template-columns:1fr; }
        .me-pm-row { grid-template-columns:1fr; gap:10px; }
        .me-pm-scale { padding:8px 0 22px; }
        .me-toolbar { padding:10px; }
        .me-pills { margin-left:0; width:100%; }
      }

      /* Liste (gaps + ourOnly + signatures + campaigns) */
      .me-list { display:flex; flex-direction:column; gap:8px; max-height:420px; overflow-y:auto; padding-right:4px; }
      .me-list::-webkit-scrollbar { width:8px; }
      .me-list::-webkit-scrollbar-thumb { background:var(--fe-line); border-radius:4px; }
      .me-li { display:grid; grid-template-columns:1fr auto; padding:14px 16px; background:var(--fe-bg); border:1px solid var(--fe-line); border-radius:var(--me-radius-sm); align-items:center; gap:16px; transition:all .15s; }
      .me-li:hover { border-color:#cdc9bf; box-shadow:var(--me-shadow); }
      .me-li b { font-size:13px; font-weight:600; }
      .me-li small { font-size:11.5px; color:var(--fe-muted); display:block; margin-top:4px; line-height:1.5; }
      .me-li-act { padding:8px 14px; font-size:12px; font-weight:500; background:var(--fe-bg); border:1px solid var(--fe-line); border-radius:8px; cursor:pointer; transition:all .15s; color:var(--fe-ink); }
      .me-li-act:hover { transform:translateY(-1px); border-color:var(--fe-ink); box-shadow:var(--me-shadow); }
      .me-li-act.done { background:linear-gradient(135deg,#0a8043,#0fa055); color:#fff; border-color:#0a8043; }

      /* Ürün satırı */
      .me-pricing { display:grid; grid-template-columns:repeat(auto-fill,minmax(280px,1fr)); gap:12px; }
      .me-prow { padding:12px 14px; background:var(--fe-bg); border:1px solid var(--fe-line); border-radius:6px; }
      .me-prow-h { display:flex; justify-content:space-between; align-items:baseline; margin-bottom:6px; }
      .me-prow-h b { font-size:13px; font-weight:600; }
      .me-prow-h span { font-size:11px; color:var(--fe-muted); }
      .me-prow-vals { display:flex; gap:14px; font-size:11.5px; color:var(--fe-muted); }
      .me-prow-vals em { font-style:normal; color:var(--fe-ink); font-weight:600; font-variant-numeric:tabular-nums; }
    `;
    document.head.appendChild(style);
  }

  const stateEl = wrap.querySelector('.me-state');
  const bodyEl  = wrap.querySelector('.me-body');
  const refreshBtn = wrap.querySelector('.fe-refresh');

  let agg = null;       // MenuSpy.aggregate sonucu
  let competitors = [];

  refreshBtn.onclick = () => load(true);
  /* Inbox değişirse sadece o kartı yeniden çiz */
  window.addEventListener('menu-eng-queue-changed', () => {
    if (bodyEl.hidden) return;
    const inboxCard = bodyEl.querySelector('#me-inbox');
    if (inboxCard) drawInbox(inboxCard);
  });

  let rivalIntel = []; // buildComparison çıktısı (gerçek scraped menü datası)

  async function load(force = false) {
    stateEl.hidden = false;
    bodyEl.hidden = true;
    stateEl.textContent = 'Çevre menü verileri ve gelen brief\'ler hazırlanıyor…';
    refreshBtn.disabled = true;
    try {
      const loc = (typeof OurRestaurant !== 'undefined' && OurRestaurant.get()) || MOCK.restaurantLocation;
      competitors = await CompetitorScan.scan(loc.lat, loc.lng, radius, { ourCuisine: 'pizza;italian;coffee_shop' }).catch(() => []);
      agg = MenuSpy.aggregate(competitors);
      rivalIntel = (typeof MenuSpy.buildComparison === 'function')
        ? MenuSpy.buildComparison(competitors)
        : [];
      render();
      stateEl.hidden = true;
      bodyEl.hidden = false;
    } catch (e) {
      stateEl.classList.add('error');
      stateEl.textContent = `Veri yüklenemedi: ${e.message || e}`;
    } finally {
      refreshBtn.disabled = false;
    }
  }

  /* ── Mock satış / maliyet (stable hash) ── */
  function _hash(s) { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0; return Math.abs(h); }
  function mockSales(item) {
    const baseByCat = { pizza:280, makarna:170, kahve:560, salata:85, tatli:130, icecek:380, sandwic:200, kahvalti:240, aperatif:110, diger:90 };
    const base = baseByCat[item.kategori] || 150;
    const factor = 0.45 + (_hash(item.ad) % 110) / 100; // 0.45-1.55
    return Math.round(base * factor);
  }
  function mockCost(item) {
    const ratio = 0.30 + ((_hash(item.ad) >> 3) % 20) / 100; // 0.30-0.50
    return Math.round(item.fiyat * ratio);
  }
  function classifyProducts(items) {
    /* Medyan satış × medyan marj kombinasyonu — kullanıcıya yalın etiket sun */
    const enriched = items.map(it => {
      const sales = mockSales(it);
      const cost  = mockCost(it);
      const margin = it.fiyat - cost;
      const marginPct = Math.round((margin / it.fiyat) * 100);
      const revenue = sales * margin;
      return { ...it, sales, cost, margin, marginPct, revenue };
    });
    const popMed = median(enriched.map(x => x.sales));
    const marMed = median(enriched.map(x => x.marginPct));
    enriched.forEach(x => {
      const hiPop = x.sales >= popMed;
      const hiMar = x.marginPct >= marMed;
      x.status = hiPop && hiMar ? 'lider'
        : hiPop && !hiMar ? 'saglikli'
        : !hiPop && hiMar ? 'potansiyelli'
        : 'riskli';
    });
    return enriched;
  }
  function median(arr) {
    if (!arr.length) return 0;
    const s = arr.slice().sort((a, b) => a - b);
    const m = Math.floor(s.length / 2);
    return s.length % 2 ? s[m] : (s[m-1] + s[m]) / 2;
  }

  const STATUS_LABEL = { lider:'Lider', saglikli:'Sağlıklı', potansiyelli:'Potansiyel', riskli:'Riskli' };
  const STATUS_DESC  = {
    lider: 'Yüksek satış ve yüksek marj. Menünün lokomotifi — öne çıkar.',
    saglikli: 'Yüksek satış ama düşük marj. Kombo veya marj iyileştirmesiyle büyütülebilir.',
    potansiyelli: 'Düşük satış ama yüksek marj. Tanıtım/Reels testiyle büyüme potansiyeli var.',
    riskli: 'Düşük satış ve düşük marj. Kaldırma değerlendirmesi yapılmalı.',
  };
  const STATUS_ACTION = {
    lider: 'QR menü üst sıraya al, görsel büyüt, "şefin önerisi" rozeti.',
    saglikli: 'Marj iyileştirmesi (kombo / yan ürün satışı / fiyat).',
    potansiyelli: 'Reels brief + 2 hafta öne çıkarma testi.',
    riskli: 'Kaldırma değerlendirmesi — yerine eksik fırsat ürünü test et.',
  };

  let tableSort   = { key: 'revenue', dir: 'desc' };
  let tableFilter = { status: 'all', category: 'all', q: '' };
  let cachedRows  = [];

  /* ── Render ──────────────────────────────────────────────────── */
  function render() {
    const ourMenu = MenuSpy.OUR_MENU;
    cachedRows = classifyProducts(ourMenu);

    const lider        = cachedRows.filter(x => x.status === 'lider');
    const saglikli     = cachedRows.filter(x => x.status === 'saglikli');
    const potansiyelli = cachedRows.filter(x => x.status === 'potansiyelli');
    const riskli       = cachedRows.filter(x => x.status === 'riskli');

    const totalRevenue = cachedRows.reduce((s, x) => s + x.revenue, 0);
    const avgMargin    = Math.round(cachedRows.reduce((s, x) => s + x.marginPct, 0) / cachedRows.length);

    const counts = MenuEngQueue.counts();
    const weakestCat = (() => {
      const rivalCats = agg?.coverage || {};
      const candidates = Object.entries(rivalCats).map(([k, v]) => ({ k, gap: (v.rival || 0) - (v.ours || 0) }));
      candidates.sort((a, b) => b.gap - a.gap);
      return candidates[0];
    })();

    bodyEl.innerHTML = `
      <div class="fe-kpis">
        <div class="fe-kpi">
          <div class="fe-kpi-l">Gelen brief'ler</div>
          <div class="fe-kpi-v ${counts.open > 0 ? 'up' : ''}">${counts.open}</div>
          <div class="fe-kpi-s">${counts.done} tamamlandı · ${counts.total} toplam</div>
        </div>
        <div class="fe-kpi">
          <div class="fe-kpi-l">Lider ürün</div>
          <div class="fe-kpi-v up">${lider.length}</div>
          <div class="fe-kpi-s">${ourMenu.length} ürünün ${Math.round(lider.length/ourMenu.length*100)}%'i</div>
        </div>
        <div class="fe-kpi">
          <div class="fe-kpi-l">Riskli ürün</div>
          <div class="fe-kpi-v ${riskli.length ? 'down' : ''}">${riskli.length}</div>
          <div class="fe-kpi-s">Kaldırma değerlendirmesi</div>
        </div>
        <div class="fe-kpi">
          <div class="fe-kpi-l">Ortalama marj</div>
          <div class="fe-kpi-v">%${avgMargin}</div>
          <div class="fe-kpi-s">90g tahmini ciro ₺${fmt(totalRevenue)}</div>
        </div>
      </div>

      <section class="fe-card">
        <div class="fe-card-h">
          <h4>Gelen Kutusu — Diğer Ajanlardan Brief'ler</h4>
          <span>${counts.open} açık · ${counts.done} tamamlandı</span>
        </div>
        <div id="me-inbox"></div>
      </section>

      <section class="fe-card">
        <div class="fe-card-h">
          <h4>AI Menü Sağlık Skoru</h4>
          <span>5 boyutlu otomatik teşhis — denge, marj, fiyat, liderlik, diferansiyatör</span>
        </div>
        <div id="me-health"></div>
      </section>

      <section class="fe-card">
        <div class="fe-card-h">
          <h4>AI Akıllı Kombo Üretici</h4>
          <span>Mevcut ürünlerinizden otomatik bundle önerileri — sepet ortalamasını yükseltir</span>
        </div>
        <div id="me-combos"></div>
      </section>

      <section class="fe-card">
        <div class="fe-card-h">
          <h4>AI Fiyat Konumlama Haritası</h4>
          <span>Her ürünümüz çevredeki rakiplerin aynı kategori fiyat aralığında nerede?</span>
        </div>
        <div id="me-pricemap"></div>
      </section>

      <section class="fe-card">
        <div class="fe-card-h">
          <h4>Ürün Performans Tablosu</h4>
          <span>Sütun başlığına tıkla → sırala · satıra tıkla → o ürün için brief oluştur</span>
        </div>

        <div class="me-toolbar">
          <input type="search" id="me-q" placeholder="Ürün adı ara…" />
          <select id="me-fcat">
            <option value="all">Tüm kategoriler</option>
            ${Array.from(new Set(ourMenu.map(m => m.kategori))).map(c =>
              `<option value="${c}">${esc(MenuSpy.categoryLabel(c))}</option>`).join('')}
          </select>
          <div class="me-pills">
            ${['all', 'lider', 'saglikli', 'potansiyelli', 'riskli'].map(s => `
              <button class="me-pill ${s}" data-status="${s}">
                ${s === 'all' ? 'Tümü' : STATUS_LABEL[s]}
                <em>${s === 'all' ? cachedRows.length :
                       s === 'lider' ? lider.length :
                       s === 'saglikli' ? saglikli.length :
                       s === 'potansiyelli' ? potansiyelli.length : riskli.length}</em>
              </button>
            `).join('')}
          </div>
        </div>

        <div id="me-table-wrap"></div>
      </section>

      <section class="fe-card">
        <div class="fe-card-h">
          <h4>Kategori Kapsama — Biz vs Çevre</h4>
          <span>Çevredeki rakip menülerinde tespit edilen kategori dağılımı</span>
        </div>
        ${agg && Object.keys(agg.coverage || {}).length ? renderCoverage(agg.coverage) : `<div class="me-ix-empty">Çevre menü zekâsı yok — Menü Casusu ajanında derinleştirme yapılmalı.</div>`}
      </section>

      <section class="fe-card">
        <div class="fe-card-h">
          <h4>Eksik Fırsatlar — Çevrede Var, Bizde Yok</h4>
          <span>${agg?.gaps?.length || 0} ürün · en az 2 rakipte geçiyor</span>
        </div>
        <div id="me-gaps"></div>
      </section>

      <section class="fe-card">
        <div class="fe-card-h">
          <h4>Bizde Var, Çevrede Yok — Diferansiyatör Cephesi</h4>
          <span>${agg?.ourOnly?.length || 0} ürün · pazarlama mesajına dönüşebilir</span>
        </div>
        <div id="me-only"></div>
      </section>

      <section class="fe-card">
        <div class="fe-card-h">
          <h4>Çevredeki Rakip Profilleri</h4>
          <span>${rivalIntel.length} rakipte derin menü zekâsı (Menü Casusu) · ${competitors.length - rivalIntel.length} işletme henüz analiz edilmedi</span>
        </div>
        <div id="me-rivals"></div>
      </section>

      <section class="fe-card">
        <div class="fe-card-h">
          <h4>Rakiplerin İmza Ürün Tehdidi</h4>
          <span>Her rakibin "vitrin" ürünleri · bizde olmayanlar fırsat, olanlar diferansiyatör fırsatı</span>
        </div>
        <div id="me-signatures"></div>
      </section>

      <section class="fe-card">
        <div class="fe-card-h">
          <h4>Aktif Rakip Kampanyaları — Karşı Strateji</h4>
          <span>Çevredeki canlı kampanyalar ve bizim cevap planımız</span>
        </div>
        <div id="me-camps"></div>
      </section>

      <section class="fe-card">
        <div class="fe-card-h">
          <h4>Yenilikçi Pozisyon Fırsatları</h4>
          <span>Çevre verisi sentezinden çıkan, hiçbir rakibin yapmadığı stratejik açılışlar</span>
        </div>
        <div id="me-innovate"></div>
      </section>

      <section class="fe-card">
        <div class="fe-card-h">
          <h4>Birleşik Aksiyon Listesi</h4>
          <span>Performans tablosu, çevre profili ve fırsatların sentezi</span>
        </div>
        <div class="fe-recs" id="me-actions"></div>
      </section>
    `;

    bindToolbar();
    drawTable();
    drawInbox(bodyEl.querySelector('#me-inbox'));
    drawHealthScore(bodyEl.querySelector('#me-health'), { lider, saglikli, potansiyelli, riskli, weakestCat });
    drawCombos(bodyEl.querySelector('#me-combos'));
    drawPriceMap(bodyEl.querySelector('#me-pricemap'));
    drawGaps(bodyEl.querySelector('#me-gaps'));
    drawOnly(bodyEl.querySelector('#me-only'));
    drawRivals(bodyEl.querySelector('#me-rivals'));
    drawSignatures(bodyEl.querySelector('#me-signatures'));
    drawCampaigns(bodyEl.querySelector('#me-camps'));
    drawInnovations(bodyEl.querySelector('#me-innovate'));
    drawActions(bodyEl.querySelector('#me-actions'), { lider, saglikli, potansiyelli, riskli, weakestCat });
  }

  function bindToolbar() {
    const q = bodyEl.querySelector('#me-q');
    const fc = bodyEl.querySelector('#me-fcat');
    q.value  = tableFilter.q;
    fc.value = tableFilter.category;
    q.oninput  = () => { tableFilter.q = q.value.trim().toLowerCase(); drawTable(); };
    fc.onchange = () => { tableFilter.category = fc.value; drawTable(); };
    bodyEl.querySelectorAll('.me-pill').forEach(b => {
      if (b.dataset.status === tableFilter.status) b.classList.add('on');
      b.onclick = () => {
        tableFilter.status = b.dataset.status;
        bodyEl.querySelectorAll('.me-pill').forEach(x => x.classList.toggle('on', x.dataset.status === tableFilter.status));
        drawTable();
      };
    });
  }

  function drawTable() {
    const cont = bodyEl.querySelector('#me-table-wrap');
    if (!cont) return;
    let rows = cachedRows.slice();
    if (tableFilter.status !== 'all') rows = rows.filter(r => r.status === tableFilter.status);
    if (tableFilter.category !== 'all') rows = rows.filter(r => r.kategori === tableFilter.category);
    if (tableFilter.q) rows = rows.filter(r => r.ad.toLowerCase().includes(tableFilter.q));
    rows.sort((a, b) => {
      const k = tableSort.key, d = tableSort.dir === 'asc' ? 1 : -1;
      const av = typeof a[k] === 'string' ? a[k].toLowerCase() : a[k];
      const bv = typeof b[k] === 'string' ? b[k].toLowerCase() : b[k];
      if (av < bv) return -1 * d; if (av > bv) return 1 * d; return 0;
    });

    if (!rows.length) {
      cont.innerHTML = '<div class="me-ix-empty">Filtreyle eşleşen ürün yok.</div>';
      return;
    }

    const cols = [
      { key:'ad',        label:'Ürün' },
      { key:'kategori',  label:'Kategori' },
      { key:'sales',     label:'Satış (90g)', num:true },
      { key:'fiyat',     label:'Fiyat',       num:true, fmt:v => v + '₺' },
      { key:'cost',      label:'Maliyet',     num:true, fmt:v => v + '₺' },
      { key:'marginPct', label:'Marj',        num:true, fmt:v => '%' + v },
      { key:'revenue',   label:'Katkı',       num:true, fmt:v => '₺' + fmt(v) },
      { key:'status',    label:'Durum' },
    ];

    cont.innerHTML = `
      <table class="me-tbl">
        <thead>
          <tr>
            ${cols.map(c => `
              <th class="${c.num ? 'num' : ''} ${tableSort.key === c.key ? 'sorted ' + tableSort.dir : ''}" data-key="${c.key}">
                ${esc(c.label)}<span class="me-sort">${tableSort.key === c.key ? (tableSort.dir === 'asc' ? '↑' : '↓') : ''}</span>
              </th>
            `).join('')}
            <th></th>
          </tr>
        </thead>
        <tbody>
          ${rows.map(r => `
            <tr data-name="${esc(r.ad)}" data-status="${r.status}">
              <td><b>${esc(r.ad)}</b></td>
              <td class="muted">${esc(MenuSpy.categoryLabel(r.kategori))}</td>
              <td class="num">${r.sales}</td>
              <td class="num">${r.fiyat}₺</td>
              <td class="num muted">${r.cost}₺</td>
              <td class="num"><b>%${r.marginPct}</b></td>
              <td class="num"><b>₺${fmt(r.revenue)}</b></td>
              <td><span class="me-badge ${r.status}">${STATUS_LABEL[r.status]}</span></td>
              <td><button class="me-li-act" data-name="${esc(r.ad)}">Brief oluştur</button></td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;

    /* Sort */
    cont.querySelectorAll('th[data-key]').forEach(th => {
      th.onclick = () => {
        const k = th.dataset.key;
        if (tableSort.key === k) tableSort.dir = tableSort.dir === 'asc' ? 'desc' : 'asc';
        else { tableSort.key = k; tableSort.dir = (k === 'ad' || k === 'kategori' || k === 'status') ? 'asc' : 'desc'; }
        drawTable();
      };
    });
    /* Brief oluştur */
    cont.querySelectorAll('.me-li-act').forEach(b => {
      b.onclick = (ev) => {
        ev.stopPropagation();
        const name = b.dataset.name;
        const r = cachedRows.find(x => x.ad === name);
        if (!r) return;
        MenuEngQueue.push({
          source: 'Menu Engineering · Tablo',
          tag: STATUS_LABEL[r.status],
          title: `${name} — ${STATUS_LABEL[r.status].toLowerCase()} sınıfı`,
          desc: `${STATUS_DESC[r.status]} ${STATUS_ACTION[r.status]} · 90g satış: ${r.sales}, marj: %${r.marginPct}, katkı: ₺${fmt(r.revenue)}.`,
          suggestedAction: r.status === 'lider' ? 'highlight'
                         : r.status === 'riskli' ? 'remove'
                         : r.status === 'potansiyelli' ? 'test' : 'reprice',
          payload: { name, status: r.status },
        });
        b.textContent = 'Gönderildi';
        b.classList.add('done');
      };
    });
  }

  function renderCoverage(coverage) {
    const rows = Object.entries(coverage)
      .map(([cat, v]) => ({ cat, ours: v.ours || 0, rival: v.rival || 0 }))
      .filter(x => x.ours + x.rival > 0)
      .sort((a, b) => (b.ours + b.rival) - (a.ours + a.rival));
    const maxOurs = Math.max(1, ...rows.map(r => r.ours));
    const maxRival = Math.max(1, ...rows.map(r => r.rival));
    return `
      <div class="me-cov-head">
        <span>Kategori</span>
        <span>Bizde</span>
        <span>Çevre Toplam</span>
        <span></span>
      </div>
      <div class="me-cov-list">
        ${rows.map(r => `
          <div class="me-cov-row">
            <b>${esc(MenuSpy.categoryLabel(r.cat))}</b>
            <div class="me-cov-bar ours"><div style="width:${(r.ours/maxOurs)*100}%"></div></div>
            <div class="me-cov-bar rivals"><div style="width:${(r.rival/maxRival)*100}%"></div></div>
            <span class="me-cov-cnt">${r.ours} / ${r.rival}</span>
          </div>
        `).join('')}
      </div>
    `;
  }

  function drawInbox(cont) {
    if (!cont) return;
    const items = MenuEngQueue.list();
    if (!items.length) {
      cont.innerHTML = `<div class="me-ix-empty">Henüz brief gelmedi. Forecast Engine, Pricing veya diğer ajanlar "Menu Engineering'e gönder" dediğinde burada belirir.</div>`;
      return;
    }
    cont.innerHTML = `
      <div class="me-inbox">
        ${items.slice(0, 12).map(it => `
          <div class="me-ix ${it.status}">
            <span class="me-ix-tag">${esc(it.tag)}</span>
            <div class="me-ix-bd">
              <div class="me-ix-t">${esc(it.title)}</div>
              <div class="me-ix-d">${esc(it.desc)}</div>
              <div class="me-ix-meta">${esc(it.source)} · ${relativeTime(it.ts)}${it.status !== 'open' ? ' · ' + (it.status === 'done' ? 'tamamlandı' : 'reddedildi') : ''}</div>
            </div>
            <div class="me-ix-act">
              ${it.status === 'open' ? `
                <button class="primary" data-act="done" data-id="${it.id}">Onayla</button>
                <button data-act="dismiss" data-id="${it.id}">Atla</button>
              ` : `
                <button data-act="reopen" data-id="${it.id}">Geri al</button>
                <button data-act="remove" data-id="${it.id}">Sil</button>
              `}
            </div>
          </div>
        `).join('')}
      </div>
    `;
    cont.querySelectorAll('button[data-act]').forEach(b => {
      b.onclick = () => {
        const id = b.dataset.id;
        const act = b.dataset.act;
        if (act === 'done') MenuEngQueue.setStatus(id, 'done');
        else if (act === 'dismiss') MenuEngQueue.setStatus(id, 'dismissed');
        else if (act === 'reopen') MenuEngQueue.setStatus(id, 'open');
        else if (act === 'remove') MenuEngQueue.remove(id);
        drawInbox(cont);
      };
    });
  }

  function drawGaps(cont) {
    const gaps = (agg?.gaps) || [];
    if (!gaps.length) {
      cont.innerHTML = `<div class="me-ix-empty">Çevre menüsü henüz analiz edilmemiş — Menü Casusu ajanı çalıştığında buraya gelir.</div>`;
      return;
    }
    cont.innerHTML = `
      <div class="me-list">
        ${gaps.map(g => `
          <div class="me-li" data-name="${esc(g.name)}">
            <div>
              <b>${esc(g.name)}</b>
              <small>${MenuSpy.categoryLabel(g.category)} · ${g.count} rakipte geçiyor (${esc((g.rivals || []).slice(0, 3).join(', '))}${g.rivals?.length > 3 ? ' +' + (g.rivals.length - 3) : ''})</small>
            </div>
            <button class="me-li-act">Menüye eklemeyi öner</button>
          </div>
        `).join('')}
      </div>
    `;
    cont.querySelectorAll('.me-li-act').forEach(b => {
      b.onclick = () => {
        const row = b.closest('.me-li');
        const name = row.dataset.name;
        const g = gaps.find(x => x.name === name);
        if (!g) return;
        MenuEngQueue.push({
          source: 'Menu Engineering',
          tag: 'Boşluk',
          title: `Menüye ekle: ${g.name}`,
          desc: `Çevrede ${g.count} rakipte geçen ürün, bizde yok. ${MenuSpy.categoryLabel(g.category)} kategorisinde test pilot olarak menüye eklenmesi öneriliyor.`,
          suggestedAction: 'add',
          payload: { name: g.name, category: g.category },
        });
        b.textContent = 'Önerildi';
        b.classList.add('done');
      };
    });
  }

  function drawOnly(cont) {
    const list = (agg?.ourOnly) || [];
    if (!list.length) {
      cont.innerHTML = `<div class="me-ix-empty">Henüz veri yok veya bizim menüdeki tüm ürünler çevrede de bulunuyor.</div>`;
      return;
    }
    cont.innerHTML = `
      <div class="me-list">
        ${list.slice(0, 12).map(m => `
          <div class="me-li" data-name="${esc(m.ad)}">
            <div>
              <b>${esc(m.ad)}</b>
              <small>${MenuSpy.categoryLabel(m.kategori)} · ${m.fiyat}₺ · çevredeki rakiplerde tespit edilmedi</small>
            </div>
            <button class="me-li-act">Diferansiyatör olarak öne çıkar</button>
          </div>
        `).join('')}
      </div>
    `;
    cont.querySelectorAll('.me-li-act').forEach(b => {
      b.onclick = () => {
        const row = b.closest('.me-li');
        const name = row.dataset.name;
        MenuEngQueue.push({
          source: 'Menu Engineering',
          tag: 'Diferansiyatör',
          title: `Öne çıkar: ${name}`,
          desc: `Çevredeki rakiplerde bulunmayan benzersiz ürün. QR menü üst sırada, sosyal medyada "mahallenin tek..." başlığıyla pazarlanabilir.`,
          suggestedAction: 'highlight',
          payload: { name },
        });
        b.textContent = 'Önerildi';
        b.classList.add('done');
      };
    });
  }

  /* ── Çevre Rakip Profilleri (gerçek scraped data) ──────────────── */
  function drawRivals(cont) {
    if (!rivalIntel.length) {
      cont.innerHTML = `<div class="me-ix-empty">Hiçbir rakip için derin menü analizi yapılmamış. Menü Casusu ajanında "Rakipleri araştır" çalıştırın — Gemini + Google Search ile gerçek menü, fiyat, imza ürün, kampanya verisi çekilir.</div>`;
      return;
    }
    /* En tehditkar olanları öne al — imza + kampanya + takipçi sentezi */
    const ranked = rivalIntel.slice().sort((a, b) => {
      const scoreA = (a.imza?.length || 0) * 3 + (a.kampanya || 0) * 2 + (parseInt(a.takipci, 10) || 0) / 1000;
      const scoreB = (b.imza?.length || 0) * 3 + (b.kampanya || 0) * 2 + (parseInt(b.takipci, 10) || 0) / 1000;
      return scoreB - scoreA;
    });
    cont.innerHTML = `
      <div class="me-rivals">
        ${ranked.slice(0, 10).map(r => {
          const fiyatStr = r.fiyatMin && r.fiyatMax ? `₺${r.fiyatMin}–${r.fiyatMax}` : '—';
          const ourMatch = (r.imza || []).filter(i => MenuSpy.OUR_MENU.some(m => MenuSpy.normalizeName(m.ad) === MenuSpy.normalizeName(i)));
          const ourMissing = (r.imza || []).filter(i => !MenuSpy.OUR_MENU.some(m => MenuSpy.normalizeName(m.ad) === MenuSpy.normalizeName(i)));
          return `
            <article class="me-rv">
              <header>
                <div>
                  <h5>${esc(r.name)}</h5>
                  <span class="me-rv-konsept">${esc(r.konsept || '—')} · ${esc(r.hedef || 'genel')}</span>
                </div>
                <div class="me-rv-stats">
                  ${r.takipci && r.takipci !== '—' ? `<span title="Instagram takipçi">📷 ${esc(String(r.takipci))}</span>` : ''}
                  <span title="Kişi başı fiyat">💰 ${fiyatStr}</span>
                  <span title="Aktif kampanya">🎯 ${r.kampanya || 0} kampanya</span>
                </div>
              </header>
              ${r.ozet ? `<p class="me-rv-ozet">${esc(r.ozet)}</p>` : ''}
              ${(r.imza || []).length ? `
                <div class="me-rv-row">
                  <small>İmza ürünler</small>
                  <div class="me-rv-tags">
                    ${r.imza.map(i => {
                      const has = ourMatch.includes(i);
                      return `<span class="me-rv-tag ${has ? 'have' : 'gap'}" title="${has ? 'Bizde de var' : 'Bizde yok'}">${esc(i)}</span>`;
                    }).join('')}
                  </div>
                </div>` : ''}
              ${(r.platformlar || []).length ? `
                <div class="me-rv-row">
                  <small>Platformlar</small>
                  <div class="me-rv-tags">${r.platformlar.map(p => `<span class="me-rv-tag muted">${esc(p)}</span>`).join('')}</div>
                </div>` : ''}
              <footer>
                <button class="me-li-act" data-name="${esc(r.name)}" data-act="counter">Bu rakibe karşı strateji üret</button>
                ${r.igUrl ? `<a class="me-li-act" target="_blank" rel="noopener" href="${esc(r.igUrl)}">Instagram'ı aç</a>` : ''}
              </footer>
            </article>
          `;
        }).join('')}
      </div>
    `;
    cont.querySelectorAll('button[data-act="counter"]').forEach(b => {
      b.onclick = () => {
        const r = ranked.find(x => x.name === b.dataset.name);
        if (!r) return;
        const ourMatch = (r.imza || []).filter(i => MenuSpy.OUR_MENU.some(m => MenuSpy.normalizeName(m.ad) === MenuSpy.normalizeName(i)));
        const ourMissing = (r.imza || []).filter(i => !MenuSpy.OUR_MENU.some(m => MenuSpy.normalizeName(m.ad) === MenuSpy.normalizeName(i)));
        const fiyatStr = r.fiyatMin && r.fiyatMax ? `₺${r.fiyatMin}–${r.fiyatMax}` : '—';
        const lines = [];
        lines.push(`Rakip: ${r.name} (${r.konsept || 'konsept belirsiz'}, ${r.hedef || 'genel kitle'}, ${fiyatStr}/kişi).`);
        if (ourMatch.length) lines.push(`Çakışan imza ürünler (${ourMatch.length}): ${ourMatch.join(', ')} — bu ürünlerde görsel/anlatım/Reels ile öne geçilebilir.`);
        if (ourMissing.length) lines.push(`Bizde olmayan imza ürünler (${ourMissing.length}): ${ourMissing.join(', ')} — kategori boşluğu fırsatı veya alternatif konumlama.`);
        if (r.kampanya) lines.push(`${r.kampanya} aktif kampanya yapıyor — Kampanya Stratejisti'nde counter-offer üretilmeli.`);
        if (r.takipci && r.takipci !== '—') lines.push(`Instagram tabanı: ${r.takipci} takipçi — IG takip rekabetinde Reels stratejisi kritik.`);
        MenuEngQueue.push({
          source: 'Menu Engineering · Rakip Strateji',
          tag: 'Rakip',
          title: `${r.name}'a karşı pozisyon planı`,
          desc: lines.join(' '),
          suggestedAction: 'highlight',
          payload: { rivalName: r.name, ourMatch, ourMissing },
        });
        b.textContent = 'Brief gönderildi';
        b.classList.add('done');
      };
    });
  }

  /* ── İmza ürün tehditleri (rakipte var, biz/bizde yok matrisli) ── */
  function drawSignatures(cont) {
    if (!rivalIntel.length) {
      cont.innerHTML = `<div class="me-ix-empty">Menü Casusu derin analizi gerekli — rakip imza ürünleri Gemini araştırmasıyla çıkarılır.</div>`;
      return;
    }
    const map = new Map(); // norm → { name, count, rivals:[], ourHas }
    rivalIntel.forEach(r => (r.imza || []).forEach(item => {
      const norm = MenuSpy.normalizeName(item);
      const cur = map.get(norm) || { name: item, count: 0, rivals: [], ourHas: false };
      cur.count++;
      cur.rivals.push(r.name);
      cur.ourHas = MenuSpy.OUR_MENU.some(m => MenuSpy.normalizeName(m.ad) === norm);
      map.set(norm, cur);
    }));
    const list = Array.from(map.values()).sort((a, b) => b.count - a.count);
    if (!list.length) {
      cont.innerHTML = `<div class="me-ix-empty">Henüz imza ürün tespit edilmedi.</div>`;
      return;
    }
    cont.innerHTML = `
      <div class="me-list">
        ${list.slice(0, 15).map(it => `
          <div class="me-li" data-name="${esc(it.name)}">
            <div>
              <b>${esc(it.name)}</b>
              <small>${it.count} rakipte imza (${esc(it.rivals.slice(0, 3).join(', '))}${it.rivals.length > 3 ? ' +' + (it.rivals.length - 3) : ''}) · 
                ${it.ourHas ? '<span class="me-pill on" style="padding:1px 7px;font-size:10px">Bizde var</span> · görsel/anlatımla öne geç' :
                              '<span class="me-pill" style="padding:1px 7px;font-size:10px;border-color:var(--fe-down);color:var(--fe-down)">Boşluk</span> · menüye eklenebilir'}
              </small>
            </div>
            <button class="me-li-act" data-act="${it.ourHas ? 'highlight' : 'add'}">
              ${it.ourHas ? 'Öne çıkar briefi' : 'Eklemeyi öner'}
            </button>
          </div>
        `).join('')}
      </div>
    `;
    cont.querySelectorAll('.me-li-act').forEach(b => {
      b.onclick = () => {
        const row = b.closest('.me-li');
        const name = row.dataset.name;
        const it = list.find(x => x.name === name);
        if (!it) return;
        if (it.ourHas) {
          MenuEngQueue.push({
            source: 'Menu Engineering · İmza',
            tag: 'Diferansiyatör',
            title: `${it.name} — rakip imzasına karşı öne geç`,
            desc: `Bu ürün ${it.count} rakipte imza olarak konumlanmış (${it.rivals.slice(0, 3).join(', ')}). Bizde de var ama vitrine alınmamış. QR menü üst sıra + Reels brief + "şefin önerisi" rozetiyle aynı kategoride lider olabiliriz.`,
            suggestedAction: 'highlight',
            payload: { name: it.name, rivals: it.rivals },
          });
        } else {
          MenuEngQueue.push({
            source: 'Menu Engineering · İmza',
            tag: 'Boşluk',
            title: `Menüye ekle: ${it.name}`,
            desc: `${it.count} rakipte imza ürün, bizde yok (${it.rivals.slice(0, 3).join(', ')}${it.rivals.length > 3 ? ' +' + (it.rivals.length - 3) : ''}). Test pilot olarak menüye eklenmesi öneriliyor — kategori talebi rakipler tarafından doğrulanmış durumda.`,
            suggestedAction: 'add',
            payload: { name: it.name, rivals: it.rivals },
          });
        }
        b.textContent = 'Önerildi';
        b.classList.add('done');
      };
    });
  }

  /* ── Aktif rakip kampanyaları + counter-offer ──────────────────── */
  function drawCampaigns(cont) {
    const all = [];
    rivalIntel.forEach(r => {
      const rawCamp = MenuSpy.loadResearch(r.c)?.kampanya || [];
      rawCamp.forEach(k => all.push({
        rival: r.name,
        rivalC: r.c,
        ad: k.ad || k.baslik || 'İsimsiz kampanya',
        detay: k.aciklama || k.detay || '',
        sure: k.sure || k.gunler || '',
        indirim: k.indirim || k.indirim_orani || '',
      }));
    });
    if (!all.length) {
      cont.innerHTML = `<div class="me-ix-empty">Çevrede aktif kampanya tespit edilmedi (henüz Menü Casusu derinleştirilmemiş olabilir).</div>`;
      return;
    }
    cont.innerHTML = `
      <div class="me-list">
        ${all.slice(0, 10).map((k, i) => `
          <div class="me-li" data-i="${i}">
            <div>
              <b>${esc(k.ad)}</b>
              <small>
                <em style="font-style:normal;color:var(--fe-ink);font-weight:600">${esc(k.rival)}</em>
                ${k.indirim ? ` · ${esc(String(k.indirim))}` : ''}
                ${k.sure ? ` · ${esc(String(k.sure))}` : ''}
                ${k.detay ? ` — ${esc(String(k.detay).slice(0, 140))}${String(k.detay).length > 140 ? '…' : ''}` : ''}
              </small>
            </div>
            <button class="me-li-act">Counter-offer üret</button>
          </div>
        `).join('')}
      </div>
    `;
    cont.querySelectorAll('.me-li-act').forEach((b, idx) => {
      b.onclick = () => {
        const k = all[idx];
        MenuEngQueue.push({
          source: 'Menu Engineering · Kampanya',
          tag: 'Karşı Hamle',
          title: `${k.rival}'a karşı counter-offer: ${k.ad}`,
          desc: `Rakip kampanyası: ${k.detay || k.ad}. ${k.indirim ? 'İndirim: ' + k.indirim + '. ' : ''}${k.sure ? 'Süre: ' + k.sure + '. ' : ''}Karşı hamle: aynı kategoride bizim bir lider ürünümüz + yan ürün kombosu (sepet ortalamasını yükseltir, fiyat savaşına girmeden değer sunar). Kampanya Stratejisti ajanı detayları kuracak.`,
          suggestedAction: 'reprice',
          payload: { rivalName: k.rival, rivalCampaign: k.ad },
        });
        b.textContent = 'Brief gönderildi';
        b.classList.add('done');
      };
    });
  }

  /* ── Yenilikçi pozisyon fırsatları (sentez) ────────────────────── */
  function drawInnovations(cont) {
    const insights = [];
    /* 1. En çok rakipte var bizde yok → güçlü boşluk */
    const strongGaps = (agg?.gaps || []).filter(g => g.count >= 3).slice(0, 2);
    strongGaps.forEach(g => {
      insights.push({
        emoji:'🎯',
        title:`${g.name} — ${g.count} rakipte var, sizde yok`,
        desc:`Çevredeki ${g.count} rakip bu ürünü menüsünde tutuyor (${(g.rivals || []).slice(0, 3).join(', ')}${g.rivals?.length > 3 ? ' +' + (g.rivals.length - 3) : ''}). Talep çoktan rakipler tarafından doğrulandı; ${MenuSpy.categoryLabel(g.category)} kategorisinde test pilot başlatın.`,
        cta:'Menüye ekleme briefi',
        push:{ tag:'Boşluk', suggestedAction:'add', payload:{ name:g.name } },
      });
    });
    /* 2. Bizim ourOnly ürünler → diferansiyatör mesajı */
    const champion = (agg?.ourOnly || []).slice(0, 1);
    champion.forEach(m => {
      insights.push({
        emoji:'🏆',
        title:`${m.ad} — mahallenin tek adresi`,
        desc:`${MenuSpy.categoryLabel(m.kategori)} kategorisinde ${m.fiyat}₺ fiyatla, çevredeki ${rivalIntel.length || competitors.length} rakipte tespit edilmedi. "Mahallenin tek..." başlığıyla pazarlanabilir; QR menüde "yalnızca biz" rozeti, IG'de Reels.`,
        cta:'Diferansiyatör briefi',
        push:{ tag:'Diferansiyatör', suggestedAction:'highlight', payload:{ name:m.ad } },
      });
    });
    /* 3. Cross-product inovasyon — mevcut ürünlerden hibrit */
    if ((agg?.gaps || []).length && MenuSpy.OUR_MENU.length) {
      const trufflePizza = MenuSpy.OUR_MENU.find(m => /truffle|trüf/i.test(m.ad));
      const carbonara    = MenuSpy.OUR_MENU.find(m => /carbonara/i.test(m.ad));
      if (trufflePizza && carbonara) {
        insights.push({
          emoji:'✨',
          title:'Truffle Carbonara — kategorilerarası hibrit',
          desc:`Truffle Pizza (${trufflePizza.fiyat}₺) ve Carbonara (${carbonara.fiyat}₺) menüde mevcut. İkisinin karışımı "Truffle Carbonara" olarak konumlanırsa, hiçbir rakipte tespit edilmemiş bir hibrit ürün doğar — Reels'de "şefin yeni icadı" hikâyesi yüksek viralite potansiyeli.`,
          cta:'Yeni ürün briefi gönder',
          push:{ tag:'İnovasyon', suggestedAction:'add', payload:{ name:'Truffle Carbonara' } },
        });
      }
    }
    /* 4. Cold brew / specialty coffee fırsatı */
    const hasColdBrew = MenuSpy.OUR_MENU.some(m => /cold brew|so[ğg]uk demle/i.test(m.ad));
    const rivalHasColdBrew = (rivalIntel || []).some(r => (r.imza || []).some(i => /cold brew|so[ğg]uk demle/i.test(i)));
    if (!hasColdBrew && !rivalHasColdBrew && rivalIntel.length >= 2) {
      insights.push({
        emoji:'❄️',
        title:'Cold Brew — kahve kategorisinde rakipsiz boşluk',
        desc:`Çevredeki ${rivalIntel.length} rakibin hiçbirinde cold brew tespit edilmedi. Filtre kahve makinanız varsa, 12 saat soğuk demleme ile premium ürün (90-110₺) konumlanabilir — yüksek marj + sosyal medya görseli güçlü.`,
        cta:'Cold brew brifing',
        push:{ tag:'İnovasyon', suggestedAction:'add', payload:{ name:'Cold Brew' } },
      });
    }
    /* 5. Fiyat algısı + konumlanma */
    if (agg?.priceFeel) {
      const pf = agg.priceFeel;
      const total = (pf.uygun || 0) + (pf.normal || 0) + (pf.pahali || 0);
      if (total >= 3) {
        const expensiveRatio = pf.pahali / total;
        const cheapRatio = pf.uygun / total;
        if (expensiveRatio > 0.5) {
          insights.push({
            emoji:'💸',
            title:'"Uygun fiyatlı kalite" konumlama boşluğu',
            desc:`Çevredeki rakiplerin ${Math.round(expensiveRatio*100)}%'i "pahalı" algılanıyor. 99₺ öğle menüsü, 149₺ pasta-içecek kombosu gibi değer fiyatlamaları öğle ofis trafiğini bizden yana çevirir.`,
            cta:'Fiyat konumlama briefi',
            push:{ tag:'Fiyat', suggestedAction:'reprice' },
          });
        } else if (cheapRatio > 0.5) {
          insights.push({
            emoji:'⭐',
            title:'"Premium" konumlama boşluğu',
            desc:`Çevredeki rakiplerin ${Math.round(cheapRatio*100)}%'i "uygun fiyat" algılanıyor — premium kalite cephesinde rekabet zayıf. Truffle, imza tatlı, özel kahve menüsüyle yukarı segment fırsatı.`,
            cta:'Premium konumlanma briefi',
            push:{ tag:'Premium', suggestedAction:'highlight' },
          });
        }
      }
    }
    /* 6. Kategori monopolu fırsatı */
    if (agg?.coverage) {
      const empty = Object.entries(agg.coverage)
        .filter(([k, v]) => v.rival === 0 && v.ours > 0 && k !== 'diger');
      if (empty.length) {
        const [cat] = empty[0];
        insights.push({
          emoji:'🎪',
          title:`${MenuSpy.categoryLabel(cat)} kategorisinde tekel pozisyonu`,
          desc:`Bu kategoride çevredeki rakiplerin hiçbirinde ürün yok. Sizde mevcut olan ürünlerle bu kategoriyi "uzmanı biziz" olarak konumlayabilir, kategori adıyla SEO/Maps optimizasyonu yapabilirsiniz.`,
          cta:'Kategori uzmanlığı briefi',
          push:{ tag:'Kategori', suggestedAction:'highlight' },
        });
      }
    }

    if (!insights.length) {
      cont.innerHTML = `<div class="me-ix-empty">Yenilikçi fırsat türetmek için Menü Casusu ajanı en az 3 rakipte derin analiz tamamlanmalı.</div>`;
      return;
    }
    cont.innerHTML = `
      <div class="me-innovate">
        ${insights.map((it, i) => `
          <article class="me-innov" data-i="${i}">
            <div class="me-innov-em">${it.emoji}</div>
            <div class="me-innov-bd">
              <h5>${esc(it.title)}</h5>
              <p>${esc(it.desc)}</p>
              <button class="me-li-act">${esc(it.cta)}</button>
            </div>
          </article>
        `).join('')}
      </div>
    `;
    cont.querySelectorAll('.me-innov .me-li-act').forEach(b => {
      b.onclick = () => {
        const idx = +b.closest('.me-innov').dataset.i;
        const it = insights[idx];
        if (it.push) {
          MenuEngQueue.push({
            source: 'Menu Engineering · İnovasyon',
            tag: it.push.tag,
            title: it.title,
            desc: it.desc,
            suggestedAction: it.push.suggestedAction,
            payload: it.push.payload || null,
          });
        }
        b.textContent = 'Brief gönderildi';
        b.classList.add('done');
      };
    });
  }

  /* ── AI Menü Sağlık Skoru ──────────────────────────────────────── */
  function drawHealthScore(cont, ctx) {
    const total = cachedRows.length || 1;
    /* 5 boyut, her biri 0-100 */
    const dimensions = [];

    // 1. Liderlik — lider oranı %30+ ideal
    const liderRatio = ctx.lider.length / total;
    dimensions.push({
      key: 'Liderlik',
      icon: '🏆',
      score: Math.min(100, Math.round(liderRatio / 0.30 * 100)),
      val: `${ctx.lider.length} / ${total}`,
      hint: liderRatio >= 0.25 ? 'Menünüzün lokomotif kütlesi sağlıklı.' :
            liderRatio >= 0.15 ? 'Liderlik kütlesi orta — birkaç ürünü Reels/öne çıkarmayla yukarı taşıyın.' :
                                  'Lider ürün oranı düşük — marj iyileştirme ve görsel öne çıkarmayla artırın.',
    });

    // 2. Risk denetimi — riskli oranı %15'in altı ideal
    const riskRatio = ctx.riskli.length / total;
    dimensions.push({
      key: 'Risk Denetimi',
      icon: '🛡️',
      score: Math.max(0, Math.round((1 - riskRatio / 0.30) * 100)),
      val: `${ctx.riskli.length} riskli`,
      hint: riskRatio <= 0.15 ? 'Riskli ürün oranı sağlıklı.' :
            riskRatio <= 0.30 ? 'Birkaç ürünü kaldırma değerlendirmesine alın.' :
                                  'Çok sayıda düşük performans ürün — menüyü sadeleştirin.',
    });

    // 3. Marj kalitesi — ortalama marj %50+ ideal
    const avgMargin = Math.round(cachedRows.reduce((s, x) => s + x.marginPct, 0) / total);
    dimensions.push({
      key: 'Marj Kalitesi',
      icon: '💰',
      score: Math.min(100, Math.round(avgMargin / 60 * 100)),
      val: `%${avgMargin} ortalama`,
      hint: avgMargin >= 55 ? 'Marj sağlam, fiyatlama disiplinli.' :
            avgMargin >= 40 ? 'Marj orta — reçete maliyetlerini ve tedarikçi anlaşmalarını gözden geçirin.' :
                              'Marj baskı altında — kombolama ve fiyat ayarlamasıyla yükseltin.',
    });

    // 4. Kategori dengesi — eksik kategori sayısı az ideal
    const uniqueCats = new Set(MenuSpy.OUR_MENU.map(m => m.kategori));
    const rivalCats = Object.keys(agg?.coverage || {}).filter(k => agg.coverage[k].rival > 0);
    const missingCats = rivalCats.filter(c => !uniqueCats.has(c));
    dimensions.push({
      key: 'Kategori Dengesi',
      icon: '⚖️',
      score: Math.max(0, Math.round((1 - missingCats.length / Math.max(rivalCats.length, 1)) * 100)),
      val: `${uniqueCats.size} kategori`,
      hint: missingCats.length === 0 ? 'Tüm rakip kategorilerinde var olma var.' :
            `${missingCats.length} kategoride çevreye göre eksiksiniz: ${missingCats.slice(0, 3).map(c => MenuSpy.categoryLabel(c)).join(', ')}.`,
    });

    // 5. Diferansiyatör Gücü — ourOnly ürün sayısı + rakipte var ama imza olmayanlar
    const differentiators = (agg?.ourOnly || []).length;
    dimensions.push({
      key: 'Diferansiyatör',
      icon: '✨',
      score: Math.min(100, Math.round(differentiators / 5 * 100)),
      val: `${differentiators} benzersiz`,
      hint: differentiators >= 3 ? 'Çevrede olmayan ürünler güçlü konumlama silahı.' :
            differentiators >= 1 ? 'Bir-iki benzersiz ürün var — daha fazla çıkarmaya değer.' :
                                    'Çevreden ayırt edici hiçbir ürün yok — yenilik çalışması gerekli.',
    });

    const overall = Math.round(dimensions.reduce((s, d) => s + d.score, 0) / dimensions.length);
    const grade = overall >= 85 ? 'A' : overall >= 70 ? 'B' : overall >= 55 ? 'C' : overall >= 40 ? 'D' : 'F';
    const gradeClass = overall >= 70 ? 'good' : overall >= 55 ? 'mid' : 'bad';

    cont.innerHTML = `
      <div class="me-health">
        <div class="me-health-score ${gradeClass}">
          <div class="me-health-grade">${grade}</div>
          <div class="me-health-num">${overall}<small>/100</small></div>
          <div class="me-health-label">Genel Sağlık</div>
        </div>
        <div class="me-health-dims">
          ${dimensions.map(d => `
            <div class="me-hd">
              <div class="me-hd-h">
                <span class="me-hd-em">${d.icon}</span>
                <b>${esc(d.key)}</b>
                <span class="me-hd-v">${esc(d.val)}</span>
              </div>
              <div class="me-hd-bar">
                <div class="me-hd-fill ${d.score >= 70 ? 'good' : d.score >= 50 ? 'mid' : 'bad'}" style="width:${d.score}%"></div>
              </div>
              <div class="me-hd-hint">${esc(d.hint)}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  /* ── AI Akıllı Kombo Üretici ──────────────────────────────────── */
  function drawCombos(cont) {
    const items = cachedRows;
    if (items.length < 3) {
      cont.innerHTML = `<div class="me-ix-empty">Kombo üretmek için en az 3 menü ürünü gerekir.</div>`;
      return;
    }

    /* Kategori bazlı kümele */
    const byCat = {};
    items.forEach(it => { (byCat[it.kategori] = byCat[it.kategori] || []).push(it); });
    const pickTop = (cat, n = 1) => (byCat[cat] || []).slice().sort((a, b) => b.revenue - a.revenue).slice(0, n);

    const combos = [];

    /* Kombo 1: Öğle Menüsü — ana + içecek */
    const main = pickTop('pizza', 1)[0] || pickTop('makarna', 1)[0] || items.find(i => i.fiyat >= 150);
    const drink = pickTop('icecek', 1)[0] || pickTop('kahve', 1)[0];
    if (main && drink) {
      const total = main.fiyat + drink.fiyat;
      const discount = Math.round(total * 0.10);
      const price = total - discount;
      const cost = main.cost + drink.cost;
      const newMargin = Math.round((price - cost) / price * 100);
      combos.push({
        emoji: '🌞',
        title: 'Öğle Menüsü Kombosu',
        items: [main, drink],
        normalPrice: total,
        comboPrice: price,
        discount,
        newMargin,
        rationale: `Öğle ofis trafiğine yönelik değer kombosu. Ayrı ayrı ${total}₺ olan ürünler ${price}₺'ye sunularak %10 değer aktarımı yapılır; sepet ortalaması artar, marj %${newMargin} seviyesinde kalır.`,
      });
    }

    /* Kombo 2: Tatlı + Kahve trio */
    const dessert = pickTop('tatli', 1)[0];
    const coffee  = pickTop('kahve', 1)[0];
    if (dessert && coffee) {
      const total = dessert.fiyat + coffee.fiyat;
      const discount = Math.round(total * 0.15);
      const price = total - discount;
      const cost = dessert.cost + coffee.cost;
      const newMargin = Math.round((price - cost) / price * 100);
      combos.push({
        emoji: '☕',
        title: 'Tatlı + Kahve Üçlüsü',
        items: [dessert, coffee],
        normalPrice: total,
        comboPrice: price,
        discount,
        newMargin,
        rationale: `İkindi/akşam yemek sonrası kahve molasını hedefler. ${dessert.ad} ve ${coffee.ad} kombinasyonunda fiyat algısı yumuşatılır; oturma süresi uzar, ek sipariş ihtimali artar.`,
      });
    }

    /* Kombo 3: Aile/Paylaşım — 2 ana + 2 içecek */
    if (pickTop('pizza', 2).length >= 2 || items.filter(i => i.fiyat >= 100).length >= 4) {
      const arr = items.filter(i => i.fiyat >= 100).slice().sort((a, b) => b.revenue - a.revenue);
      const a = arr[0], b = arr[1];
      const c = pickTop('icecek', 1)[0] || pickTop('kahve', 1)[0];
      if (a && b && c) {
        const total = a.fiyat + b.fiyat + c.fiyat * 2;
        const discount = Math.round(total * 0.12);
        const price = total - discount;
        const cost = a.cost + b.cost + c.cost * 2;
        const newMargin = Math.round((price - cost) / price * 100);
        combos.push({
          emoji: '👨‍👩‍👧',
          title: 'Paylaşım / Aile Kombosu',
          items: [a, b, c],
          normalPrice: total,
          comboPrice: price,
          discount,
          newMargin,
          rationale: `2 kişilik aile sipariş kalıbı. ${a.ad} + ${b.ad} + 2×${c.ad}. Akşam pik trafikte sepet ortalamasını ${total}₺ → ${price}₺'ye taşır, kişi başı maliyeti algıda düşürür.`,
          quantity: 2,
        });
      }
    }

    /* Kombo 4: En yüksek marjlı 2 ürün → premium upsell */
    const highMargin = items.slice().sort((a, b) => b.marginPct - a.marginPct).slice(0, 2);
    if (highMargin.length === 2 && highMargin[0].kategori !== highMargin[1].kategori) {
      const [a, b] = highMargin;
      const total = a.fiyat + b.fiyat;
      const discount = Math.round(total * 0.08);
      const price = total - discount;
      const cost = a.cost + b.cost;
      const newMargin = Math.round((price - cost) / price * 100);
      combos.push({
        emoji: '⭐',
        title: 'Premium Marj Kombosu',
        items: [a, b],
        normalPrice: total,
        comboPrice: price,
        discount,
        newMargin,
        rationale: `En yüksek marjlı 2 ürün (%${a.marginPct} + %${b.marginPct}). Az indirimle (sadece %8) sunularak marj sağlam tutulur, müşteriye paket algısı verir. Premium tema briefiyle pazarlanabilir.`,
      });
    }

    if (!combos.length) {
      cont.innerHTML = `<div class="me-ix-empty">Kombo üretmek için kategori çeşitliliği yetersiz.</div>`;
      return;
    }

    cont.innerHTML = `
      <div class="me-combos">
        ${combos.map((c, i) => `
          <article class="me-combo" data-i="${i}">
            <header>
              <div class="me-combo-em">${c.emoji}</div>
              <div>
                <h5>${esc(c.title)}</h5>
                <div class="me-combo-margin">Marj: %${c.newMargin}</div>
              </div>
            </header>
            <div class="me-combo-items">
              ${c.items.map((it, idx) => `
                <div class="me-combo-it">
                  <span class="me-combo-it-name">${esc(it.ad)}${c.quantity && idx === c.items.length - 1 ? ' × ' + c.quantity : ''}</span>
                  <span class="me-combo-it-price">${it.fiyat}₺</span>
                </div>
              `).join('')}
            </div>
            <div class="me-combo-pricing">
              <div><span>Normal toplam</span><b class="me-combo-strike">${c.normalPrice}₺</b></div>
              <div><span>Kombo fiyatı</span><b class="me-combo-final">${c.comboPrice}₺</b></div>
              <div><span>Tasarruf</span><b style="color:#0a8043">${c.discount}₺</b></div>
            </div>
            <p class="me-combo-why">${esc(c.rationale)}</p>
            <button class="me-li-act">Bu komboyu menüye al</button>
          </article>
        `).join('')}
      </div>
    `;

    cont.querySelectorAll('.me-combo .me-li-act').forEach(b => {
      b.onclick = () => {
        const i = +b.closest('.me-combo').dataset.i;
        const c = combos[i];
        MenuEngQueue.push({
          source: 'Menu Engineering · Kombo',
          tag: 'Kombo',
          title: c.title,
          desc: `${c.items.map(x => x.ad).join(' + ')} kombosu — normal ${c.normalPrice}₺, kombo ${c.comboPrice}₺ (₺${c.discount} tasarruf), marj %${c.newMargin}. ${c.rationale}`,
          suggestedAction: 'add',
          payload: { combo: c.title, items: c.items.map(x => x.ad), price: c.comboPrice },
        });
        b.textContent = 'Brief gönderildi';
        b.classList.add('done');
      };
    });
  }

  /* ── AI Fiyat Konumlama Haritası ──────────────────────────────── */
  function drawPriceMap(cont) {
    /* Çevredeki rakip ürünlerin kategori bazlı fiyat aralığı */
    const rivalPrices = {}; // kategori → [fiyatlar]
    rivalIntel.forEach(r => {
      const research = MenuSpy.loadResearch(r.c);
      (research?.menu || []).forEach(it => {
        if (it.fiyat && typeof it.fiyat === 'number') {
          const cat = MenuSpy.categorize(it.ad) || it.kategori || 'diger';
          (rivalPrices[cat] = rivalPrices[cat] || []).push(it.fiyat);
        }
      });
    });

    /* Eğer derin scrape yoksa, agg.priceFeel + ortalama fiyatı kullan */
    const hasRealPrices = Object.values(rivalPrices).some(arr => arr.length >= 2);
    if (!hasRealPrices) {
      cont.innerHTML = `<div class="me-ix-empty">Çevre fiyat verisi yeterli değil — Menü Casusu ajanında "Rakipleri araştır" çalıştırın. Gemini gerçek fiyatları çekecek ve her ürünümüz çevrenin neresinde duruyor görebileceksiniz.</div>`;
      return;
    }

    /* Her bizim ürün için pozisyon hesapla */
    const rows = MenuSpy.OUR_MENU.map(m => {
      const arr = (rivalPrices[m.kategori] || []).slice().sort((a, b) => a - b);
      if (arr.length < 2) return null;
      const min = arr[0];
      const max = arr[arr.length - 1];
      const median = arr[Math.floor(arr.length / 2)];
      const range = max - min || 1;
      const pos = Math.max(0, Math.min(100, Math.round((m.fiyat - min) / range * 100)));
      const verdict = m.fiyat < min ? 'altinda' :
                      m.fiyat > max ? 'ustunde' :
                      m.fiyat > median * 1.10 ? 'ust-orta' :
                      m.fiyat < median * 0.90 ? 'alt-orta' : 'orta';
      return { ...m, min, max, median, pos, verdict, rivalCount: arr.length };
    }).filter(Boolean);

    if (!rows.length) {
      cont.innerHTML = `<div class="me-ix-empty">Ürünlerinizin kategorilerinde rakip fiyat verisi yok.</div>`;
      return;
    }

    const verdictLabel = {
      'altinda':  { l: 'Çevrenin Altında',     c: '#0a8043' },
      'alt-orta': { l: 'Alt-orta segment',     c: '#3d8c5b' },
      'orta':     { l: 'Çevreyle uyumlu',      c: '#7a766c' },
      'ust-orta': { l: 'Üst-orta segment',     c: '#a8761c' },
      'ustunde':  { l: 'Çevrenin Üstünde',     c: '#c4452f' },
    };

    cont.innerHTML = `
      <div class="me-pmap">
        ${rows.slice(0, 16).map(r => {
          const vd = verdictLabel[r.verdict];
          return `
            <div class="me-pm-row" data-name="${esc(r.ad)}">
              <div class="me-pm-info">
                <b>${esc(r.ad)}</b>
                <small>${esc(MenuSpy.categoryLabel(r.kategori))} · ${r.rivalCount} rakip fiyatı baz alındı</small>
              </div>
              <div class="me-pm-scale">
                <div class="me-pm-track">
                  <span class="me-pm-min">${r.min}₺</span>
                  <span class="me-pm-mid" style="left:${(r.median - r.min) / (r.max - r.min || 1) * 100}%">${r.median}₺</span>
                  <span class="me-pm-max">${r.max}₺</span>
                  <div class="me-pm-marker" style="left:${r.pos}%" title="Biz: ${r.fiyat}₺">
                    <i></i>
                    <em>${r.fiyat}₺</em>
                  </div>
                </div>
              </div>
              <div class="me-pm-verdict" style="background:${vd.c}1a; color:${vd.c}">
                ${esc(vd.l)}
              </div>
              <button class="me-li-act" data-act="reprice">Yeniden fiyatla</button>
            </div>
          `;
        }).join('')}
      </div>
    `;

    cont.querySelectorAll('.me-pm-row .me-li-act').forEach(b => {
      b.onclick = () => {
        const row = b.closest('.me-pm-row');
        const name = row.dataset.name;
        const r = rows.find(x => x.ad === name);
        if (!r) return;
        const vd = verdictLabel[r.verdict].l;
        MenuEngQueue.push({
          source: 'Menu Engineering · Fiyat Haritası',
          tag: 'Fiyat',
          title: `${name} — yeniden fiyatla (${vd.toLowerCase()})`,
          desc: `${name} ${r.fiyat}₺. Çevredeki ${r.rivalCount} rakipte aynı kategori fiyat aralığı ${r.min}₺ – ${r.max}₺, medyan ${r.median}₺. Konumlandırma: ${vd}. Pricing Agent ile detaylı analiz + öğle/akşam diferansiyel fiyat senaryosu kurulabilir.`,
          suggestedAction: 'reprice',
          payload: { name, currentPrice: r.fiyat, marketMin: r.min, marketMax: r.max, marketMedian: r.median },
        });
        b.textContent = 'Gönderildi';
        b.classList.add('done');
      };
    });
  }

  function drawActions(cont, ctx) {
    const recs = [];
    if (ctx.lider.length) {
      const top = ctx.lider.slice().sort((a, b) => b.revenue - a.revenue)[0];
      recs.push({
        tag: 'Lider',
        title: `${top.ad} — menünün lokomotifi`,
        desc: `90 günde ${top.sales} satış, %${top.marginPct} marj, ₺${fmt(top.revenue)} katkı. QR menüde üst sıraya al, görseli büyüt, "şefin önerisi" rozeti ekle.`,
        cta: 'Öne çıkarma briefi gönder',
        target: { source: 'Menu Engineering', tag: 'Lider', suggestedAction: 'highlight' },
      });
    }
    if (ctx.riskli.length) {
      const worst = ctx.riskli.slice().sort((a, b) => a.revenue - b.revenue)[0];
      recs.push({
        tag: 'Riskli',
        title: `${worst.ad} — kaldırma değerlendirmesi`,
        desc: `Düşük satış (${worst.sales}/90g) ve düşük marj (%${worst.marginPct}). Yerine eksik fırsat listesinden bir ürünü test pilot olarak değerlendirin.`,
        cta: 'Kaldırma briefi gönder',
        target: { source: 'Menu Engineering', tag: 'Riskli', suggestedAction: 'remove' },
      });
    }
    if (ctx.potansiyelli.length) {
      const best = ctx.potansiyelli.slice().sort((a, b) => b.marginPct - a.marginPct)[0];
      recs.push({
        tag: 'Potansiyel',
        title: `${best.ad} — tanıtım testi`,
        desc: `Yüksek marj (%${best.marginPct}) ama düşük satış (${best.sales}). Reels Studio'da görsel + hook brief'i, 2 hafta öne çıkarma testi yapılabilir.`,
        cta: 'Reels brief gönder',
        target: null,
      });
    }
    if (ctx.saglikli.length) {
      const sb = ctx.saglikli.slice().sort((a, b) => b.sales - a.sales)[0];
      recs.push({
        tag: 'Sağlıklı',
        title: `${sb.ad} — marj iyileştirmesi`,
        desc: `${sb.sales} satış var ama marj sadece %${sb.marginPct}. Kombo (salata + içecek) sepet ortalamasını yukarı çeker; reçete maliyet incelemesi ek %3-5 marj açabilir.`,
        cta: 'Kombo briefi gönder',
        target: { source: 'Menu Engineering', tag: 'Sağlıklı', suggestedAction: 'reprice' },
      });
    }
    if (ctx.weakestCat && ctx.weakestCat.gap >= 3) {
      recs.push({
        tag: 'Kategori',
        title: `${MenuSpy.categoryLabel(ctx.weakestCat.k)} kategorisinde çevreden geride`,
        desc: `Çevredeki rakiplerde bu kategoride ${ctx.weakestCat.gap} ürün fazla. Aşağıdaki "eksik fırsatlar" listesinden bu kategoriden 1-2 ürün test pilot olarak ekleyin.`,
        cta: 'Kategori genişletme briefi gönder',
        target: { source: 'Menu Engineering', tag: 'Kategori', suggestedAction: 'add' },
      });
    }
    /* Çevre fiyat algısı */
    if (agg?.priceFeel) {
      const pf = agg.priceFeel;
      const total = (pf.uygun || 0) + (pf.normal || 0) + (pf.pahali || 0);
      if (total >= 3 && pf.pahali / total > 0.5) {
        recs.push({
          tag: 'Fiyat',
          title: 'Çevredeki rakiplerin yarısı "pahalı" algılanıyor',
          desc: 'Bu boşlukta "uygun fiyatlı kalite" konumlanması güçlü. Pricing Agent ile öğle menüsü değer fiyatlandırması koordine edilmeli.',
          cta: 'Pricing Agent\'a gönder',
          target: null,
        });
      }
    }
    if (!recs.length) {
      cont.innerHTML = '<div class="me-ix-empty">Yeterli veri yok — çevre menü analizi tamamlanınca öneriler burada belirir.</div>';
      return;
    }
    cont.innerHTML = recs.map(r => `
      <article class="fe-rec">
        <span class="fe-rec-tag">${esc(r.tag)}</span>
        <div class="fe-rec-t">${esc(r.title)}</div>
        <div class="fe-rec-d">${esc(r.desc)}</div>
        <button class="fe-rec-cta" type="button">${esc(r.cta)}</button>
      </article>
    `).join('');
    cont.querySelectorAll('.fe-rec-cta').forEach((b, i) => {
      b.onclick = () => {
        const r = recs[i];
        if (r.target) {
          MenuEngQueue.push({
            ...r.target,
            title: r.title,
            desc: r.desc,
          });
        }
        b.textContent = 'Plana eklendi';
        b.classList.add('done');
      };
    });
  }

  function relativeTime(ts) {
    const s = Math.floor((Date.now() - ts) / 1000);
    if (s < 60) return s + ' sn önce';
    if (s < 3600) return Math.floor(s / 60) + ' dk önce';
    if (s < 86400) return Math.floor(s / 3600) + ' sa önce';
    return Math.floor(s / 86400) + ' gün önce';
  }

  load();
  return wrap;
}

/* ─── Widget Dispatcher ─── */
function renderWidget(w, agent) {
  const r = WIDGETS[w.type];
  if (!r) {
    const p = h('div','placeholder');
    p.textContent = `[${w.type}] widget desteklenmiyor`;
    return p;
  }
  return r(w.data, agent);
}

const WIDGETS = {

  /* Genel · İçgörü Kartları */
  cards: (data) => {
    const grid = h('div','insight-grid');
    data.forEach(c => {
      const card = h('div','insight-card');
      card.innerHTML = `
        <div class="ic">${c.icon}</div>
        <div class="bd">
          <div class="ti">${esc(c.title)}</div>
          <div class="ds">${esc(c.desc)}</div>
        </div>
        <button class="cta">${esc(c.cta)} →</button>
      `;
      grid.appendChild(card);
    });
    return grid;
  },

  /* CEO · Tüm ajanlar matrisi */
  agentMatrix: () => {
    const grid = h('div','agent-matrix');
    AGENTS.forEach(a => {
      const g = GROUPS.find(x => x.id === a.group);
      const cell = h('button','am-cell' + (a.state === 'idle' ? ' idle' : ''));
      cell.style.borderLeftColor = g.color;
      cell.innerHTML = `
        <span class="am-num">#${String(a.id).padStart(2,'0')}</span>
        <span class="am-name">${esc(a.name)}</span>
        <span class="am-state ${a.state}"><span class="am-dot"></span></span>
      `;
      cell.onclick = () => navigate('agent', {agentId: a.id});
      grid.appendChild(cell);
    });
    return grid;
  },

  /* Pricing · Fiyat önerileri */
  priceTable: (data) => {
    const t = h('table','t');
    t.innerHTML = `
      <thead><tr><th>Ürün</th><th>Mevcut</th><th>Önerilen</th><th>Maliyet</th><th>Marj</th><th>Gerekçe</th><th>Güven</th></tr></thead>
      <tbody>${data.map(r => `
        <tr>
          <td><b>${esc(r.product)}</b></td>
          <td>${r.current}₺</td>
          <td><b style="color:var(--green)">${r.suggested}₺</b><span style="color:var(--green);font-size:11px;margin-left:4px">+${(((r.suggested-r.current)/r.current)*100).toFixed(0)}%</span></td>
          <td style="color:var(--muted)">${r.cost}₺</td>
          <td><b>${esc(r.margin)}</b></td>
          <td style="font-size:12px;color:var(--muted)">${esc(r.reason)}</td>
          <td><span class="conf-badge">${r.conf}%</span></td>
        </tr>`).join('')}</tbody>
    `;
    return t;
  },

  /* Menu Engineering · Boston matrisi */
  menuMatrix: () => {
    const wrap = h('div','boston-matrix');
    const cats = [
      {pos:'tl',label:'⭐ Yıldız',sub:'Yüksek pop + marj',items:['Künefe','Margherita','İskender','Lahmacun','Pide','Pizza Pep.','Salata 1','Çay','Ayran','Su','Tatlı 3','Köfte'],color:'var(--green-soft)',tc:'var(--green)'},
      {pos:'tr',label:'❓ Bilmece',sub:'Yüksek marj, düşük pop',items:['Sushi Box','Vegan Burger','Tiramisu','Limonata','Kahve özel','Truffle Pasta','Steak Tartare','Salata X'],color:'var(--gold-soft)',tc:'var(--syrup)'},
      {pos:'bl',label:'🐎 Saban At',sub:'Yüksek pop, düşük marj',items:['Cola','Su 0.5','Çorba','Salata 2','Patates','Ekmek','Mantı','Pide-S','Çay','Pilav','Tavuk','Şiş','Bulgur','Acılı','Soğan','Limonata','Ayran-S','Domates'],color:'#e8f4ff',tc:'#2c6db8'},
      {pos:'br',label:'🗑️ Kuyu',sub:'Düşük pop + marj',items:['Tavuk Salata','Soğuk Sandviç','Eski Tatlı','Hindi Wrap'],color:'#fcefcc',tc:'#a8761c'},
    ];
    cats.forEach(c => {
      const q = h('div','bm-q ' + c.pos);
      q.style.background = c.color;
      q.style.color = c.tc;
      q.innerHTML = `<div class="bm-h"><b>${c.label}</b><span>${c.items.length}</span></div><div class="bm-s">${c.sub}</div><div class="bm-i">${c.items.slice(0,8).map(i => `<span>${esc(i)}</span>`).join('')}${c.items.length>8?`<span style="opacity:.6">+${c.items.length-8}</span>`:''}</div>`;
      wrap.appendChild(q);
    });
    return wrap;
  },

  /* Vardiya · Haftalık tablo */
  shiftTable: (data) => {
    const t = h('table','t');
    t.innerHTML = `
      <thead><tr><th>Gün</th><th>Toplam</th><th>Sabah</th><th>Akşam</th><th>Saat</th><th>Maliyet</th><th>Talep</th></tr></thead>
      <tbody>${data.map(r => `
        <tr>
          <td><b>${esc(r.day)}</b></td>
          <td><b>${r.tot}</b> kişi</td>
          <td>${r.m}</td>
          <td>${r.n}</td>
          <td>${r.hours}s</td>
          <td><b>₺${fmt(r.cost)}</b></td>
          <td>${esc(r.demand)}</td>
        </tr>`).join('')}</tbody>
    `;
    return t;
  },

  /* İade / Atık / vs · Genel icon liste */
  list: (data) => {
    const list = h('div','generic-list');
    data.forEach(it => {
      const i = h('div','gl-item');
      i.innerHTML = `
        <div class="gl-ic">${it.icon}</div>
        <div class="gl-bd">
          <div class="gl-ti">${esc(it.title)}</div>
          <div class="gl-meta">${esc(it.count)} · ${esc(it.prod)}</div>
        </div>
        <div class="gl-tr">${esc(it.trend)}</div>
      `;
      list.appendChild(i);
    });
    return list;
  },

  /* Tedarikçi · Pazarlık */
  negotiations: (data) => {
    const t = h('table','t');
    t.innerHTML = `
      <thead><tr><th>Tedarikçi</th><th>Ürün</th><th>Mevcut</th><th>Piyasa</th><th>Hedef</th><th>Durum</th><th>Tasarruf</th></tr></thead>
      <tbody>${data.map(r => `
        <tr>
          <td><b>${esc(r.supplier)}</b></td>
          <td>${esc(r.item)}</td>
          <td style="color:var(--muted)">${esc(r.current)}</td>
          <td>${esc(r.market)}</td>
          <td><b style="color:var(--green)">${esc(r.target)}</b></td>
          <td><span style="font-size:11.5px;font-weight:600;color:var(--syrup)">${esc(r.state)}</span></td>
          <td><b style="color:var(--green)">${esc(r.save)}</b></td>
        </tr>`).join('')}</tbody>
    `;
    return t;
  },

  /* Reçete tablosu */
  recipeTable: (data) => {
    const t = h('table','t');
    t.innerHTML = `
      <thead><tr><th>Reçete</th><th>Değişiklik</th><th>Tasarruf</th><th>Lezzet Korunumu</th><th>Durum</th></tr></thead>
      <tbody>${data.map(r => `
        <tr>
          <td><b>${esc(r.recipe)}</b></td>
          <td style="font-size:12.5px">${esc(r.change)}</td>
          <td><b style="color:var(--green)">${esc(r.save)}</b></td>
          <td>${esc(r.flavor)}</td>
          <td><span class="seg-pill ${r.state==='Uygulandı'?'seg-Sadık':r.state==='Onayda'?'seg-VIP':'seg-Yeni'}">${esc(r.state)}</span></td>
        </tr>`).join('')}</tbody>
    `;
    return t;
  },

  /* Visual / Reels / UGC · GERÇEK Unsplash görselleri */
  gallery: (data) => {
    const grid = h('div','vis-gallery');
    data.forEach(g => {
      const url = unsplashURL(g.name + ' ' + (g.tag||''), 400, 400);
      const isVideo = (g.tag||'').toLowerCase().includes('reels') || (g.tag||'').toLowerCase().includes('video');
      const card = h('div','vis-card');
      card.innerHTML = `
        <div class="vis-img" style="background-image:url('${url}');background-size:cover;background-position:center">
          ${isVideo ? '<div class="vis-play">▶</div>' : ''}
          <div class="vis-badge">AI · Imagen 3</div>
        </div>
        <div class="vis-meta">
          <div class="vis-name">${esc(g.name)}</div>
          <div class="vis-tags"><span class="vis-tag">${esc(g.tag)}</span><span class="vis-use">${esc(g.use)}</span></div>
        </div>
      `;
      grid.appendChild(card);
    });
    return grid;
  },

  /* Yorum Yanıt · Review listesi */
  reviewList: (data) => {
    const list = h('div','review-list');
    data.forEach(r => {
      const it = h('div','review-item');
      it.innerHTML = `
        <div class="rv-head">
          <span class="rv-stars">${'★'.repeat(r.stars)}${'☆'.repeat(5-r.stars)}</span>
          <span class="rv-platform">${esc(r.platform)}</span>
          <span class="rv-user">${esc(r.user)}</span>
          <span class="rv-state seg-pill ${r.state==='gönderildi'?'seg-Sadık':'seg-VIP'}">${esc(r.state)}</span>
        </div>
        <div class="rv-text">"${esc(r.text)}"</div>
        <div class="rv-draft"><b>Yanıt taslağı:</b> ${esc(r.draft)}</div>
      `;
      list.appendChild(it);
    });
    return list;
  },

  /* Sesli sipariş · Çağrı log + transkript */
  voiceLog: (data) => {
    const list = h('div','voice-log');
    data.forEach(c => {
      const card = h('div','voice-card');
      card.innerHTML = `
        <div class="voice-head">
          <div class="voice-meta">
            <span class="voice-time">${esc(c.time)}</span>
            <span class="voice-from">${esc(c.from)}</span>
          </div>
          <div class="voice-meta">
            <span class="voice-dur">⏱️ ${esc(c.dur)}</span>
            <span class="voice-conf">🎯 %${c.conf}</span>
          </div>
        </div>
        <div class="voice-sum">📞 ${esc(c.summary)}</div>
        <div class="voice-script">
          ${c.items.map(i => `<div class="vs-line ${i.who==='AI'?'ai':'mu'}"><b>${esc(i.who)}:</b> ${esc(i.text)}</div>`).join('')}
        </div>
      `;
      list.appendChild(card);
    });
    return list;
  },

  /* WhatsApp log */
  waLog: (data) => {
    const list = h('div','wa-log');
    data.forEach(c => {
      const it = h('div','wa-item');
      it.innerHTML = `
        <div class="wa-avatar">${esc(c.name[0])}</div>
        <div class="wa-body">
          <div class="wa-top"><b>${esc(c.name)}</b><span class="wa-phone">${esc(c.from)}</span><span class="wa-time">${esc(c.time)}</span></div>
          <div class="wa-last">${esc(c.last)}</div>
          <div class="wa-items">🛒 ${esc(c.items)}</div>
        </div>
        <div class="wa-state seg-pill ${c.state==='tamamlandı'?'seg-Sadık':c.state==='onayda'?'seg-VIP':'seg-Yeni'}">${esc(c.state)}</div>
      `;
      list.appendChild(it);
    });
    return list;
  },

  /* DM log */
  dmLog: (data) => {
    const list = h('div'); list.style.cssText = 'display:flex;flex-direction:column;gap:10px';
    data.forEach(d => {
      const it = h('div');
      it.style.cssText = 'padding:10px 12px;background:var(--bg);border-radius:10px;border-left:3px solid var(--green)';
      it.innerHTML = `
        <div style="display:flex;justify-content:space-between;font-size:11.5px;margin-bottom:4px">
          <b>${esc(d.from)} <span style="color:var(--gold);margin-left:4px">${esc(d.channel)}</span></b>
          <span style="color:var(--muted)">${esc(d.time)}</span>
        </div>
        <div style="font-size:12.5px">${esc(d.text)}</div>
        <div style="font-size:10.5px;color:var(--green);margin-top:4px;font-weight:700;text-transform:uppercase;letter-spacing:.5px">✓ ${esc(d.state)}</div>
      `;
      list.appendChild(it);
    });
    return list;
  },

  /* Compliance · Vergi takvimi */
  taxItems: (data) => {
    const t = h('table','t');
    t.innerHTML = `
      <thead><tr><th>Kalem</th><th>Süre</th><th>Tutar/Adet</th><th>Durum</th></tr></thead>
      <tbody>${data.map(r => `
        <tr>
          <td><b>${esc(r.item)}</b></td>
          <td>${esc(r.due)}</td>
          <td>${esc(r.amount)}</td>
          <td><span class="seg-pill ${r.status==='tamamlandı'?'seg-Sadık':r.status==='hazırlanıyor'?'seg-VIP':r.status==='talep edilebilir'?'seg-Yeni':'seg-Risk'}">${esc(r.status)}</span></td>
        </tr>`).join('')}</tbody>
    `;
    return t;
  },

  /* Rakip harita · ESKİ mock (geriye uyumluluk) */
  mapPlaceholder: () => liveMapWidget({ radius: 1500 }),

  /* Rakip harita · CANLI Overpass API */
  liveMap: (data) => liveMapWidget(data || {}),

  /* Yorum Yanıt Botu · CANLI Google Reviews + Gemini yanıt üretici */
  liveReviews: (data) => liveReviewsWidget(data || {}),

  /* Menü Casusu · CANLI rakip menü zekâsı + web araştırma */
  menuSpy: (data) => menuSpyWidget(data || {}),

  /* Kampanya Stratejisti · rakip kampanya datasından öneri */
  campaignStrategy: (data) => campaignStrategyWidget(data || {}),

  /* Reels · rakip IG zekâsı + içerik fikirleri */
  reelsRival: (data) => reelsRivalWidget(data || {}),

  /* Forecast Engine · 14g talep tahmini + hava + bayram + çevre */
  forecastEngine: (data) => forecastEngineWidget(data || {}),

  /* Menu Engineering · rakip menü karşılaştırma + Boston + brief queue */
  menuEngineering: (data) => menuEngineeringWidget(data || {}),

  /* Yorum Madenci · Rakip boyut karşılaştırma */
  competitorSentiment: (data) => {
    const list = h('div','sent-list');
    data.forEach(a => {
      const it = h('div','sent-item');
      it.innerHTML = `
        <div class="row1"><span class="lbl">${esc(a.aspect)}</span><span class="sc">Bizim ${a.ours.toFixed(1)} ★</span></div>
        <div class="track"><div class="fill ${a.ours<3.5?'bad':a.ours<4?'low':''}" style="width:${a.ours/5*100}%"></div></div>
        <div style="margin-top:8px;display:flex;flex-direction:column;gap:5px">
          ${a.comps.map(c => `
            <div style="display:flex;align-items:center;gap:8px;font-size:11.5px">
              <span style="width:110px;color:var(--muted)">${esc(c.n)}</span>
              <div style="flex:1;height:5px;background:var(--bg-2);border-radius:3px;overflow:hidden"><div style="height:100%;width:${c.s/5*100}%;background:${c.s>a.ours?'var(--danger)':'var(--gold)'};border-radius:3px"></div></div>
              <span style="width:32px;text-align:right;font-weight:600">${c.s.toFixed(1)}</span>
            </div>`).join('')}
        </div>
      `;
      list.appendChild(it);
    });
    return list;
  },

  /* Menü Casusu · Fiyat matrisi */
  priceCompare: (data) => {
    const wrap = h('div');
    data.forEach(row => {
      const card = h('div');
      card.style.cssText = 'background:var(--bg);border-radius:10px;padding:14px';
      card.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:12px">
          <b style="font-size:16px">${esc(row.product)}</b>
          <span style="color:var(--green);font-weight:700">Bizim ${row.ours}₺</span>
        </div>
        <table class="t" style="font-size:12.5px">
          <thead><tr><th>Rakip</th><th>Yemeksepeti</th><th>Trendyol</th><th>Getir</th></tr></thead>
          <tbody>${row.rivals.map(r => `
            <tr><td><b>${esc(r.n)}</b></td><td>${typeof r.ys==='number'?r.ys+'₺':r.ys}</td><td>${typeof r.ty==='number'?r.ty+'₺':r.ty}</td><td>${typeof r.getir==='number'?r.getir+'₺':r.getir}</td></tr>
          `).join('')}</tbody>
        </table>
      `;
      wrap.appendChild(card);
    });
    return wrap;
  },

  /* Trend Avcısı · momentum listesi */
  trendListFull: () => {
    const list = h('div'); list.style.cssText = 'display:flex;flex-direction:column;gap:10px';
    MOCK.trends.forEach((t,i) => {
      const it = h('div');
      it.style.cssText = 'display:grid;grid-template-columns:32px 1fr auto;gap:12px;align-items:center;padding:12px;background:var(--bg);border-radius:10px';
      it.innerHTML = `
        <div style="font-size:22px">${i===0?'🔥':i===1?'⚡':i<3?'📈':'•'}</div>
        <div>
          <div style="font-weight:700;font-size:14px">${esc(t.name)}</div>
          <div style="font-size:11.5px;color:var(--muted)">${esc(t.region)} · ${esc(t.src)}</div>
        </div>
        <div style="text-align:right">
          <div style="font-weight:800;color:var(--green);font-size:16px">${t.momentum}</div>
          <div style="height:5px;width:90px;background:var(--bg-2);border-radius:3px;margin-top:3px"><div style="height:100%;width:${t.momentum}%;background:linear-gradient(90deg,var(--gold),var(--green));border-radius:3px"></div></div>
        </div>
      `;
      list.appendChild(it);
    });
    return list;
  },

  /* Sentiment · boyut bar'ları */
  sentimentBars: () => {
    const sl = h('div','sent-list');
    MOCK.sentimentBars.forEach(s => {
      const it = h('div','sent-item');
      const cls = s.score < 3.5 ? 'bad' : s.score < 4 ? 'low' : '';
      it.innerHTML = `
        <div class="row1">
          <span class="lbl">${esc(s.label)}<span class="ct">(${s.count} yorum)</span></span>
          <span class="sc">${s.score.toFixed(1)} ★</span>
        </div>
        <div class="track"><div class="fill ${cls}" style="width:${s.score/5*100}%"></div></div>
      `;
      sl.appendChild(it);
    });
    return sl;
  },

  /* YOLO · Gerçek kamera görseli + canlı bbox overlay */
  cameraGrid: (data) => {
    const grid = h('div','cam-grid');
    // Kamera başına gerçek görsel + farklı detection setleri
    const FEEDS = [
      { img:'1604719312566-8912e9227c6a', boxes:[
        {x:8,y:18,w:32,h:46,lbl:'Domates · 12 kg', conf:97},
        {x:46,y:24,w:28,h:38,lbl:'Salatalık · 6 kg', conf:91},
        {x:12,y:68,w:40,h:24,lbl:'Marul · 14 ad', conf:88},
      ]},
      { img:'1517248135467-4c7edcad34c4', boxes:[
        {x:14,y:14,w:30,h:34,lbl:'Süt · 8 L', conf:95},
        {x:50,y:20,w:26,h:30,lbl:'Yoğurt · 12 kase', conf:93},
        {x:18,y:58,w:48,h:32,lbl:'Peynir · 4 kg', conf:89},
      ]},
      { img:'1543168256-418811576931', boxes:[
        {x:10,y:22,w:35,h:50,lbl:'Et · 18 kg', conf:96},
        {x:52,y:30,w:32,h:42,lbl:'Tavuk · 22 kg', conf:94},
      ]},
      { img:'1556909114-f6e7ad7d3136', boxes:[
        {x:14,y:18,w:28,h:36,lbl:'Un · 25 kg', conf:99},
        {x:48,y:22,w:30,h:34,lbl:'Şeker · 10 kg', conf:98},
        {x:20,y:62,w:50,h:28,lbl:'Yağ · 18 L', conf:92},
      ]},
    ];
    data.forEach((c,idx) => {
      const f = FEEDS[idx % FEEDS.length];
      const url = `https://images.unsplash.com/photo-${f.img}?w=420&h=240&fit=crop&auto=format&q=70`;
      const card = h('div','cam-feed' + (c.state==='aktif'?'':' off'));
      card.innerHTML = `
        <div class="cam-screen" style="background-image:url('${url}')">
          ${c.state==='aktif' ? f.boxes.map(b => `
            <div class="cam-box" style="left:${b.x}%;top:${b.y}%;width:${b.w}%;height:${b.h}%">
              <span class="cam-lbl">${esc(b.lbl)} <em>${b.conf}%</em></span>
            </div>`).join('') : '<div class="cam-off">⏸ OFFLINE</div>'}
          <div class="cam-rec">${c.state==='aktif'?'<span class="cam-dot"></span> CANLI':'KAPALI'}</div>
          <div class="cam-yolo">YOLOv11</div>
        </div>
        <div class="cam-meta">
          <b>📹 ${esc(c.name)}</b>
          <span>${esc(c.items)} · ${esc(c.last)}</span>
        </div>
      `;
      grid.appendChild(card);
    });
    return grid;
  },

  /* Forecast · Haftalık bars */
  forecastBars: () => {
    const bars = h('div','bars');
    const max = Math.max(...MOCK.forecast.map(x => x.v));
    MOCK.forecast.forEach((x,i) => {
      const b = h('div','bar');
      b.style.height = (x.v / max * 100) + '%';
      if (i === 5) b.style.background = 'linear-gradient(180deg,var(--green) 0%,var(--green-2) 100%)';
      b.innerHTML = `<div class="v">${fmt(x.v)}₺</div><div class="lbl">${x.d}</div>`;
      bars.appendChild(b);
    });
    return bars;
  },

  /* Segment donut */
  segmentDonut: () => {
    return donut(MOCK.segments);
  },

  /* Anomali tablosu */
  anomalyTable: () => {
    const t = h('table','t');
    t.innerHTML = `
      <thead><tr><th>Kim/Ne</th><th>Metrik</th><th>Değer</th><th>Beklenen</th><th>Önem</th></tr></thead>
      <tbody>${MOCK.anomalies.map(a => `
        <tr>
          <td><b>${esc(a.who)}</b></td>
          <td>${esc(a.metric)}</td>
          <td><b style="color:var(--danger)">${esc(a.value)}</b></td>
          <td style="color:var(--muted)">${esc(a.expected)}</td>
          <td><span class="seg-pill ${a.severity==='yüksek'?'seg-Risk':a.severity==='orta'?'seg-VIP':'seg-Yeni'}">${esc(a.severity)}</span></td>
        </tr>`).join('')}</tbody>
    `;
    return t;
  },

  /* Content Calendar · post tablosu */
  calendarTable: () => {
    const tbl = h('table','t');
    const platBg = { 'IG':'#e74c3c22','TikTok':'#1a1a1a22','X':'#3a78c222','FB':'#1877f222','Threads':'#11111122' };
    tbl.innerHTML = `
      <thead><tr><th>Tarih</th><th>Saat</th><th>Platform</th><th>Tip</th><th>Konu</th><th>Durum</th></tr></thead>
      <tbody>${MOCK.posts.map(p => `
        <tr>
          <td><b>${esc(p.date)}</b></td>
          <td style="font-family:'SF Mono',monospace">${esc(p.time)}</td>
          <td><span style="background:${platBg[p.platform]||'var(--bg-2)'};padding:3px 9px;border-radius:8px;font-weight:700;font-size:11.5px">${esc(p.platform)}</span></td>
          <td>${esc(p.type)}</td>
          <td>${esc(p.topic)}</td>
          <td><span class="seg-pill ${p.state==='planlı'?'seg-Sadık':p.state==='taslak'?'seg-Yeni':'seg-VIP'}">${esc(p.state)}</span></td>
        </tr>`).join('')}</tbody>
    `;
    return tbl;
  },

};

/* ─────────── CUSTOMERS ─────────── */
function viewCustomers(v) {
  v.appendChild(headBlock(
    'Müşteri <span class="accent">Yönetimi</span>',
    'Segmentlere göre müşterilerini gör; AI tarafından gönderilen mesajları izle.'
  ));

  // Donut + table
  const split = h('div','split-2-1');

  // Segment donut
  const segCard = h('div','card');
  segCard.innerHTML = `<div class="card-head"><h3>Segmentler</h3><span class="more">RFM analizi</span></div>`;
  segCard.appendChild(donut(MOCK.segments));
  split.appendChild(segCard);

  // Mesaj kutusu
  const dmCard = h('div','card');
  dmCard.innerHTML = `<div class="card-head"><h3>DM Yanıtlayıcı</h3><span class="more">son 5 mesaj</span></div>`;
  const dmList = h('div');
  dmList.style.cssText = 'display:flex;flex-direction:column;gap:10px';
  MOCK.dms.forEach(d => {
    const it = h('div');
    it.style.cssText = 'padding:10px 12px;background:var(--bg);border-radius:10px;border-left:3px solid var(--green)';
    it.innerHTML = `
      <div style="display:flex;justify-content:space-between;font-size:11.5px;margin-bottom:4px">
        <b>${esc(d.from)} <span style="color:var(--gold);margin-left:4px">${esc(d.channel)}</span></b>
        <span style="color:var(--muted)">${esc(d.time)}</span>
      </div>
      <div style="font-size:12.5px;color:var(--text)">${esc(d.text)}</div>
      <div style="font-size:10.5px;color:var(--green);margin-top:4px;font-weight:700;text-transform:uppercase;letter-spacing:.5px">✓ ${esc(d.state)}</div>
    `;
    dmList.appendChild(it);
  });
  dmCard.appendChild(dmList);
  split.appendChild(dmCard);

  v.appendChild(split);

  // Customer table
  const card = h('div','card');
  card.style.marginTop = '20px';
  card.innerHTML = `<div class="card-head"><h3>👥 Müşteri Listesi</h3><span class="more">${MOCK.customers.length} kayıt · canlı</span></div>`;
  const tbl = h('table','t');
  tbl.innerHTML = `
    <thead><tr>
      <th>Müşteri</th><th>Segment</th><th>Ziyaret</th><th>Son Geliş</th><th>Favori</th><th>İletişim</th>
    </tr></thead>
    <tbody>
      ${MOCK.customers.map(c => `
        <tr>
          <td><b>${esc(c.name)}</b></td>
          <td><span class="seg-pill seg-${esc(c.seg)}">${esc(c.seg)}</span></td>
          <td>${c.visits}</td>
          <td>${esc(c.last)}</td>
          <td>${esc(c.fav)}</td>
          <td style="font-family:'SF Mono',monospace;font-size:12px;color:var(--muted)">${esc(c.phone)}</td>
        </tr>
      `).join('')}
    </tbody>
  `;
  card.appendChild(tbl);
  v.appendChild(card);
}

/* ─────────── MARKET ─────────── */
function viewMarket(v) {
  v.appendChild(headBlock(
    '<span class="accent">Pazar</span> Zekâsı',
    '2 km yarıçapındaki rakipleri ve sektör trendlerini izleyen ajanların raporu.'
  ));

  // Harita = tam genişlik (canlı scan zaten zengin), trends altta
  const mapCard = h('div','card');
  const _meLoc = (typeof OurRestaurant !== 'undefined' && OurRestaurant.get()) || MOCK.restaurantLocation;
  mapCard.innerHTML = `<div class="card-head"><h3>🗺️ Rakip Analizi <span class="live-tag">🟢 CANLI</span></h3><span class="more">${esc(_meLoc.address || _meLoc.name || '')}</span></div>`;
  mapCard.appendChild(liveMapWidget({ radius: 1500 }));
  v.appendChild(mapCard);

  // Trends
  const trCard = h('div','card');
  trCard.style.marginTop = '20px';
  trCard.innerHTML = `<div class="card-head"><h3>📈 Trendler</h3><span class="more">Trend Avcısı (#22)</span></div>`;
  const trList = h('div');
  trList.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:10px';
  MOCK.trends.forEach((t,i) => {
    const it = h('div');
    it.style.cssText = 'display:grid;grid-template-columns:24px 1fr auto;gap:10px;align-items:center;padding:10px;background:var(--bg);border-radius:10px';
    it.innerHTML = `
      <div style="font-size:18px">${i===0?'🔥':i===1?'⚡':i<3?'📈':'•'}</div>
      <div>
        <div style="font-weight:700;font-size:13px">${esc(t.name)}</div>
        <div style="font-size:11px;color:var(--muted)">${esc(t.region)} · ${esc(t.src)}</div>
      </div>
      <div style="text-align:right">
        <div style="font-weight:800;color:var(--green);font-size:14px">${t.momentum}</div>
        <div style="height:4px;width:60px;background:var(--bg-2);border-radius:2px;margin-top:3px"><div style="height:100%;width:${t.momentum}%;background:linear-gradient(90deg,var(--gold),var(--green));border-radius:2px"></div></div>
      </div>
    `;
    trList.appendChild(it);
  });
  trCard.appendChild(trList);
  v.appendChild(trCard);
  // Not: rakip detay tablosu artık liveMap widget'ı içinde canlı verilerle görünüyor.
}

/* ─────────── SOCIAL ─────────── */
function viewSocial(v) {
  v.appendChild(headBlock(
    'Sosyal <span class="accent">Medya</span>',
    '5 platform içerik takvimi, otomatik yayın kuyruğu, DM yönetimi.'
  ));

  // Metrics row
  const mg = h('div','metric-grid');
  [
    {icon:'📅', label:'Bu hafta yayın', value:'14', delta:'+5 IG', tone:'pos'},
    {icon:'❤️', label:'Etkileşim', value:'8.4K', delta:'+22%', tone:'pos'},
    {icon:'💬', label:'Yanıt bekleyen', value:'4', delta:'1 acil', tone:'warn'},
    {icon:'🎬', label:'Reels üretildi', value:'23', delta:'bu ay', tone:'pos'},
  ].forEach(x => {
    const c = h('div','metric');
    c.innerHTML = `<div class="ic">${x.icon}</div><div class="lbl">${x.label}</div><div class="val">${x.value}</div><div class="delta ${x.tone}">${x.delta}</div>`;
    mg.appendChild(c);
  });
  v.appendChild(mg);

  // Calendar table
  const card = h('div','card');
  card.innerHTML = `<div class="card-head"><h3>📅 İçerik Takvimi</h3><span class="more">önümüzdeki 3 gün · 6 yayın</span></div>`;
  const tbl = h('table','t');
  const platBg = { 'IG':'#e74c3c22','TikTok':'#1a1a1a22','X':'#3a78c222','FB':'#1877f222','Threads':'#11111122' };
  tbl.innerHTML = `
    <thead><tr><th>Tarih</th><th>Saat</th><th>Platform</th><th>Tip</th><th>Konu</th><th>Durum</th></tr></thead>
    <tbody>
      ${MOCK.posts.map(p => `
        <tr>
          <td><b>${esc(p.date)}</b></td>
          <td style="font-family:'SF Mono',monospace">${esc(p.time)}</td>
          <td><span style="background:${platBg[p.platform]||'var(--bg-2)'};padding:3px 9px;border-radius:8px;font-weight:700;font-size:11.5px">${esc(p.platform)}</span></td>
          <td>${esc(p.type)}</td>
          <td>${esc(p.topic)}</td>
          <td><span class="seg-pill ${p.state==='planlı'?'seg-Sadık':p.state==='taslak'?'seg-Yeni':'seg-VIP'}">${esc(p.state)}</span></td>
        </tr>
      `).join('')}
    </tbody>
  `;
  card.appendChild(tbl);
  v.appendChild(card);

  // DM card
  const split = h('div','grid-2');
  split.style.marginTop = '20px';

  const dmCard = h('div','card');
  dmCard.innerHTML = `<div class="card-head"><h3>Çoklu Kanal DM</h3><span class="more">DM Yanıtlayıcı · 7/24</span></div>`;
  const dmList = h('div');
  dmList.style.cssText = 'display:flex;flex-direction:column;gap:10px';
  MOCK.dms.forEach(d => {
    const it = h('div');
    it.style.cssText = 'padding:10px 12px;background:var(--bg);border-radius:10px;border-left:3px solid var(--green)';
    it.innerHTML = `
      <div style="display:flex;justify-content:space-between;font-size:11.5px;margin-bottom:4px">
        <b>${esc(d.from)} <span style="color:var(--gold);margin-left:4px">${esc(d.channel)}</span></b>
        <span style="color:var(--muted)">${esc(d.time)}</span>
      </div>
      <div style="font-size:12.5px">${esc(d.text)}</div>
      <div style="font-size:10.5px;color:var(--green);margin-top:4px;font-weight:700;text-transform:uppercase;letter-spacing:.5px">✓ ${esc(d.state)}</div>
    `;
    dmList.appendChild(it);
  });
  dmCard.appendChild(dmList);
  split.appendChild(dmCard);

  // UGC placeholder card
  const ugc = h('div','card');
  ugc.innerHTML = `<div class="card-head"><h3>📸 UGC & Repost</h3><span class="more">son 3 müşteri içeriği</span></div>`;
  const ugcGrid = h('div');
  ugcGrid.style.cssText = 'display:grid;grid-template-columns:repeat(2,1fr);gap:10px';
  ['@gourmet_ist · "Bu künefe efsane 🔥"', '@foodie_tr · "İskender = mutluluk"', '@istanbulfood · "Atmosfer harika"', '@yemek_gunlugu · "Yine geleceğim ❤️"'].forEach(t => {
    const card = h('div');
    card.style.cssText = 'background:linear-gradient(135deg,#fff8ec,#e8f7ee);border-radius:10px;padding:12px;display:flex;flex-direction:column;gap:6px;min-height:90px;justify-content:space-between';
    card.innerHTML = `
      <div style="font-size:12px;line-height:1.4">${esc(t)}</div>
      <div style="display:flex;justify-content:space-between;align-items:center;font-size:10.5px;color:var(--muted)">
        <span>İzin alındı</span>
        <button style="padding:3px 9px;background:var(--green);color:#fff;border-radius:6px;font-size:10.5px;font-weight:700">Repost</button>
      </div>
    `;
    ugcGrid.appendChild(card);
  });
  ugc.appendChild(ugcGrid);
  split.appendChild(ugc);

  v.appendChild(split);
}

/* ─────────── REPORTS ─────────── */
function viewReports(v) {
  v.appendChild(headBlock(
    'Raporlar & <span class="accent">Analiz</span>',
    'Forecast Engine, Sentiment Miner ve Anomali Dedektörü çıktıları tek ekranda.'
  ));

  // Sales chart
  const sc = h('div','card');
  sc.innerHTML = `<div class="card-head"><h3>Saatlik Satış · Bugün</h3><span class="more">14 saat · canlı veri</span></div>`;
  const bars = h('div','bars');
  const max = Math.max(...MOCK.salesByHour.map(x => x.v));
  MOCK.salesByHour.forEach(x => {
    const b = h('div','bar');
    b.style.height = (x.v / max * 100) + '%';
    b.innerHTML = `<div class="v">${fmt(x.v)}₺</div><div class="lbl">${x.h}</div>`;
    bars.appendChild(b);
  });
  sc.appendChild(bars);
  v.appendChild(sc);

  // Forecast + Sentiment
  const split = h('div','grid-2');
  split.style.marginTop = '20px';

  const fc = h('div','card');
  fc.innerHTML = `<div class="card-head"><h3>📈 7 Günlük Tahmin</h3><span class="more">Forecast Engine · Prophet</span></div>`;
  const fbars = h('div','bars');
  const fmax = Math.max(...MOCK.forecast.map(x => x.v));
  MOCK.forecast.forEach((x,i) => {
    const b = h('div','bar');
    b.style.height = (x.v / fmax * 100) + '%';
    if (i === 5) b.style.background = 'linear-gradient(180deg,var(--green) 0%,var(--green-2) 100%)';
    b.innerHTML = `<div class="v">${fmt(x.v)}₺</div><div class="lbl">${x.d}</div>`;
    fbars.appendChild(b);
  });
  fc.appendChild(fbars);
  split.appendChild(fc);

  // Sentiment
  const sentC = h('div','card');
  sentC.innerHTML = `<div class="card-head"><h3>💭 Yorum Analizi</h3><span class="more">Sentiment Miner · ABSA</span></div>`;
  const sl = h('div','sent-list');
  MOCK.sentimentBars.forEach(s => {
    const it = h('div','sent-item');
    const cls = s.score < 3.5 ? 'bad' : s.score < 4 ? 'low' : '';
    it.innerHTML = `
      <div class="row1">
        <span class="lbl">${esc(s.label)}<span class="ct">(${s.count} yorum)</span></span>
        <span class="sc">${s.score.toFixed(1)} ★</span>
      </div>
      <div class="track"><div class="fill ${cls}" style="width:${s.score/5*100}%"></div></div>
    `;
    sl.appendChild(it);
  });
  sentC.appendChild(sl);
  split.appendChild(sentC);

  v.appendChild(split);

  // Anomalies
  const ac = h('div','card');
  ac.style.marginTop = '20px';
  ac.innerHTML = `<div class="card-head"><h3>🚨 Anomali Dedektörü</h3><span class="more">Isolation Forest · ${MOCK.anomalies.length} bulgu</span></div>`;
  const tbl = h('table','t');
  tbl.innerHTML = `
    <thead><tr><th>Kim/Ne</th><th>Metrik</th><th>Değer</th><th>Beklenen</th><th>Önem</th></tr></thead>
    <tbody>
      ${MOCK.anomalies.map(a => `
        <tr>
          <td><b>${esc(a.who)}</b></td>
          <td>${esc(a.metric)}</td>
          <td><b style="color:var(--danger)">${esc(a.value)}</b></td>
          <td style="color:var(--muted)">${esc(a.expected)}</td>
          <td><span class="seg-pill ${a.severity==='yüksek'?'seg-Risk':a.severity==='orta'?'seg-VIP':'seg-Yeni'}">${esc(a.severity)}</span></td>
        </tr>
      `).join('')}
    </tbody>
  `;
  ac.appendChild(tbl);
  v.appendChild(ac);
}

/* ─── Restoran Konum Seçici Kartı (Settings içinde kullanılır) ─── */
function restaurantLocationCard(opts = {}) {
  const card = h('div', 'card rl-card' + (opts.highlight ? ' rl-highlight' : ''));
  const current = (typeof OurRestaurant !== 'undefined') ? OurRestaurant.get() : null;
  const configured = (typeof OurRestaurant !== 'undefined') && OurRestaurant.isConfigured();

  card.innerHTML = `
    <div class="card-head">
      <h3>📍 Restoran Konumu</h3>
      <span class="more" style="color:${configured ? 'var(--green)' : 'var(--syrup)'}">${configured ? '● seçili' : '● seçilmedi'}</span>
    </div>
    <div class="rl-body">
      <div class="rl-current">
        ${current ? `
          <div class="rl-current-info">
            <div class="rl-current-name">${esc(current.name || 'İsimsiz')}</div>
            <div class="rl-current-addr">${esc(current.address || '')}</div>
            <div class="rl-current-meta">
              ${current.rating ? `<span>★ ${current.rating} · ${current.reviewCount || 0} yorum</span>` : ''}
              <span>${current.lat.toFixed(5)}, ${current.lng.toFixed(5)}</span>
              <span class="rl-saved">aktif</span>
            </div>
          </div>
          <button class="rl-clear" type="button" title="Restoranı değiştir">${icon('refresh', 12)} Değiştir</button>
        ` : `<div class="rl-empty">Henüz restoran seçilmedi.</div>`}
      </div>
      <div class="rl-search">
        <label>Restoranını Google'da ara</label>
        <div class="rl-search-row">
          <input type="text" class="rl-search-input" placeholder="Örn: Sensei Devil's Pizza Çukurambar" autocomplete="off" />
          <button class="rl-search-btn" type="button">${icon('search', 13)} Ara</button>
        </div>
        <div class="rl-results"></div>
        <div class="rl-hint">İpucu: Restoranın tam adını + ilçeyi yazarsan en doğru sonucu alırsın.</div>
      </div>
    </div>
  `;

  const input    = card.querySelector('.rl-search-input');
  const searchBtn= card.querySelector('.rl-search-btn');
  const results  = card.querySelector('.rl-results');
  const clearBtn = card.querySelector('.rl-clear');

  async function doSearch() {
    const q = input.value.trim();
    if (q.length < 2) {
      results.innerHTML = `<div class="rl-msg">En az 2 karakter yaz.</div>`;
      return;
    }
    results.innerHTML = `<div class="rl-msg"><span class="spinner"></span> Google Places'te aranıyor…</div>`;
    try {
      /* Mevcut konum varsa onu locationBias olarak ver */
      const bias = current ? { lat: current.lat, lng: current.lng } : {};
      const list = await OurRestaurant.searchPlaces(q, bias);
      if (!list.length) {
        results.innerHTML = `<div class="rl-msg">Sonuç yok. Adı daha kısa yazmayı dene.</div>`;
        return;
      }
      results.innerHTML = '';
      list.forEach(p => {
        const row = h('button', 'rl-result');
        row.type = 'button';
        row.innerHTML = `
          <div class="rl-result-bd">
            <b>${esc(p.name)}</b>
            <small>${esc(p.address)}</small>
            <div class="rl-result-meta">
              ${p.rating ? `<span>★ ${p.rating}</span>` : ''}
              ${p.reviewCount ? `<span>${p.reviewCount} yorum</span>` : ''}
              ${p.primaryType ? `<span>${esc(p.primaryType.replace(/_/g,' '))}</span>` : ''}
            </div>
          </div>
          <span class="rl-result-pick">${icon('check', 12)} Seç</span>
        `;
        row.onclick = () => savePick(p);
        results.appendChild(row);
      });
    } catch (err) {
      results.innerHTML = `<div class="rl-msg rl-err">${esc(err.message || String(err))}</div>`;
    }
  }

  function savePick(p) {
    try {
      OurRestaurant.set({
        lat: p.lat,
        lng: p.lng,
        name: p.name,
        address: p.address,
        placeId: p.placeId,
        rating: p.rating,
        reviewCount: p.reviewCount,
      });
      /* Settings'i yeniden render et — yeni seçim görünsün */
      renderView();
    } catch (err) {
      alert('Kaydedilemedi: ' + (err.message || err));
    }
  }

  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); doSearch(); } });
  searchBtn.onclick = doSearch;
  if (clearBtn) {
    clearBtn.onclick = () => {
      /* "Değiştir" — varsa kayıtlıyı sil ve aramaya odaklan */
      if (OurRestaurant.isConfigured() && localStorage.getItem(OurRestaurant._LS_KEY)) {
        OurRestaurant.clear();
      }
      input.focus();
      input.select();
    };
  }

  /* Highlight modunda input'a auto-focus + scroll */
  if (opts.highlight) {
    setTimeout(() => {
      card.scrollIntoView({ behavior: 'smooth', block: 'start' });
      input.focus();
    }, 100);
  }

  return card;
}

/* ─────────── SETTINGS ─────────── */
function viewSettings(v) {
  v.appendChild(headBlock(
    '<span class="accent">Ayarlar</span>',
    'Restoran bilgileri, xPOS bağlantısı, marka ve faturalandırma.'
  ));

  /* Restoran Konum Seçici — production-ready Google Places picker */
  const _highlight = state.settingsHighlight === 'location';
  state.settingsHighlight = null;
  v.appendChild(restaurantLocationCard({ highlight: _highlight }));

  const grid = h('div','grid-2');

  // xPOS connection
  const x = h('div','card');
  x.innerHTML = `
    <div class="card-head"><h3>🔌 xPOS Bağlantısı</h3><span class="more" style="color:var(--green)">● bağlı</span></div>
    <div style="background:var(--green-soft);border-radius:10px;padding:14px;margin-bottom:14px;display:flex;justify-content:space-between;align-items:center">
      <div>
        <div style="font-weight:700">xPOS AppData v4</div>
        <div style="font-size:12px;color:var(--muted)">IndexedDB · 248 sipariş · 156 müşteri</div>
      </div>
      <span style="color:var(--green);font-size:18px">●</span>
    </div>
    <div class="form-row"><label>Veri yenileme aralığı</label>
      <select><option>Anlık (EventBus)</option><option>1 dk</option><option>5 dk</option><option>Manuel</option></select>
    </div>
    <div class="form-row"><label>Senkron veri kategorileri</label>
      <div style="display:flex;flex-wrap:wrap;gap:6px">
        ${['Satış','Stok','Vardiya','İade','Z-rapor','eFatura','Cari','Bahşiş'].map(t =>
          `<span class="tech-pill" style="background:var(--green-soft);color:var(--green)">✓ ${t}</span>`).join('')}
      </div>
    </div>
  `;
  grid.appendChild(x);

  v.appendChild(grid);

  // Branding
  const brand = h('div','card');
  brand.style.marginTop = '20px';
  brand.innerHTML = `
    <div class="card-head"><h3>🎨 Marka Tonu</h3><span class="more">AI yanıtlarda kullanılır</span></div>
    <div class="form-row"><label>Marka tonu</label>
      <select><option>Sıcak & Samimi (varsayılan)</option><option>Profesyonel</option><option>Eğlenceli</option><option>Lüks</option></select>
    </div>
    <div class="form-row"><label>Hitap şekli</label>
      <select><option>Hocam</option><option>Siz</option><option>Sen (samimi)</option><option>Beyefendi/Hanımefendi</option></select>
    </div>
    <div class="form-row"><label>Örnek imza</label>
      <textarea rows="2" style="resize:vertical">Yine bekleriz hocam, bir dahaki sefere kahve bizden 🤗 — Sensei ekibi</textarea>
    </div>
  `;
  v.appendChild(brand);

  // Plan
  const plan = h('div','card');
  plan.style.marginTop = '20px';
  plan.innerHTML = `
    <div class="card-head"><h3>💎 Plan & Faturalandırma</h3></div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px">
      ${[
        {n:'Başlangıç', p:'₺499/ay', f:['10 ajan','xPOS bağlantısı','5K AI çağrı/ay'], on:false},
        {n:'Profesyonel', p:'₺1.299/ay', f:['Tüm 37 ajan','Sınırsız xPOS','50K AI çağrı','Reels Studio'], on:true},
        {n:'Kurumsal', p:'Özel', f:['Tüm Profesyonel','Çoklu şube','Özel ajan eğitimi','7/24 destek'], on:false},
      ].map(p => `
        <div style="padding:18px;background:${p.on?'linear-gradient(135deg,var(--green) 0%,var(--green-dark) 100%)':'var(--bg)'};color:${p.on?'#fff':'var(--text)'};border:1px solid ${p.on?'var(--green)':'var(--green-line)'};border-radius:12px;${p.on?'box-shadow:var(--shadow-md)':''}">
          <div style="font-size:11.5px;font-weight:700;letter-spacing:1px;text-transform:uppercase;opacity:.7">${p.n}</div>
          <div style="font-size:24px;font-weight:800;margin:4px 0;color:${p.on?'#fff':'var(--green)'}">${p.p}</div>
          <ul style="list-style:none;padding:0;margin-top:10px;font-size:12.5px;line-height:1.9">
            ${p.f.map(x => `<li>${p.on?'<span style="color:var(--gold)">●</span>':'<span style="color:var(--green)">●</span>'} ${x}</li>`).join('')}
          </ul>
          ${p.on ? '<div style="margin-top:14px;padding:6px 10px;background:var(--gold);color:#fff;border-radius:8px;font-size:11.5px;font-weight:700;text-align:center">AKTİF PLAN</div>' : `<button class="btn-secondary" style="margin-top:14px;width:100%">${p.n==='Kurumsal'?'İletişim':'Yükselt'}</button>`}
        </div>
      `).join('')}
    </div>
  `;
  v.appendChild(plan);
}

/* ─── Common: head block ─── */
function headBlock(title, subtitle) {
  const head = h('div','view-head');
  head.innerHTML = `
    <div>
      <h1>${title}</h1>
      <p>${subtitle}</p>
    </div>
    <div class="view-actions">
      <button class="btn-ghost">Dışa aktar</button>
      <button class="btn-ghost">Yenile</button>
    </div>
  `;
  return head;
}

/* ─── Donut chart ─── */
function donut(items) {
  const total = items.reduce((s,x) => s + x.count, 0);
  const wrap = h('div','donut-wrap');
  const d = h('div','donut');
  let cum = 0;
  const r = 60, cx = 80, cy = 80;
  const svg = `<svg width="160" height="160" viewBox="0 0 160 160">
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--bg-2)" stroke-width="20"/>
    ${items.map(it => {
      const frac = it.count / total;
      const len = 2 * Math.PI * r;
      const dash = frac * len;
      const off = -cum * len;
      cum += frac;
      return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${it.color}" stroke-width="20" stroke-dasharray="${dash} ${len}" stroke-dashoffset="${off}" stroke-linecap="butt"/>`;
    }).join('')}
  </svg>`;
  d.innerHTML = svg + `<div class="center"><div class="b">${total}</div><div class="s">müşteri</div></div>`;
  wrap.appendChild(d);

  const lg = h('div','donut-legend');
  items.forEach(it => {
    const l = h('div','leg');
    l.innerHTML = `<span class="sw" style="background:${it.color}"></span><span class="nm">${esc(it.name)}</span><span class="ct">${it.count}</span>`;
    lg.appendChild(l);
  });
  wrap.appendChild(lg);
  return wrap;
}

/* ─── Boot ─── */
window.addEventListener('DOMContentLoaded', () => {
  // Supabase cache'i arka planda L1'e (localStorage) ayna —
  // UI'yı bloklamaz. Bittiğinde özel olay yayımla, dinleyenler kendini tazeler.
  if (typeof SupabaseSync !== 'undefined') {
    SupabaseSync.bootstrap().then(n => {
      window.dispatchEvent(new CustomEvent('supabase-cache-loaded', { detail: { mirrored: n } }));
    });
  }

  // İlk açılışta URL hash'ini oku ve state'e uygula (yenile sonrası ajan sayfasında kal)
  const r = _hashToRoute(location.hash);
  if (r.route === 'agent') _applyRoute('agent', { agentId: r.agentId });
  else _applyRoute(r.route);

  // Hash hiç yoksa default'u set et
  if (!location.hash) location.hash = _routeToHash(state.route, state.selectedAgent);

  // Search shortcut
  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      document.querySelector('.search input').focus();
    }
    if (e.key === 'Escape') {
      const m = document.querySelector('.modal-bg');
      if (m) m.remove();
    }
  });
});
