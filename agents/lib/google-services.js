/* ─────────────────────────────────────────────────────────────────
 * Google Services — Places API (yeni v1) + Gemini API
 *
 * Yeni Places API'si (places.googleapis.com/v1) browser CORS'a izin verir.
 * API key'leri localStorage'da saklanır, kullanıcı UI'dan yapıştırır.
 *
 * Anahtar alma:
 *   Places: https://console.cloud.google.com/google/maps-apis (Places API New aktif et)
 *   Gemini: https://aistudio.google.com/app/apikey
 * ───────────────────────────────────────────────────────────────── */

const GoogleServices = (() => {

  /* ─── Gemini Rate Limiter (Global) ───
   * Free tier: 5 RPM. Güvenli olsun diye 4 RPM ile kapatıyoruz.
   * Tüm paralel worker'lar tek bir kuyrukta sıraya girer.
   * 429 alındığında lockUntil ile manuel bloklanır.
   */
  const geminiRateLimit = {
    // Tier 1: 1000 RPM. Güvenli olsun diye 200 RPM kullanıyoruz
    // (~3 istek/sn — Gemini sunucu yan etkilerine karşı tampon)
    maxPerWindow: 200,
    windowMs: 60_000,
    timestamps: [],
    lockedUntil: 0,
    lockUntil(ts) { if (ts > this.lockedUntil) this.lockedUntil = ts; },
    async acquire() {
      while (true) {
        const now = Date.now();
        // Lock varsa onu bekle
        if (now < this.lockedUntil) {
          await new Promise(r => setTimeout(r, this.lockedUntil - now + 50));
          continue;
        }
        // 60sn pencere dışındakileri at
        this.timestamps = this.timestamps.filter(t => now - t < this.windowMs);
        if (this.timestamps.length < this.maxPerWindow) {
          this.timestamps.push(now);
          return;
        }
        // En eski timestamp + 60s sonrası boşalır
        const wait = this.windowMs - (now - this.timestamps[0]) + 100;
        await new Promise(r => setTimeout(r, wait));
      }
    },
  };


  /* ─── Anahtarlar (sistem geneli, sabit) ───
   * GÜVENLİK: Bu key public source'a girdi. Google Cloud Console'da:
   *   1) Credentials → bu key → Application restrictions: HTTP referrers
   *      (kendi domain'in + http://localhost/* + http://127.0.0.1/*)
   *   2) API restrictions: sadece "Places API (New)" seçili olsun.
   *   Aksi hâlde başkası key'i çalıp kotanı tüketebilir.
   */
  // API anahtarları: window.BAKLAVA_CONFIG (config.local.js) veya localStorage'dan oku.
  // Repo'da hard-code anahtar YOK. Bkz: config.example.js
  const CFG = (typeof window !== 'undefined' && window.BAKLAVA_CONFIG) || {};
  const LS_PLACES = 'baklava.placesKey';
  const LS_GEMINI = 'baklava.geminiKey';

  const keys = {
    get places() { return CFG.PLACES_KEY || localStorage.getItem(LS_PLACES) || ''; },
    set places(v) { v ? localStorage.setItem(LS_PLACES, v) : localStorage.removeItem(LS_PLACES); },
    get gemini() { return CFG.GEMINI_KEY || localStorage.getItem(LS_GEMINI) || ''; },
    set gemini(v) { v ? localStorage.setItem(LS_GEMINI, v) : localStorage.removeItem(LS_GEMINI); },
    has(which) { return Boolean(this[which]); },
  };

  /* Cache: placeId → details (yoğun çağrıları azalt) */
  const placeCache = new Map();

  /* ─── Places: name + lat/lng → place ─── */
  async function findPlace(name, lat, lng) {
    if (!keys.places) throw new Error('Google Places API anahtarı yok.');
    const url = 'https://places.googleapis.com/v1/places:searchText';
    const body = {
      textQuery: name,
      locationBias: {
        circle: { center: { latitude: lat, longitude: lng }, radius: 500.0 },
      },
      maxResultCount: 1,
      languageCode: 'tr',
      regionCode: 'TR',
    };
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': keys.places,
        'X-Goog-FieldMask': 'places.id,places.displayName,places.formattedAddress,places.rating,places.userRatingCount,places.priceLevel',
      },
      body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error('Places search HTTP ' + res.status + ': ' + (await res.text()));
    const j = await res.json();
    const p = j.places && j.places[0];
    if (!p) return null;
    return {
      id: p.id,
      name: p.displayName?.text || name,
      address: p.formattedAddress || '',
      rating: p.rating || 0,
      reviewCount: p.userRatingCount || 0,
      priceLevel: p.priceLevel || null,
    };
  }

  /* ─── Place Details (yorumlar + fotoğraflar dahil) ─── */
  async function getDetails(placeId, opts = {}) {
    if (!keys.places) throw new Error('Google Places API anahtarı yok.');
    if (!opts.force && placeCache.has(placeId)) return placeCache.get(placeId);

    const url = `https://places.googleapis.com/v1/places/${placeId}?languageCode=tr&regionCode=TR`;
    const res = await fetch(url, {
      headers: {
        'X-Goog-Api-Key': keys.places,
        'X-Goog-FieldMask': 'id,displayName,formattedAddress,rating,userRatingCount,priceLevel,reviews,regularOpeningHours,googleMapsUri,websiteUri,nationalPhoneNumber,photos,types,primaryType',
      },
    });
    if (!res.ok) throw new Error('Place details HTTP ' + res.status + ': ' + (await res.text()));
    const j = await res.json();
    const out = {
      id: j.id,
      name: j.displayName?.text || '',
      address: j.formattedAddress || '',
      rating: j.rating || 0,
      reviewCount: j.userRatingCount || 0,
      priceLevel: j.priceLevel || null,
      phone: j.nationalPhoneNumber || '',
      website: j.websiteUri || '',
      googleUrl: j.googleMapsUri || '',
      types: j.types || [],
      primaryType: j.primaryType || '',
      hours: j.regularOpeningHours?.weekdayDescriptions || [],
      openNow: j.regularOpeningHours?.openNow,
      photos: (j.photos || []).map(p => ({
        name: p.name, // "places/XXX/photos/YYY"
        width: p.widthPx,
        height: p.heightPx,
        author: (p.authorAttributions && p.authorAttributions[0]?.displayName) || '',
      })),
      reviews: (j.reviews || []).map(r => ({
        author: r.authorAttribution?.displayName || 'Anonim',
        photo: r.authorAttribution?.photoUri || '',
        rating: r.rating || 0,
        text: (r.text?.text) || (r.originalText?.text) || '',
        lang: r.text?.languageCode || r.originalText?.languageCode || 'tr',
        relativeTime: r.relativePublishTimeDescription || '',
        publishTime: r.publishTime || '',
      })),
    };
    placeCache.set(placeId, out);
    return out;
  }

  /* ─── Foto URL üretici (Place Photo API v1) ─── */
  function photoUrl(photoName, maxWidth = 400) {
    if (!photoName || !keys.places) return '';
    return `https://places.googleapis.com/v1/${photoName}/media?maxWidthPx=${maxWidth}&key=${encodeURIComponent(keys.places)}`;
  }

  /* ─── Hafif lookup (sadece rating + count + 1 foto) — toplu kullanım için ─── */
  async function quickLookup(name, lat, lng) {
    if (!keys.places) throw new Error('Google Places API anahtarı yok.');
    const url = 'https://places.googleapis.com/v1/places:searchText';
    const body = {
      textQuery: name,
      locationBias: {
        circle: { center: { latitude: lat, longitude: lng }, radius: 150.0 },
      },
      maxResultCount: 1,
      languageCode: 'tr',
      regionCode: 'TR',
    };
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': keys.places,
        'X-Goog-FieldMask': 'places.id,places.displayName,places.rating,places.userRatingCount,places.priceLevel,places.photos.name,places.primaryType,places.regularOpeningHours.openNow',
      },
      body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error('Places HTTP ' + res.status);
    const j = await res.json();
    const p = j.places && j.places[0];
    if (!p) return null;
    return {
      placeId: p.id,
      gName: p.displayName?.text || name,
      rating: p.rating || 0,
      reviewCount: p.userRatingCount || 0,
      priceLevel: p.priceLevel || null,
      primaryType: p.primaryType || '',
      thumbName: p.photos?.[0]?.name || '',
      openNow: p.regularOpeningHours?.openNow,
    };
  }

  /* ─── Toplu enrichment (sırayla, hız limiti dostu) ─── */
  async function enrichAll(competitors, onProgress) {
    if (!keys.places) return competitors;
    const out = [...competitors];
    for (let i = 0; i < out.length; i++) {
      const c = out[i];
      try {
        const g = await quickLookup(c.name, c.lat, c.lng);
        if (g) {
          out[i] = { ...c, google: g };
        } else {
          out[i] = { ...c, google: { notFound: true } };
        }
      } catch (e) {
        out[i] = { ...c, google: { error: e.message } };
      }
      if (onProgress) onProgress(i + 1, out.length, out[i]);
      // Hız limitlemesi için kısa bekleme
      await new Promise(r => setTimeout(r, 80));
    }
    return out;
  }

  /* ─── Bir rakip için bütün akış: ad+koordinat → place_id → details ─── */
  async function fetchFor(name, lat, lng) {
    const found = await findPlace(name, lat, lng);
    if (!found) return null;
    return await getDetails(found.id);
  }

  /* ─── Gemini: yorum analizi ─── */
  async function analyzeReviews(reviews, competitorName, ourName = "Sensei Devil's Pizza") {
    if (!keys.gemini) throw new Error('Gemini API anahtarı yok.');
    if (!reviews || !reviews.length) throw new Error('Analiz edilecek yorum yok.');

    const reviewText = reviews
      .map((r,i) => `[${i+1}] ★${r.rating} (${r.relativeTime}) "${r.text.replace(/\n/g,' ').slice(0,500)}"`)
      .join('\n');

    const prompt = `Sen Türk restoran sektöründe uzman bir rekabet analisti yapay zekasın.
Aşağıda "${competitorName}" adlı rakibimizin Google'daki son müşteri yorumları yer alıyor.
Bizim restoranımız: "${ourName}" (Pizza, Makarna, Kahve · Ankara/Çukurambar).

Yorumları çok yönlü analiz et ve aşağıdaki JSON şemasında dön. Sadece JSON dön, başka metin ekleme.
Tüm değerleri Türkçe yaz. Bilinmiyorsa "bilinmiyor" veya 0 kullan.

ÇIKTI KURALLARI (önemli):
- "ozet" en fazla 2 cümle.
- "guclu_yonler" ve "zayif_yonler" en fazla 4'er madde. Her "kanit" en fazla 12 kelime.
- "siklikla_bahsedilen_urunler" en fazla 6 madde.
- "menu_tahmini" en fazla 8 madde.
- "atmosfer_etiketleri" en fazla 6 madde.
- "bizim_icin_firsatlar" en fazla 3 madde, her biri en fazla 20 kelime.
- "aksiyon_onerileri" en fazla 3 madde. Alanlar en fazla 12 kelime.
- "trend.kanit" ve "tehdit_gerekce" tek cümle, en fazla 18 kelime.
- Asla yorumdan uzun alıntı yapma, kısa anahtar kelime kullan.

YORUMLAR:
${reviewText}

JSON ŞEMA:
{
  "ozet": "1-2 cümle genel ton özeti (Türkçe)",
  "sentiment": { "olumlu": <0-100>, "notr": <0-100>, "olumsuz": <0-100> },
  "guclu_yonler": [ { "baslik": "...", "kanit": "yorum [1] ve [3] alıntı" } ],
  "zayif_yonler": [ { "baslik": "...", "kanit": "yorum [2] alıntı" } ],
  "siklikla_bahsedilen_urunler": [ "ürün adı", ... ],
  "menu_tahmini": [ "yorumlardan çıkardığın spesifik menü kalemleri (pizza margarita, makarna alfredo, türk kahvesi vs.)" ],
  "fiyat_algisi": "ucuz | uygun | normal | pahalı | bilinmiyor",
  "servis_hizi": "hızlı | normal | yavaş | bilinmiyor",
  "paket_servis_kalitesi": "iyi | orta | kötü | bilinmiyor (yorumlarda paket/getir/yemeksepeti ile ilgili sinyaller varsa)",
  "hedef_kitle": {
    "ogrenci": <0-100>,
    "aile": <0-100>,
    "cift": <0-100>,
    "profesyonel": <0-100>,
    "grup_arkadas": <0-100>
  },
  "atmosfer_etiketleri": [ "romantik | gürültülü | sessiz | aile_dostu | çalışma_dostu | şık | sade | kalabalık | rahat | hızlı | yavaş gibi yorumlardan çıkarılan 3-6 etiket" ],
  "kategori_dagilimi": {
    "yemek_kalitesi": <0-100>,
    "servis": <0-100>,
    "fiyat_performans": <0-100>,
    "atmosfer": <0-100>,
    "hijyen": <0-100>,
    "konum": <0-100>
  },
  "trend": {
    "yon": "yükselen | sabit | düşen",
    "kanit": "1 cümle (son yorumlar eskilere kıyasla nasıl?)"
  },
  "tekrar_gelme_niyeti": <0-100>,
  "usp": "Bu rakibin DİĞER rakiplerden farklı olan tek satış noktası — 1 cümle",
  "bizim_icin_firsatlar": [ "Bu rakibin zayıflığı X. Bizim için Y stratejisi öner..." ],
  "tehdit_seviyesi": "düşük | orta | yüksek",
  "tehdit_gerekce": "Neden bu seviye? 1 cümle.",
  "aksiyon_onerileri": [
    { "baslik": "kısa eylem", "neden": "kanıt yorumu", "etki": "tahmini etki" }
  ]
}`;

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(keys.gemini)}`;
    const payload = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.4,
          responseMimeType: 'application/json',
          maxOutputTokens: 24576,
        },
      }),
    };

    // Önce global rate limiter'da sıraya gir
    await geminiRateLimit.acquire();

    // 503/429/500 geçici hatalar için akıllı retry
    const MAX_RETRIES = 6;
    let res, lastErr;
    for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
      try {
        res = await fetch(url, payload);
        if (res.ok) break;
        const status = res.status;
        if (status === 503 || status === 429 || status === 500 || status === 504) {
          const body = await res.text();
          lastErr = new Error('Gemini HTTP ' + status + ' (deneme ' + (attempt+1) + '/' + MAX_RETRIES + ')');
          if (attempt === MAX_RETRIES - 1) throw new Error('Gemini HTTP ' + status + ': ' + body);
          // 429 için retryDelay'i body'den parse et — Gemini cevabı bunu söyler
          let delay;
          if (status === 429) {
            const retryAfter = +(res.headers.get('Retry-After') || 0);
            const m = body.match(/"retryDelay"\s*:\s*"(\d+)s"/);
            const fromBody = m ? parseInt(m[1], 10) : 0;
            delay = Math.max(retryAfter, fromBody, 30) * 1000 + Math.random() * 1000;
            // 429 olduğunda rate limiter sayacını da resetle ki paralel worker'lar da beklesin
            geminiRateLimit.lockUntil(Date.now() + delay);
          } else {
            delay = 1000 * Math.pow(2, attempt) + Math.random() * 500;
          }
          await new Promise(r => setTimeout(r, delay));
          continue;
        }
        throw new Error('Gemini HTTP ' + status + ': ' + (await res.text()));
      } catch (e) {
        if (attempt === MAX_RETRIES - 1) throw e;
        lastErr = e;
        await new Promise(r => setTimeout(r, 1000 * Math.pow(2, attempt)));
      }
    }
    if (!res || !res.ok) throw lastErr || new Error('Gemini başarısız');
    const j = await res.json();
    const finishReason = j.candidates?.[0]?.finishReason;
    const text = j.candidates?.[0]?.content?.parts?.[0]?.text || '';
    if (!text) throw new Error('Gemini boş yanıt döndü.');
    try {
      return JSON.parse(text);
    } catch (e) {
      // Fallback 1: markdown code fence sarmalı
      const m = text.match(/```json\s*([\s\S]+?)\s*```/);
      if (m) {
        try { return JSON.parse(m[1]); } catch (_) { /* fall through */ }
      }
      // Fallback 2: MAX_TOKENS nedeniyle truncate edildiyse, açık kalan string'i kapat ve eksik braket'leri tamamla
      if (finishReason === 'MAX_TOKENS' || finishReason === 'OTHER') {
        const repaired = repairTruncatedJson(text);
        if (repaired) {
          try { return JSON.parse(repaired); } catch (_) { /* fall through */ }
        }
      }
      throw new Error('Gemini JSON parse edilemedi (finish: ' + finishReason + '): ' + text.slice(0, 200));
    }
  }

  /* Truncate edilmiş JSON'u kapatmaya çalış: son tamamlanmamış element/string'leri at, parantez/braket dengele */
  function repairTruncatedJson(text) {
    let s = text.trim();
    // Açık string varsa kapat (son " sayısı tek ise)
    const quotes = (s.match(/(?<!\\)"/g) || []).length;
    if (quotes % 2 === 1) s += '"';
    // Son virgülü ya da yarım kalan elementi atalım: son { veya [ konumlarını izle
    // Sayım yap, eksik } / ] ekle
    let braces = 0, brackets = 0;
    let inStr = false, escape = false;
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if (escape) { escape = false; continue; }
      if (ch === '\\') { escape = true; continue; }
      if (ch === '"') { inStr = !inStr; continue; }
      if (inStr) continue;
      if (ch === '{') braces++;
      else if (ch === '}') braces--;
      else if (ch === '[') brackets++;
      else if (ch === ']') brackets--;
    }
    // Sondaki yarım kalan virgülü temizle
    s = s.replace(/,\s*$/, '');
    // Eksik kapamalar
    while (brackets-- > 0) s += ']';
    while (braces-- > 0) s += '}';
    return s;
  }

  return { keys, findPlace, getDetails, fetchFor, analyzeReviews, photoUrl, quickLookup, enrichAll };
})();
