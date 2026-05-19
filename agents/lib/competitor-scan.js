/* ─────────────────────────────────────────────────────────────────
 * 18 · Rakip Haritalama — GERÇEK İMPLEMENTASYON (Faz 2)
 *
 * Kaynak: OpenStreetMap (Overpass API) — ücretsiz, anahtarsız
 * Opsiyonel: Google Places API key girilirse rating + yorum eklenir
 * ───────────────────────────────────────────────────────────────── */

const CompetitorScan = (() => {

  const OVERPASS_ENDPOINTS = [
    'https://overpass.kumi.systems/api/interpreter',
    'https://overpass-api.de/api/interpreter',
    'https://overpass.openstreetmap.ru/api/interpreter',
  ];

  // Bellek cache (yenilemeye kadar)
  const cache = new Map();
  const cacheKey = (lat,lng,r) => `${lat.toFixed(4)},${lng.toFixed(4)}@${r}`;

  // localStorage kalıcı cache — 6 saat TTL
  const LS_PREFIX = 'baklava.osm.';
  const LS_TTL = 6 * 60 * 60 * 1000;
  function lsGet(key) {
    try {
      const raw = localStorage.getItem(LS_PREFIX + key);
      if (!raw) return null;
      const v = JSON.parse(raw);
      if (!v?.ts || (Date.now() - v.ts) > LS_TTL) { localStorage.removeItem(LS_PREFIX + key); return null; }
      return v.list;
    } catch { return null; }
  }
  function lsSet(key, list) {
    try { localStorage.setItem(LS_PREFIX + key, JSON.stringify({ ts: Date.now(), list })); } catch {}
  }

  /* Haversine — iki nokta arası metre */
  function distM(la1, lo1, la2, lo2) {
    const R = 6371000, toR = d => d * Math.PI / 180;
    const dLat = toR(la2-la1), dLon = toR(lo2-lo1);
    const a = Math.sin(dLat/2)**2 + Math.cos(toR(la1))*Math.cos(toR(la2))*Math.sin(dLon/2)**2;
    return Math.round(2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)));
  }

  /* Kategorileri TR'ye çevir */
  const CUISINE_TR = {
    pizza:'Pizza', burger:'Burger', italian:'İtalyan', turkish:'Türk',
    kebab:'Kebap', steak_house:'Steakhouse', seafood:'Deniz Ürünleri',
    sushi:'Sushi', japanese:'Japon', chinese:'Çin', korean:'Kore',
    thai:'Tayland', indian:'Hint', mexican:'Meksika', breakfast:'Kahvaltı',
    coffee_shop:'Kafe', cafe:'Kafe', dessert:'Tatlı', ice_cream:'Dondurma',
    bakery:'Fırın', sandwich:'Sandviç', vegan:'Vegan', vegetarian:'Vejetaryen',
    chicken:'Tavuk', fish:'Balık', regional:'Yöresel', international:'Dünya',
    asian:'Asya', mediterranean:'Akdeniz', fast_food:'Fast Food',
  };
  const trCuisine = c => {
    if (!c) return '';
    return c.split(';').map(x => CUISINE_TR[x.trim()] || x.trim()).join(' · ');
  };

  const AMENITY_TR = {
    restaurant:'Restoran', cafe:'Kafe', fast_food:'Fast Food',
    bar:'Bar', pub:'Pub', food_court:'Food Court', ice_cream:'Dondurma',
  };

  /* Overpass QL sorgusu */
  function buildQuery(lat, lng, radius) {
    return `
      [out:json][timeout:25];
      (
        nwr["amenity"~"^(restaurant|cafe|fast_food|bar|pub|food_court|ice_cream)$"](around:${radius},${lat},${lng});
      );
      out center tags;
    `.trim();
  }

  async function callOverpass(query) {
    let lastErr;
    for (const ep of OVERPASS_ENDPOINTS) {
      try {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 10000);
        const res = await fetch(ep, {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: 'data=' + encodeURIComponent(query),
          signal: ctrl.signal,
        });
        clearTimeout(timer);
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return await res.json();
      } catch (e) {
        console.warn(`[CompetitorScan] ${ep.split('/')[2]} başarısız:`, e.message);
        lastErr = e;
      }
    }
    throw lastErr || new Error('Tüm Overpass endpoint\'leri başarısız');
  }

  /* OSM elementini normalize et */
  function normalize(el, meLat, meLng) {
    const lat = el.lat || el.center?.lat;
    const lng = el.lon || el.center?.lon;
    if (!lat || !lng) return null;
    const t = el.tags || {};
    const name = t.name || t['name:tr'] || t.brand || null;
    if (!name) return null;
    return {
      id: `${el.type}/${el.id}`,
      name,
      brand: t.brand || null,
      type: AMENITY_TR[t.amenity] || t.amenity,
      amenity: t.amenity,
      cuisine: trCuisine(t.cuisine),
      cuisineRaw: t.cuisine || '',
      lat, lng,
      dist: distM(meLat, meLng, lat, lng),
      phone: t.phone || t['contact:phone'] || null,
      website: t.website || t['contact:website'] || t['contact:facebook'] || null,
      hours: t.opening_hours || null,
      takeaway: t.takeaway === 'yes',
      delivery: t.delivery === 'yes',
      outdoor: t.outdoor_seating === 'yes',
      wifi: t.internet_access === 'wlan' || t.internet_access === 'yes',
      smoking: t.smoking,
      address: [t['addr:street'], t['addr:housenumber']].filter(Boolean).join(' ') || null,
      osmUrl: `https://www.openstreetmap.org/${el.type}/${el.id}`,
      googleSearchUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(name + ' ' + (lat) + ',' + (lng))}`,
    };
  }

  /* Risk/durum sınıflaması (OSM verisinden çıkarılan) */
  function classify(c, ourCuisine) {
    // Aynı kategoride <300m → tehdit
    const sameCuisine = ourCuisine && c.cuisineRaw &&
      c.cuisineRaw.split(';').some(x => ourCuisine.includes(x.trim()));
    if (sameCuisine && c.dist < 300) return 'tehdit';
    if (sameCuisine && c.dist < 700) return 'rakip';
    if (c.dist < 200) return 'rakip';
    if (!sameCuisine && c.amenity === 'cafe') return 'izle';
    return 'izle';
  }

  /* ─── Public API ─── */

  /**
   * Belirtilen merkez etrafında rakip restoranları tarar.
   * @param {number} lat
   * @param {number} lng
   * @param {number} radiusM   Yarıçap (metre)
   * @param {object} opts      { ourCuisine, force }
   * @returns {Promise<Array>} Normalize edilmiş rakip listesi (mesafeye göre sıralı)
   */
  async function scan(lat, lng, radiusM = 1500, opts = {}) {
    const key = cacheKey(lat, lng, radiusM);
    if (!opts.force && cache.has(key)) return cache.get(key);

    // localStorage kalıcı cache kontrol
    if (!opts.force) {
      const cached = lsGet(key);
      if (cached) { cache.set(key, cached); return cached; }
    }

    let list;
    try {
      const data = await callOverpass(buildQuery(lat, lng, radiusM));
      list = (data.elements || [])
        .map(el => normalize(el, lat, lng))
        .filter(Boolean)
        .filter(c => c.dist > 5)
        .map(c => ({ ...c, status: classify(c, opts.ourCuisine || '') }))
        .sort((a, b) => a.dist - b.dist);
    } catch (e) {
      // Overpass başarısız → Supabase'den fallback
      console.warn('[CompetitorScan] Overpass başarısız, Supabase fallback deneniyor…');
      if (typeof SupabaseSync !== 'undefined' && SupabaseSync.listCompetitors) {
        const all = await SupabaseSync.listCompetitors();
        list = all
          .map(c => ({ ...c, dist: distM(lat, lng, c.lat, c.lng) }))
          .filter(c => c.dist > 5 && c.dist <= radiusM)
          .map(c => ({ ...c, status: classify(c, opts.ourCuisine || '') }))
          .sort((a, b) => a.dist - b.dist);
        if (list.length) {
          console.log(`[CompetitorScan] Supabase fallback: ${list.length} rakip yüklendi.`);
        } else {
          throw e;
        }
      } else {
        throw e;
      }
    }

    cache.set(key, list);
    lsSet(key, list);
    return list;
  }

  function clearCache() { cache.clear(); }

  /* Özet istatistikler */
  function summarize(list, ourCuisine = '') {
    const total = list.length;
    const sameCuisine = list.filter(c =>
      ourCuisine && c.cuisineRaw &&
      c.cuisineRaw.split(';').some(x => ourCuisine.includes(x.trim()))
    ).length;
    const within500 = list.filter(c => c.dist <= 500).length;
    const tehdit = list.filter(c => c.status === 'tehdit').length;
    const cafes = list.filter(c => c.amenity === 'cafe').length;
    const restos = list.filter(c => c.amenity === 'restaurant').length;
    const fast = list.filter(c => c.amenity === 'fast_food').length;
    return { total, sameCuisine, within500, tehdit, cafes, restos, fast };
  }

  return { scan, clearCache, summarize, distM };
})();
