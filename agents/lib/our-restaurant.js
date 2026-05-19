/* ─────────────────────────────────────────────────────────────────
 * OurRestaurant — Kullanıcının kendi restoranı için tek doğruluk kaynağı.
 *
 * Yaşam döngüsü:
 *   1. Kullanıcı Ayarlar sayfasından Google Places'tan restoranını seçer.
 *   2. Seçim localStorage'a kaydedilir (lat, lng, name, address, placeId).
 *   3. Diğer ajanlar (örn. Yorum Yanıt Botu) bu konumu okuyup Google Place
 *      details (yorumlar) çekebilir.
 *
 * Hiç ayarlanmadıysa fallback olarak data.js içindeki MOCK.restaurantLocation
 * kullanılır (geriye uyumluluk).
 * ───────────────────────────────────────────────────────────────── */

const OurRestaurant = (() => {
  const LS_KEY = 'baklava.ourRestaurant';

  /* ── localStorage IO ── */
  function _read() {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (!raw) return null;
      const obj = JSON.parse(raw);
      if (!obj || typeof obj.lat !== 'number' || typeof obj.lng !== 'number') return null;
      return obj;
    } catch { return null; }
  }
  function _write(obj) {
    if (!obj) { localStorage.removeItem(LS_KEY); return; }
    localStorage.setItem(LS_KEY, JSON.stringify(obj));
  }

  /* ── Public API ── */

  /** Restoran kaynağı hazır mı? (localStorage VEYA data.js fallback). */
  function isConfigured() {
    if (_read()) return true;
    return !!(typeof MOCK !== 'undefined' && MOCK.restaurantLocation && MOCK.restaurantLocation.lat);
  }

  /** Aktif restoran objesini döner. Yoksa data.js içindeki gerçek konumu kullanır. */
  function get() {
    const stored = _read();
    if (stored) return stored;
    if (typeof MOCK !== 'undefined' && MOCK.restaurantLocation) {
      /* data.js içindeki konum gerçek (Sensei Devil's Pizza) — mock işareti koyma */
      return { ...MOCK.restaurantLocation };
    }
    return null;
  }

  /**
   * Yeni restoran kaydet.
   * @param {object} r { lat, lng, name, address?, placeId?, phone?, website? }
   */
  function set(r) {
    if (!r || typeof r.lat !== 'number' || typeof r.lng !== 'number') {
      throw new Error('Geçersiz konum.');
    }
    const clean = {
      lat: r.lat,
      lng: r.lng,
      name: r.name || '',
      address: r.address || '',
      placeId: r.placeId || '',
      phone: r.phone || '',
      website: r.website || '',
      rating: typeof r.rating === 'number' ? r.rating : 0,
      reviewCount: typeof r.reviewCount === 'number' ? r.reviewCount : 0,
      cuisine: r.cuisine || '',
      savedAt: Date.now(),
    };
    _write(clean);
    /* Diğer view'lar dinleyebilsin */
    window.dispatchEvent(new CustomEvent('our-restaurant-changed', { detail: clean }));
    return clean;
  }

  function clear() {
    _write(null);
    window.dispatchEvent(new CustomEvent('our-restaurant-changed', { detail: null }));
  }

  /**
   * Google Places'tan ad araması yap (locationBias yoksa açık arama).
   * Settings sayfasındaki autocomplete için.
   */
  async function searchPlaces(query, opts = {}) {
    if (!query || query.trim().length < 2) return [];
    if (typeof GoogleServices === 'undefined' || !GoogleServices.keys?.places) {
      throw new Error('Google Places API anahtarı yapılandırılmamış.');
    }
    const url = 'https://places.googleapis.com/v1/places:searchText';
    const body = {
      textQuery: query.trim(),
      maxResultCount: 8,
      languageCode: 'tr',
      regionCode: 'TR',
    };
    /* Lokasyon ipucu varsa ona doğru çek (kullanıcının yakını) */
    if (opts.lat && opts.lng) {
      body.locationBias = {
        circle: { center: { latitude: opts.lat, longitude: opts.lng }, radius: 50000.0 },
      };
    }
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': GoogleServices.keys.places,
        'X-Goog-FieldMask': 'places.id,places.displayName,places.formattedAddress,places.location,places.rating,places.userRatingCount,places.primaryType,places.types',
      },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      const txt = await res.text().catch(() => '');
      throw new Error('Places HTTP ' + res.status + (txt ? ': ' + txt.slice(0, 200) : ''));
    }
    const j = await res.json();
    return (j.places || []).map(p => ({
      placeId: p.id,
      name: p.displayName?.text || '',
      address: p.formattedAddress || '',
      lat: p.location?.latitude,
      lng: p.location?.longitude,
      rating: p.rating || 0,
      reviewCount: p.userRatingCount || 0,
      primaryType: p.primaryType || '',
      types: p.types || [],
    })).filter(p => p.lat && p.lng);
  }

  /** Legacy Places API ile "en yeni" sıralı yorumları çek.
   *  Google'ın legacy endpoint'i CORS desteklemediği için public CORS
   *  proxy üzerinden çağırıyoruz. Yeni API'nin 5 alâkalı yorumu + legacy'nin
   *  5 en yeni yorumu birleşince pratik olarak 6-10 farklı yorum elde ederiz.
   */
  const LEGACY_BASE = 'https://maps.googleapis.com/maps/api/place/details/json';
  /* Public CORS proxy zincir (sırayla denenir, biri başarılı olunca durur) */
  const CORS_PROXIES = [
    (u) => 'https://corsproxy.io/?' + encodeURIComponent(u),
    (u) => 'https://api.allorigins.win/raw?url=' + encodeURIComponent(u),
  ];

  async function _fetchLegacyReviewsViaProxy(placeId, apiKey) {
    const target = `${LEGACY_BASE}?place_id=${encodeURIComponent(placeId)}` +
      `&fields=reviews` +
      `&reviews_sort=newest` +
      `&reviews_no_translations=true` +
      `&language=tr` +
      `&key=${encodeURIComponent(apiKey)}`;

    let lastErr;
    /* Önce direkt dene (gelecekte Google CORS açarsa diye) */
    const candidates = [target, ...CORS_PROXIES.map(fn => fn(target))];
    for (const url of candidates) {
      try {
        const res = await fetch(url);
        if (!res.ok) { lastErr = new Error('HTTP ' + res.status); continue; }
        const j = await res.json();
        if (j.status && j.status !== 'OK') {
          lastErr = new Error('API ' + j.status + (j.error_message ? ': ' + j.error_message : ''));
          continue;
        }
        const list = j.result?.reviews || [];
        return list.map(r => ({
          author: r.author_name || 'Anonim',
          photo: r.profile_photo_url || '',
          rating: r.rating || 0,
          text: r.text || '',
          lang: r.language || 'tr',
          relativeTime: r.relative_time_description || '',
          publishTime: r.time ? new Date(r.time * 1000).toISOString() : '',
        }));
      } catch (err) {
        lastErr = err;
        /* CORS / network hatası — bir sonraki proxy'i dene */
      }
    }
    throw lastErr || new Error('Legacy yorumlar erişilemedi.');
  }

  /** Place details — kayıtlı restoranın güncel verisini çeker.
   *  - Yeni API (alâkalı 5) + Legacy API (en yeni 5) birleştirilir, tekilleştirilir.
   *  - Sonuçlar publishTime DESC sıralı döner (en güncelden en eskiye).
   *  - Sahip yanıtları Google Places API'de YOK (sadece Business Profile API'sinde).
   */
  async function fetchDetails(force = false) {
    const r = get();
    if (!r) throw new Error('Restoran ayarlanmamış.');
    if (typeof GoogleServices === 'undefined') throw new Error('GoogleServices yüklenmemiş.');

    /* Ana detay (yeni API — relevans sıralı 5 yorum içerir) */
    let base;
    if (r.placeId) {
      base = await GoogleServices.getDetails(r.placeId, { force });
    } else {
      base = await GoogleServices.fetchFor(r.name, r.lat, r.lng);
    }

    /* ── Yorum stratejisi ──
       Öncelik 1: Kendi sunucumuzdaki scraper endpoint (TÜM yorumlar, sayfalı).
       Öncelik 2: Browser-side birleştirme (yeni 5 + legacy 5 proxy) — server yoksa.

       placeId localStorage'da yoksa base.id'yi (Places API'nın resolve ettiği)
       kullanarak yine de scraper'ı çağır ve sonradan kaydet. */
    const effectivePlaceId = r.placeId || base?.id || '';
    if (base?.id && !r.placeId) {
      try { _write({ ...r, placeId: base.id }); } catch {}
    }

    let serverReviews = null;
    if (effectivePlaceId) {
      try {
        const qs = new URLSearchParams({
          sort: 'newest',
          max: '200',
          ...(force ? { force: '1' } : {}),
        });
        const sres = await fetch(`/api/google-reviews/${encodeURIComponent(effectivePlaceId)}?${qs}`);
        if (sres.ok) {
          const sjson = await sres.json();
          if (sjson.reviews && sjson.reviews.length) {
            serverReviews = sjson.reviews;
            console.info(`[OurRestaurant] Server'dan ${serverReviews.length} yorum geldi (${sjson._cached ? 'cache' : 'fresh'})`);
          }
        } else {
          console.warn('[OurRestaurant] Server review endpoint başarısız:', sres.status);
        }
      } catch (err) {
        console.warn('[OurRestaurant] Server endpoint çağrılamadı (sunucu kapalı olabilir):', err.message);
      }
    }

    let finalReviews;
    if (serverReviews && serverReviews.length) {
      /* Server tüm yorumları zaten verdi — direkt kullan, publishTime DESC sıralı */
      finalReviews = serverReviews.sort((a, b) =>
        (b.publishTime || '').localeCompare(a.publishTime || ''));
    } else {
      /* Fallback: Legacy proxy + yeni API birleştirme */
      let newestReviews = [];
      if (r.placeId && GoogleServices.keys?.places) {
        try {
          newestReviews = await _fetchLegacyReviewsViaProxy(r.placeId, GoogleServices.keys.places);
        } catch (err) {
          console.warn('[OurRestaurant] Legacy yorumlar alınamadı:', err.message);
        }
      }
      const seen = new Map();
      const merged = [...(base.reviews || []), ...newestReviews];
      merged.forEach(rv => {
        const key = (rv.author || 'anon') + '::' + (rv.text || '').slice(0, 80).replace(/\s+/g,' ');
        if (!seen.has(key)) seen.set(key, rv);
        else if (!seen.get(key).publishTime && rv.publishTime) seen.set(key, rv);
      });
      finalReviews = [...seen.values()].sort((a, b) =>
        (b.publishTime || '').localeCompare(a.publishTime || ''));
    }

    return {
      ...base,
      reviews: finalReviews,
      _reviewSource: serverReviews ? 'server' : 'api',
    };
  }

  return { isConfigured, get, set, clear, searchPlaces, fetchDetails, _LS_KEY: LS_KEY };
})();
