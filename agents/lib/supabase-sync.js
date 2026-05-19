/* ─────────────────────────────────────────────────────────────
 * Supabase Sync — competitor_cache tablosu için iki-yönlü senkron
 *
 * Mimari:
 *   • L1 cache: localStorage (sync, hızlı, offline)
 *   • L2 cache: Supabase  (paylaşımlı, kalıcı, ekip)
 *   • Yazma:   önce localStorage, sonra fire-and-forget Supabase upsert
 *   • Okuma:   uygulama açılışında Supabase → localStorage'a ayna,
 *              sonra hep localStorage'dan sync okunur
 *
 * Anon key sadece okuma/yazma yapar (RLS politikası ile sınırlı).
 * ──────────────────────────────────────────────────────────── */

const SupabaseSync = (() => {
  // Supabase bağlantısı: window.BAKLAVA_CONFIG.SUPABASE_URL / SUPABASE_ANON_KEY
  // (config.local.js — .gitignore'da). Yoksa sync devre dışı kalır.
  const CFG = (typeof window !== 'undefined' && window.BAKLAVA_CONFIG) || {};
  const URL = (CFG.SUPABASE_URL || '') + '/rest/v1';
  const ANON_KEY = CFG.SUPABASE_ANON_KEY || '';
  const TABLE = 'competitor_cache';

  const headers = () => ({
    'apikey': ANON_KEY,
    'Authorization': `Bearer ${ANON_KEY}`,
    'Content-Type': 'application/json',
  });

  // localStorage key prefix — app.js ile aynı olmalı
  const LS_PREFIX = 'baklava.gcache.';
  const lsKey = (osmId) => LS_PREFIX + osmId;

  let bootstrapPromise = null;
  let online = true;

  /* ── Açılışta: Supabase'den tüm cache'i çek ve localStorage'a yansıt ── */
  async function bootstrap() {
    if (bootstrapPromise) return bootstrapPromise;
    bootstrapPromise = (async () => {
      try {
        // 30 gün eski cache'leri al
        const since = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
        const params = new URLSearchParams({
          select: 'osm_id,data,updated_at',
          updated_at: `gte.${since}`,
          order: 'updated_at.desc',
          limit: '5000',
        });
        const r = await fetch(`${URL}/${TABLE}?${params}`, { headers: headers() });
        if (!r.ok) throw new Error('HTTP ' + r.status);
        const rows = await r.json();
        let mirrored = 0;
        for (const row of rows) {
          // localStorage'da daha yeni varsa onu koru
          const key = lsKey(row.osm_id);
          const existing = localStorage.getItem(key);
          if (existing) {
            try {
              const ex = JSON.parse(existing);
              const exTs = ex.savedAt || 0;
              const supaTs = new Date(row.updated_at).getTime();
              if (exTs > supaTs) continue;
            } catch (_) { /* parse fail, üzerine yaz */ }
          }
          const payload = { ...row.data, savedAt: new Date(row.updated_at).getTime() };
          localStorage.setItem(key, JSON.stringify(payload));
          mirrored++;
        }
        console.log(`[SupabaseSync] ${mirrored} cache satırı Supabase'den yüklendi.`);
        online = true;

        // One-time: localStorage'daki menuspy verilerini gcache'e taşı (Supabase'e senkron)
        try {
          const MENUSPY_PREFIX = 'baklava.menuspy.';
          const GC_PREFIX = 'baklava.gcache.';
          for (let i = 0; i < localStorage.length; i++) {
            const k = localStorage.key(i);
            if (!k || !k.startsWith(MENUSPY_PREFIX)) continue;
            const osmId = k.slice(MENUSPY_PREFIX.length);
            const gcKey = GC_PREFIX + osmId;
            const gcRaw = localStorage.getItem(gcKey);
            if (!gcRaw) continue;
            const gc = JSON.parse(gcRaw);
            if (gc.menuspy) continue; // zaten var
            const msp = JSON.parse(localStorage.getItem(k));
            if (!msp?.ts) continue;
            gc.menuspy = msp;
            localStorage.setItem(gcKey, JSON.stringify(gc));
            upsert({ osmId, name: gc.place?.name || osmId }, gc);
          }
        } catch (e) { console.warn('[SupabaseSync] menuspy migration:', e.message); }

        return mirrored;
      } catch (e) {
        console.warn('[SupabaseSync] Bootstrap başarısız:', e.message, '→ localStorage offline modda devam ediyor.');
        online = false;
        return 0;
      }
    })();
    return bootstrapPromise;
  }

  /* ── Fire-and-forget upsert (cdCacheSave bunu çağırır) ── */
  function upsert(competitor, data) {
    if (!online) return; // bootstrap başarısızsa Supabase'i yorma
    const row = {
      osm_id: String(competitor.osmId || competitor.id || competitor.name),
      name: competitor.name || '',
      lat: competitor.lat ?? null,
      lng: competitor.lng ?? null,
      data,
    };
    // fire-and-forget — UI bloklamayacak
    fetch(`${URL}/${TABLE}?on_conflict=osm_id`, {
      method: 'POST',
      headers: {
        ...headers(),
        'Prefer': 'resolution=merge-duplicates,return=minimal',
      },
      body: JSON.stringify(row),
    }).catch(err => {
      console.warn('[SupabaseSync] upsert hata:', err.message);
    });
  }

  /* ── Hydrate: Scan'den dönen rakip listesi için tek batch query
   *           Supabase'de olanları localStorage'a yansıt.
   *  Bu sayede A şirketi bir rakibi analiz etmişse, B şirketi
   *  aynı bölgeyi tarayınca o rakip için API çağrısı atılmaz. ── */
  async function hydrate(competitors) {
    if (!online || !competitors || !competitors.length) return 0;
    const ids = [...new Set(
      competitors.map(c => String(c.osmId || c.id || c.name)).filter(Boolean)
    )];
    if (!ids.length) return 0;
    try {
      // PostgREST `in.()` — string değerleri çift tırnak içine alıyoruz
      const inList = ids.map(id => `"${id.replace(/"/g, '\\"')}"`).join(',');
      const params = new URLSearchParams({
        select: 'osm_id,data,updated_at',
        osm_id: `in.(${inList})`,
      });
      const r = await fetch(`${URL}/${TABLE}?${params}`, { headers: headers() });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const rows = await r.json();
      let n = 0;
      const TTL = 21 * 24 * 60 * 60 * 1000;
      const now = Date.now();
      for (const row of rows) {
        const key = lsKey(row.osm_id);
        const supaTs = new Date(row.updated_at).getTime();
        // 21 günden eski Supabase satırı: kullanma (TTL ile uyumlu)
        if (now - supaTs > TTL) continue;
        const existing = localStorage.getItem(key);
        if (existing) {
          try {
            const ex = JSON.parse(existing);
            // localStorage daha yeniyse koru
            if ((ex.ts || 0) >= supaTs) continue;
          } catch (_) { /* parse fail → üzerine yaz */ }
        }
        // cdCacheLoad ts üzerinden TTL kontrolü yapıyor — bunu Supabase tarihiyle hizala
        const payload = { ...row.data, ts: supaTs };
        localStorage.setItem(key, JSON.stringify(payload));
        n++;
      }
      if (n > 0) console.log(`[SupabaseSync] hydrate: ${n} rakip cache'i paylaşılan veriden alındı (toplam sorgu: ${ids.length}).`);
      return n;
    } catch (e) {
      console.warn('[SupabaseSync] hydrate hata:', e.message);
      return 0;
    }
  }

  /* ── Tüm rakipleri listele (Overpass fallback için) ── */
  async function listCompetitors() {
    try {
      const params = new URLSearchParams({
        select: 'osm_id,name,lat,lng,data',
        order: 'updated_at.desc',
        limit: '5000',
      });
      const r = await fetch(`${URL}/${TABLE}?${params}`, { headers: headers() });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const rows = await r.json();
      return rows.filter(x => x.lat && x.lng).map(x => ({
        id: x.osm_id,
        name: x.name,
        lat: x.lat,
        lng: x.lng,
        amenity: x.data?.place?.types?.[0] || 'restaurant',
        type: 'Restoran',
        cuisine: '',
        cuisineRaw: '',
        phone: x.data?.place?.phone || null,
        website: null,
        hours: null,
        address: x.data?.place?.address || null,
        osmUrl: `https://www.openstreetmap.org/${x.osm_id}`,
        googleSearchUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(x.name + ' ' + x.lat + ',' + x.lng)}`,
      }));
    } catch (e) {
      console.warn('[SupabaseSync] listCompetitors hata:', e.message);
      return [];
    }
  }

  /* ── (Opsiyonel) Manuel tek satır okuma ── */
  async function fetchOne(osmId) {
    try {
      const r = await fetch(`${URL}/${TABLE}?osm_id=eq.${encodeURIComponent(osmId)}&select=data`, { headers: headers() });
      if (!r.ok) return null;
      const rows = await r.json();
      return rows[0]?.data || null;
    } catch (_) { return null; }
  }

  /* ── İstatistik (kaç satır var?) ── */
  async function count() {
    try {
      const r = await fetch(`${URL}/${TABLE}?select=osm_id`, {
        headers: { ...headers(), 'Prefer': 'count=exact', 'Range-Unit': 'items', 'Range': '0-0' },
      });
      const range = r.headers.get('content-range') || '';
      const m = range.match(/\/(\d+)$/);
      return m ? parseInt(m[1], 10) : 0;
    } catch (_) { return 0; }
  }

  return { bootstrap, hydrate, upsert, fetchOne, count, listCompetitors, get isOnline() { return online; } };
})();
