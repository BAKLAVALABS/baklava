/* ─────────────────────────────────────────────────────────────────
 * PopularTimes — Google Maps "Popular Times" istemcisi.
 *
 * Sunucudaki /api/popular-times/:placeId endpoint'inden veriyi çeker
 * ve localStorage'da 24 saat cache'ler.
 *
 * Veri yapısı:
 *   {
 *     available: true,
 *     days: {                       // 0=Paz, 1=Pzt, ..., 6=Cmt
 *       0: [null,null,...,23,45,68,...],   // 24 saatlik 0-100 doluluk
 *       ...
 *     },
 *     live: 47 | null,              // şu anda %X dolu (varsa)
 *     placeId, name, scrapedAt
 *   }
 * ───────────────────────────────────────────────────────────────── */

const PopularTimes = (() => {
  const LS_PREFIX = 'baklava.popTimes.v1:';
  const TTL = 1000 * 60 * 60 * 24; // 24 saat

  function _cacheRead(placeId) {
    try {
      const raw = localStorage.getItem(LS_PREFIX + placeId);
      if (!raw) return null;
      const j = JSON.parse(raw);
      if (Date.now() - j.t > TTL) return null;
      return j.d;
    } catch { return null; }
  }
  function _cacheWrite(placeId, data) {
    try { localStorage.setItem(LS_PREFIX + placeId, JSON.stringify({ t: Date.now(), d: data })); } catch {}
  }

  /**
   * Tek bir yer için popüler saatleri çek.
   * @param {string} placeId
   * @param {object} opts { force }
   * @returns {Promise<object|null>}
   */
  async function fetch_(placeId, opts = {}) {
    if (!placeId) return null;
    if (!opts.force) {
      const c = _cacheRead(placeId);
      if (c) return c;
    }
    const qs = opts.force ? '?force=1' : '';
    const res = await fetch(`/api/popular-times/${encodeURIComponent(placeId)}${qs}`);
    if (!res.ok) {
      const txt = await res.text().catch(() => '');
      throw new Error(`Popular Times HTTP ${res.status}${txt ? ': ' + txt.slice(0, 120) : ''}`);
    }
    const data = await res.json();
    if (data.available) _cacheWrite(placeId, data);
    return data;
  }

  /** Birden fazla place için paralel çek; hata olanları null döner. */
  async function fetchMany(places, opts = {}) {
    const out = {};
    await Promise.all(places.map(async p => {
      if (!p.placeId) { out[p.placeId || p.name] = null; return; }
      try {
        out[p.placeId] = await fetch_(p.placeId, opts);
      } catch (e) {
        console.warn('[PopularTimes]', p.name || p.placeId, e.message);
        out[p.placeId] = null;
      }
    }));
    return out;
  }

  /** Belirli bir gün için ortalama doluluk (0-100). */
  function dayAverage(data, dow) {
    if (!data || !data.available || !data.days) return null;
    const arr = data.days[dow];
    if (!arr) return null;
    const vals = arr.filter(x => x != null && x > 0);
    if (!vals.length) return null;
    return Math.round(vals.reduce((s, v) => s + v, 0) / vals.length);
  }

  /** Belirli gün ve saat aralığı için ortalama doluluk. */
  function rangeAverage(data, dow, hStart, hEnd) {
    if (!data || !data.available || !data.days) return null;
    const arr = data.days[dow];
    if (!arr) return null;
    const slice = arr.slice(hStart, hEnd + 1).filter(x => x != null);
    if (!slice.length) return null;
    return Math.round(slice.reduce((s, v) => s + v, 0) / slice.length);
  }

  /** Pik saatleri döner (en yüksek 3 saat). */
  function peakHours(data, dow) {
    if (!data || !data.available || !data.days) return [];
    const arr = data.days[dow];
    if (!arr) return [];
    const ranked = arr.map((v, h) => ({ h, v: v || 0 }))
      .filter(x => x.v > 0)
      .sort((a, b) => b.v - a.v)
      .slice(0, 3);
    return ranked;
  }

  /** Birden çok rakibin günlük ortalama doluluğunu birleştir. */
  function aggregateRivals(rivalsData, dow) {
    const samples = [];
    Object.values(rivalsData || {}).forEach(d => {
      const avg = dayAverage(d, dow);
      if (avg != null) samples.push(avg);
    });
    if (!samples.length) return null;
    return {
      avg: Math.round(samples.reduce((s, v) => s + v, 0) / samples.length),
      min: Math.min(...samples),
      max: Math.max(...samples),
      n: samples.length,
    };
  }

  /** Saat bazlı rakip ortalama eğrisi (24 saat). */
  function aggregateHourly(rivalsData, dow) {
    const arr = new Array(24).fill(null).map(() => []);
    Object.values(rivalsData || {}).forEach(d => {
      if (!d || !d.available || !d.days || !d.days[dow]) return;
      d.days[dow].forEach((v, h) => { if (v != null) arr[h].push(v); });
    });
    return arr.map(samples => samples.length
      ? Math.round(samples.reduce((s, v) => s + v, 0) / samples.length)
      : null);
  }

  /** Sunucudan placeId çöz (Places API key sunucuda). */
  async function resolvePlaceId(name, lat, lng) {
    if (!name || lat == null || lng == null) return null;
    const qs = new URLSearchParams({ name, lat, lng });
    const res = await fetch(`/api/place-id?${qs}`);
    if (!res.ok) return null;
    const j = await res.json();
    return j.placeId || null;
  }

  return {
    fetch: fetch_,
    fetchMany,
    resolvePlaceId,
    dayAverage,
    rangeAverage,
    peakHours,
    aggregateRivals,
    aggregateHourly,
  };
})();
