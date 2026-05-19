/* ─────────────────────────────────────────────────────────────────
 * 33 · Forecast Engine — GERÇEK İMPLEMENTASYON (Faz 2)
 *
 * Talep tahmini girdileri:
 *   1. Hava durumu  → Open-Meteo (anahtarsız, ücretsiz, 14 gün)
 *   2. Etkinlik     → Türkiye resmi tatil + bayram takvimi (2025-2027)
 *   3. Sezon        → Ramazan ayı, hafta sonu, mevsim
 *   4. Çevre        → CompetitorScan (yakındaki restoranların mutfak dağılımı)
 *
 * Çıktı:
 *   - 14 günlük talep tahmini (₺) + faktör kartları
 *   - Saatlik sıcaklık + yağış grafiği
 *   - Günlük somut aksiyon önerileri (vardiya, menü, kampanya, prep)
 *   - "Çevredekileri öne geç" rakip stratejisi
 * ───────────────────────────────────────────────────────────────── */

const ForecastEngine = (() => {

  const CACHE_PREFIX = 'baklava.forecast.v2:';
  const CACHE_TTL    = 60 * 60 * 1000; // 1 saat — saatlik otomatik güncelleme

  /* ── Türkiye resmi + dini bayram takvimi (2025-2027) ───────────── */
  const TR_HOLIDAYS = [
    /* 2025 */
    { date:'2025-01-01', name:'Yılbaşı',                            type:'milli', impact:1.35 },
    { date:'2025-03-29', name:'Ramazan Bayramı Arifesi',            type:'dini',  impact:1.10 },
    { date:'2025-03-30', name:'Ramazan Bayramı 1. Gün',             type:'dini',  impact:0.85 }, // sabah ev/aile, akşam pik
    { date:'2025-03-31', name:'Ramazan Bayramı 2. Gün',             type:'dini',  impact:1.20 },
    { date:'2025-04-01', name:'Ramazan Bayramı 3. Gün',             type:'dini',  impact:1.30 },
    { date:'2025-04-23', name:'Ulusal Egemenlik ve Çocuk Bayramı',  type:'milli', impact:1.25 },
    { date:'2025-05-01', name:'Emek ve Dayanışma Günü',             type:'milli', impact:1.20 },
    { date:'2025-05-19', name:'Atatürk\'ü Anma Gençlik ve Spor B.', type:'milli', impact:1.18 },
    { date:'2025-06-05', name:'Kurban Bayramı Arifesi',             type:'dini',  impact:1.05 },
    { date:'2025-06-06', name:'Kurban Bayramı 1. Gün',              type:'dini',  impact:0.75 }, // şehir dışı çıkış, restoran düşük
    { date:'2025-06-07', name:'Kurban Bayramı 2. Gün',              type:'dini',  impact:1.15 },
    { date:'2025-06-08', name:'Kurban Bayramı 3. Gün',              type:'dini',  impact:1.30 },
    { date:'2025-06-09', name:'Kurban Bayramı 4. Gün',              type:'dini',  impact:1.35 },
    { date:'2025-07-15', name:'Demokrasi ve Milli Birlik Günü',     type:'milli', impact:1.10 },
    { date:'2025-08-30', name:'Zafer Bayramı',                      type:'milli', impact:1.25 },
    { date:'2025-10-29', name:'Cumhuriyet Bayramı',                 type:'milli', impact:1.40 },
    /* 2026 */
    { date:'2026-01-01', name:'Yılbaşı',                            type:'milli', impact:1.35 },
    { date:'2026-02-14', name:'Sevgililer Günü',                    type:'tema',  impact:1.55 },
    { date:'2026-03-19', name:'Ramazan Bayramı Arifesi',            type:'dini',  impact:1.10 },
    { date:'2026-03-20', name:'Ramazan Bayramı 1. Gün',             type:'dini',  impact:0.85 },
    { date:'2026-03-21', name:'Ramazan Bayramı 2. Gün',             type:'dini',  impact:1.20 },
    { date:'2026-03-22', name:'Ramazan Bayramı 3. Gün',             type:'dini',  impact:1.30 },
    { date:'2026-04-23', name:'23 Nisan Çocuk Bayramı',             type:'milli', impact:1.25 },
    { date:'2026-05-01', name:'1 Mayıs Emek Günü',                  type:'milli', impact:1.20 },
    { date:'2026-05-10', name:'Anneler Günü',                       type:'tema',  impact:1.65 },
    { date:'2026-05-19', name:'19 Mayıs Gençlik ve Spor Bayramı',   type:'milli', impact:1.18 },
    { date:'2026-05-26', name:'Kurban Bayramı Arifesi',             type:'dini',  impact:1.05 },
    { date:'2026-05-27', name:'Kurban Bayramı 1. Gün',              type:'dini',  impact:0.75 },
    { date:'2026-05-28', name:'Kurban Bayramı 2. Gün',              type:'dini',  impact:1.15 },
    { date:'2026-05-29', name:'Kurban Bayramı 3. Gün',              type:'dini',  impact:1.30 },
    { date:'2026-05-30', name:'Kurban Bayramı 4. Gün',              type:'dini',  impact:1.35 },
    { date:'2026-06-21', name:'Babalar Günü',                       type:'tema',  impact:1.40 },
    { date:'2026-07-15', name:'Demokrasi ve Milli Birlik Günü',     type:'milli', impact:1.10 },
    { date:'2026-08-30', name:'Zafer Bayramı',                      type:'milli', impact:1.25 },
    { date:'2026-10-29', name:'Cumhuriyet Bayramı',                 type:'milli', impact:1.40 },
    { date:'2026-12-31', name:'Yılbaşı Gecesi',                     type:'tema',  impact:1.85 },
    /* 2027 */
    { date:'2027-01-01', name:'Yılbaşı',                            type:'milli', impact:1.35 },
    { date:'2027-02-14', name:'Sevgililer Günü',                    type:'tema',  impact:1.55 },
    { date:'2027-03-08', name:'Ramazan Bayramı Arifesi',            type:'dini',  impact:1.10 },
    { date:'2027-03-09', name:'Ramazan Bayramı 1. Gün',             type:'dini',  impact:0.85 },
    { date:'2027-03-10', name:'Ramazan Bayramı 2. Gün',             type:'dini',  impact:1.20 },
    { date:'2027-03-11', name:'Ramazan Bayramı 3. Gün',             type:'dini',  impact:1.30 },
    { date:'2027-04-23', name:'23 Nisan',                           type:'milli', impact:1.25 },
    { date:'2027-05-01', name:'1 Mayıs',                            type:'milli', impact:1.20 },
  ];

  /* Ramazan ayı (iftar piki) — yaklaşık tarihler */
  const RAMADAN_PERIODS = [
    { start:'2025-03-01', end:'2025-03-29' },
    { start:'2026-02-18', end:'2026-03-19' },
    { start:'2027-02-08', end:'2027-03-08' },
  ];

  /* WMO weather code → ikon + isim + dine/delivery çarpanı */
  const WX = {
    0 : { ic:'☀️',  name:'Açık',                kind:'clear', dineMult:1.05, deliMult:0.95 },
    1 : { ic:'🌤️', name:'Az bulutlu',           kind:'clear', dineMult:1.05, deliMult:0.95 },
    2 : { ic:'⛅',  name:'Parçalı bulutlu',      kind:'cloud', dineMult:1.00, deliMult:1.00 },
    3 : { ic:'☁️',  name:'Bulutlu',              kind:'cloud', dineMult:0.96, deliMult:1.04 },
    45: { ic:'🌫️', name:'Sis',                  kind:'fog',   dineMult:0.90, deliMult:1.05 },
    48: { ic:'🌫️', name:'Kırağılı sis',          kind:'fog',   dineMult:0.88, deliMult:1.05 },
    51: { ic:'🌦️', name:'Hafif çisenti',        kind:'rain',  dineMult:0.88, deliMult:1.18 },
    53: { ic:'🌦️', name:'Çisenti',              kind:'rain',  dineMult:0.82, deliMult:1.25 },
    55: { ic:'🌧️', name:'Yoğun çisenti',        kind:'rain',  dineMult:0.78, deliMult:1.30 },
    61: { ic:'🌧️', name:'Hafif yağmur',          kind:'rain',  dineMult:0.80, deliMult:1.25 },
    63: { ic:'🌧️', name:'Yağmur',                kind:'rain',  dineMult:0.72, deliMult:1.34 },
    65: { ic:'⛈️', name:'Şiddetli yağmur',      kind:'storm', dineMult:0.62, deliMult:1.42 },
    71: { ic:'🌨️', name:'Hafif kar',             kind:'snow',  dineMult:0.65, deliMult:1.30 },
    73: { ic:'❄️',  name:'Kar yağışı',           kind:'snow',  dineMult:0.55, deliMult:1.40 },
    75: { ic:'❄️',  name:'Yoğun kar',            kind:'snow',  dineMult:0.45, deliMult:1.45 },
    77: { ic:'🌨️', name:'Kar tanesi',            kind:'snow',  dineMult:0.70, deliMult:1.20 },
    80: { ic:'🌦️', name:'Sağanak',              kind:'rain',  dineMult:0.78, deliMult:1.30 },
    81: { ic:'🌧️', name:'Yoğun sağanak',         kind:'rain',  dineMult:0.68, deliMult:1.40 },
    82: { ic:'⛈️', name:'Çok yoğun sağanak',    kind:'storm', dineMult:0.56, deliMult:1.46 },
    85: { ic:'🌨️', name:'Hafif kar sağanağı',    kind:'snow',  dineMult:0.62, deliMult:1.30 },
    86: { ic:'❄️',  name:'Yoğun kar sağanağı',   kind:'snow',  dineMult:0.50, deliMult:1.42 },
    95: { ic:'⛈️', name:'Gök gürültülü fırtına', kind:'storm', dineMult:0.55, deliMult:1.30 },
    96: { ic:'⛈️', name:'Dolulu fırtına',         kind:'storm', dineMult:0.48, deliMult:1.30 },
    99: { ic:'⛈️', name:'Şiddetli dolu',          kind:'storm', dineMult:0.40, deliMult:1.20 },
  };
  const wx = code => WX[code] || { ic:'·', name:'Bilinmeyen', kind:'unknown', dineMult:1, deliMult:1 };

  /* JS getDay: 0=Paz..6=Cmt */
  const DOW_NAME = ['Paz','Pzt','Sal','Çar','Per','Cum','Cmt'];
  const DOW_FULL = ['Pazar','Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi'];

  /* MOCK.forecast → günlük baseline (₺) — hafta günü indekslidir */
  function dailyBaseline() {
    const fallback = [12000, 11400, 9800, 12600, 14200, 18900, 22400]; // Paz..Cmt
    if (typeof MOCK === 'undefined' || !MOCK.forecast) return fallback;
    const map = { Paz:0, Pzt:1, Sal:2, Çar:3, Per:4, Cum:5, Cmt:6 };
    const arr = fallback.slice();
    MOCK.forecast.forEach(x => {
      const i = map[x.d];
      if (i != null) arr[i] = x.v;
    });
    return arr;
  }

  function ymd(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${dd}`;
  }

  function isInRamadan(date) {
    const s = ymd(date);
    return RAMADAN_PERIODS.some(p => s >= p.start && s <= p.end);
  }
  function holidayFor(dateStr) {
    return TR_HOLIDAYS.find(h => h.date === dateStr) || null;
  }

  /* ── Open-Meteo (anahtarsız) — 14 günlük hava ── */
  async function fetchWeather(lat, lng) {
    const url = `https://api.open-meteo.com/v1/forecast` +
      `?latitude=${lat}&longitude=${lng}` +
      `&hourly=temperature_2m,precipitation,weather_code` +
      `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max` +
      `&timezone=Europe%2FIstanbul&forecast_days=14`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Open-Meteo HTTP ' + res.status);
    return res.json();
  }

  /* ── Cache helpers ── */
  function _cacheRead(key) {
    try {
      const raw = localStorage.getItem(CACHE_PREFIX + key);
      if (!raw) return null;
      const j = JSON.parse(raw);
      if (Date.now() - j.t > CACHE_TTL) return null;
      return j.d;
    } catch { return null; }
  }
  function _cacheWrite(key, data) {
    try { localStorage.setItem(CACHE_PREFIX + key, JSON.stringify({ t: Date.now(), d: data })); } catch {}
  }

  /* ─────────────────────────────────────────────────────────────
   * 14 Günlük tahmin — hava + bayram + sezon + DOW birleşik
   * ───────────────────────────────────────────────────────────── */
  async function forecast14(loc, opts = {}) {
    const cacheKey = `${loc.lat.toFixed(3)},${loc.lng.toFixed(3)}`;
    if (!opts.force) {
      const c = _cacheRead(cacheKey);
      if (c) return c;
    }

    const w = await fetchWeather(loc.lat, loc.lng);
    const baseline = dailyBaseline();

    /* DOW dahili çarpan — baseline'ı normalize edip günlük dalgayı faktör olarak göster */
    const baseAvg = baseline.reduce((s, v) => s + v, 0) / 7;
    const dowMult = baseline.map(v => v / baseAvg);

    const days = w.daily.time.map((dStr, i) => {
      const dt = new Date(dStr + 'T12:00:00');
      const dow = dt.getDay();
      const wxd = wx(w.daily.weather_code[i]);
      const hol = holidayFor(dStr);
      const ram = isInRamadan(dt);

      const factors = [];
      let mult = 1;

      /* Hafta günü etkisi */
      const dm = dowMult[dow];
      if (Math.abs(dm - 1) > 0.03) {
        mult *= dm;
        factors.push({
          k: 'dow',
          label: `${DOW_FULL[dow]} ortalaması`,
          pct: Math.round((dm - 1) * 100),
        });
      }

      /* Hava etkisi */
      const wxOverall = (wxd.dineMult + wxd.deliMult) / 2;
      if (Math.abs(wxOverall - 1) > 0.025) {
        mult *= wxOverall;
        factors.push({
          k: 'weather',
          label: `${wxd.name}`,
          pct: Math.round((wxOverall - 1) * 100),
        });
      }

      /* Bayram etkisi */
      if (hol) {
        mult *= hol.impact;
        factors.push({
          k: 'holiday',
          label: hol.name,
          pct: Math.round((hol.impact - 1) * 100),
        });
      }

      /* Ramazan ayı — bayram dışı günler iftar piki */
      if (ram && !hol) {
        mult *= 1.05;
        factors.push({ k:'ramadan', label:'Ramazan ayı (iftar)', pct: 5 });
      }

      /* Talep endeksi (100 = haftalık ortalama) */
      const index = Math.round(mult * 100);
      const delta = Math.round((mult - 1) * 100);

      /* Yoğunluk seviyesi */
      let load = 'normal';
      if (index >= 130) load = 'peak';
      else if (index >= 110) load = 'high';
      else if (index <= 75)  load = 'crash';
      else if (index <= 90)  load = 'low';

      return {
        date:       dStr,
        dt,
        dow,
        dowLabel:   DOW_NAME[dow],
        dowFull:    DOW_FULL[dow],
        index,
        delta,
        load,
        weather: {
          code:    w.daily.weather_code[i],
          icon:    wxd.ic,
          name:    wxd.name,
          kind:    wxd.kind,
          tmax:    Math.round(w.daily.temperature_2m_max[i]),
          tmin:    Math.round(w.daily.temperature_2m_min[i]),
          precip:  Number((w.daily.precipitation_sum[i] || 0).toFixed(1)),
          wind:    Math.round(w.daily.wind_speed_10m_max[i] || 0),
          dineMult:wxd.dineMult,
          deliMult:wxd.deliMult,
        },
        holiday: hol,
        ramadan: ram,
        factors,
      };
    });

    /* Saatlik (ilk 48 saat — bugün + yarın) */
    const hourly = (w.hourly.time || []).slice(0, 48).map((t, i) => ({
      time:   t,
      hour:   Number(t.slice(11, 13)),
      date:   t.slice(0, 10),
      temp:   Math.round(w.hourly.temperature_2m[i]),
      precip: Number((w.hourly.precipitation[i] || 0).toFixed(1)),
      code:   w.hourly.weather_code[i],
    }));

    const result = { days, hourly, generatedAt: Date.now() };
    _cacheWrite(cacheKey, result);
    return result;
  }

  /* ─────────────────────────────────────────────────────────────
   * Çevre rakip mutfak dağılımı + "öne geç" stratejileri
   * ───────────────────────────────────────────────────────────── */
  function competitorMix(list, ourCuisine = 'pizza;italian;coffee_shop') {
    if (!list || !list.length) return null;
    const ourSet = new Set(ourCuisine.split(';').map(s => s.trim()).filter(Boolean));

    /* Mutfak bazında topla */
    const buckets = {};
    list.forEach(c => {
      const cuisines = (c.cuisineRaw || '').split(';').map(s => s.trim()).filter(Boolean);
      const primary = cuisines[0] || c.amenity || 'other';
      if (!buckets[primary]) {
        buckets[primary] = { key: primary, cuisines, count: 0, names: [], sumDist: 0, isOurs: ourSet.has(primary) };
      }
      buckets[primary].count++;
      buckets[primary].sumDist += c.dist;
      if (buckets[primary].names.length < 4) buckets[primary].names.push(c.name);
    });

    const breakdown = Object.values(buckets)
      .map(b => ({ ...b, avgDist: Math.round(b.sumDist / b.count) }))
      .sort((a, b) => b.count - a.count);

    /* Direkt rakipler */
    const direct = list.filter(c => {
      const cs = (c.cuisineRaw || '').split(';').map(s => s.trim());
      return cs.some(x => ourSet.has(x));
    }).sort((a, b) => a.dist - b.dist);

    const closestRivalSameCuisine = direct[0] || null;

    /* Öne geçme önerileri */
    const suggestions = [];

    if (closestRivalSameCuisine && closestRivalSameCuisine.dist < 400) {
      suggestions.push({
        tag: 'Rakip',
        title: `En yakın direkt rakip: ${closestRivalSameCuisine.name} · ${closestRivalSameCuisine.dist} m`,
        desc:  'Aynı mutfak, kısa mesafe. Diferansiyatör olarak 25 dakika garantili teslim süresi ve özel ürün (örn. truffle pizza) öne çıkarın. QR menüde "yakın rakibe göre farkımız" alanı açın.',
        cta:   "Pricing Agent'a gönder",
      });
    } else if (closestRivalSameCuisine) {
      suggestions.push({
        tag: 'Rakip',
        title: `Direkt rakip ${closestRivalSameCuisine.dist} m uzakta`,
        desc:  `${closestRivalSameCuisine.name} ile aranızdaki mesafe tampon sağlıyor. "250 m yakın çevreye ücretsiz hızlı teslimat" mesajı agresif konumlama için uygun.`,
        cta:   'Teslimat eşiği düşür',
      });
    }

    const cafeCount = list.filter(c => c.amenity === 'cafe').length;
    if (cafeCount >= 4) {
      suggestions.push({
        tag: 'Çevre',
        title: `Yakında ${cafeCount} kafe — kahve ve tatlı çapraz satış fırsatı`,
        desc:  'Pizza + filtre kahve kombosu oluşturun. Sabah 09:00-11:00 arası kafe trafiğine yönelik kahvaltı menüsü test edin; rakipler kahve içerken siz yemek satarsınız.',
        cta:   'Kombo menü hazırla',
      });
    }

    const fastCount = list.filter(c => c.amenity === 'fast_food').length;
    if (fastCount >= 3) {
      suggestions.push({
        tag: 'Çevre',
        title: `Yakında ${fastCount} fast-food — hız üstünlüğü cephesi`,
        desc:  '15 dakika garantili öğle menüsü için sosyal medya brief\'i + tek kişilik uygun fiyatlı kombo hazırlayın. Hız ve kalite kombinasyonu fast-food trafiğini sizin tarafınıza çekecek.',
        cta:   'Reels brief oluştur',
      });
    }

    /* Boşluk analizi — çevrede olmayan popüler mutfaklar */
    const haveCuisines = new Set(breakdown.flatMap(b => b.cuisines));
    const popularGap = ['breakfast', 'dessert', 'vegan', 'asian', 'seafood', 'sushi', 'mexican']
      .filter(c => !haveCuisines.has(c));
    if (popularGap.length) {
      suggestions.push({
        tag: 'Boşluk',
        title: `Çevrede eksik mutfak: ${popularGap.slice(0, 3).join(', ')}`,
        desc:  `Talep var, rakip yok. Menüye 1-2 ürün ekleyin (vegan margherita, Asian noodle pizza vb.). "Mahallenin tek ${popularGap[0]} alternatifi" mesajını QR menü ve sosyal medyaya taşıyın.`,
        cta:   "Menu Engineering'e gönder",
      });
    }

    /* Tehdit özeti */
    const threats = list.filter(c => c.status === 'tehdit').length;
    if (threats >= 2) {
      suggestions.push({
        tag: 'Tehdit',
        title: `${threats} işletme tehdit sınıfında`,
        desc:  'Yakın mesafe ve aynı mutfak. Sentiment Miner ile zayıf yönlerini tespit edin, Kampanya Stratejisti\'ne karşı kampanya brief\'i iletin.',
        cta:   'Sentiment taraması başlat',
      });
    }

    return {
      breakdown, direct, closestRivalSameCuisine, suggestions,
      total: list.length,
      cafes: cafeCount,
      fast:  fastCount,
      threats,
    };
  }

  /* ─────────────────────────────────────────────────────────────
   * Günlük somut aksiyon önerileri
   * ───────────────────────────────────────────────────────────── */
  function recommend(day, mix) {
    const recs = [];
    const w = day.weather;

    /* ── Hava bazlı ── */
    if (w.kind === 'storm') {
      recs.push({
        tag:'Operasyon', urgent:true,
        title:`${w.name} — salon talebi %${Math.round((1 - w.dineMult) * 100)} aşağıda`,
        desc:`Salon vardiyasını bir kişi azalt, paket vardiyasına bir kurye ekle. Kurye anlaşmasını bugün için %40 kapasite artırımıyla teyit et. Müşterilere "fırtına paketi" SMS bilgilendirmesi göndermeyi değerlendir.`,
        cta:'Vardiya planı oluştur',
      });
    } else if (w.kind === 'rain') {
      recs.push({
        tag:'Operasyon',
        title:`${w.name} — paket %${Math.round((w.deliMult - 1) * 100)} yukarı, salon %${Math.round((1 - w.dineMult) * 100)} aşağıda`,
        desc:`Kurye sayısını iki katına çıkarın, salon vardiyasını bir kişi azaltın. QR menüde sıcak çorba ve ana yemek kombosunu üst sıraya alın.`,
        cta:'Vardiyayı uygula',
      });
      recs.push({
        tag:'Menü',
        title:'Sıcak içecek ve çorba kombosunu öne çıkarın',
        desc:'Yağışlı günlerde sıcak çorba ve kahve, sepet ortalamasını yaklaşık %14 büyütüyor. QR menü banner alanına yerleştirin ve kasiyer ek satış scriptini etkinleştirin.',
        cta:'Banner yayınla',
      });
    } else if (w.kind === 'snow') {
      recs.push({
        tag:'Operasyon', urgent:true,
        title:`Kar yağışı — salon talebi %${Math.round((1 - w.dineMult) * 100)} aşağıda`,
        desc:`Paket sipariş kapasitesini üst sınıra çıkarın, kurye anlaşmalarını teyit edin. Ücretsiz teslimat eşiğini %30 düşürün, stokları 1.4 kat planlayın.`,
        cta:'Acil plan',
      });
    } else if (w.kind === 'clear' && w.tmax >= 28) {
      recs.push({
        tag:'Menü',
        title:`Sıcak hava (${w.tmax}°C) — soğuk içecek talebi yüksek`,
        desc:'Limonata, ice latte ve soğuk demleme stoklarını %50 artırın. Bahçe oturma alanını açın, soğuk pizza ve limonata kombosunu öne çıkarın.',
        cta:'Stok ve menü güncelle',
      });
    } else if (w.kind === 'clear' && w.tmax <= 6) {
      recs.push({
        tag:'Menü',
        title:`Soğuk hava (${w.tmax}°C) — sıcak menü talebi yüksek`,
        desc:'Çorba, sıcak çikolata ve fırın makarnaları öne çıkarın. Açık alanı ısıtıcı ile aktive edin. "Soğukta sıcak öneri" başlıklı SMS kampanyası planlayın.',
        cta:'Menü öne al',
      });
    }

    /* ── Bayram bazlı ── */
    if (day.holiday) {
      const h = day.holiday;
      if (h.type === 'dini' && /Ramazan/.test(h.name) && /1\. Gün/.test(h.name)) {
        recs.push({
          tag:'Strateji',
          title:`${h.name} — sabah düşük, akşam yoğun`,
          desc:'Sabah ve öğle saatlerinde düşük talep, akşam 19:00-22:00 arasında yaklaşık %40 pik bekleniyor. Aile menüsü ile bayram tatlısı setini öne çıkarın, personeli akşama kaydırın.',
          cta:'Aile menüsü hazırla',
        });
      } else if (h.type === 'dini' && /Kurban Bayramı 1/.test(h.name)) {
        recs.push({
          tag:'Strateji',
          title:`${h.name} — şehir dışı çıkış, talep %${Math.round((1 - h.impact) * 100)} aşağıda`,
          desc:'Birinci günde personeli azaltın, stokları 0.6 katı planlayın. 3-4. günlerde dönüş hareketiyle pik bekleniyor — prep planını bu günlere kaydırın.',
          cta:'Stok ve vardiyayı düşür',
        });
      } else if (h.type === 'dini') {
        recs.push({
          tag:'Strateji',
          title:`${h.name} — talep %${Math.round((h.impact - 1) * 100)} yukarıda`,
          desc:'Aile rezervasyonlarını öne alın; çocuk menüsü ve bayram tatlısı seti hazırlayın. Sosyal medyada bayram postu planını bugün netleştirin.',
          cta:'Set menü hazırla',
        });
      } else if (h.type === 'tema') {
        recs.push({
          tag:'Strateji',
          title:`${h.name} — özel gün talebi %${Math.round((h.impact - 1) * 100)} yukarıda`,
          desc:'Çift menüsü veya hediyeli set hazırlayın. Rezervasyon kapasitesini öncelikli açın, sosyal medyada özel gün postunu planlayın.',
          cta:'Özel set ve rezervasyon',
        });
      } else {
        recs.push({
          tag:'Strateji',
          title:`${h.name} — talep %${Math.round((h.impact - 1) * 100)} yukarıda`,
          desc:`Akşam pikinde yaklaşık %${Math.round((h.impact - 1) * 100)} artış. Personel sayısını bir kişi artırın, prep planını 1.4 katına çıkarın, sosyal medyada bayram postunu hazırlayın.`,
          cta:'Plan uygula',
        });
      }
    }

    /* ── Hafta günü ── */
    if (day.dow === 1 && !day.holiday) {
      recs.push({
        tag:'Kampanya',
        title:'Pazartesi düşüşü — kampanya günü',
        desc:'Geçmiş veride en zayıf gün. İkili menü %25 indirim kampanyasını QR menüye yerleştirin. Bahçe vardiyasını bir kişi azaltın, prep planını 0.85 katına düşürün.',
        cta:'İndirim aç',
      });
    }
    if ((day.dow === 5 || day.dow === 6) && !day.holiday) {
      recs.push({
        tag:'Operasyon',
        title:`${day.dowFull} piki — rezervasyon kapasitesi tam dolacak`,
        desc:'Akşam 19:00-22:00 vardiyasına bir garson ve bir mutfak personeli ekleyin. Stokları 1.4 katı planlayın. Kuyruk yönetimini SMS ile koordine edin.',
        cta:'Vardiyayı planla',
      });
    }

    /* ── Ramazan ayı (bayram dışı) ── */
    if (day.ramadan && !day.holiday) {
      recs.push({
        tag:'Strateji',
        title:'Ramazan ayı — iftar ve sahur talebi',
        desc:`Kişi başı iftar set menüsü ve sahur paketi pazarlayın. ${day.dow === 5 || day.dow === 6 ? 'Hafta sonu iftarında rezervasyonların dolması bekleniyor.' : 'Akşam 18:30-21:00 arası tüm masaları dolu kabul edin.'}`,
        cta:'İftar set yayınla',
      });
    }

    /* ── Çevre rakip önerileri ── */
    if (mix && mix.suggestions) {
      mix.suggestions.slice(0, 2).forEach(s => recs.push(s));
    }

    /* En az 1 öneri garanti */
    if (!recs.length) {
      recs.push({
        tag:'Standart',
        title:'Standart gün — sapmasız plan',
        desc:'Hava ve etkinlik etkisi nötr. Standart vardiya, standart prep. Boş saatleri personel eğitimi ve menü düzeni için planlayabilirsiniz.',
        cta:'Standart plan',
      });
    }
    return recs;
  }

  /* ─────────────────────────────────────────────────────────────
   * Anlatı — neden bu gün düşük/yüksek talep bekliyoruz?
   * ───────────────────────────────────────────────────────────── */
  function narrative(day) {
    const w = day.weather;
    const reasons = [];

    /* Hafta günü taban karakteri */
    const dowReason = (() => {
      if (day.dow === 6) return { label:'Cumartesi taban yoğunluğu', detail:'Cumartesi günleri haftalık ortalamanın belirgin üzerinde seyreder; akşam saatlerinde rezervasyon doluluğu standart.' };
      if (day.dow === 5) return { label:'Cuma akşam etkisi', detail:'Cuma akşamları iş çıkışı ve hafta sonu açılışıyla ortalamanın üzerinde talep gelir.' };
      if (day.dow === 0) return { label:'Pazar aile öğünü', detail:'Pazar öğle ve akşam servisleri aile gruplarıyla ortalamanın üzerinde tutar.' };
      if (day.dow === 1) return { label:'Pazartesi durgunluğu', detail:'Pazartesi geçmiş veride en zayıf gün; hem salon hem paket düşük seyreder.' };
      if (day.dow === 2) return { label:'Salı taban seviye', detail:'Salı genelde hafta içi ortalamasının biraz altında, sapmasız bir gündür.' };
      if (day.dow === 3) return { label:'Çarşamba normal seyir', detail:'Çarşamba hafta ortası ortalama talep bandında ilerler.' };
      return { label:'Perşembe yükseliş eğilimi', detail:'Perşembe hafta sonuna giriş ile birlikte talep yukarı yönlü.' };
    })();
    reasons.push(dowReason);

    /* Hava etkisi */
    if (w.kind === 'storm') {
      reasons.push({
        label:'Fırtına / şiddetli hava',
        detail:`${w.name} bekleniyor (${w.precip} mm yağış, ${w.wind} km/sa rüzgâr). Salon talebi belirgin düşer, paket ve kurye trafiği üst seviyeye çıkar.`,
      });
    } else if (w.kind === 'rain') {
      reasons.push({
        label:'Yağışlı hava',
        detail:`${w.name} (${w.precip} mm). Yağışta müşteriler dışarı çıkmak yerine paket sipariş tercih ediyor; salon %${Math.round((1 - w.dineMult) * 100)} aşağı, paket %${Math.round((w.deliMult - 1) * 100)} yukarı.`,
      });
    } else if (w.kind === 'snow') {
      reasons.push({
        label:'Kar yağışı',
        detail:`${w.name}. Salon trafiği ciddi şekilde düşer (%${Math.round((1 - w.dineMult) * 100)}), paket talebi tarihin üstünde olabilir; kurye kapasitesi kritik.`,
      });
    } else if (w.kind === 'clear' && w.tmax >= 28) {
      reasons.push({
        label:`Sıcak hava (${w.tmax}°C)`,
        detail:'Açık ve sıcak günlerde bahçe oturma kapasitesi dolar; soğuk içecek satışı belirgin yükselir.',
      });
    } else if (w.kind === 'clear' && w.tmax <= 6) {
      reasons.push({
        label:`Soğuk hava (${w.tmax}°C)`,
        detail:'Soğuk açık günlerde sıcak menü ve kapalı oturma talebi yükselir; salon dolar, paket talebi de hafifçe artar.',
      });
    } else if (w.kind === 'clear') {
      reasons.push({
        label:`Açık hava (${w.tmin}° / ${w.tmax}°)`,
        detail:'Açık ve ılıman hava müşterileri dışarı çıkmaya teşvik eder; salon talebi hafif yukarı, paket sapmasız.',
      });
    } else {
      reasons.push({
        label:`${w.name}`,
        detail:`Hava (${w.tmin}° / ${w.tmax}°) talep üzerinde belirgin etki yaratmıyor; salon ve paket sapmasız ilerler.`,
      });
    }

    /* Bayram / özel gün */
    if (day.holiday) {
      const h = day.holiday;
      const pct = Math.round((h.impact - 1) * 100);
      let detail;
      if (h.type === 'dini' && /Ramazan/.test(h.name) && /1\. Gün/.test(h.name)) {
        detail = 'Bayram sabahı aile içi geçer, sokak ve restoran trafiği düşer; akşam ziyaretleriyle pik gelir. Net etkisi gün ortalamasında düşüş.';
      } else if (h.type === 'dini' && /Kurban Bayramı 1/.test(h.name)) {
        detail = 'Kurban Bayramı 1. günü şehir dışına çıkış yoğun, restoran trafiği ciddi şekilde düşer. Talep ortalamanın altına iner.';
      } else if (h.type === 'dini') {
        detail = `Bayram günü; aile rezervasyonları ve ziyaret trafiği ile ortalamanın %${Math.abs(pct)} ${pct >= 0 ? 'üzerine' : 'altına'} çıkar.`;
      } else if (h.type === 'tema') {
        detail = `Özel gün; çift menüsü ve hediyeli set siparişleriyle akşam pikinde %${pct} artış öngörülüyor.`;
      } else {
        detail = `Resmi tatil; akşam pikinde ortalamanın %${pct} üzerine çıkma eğilimi var.`;
      }
      reasons.push({ label: h.name, detail });
    }

    /* Ramazan ayı (bayram dışı) */
    if (day.ramadan && !day.holiday) {
      reasons.push({
        label:'Ramazan ayı',
        detail:'İftar 18:30-21:00 arası tüm masaları doldurur; sahur paketi paket cephesinde ek hareket yaratır. Net etki: ortalamada hafif yukarı.',
      });
    }

    /* Özet — load seviyesine göre */
    const summaries = {
      peak:   `${day.dowFull} için ${day.delta >= 0 ? '+' : ''}${day.delta}% sapma — pik gün. Standart hazırlığa göre kapasite artırımı şart.`,
      high:   `${day.dowFull} ortalamanın belirgin üzerinde (${day.delta >= 0 ? '+' : ''}${day.delta}%). Vardiya ve stok 1.2-1.4 katı planlanmalı.`,
      normal: `${day.dowFull} sapmasız bir gün (${day.delta >= 0 ? '+' : ''}${day.delta}%). Standart vardiya ve prep yeterli.`,
      low:    `${day.dowFull} ortalamanın altında (${day.delta}%). Personel ve stoğu hafifçe düşür, kampanya ile boşluğu doldur.`,
      crash:  `${day.dowFull} talep ciddi şekilde düşük (${day.delta}%). Vardiya ve stok 0.6-0.7 katına çekilmeli, kurye kapasitesi tetikte.`,
    };

    return {
      summary: summaries[day.load] || summaries.normal,
      reasons,
    };
  }

  return {
    forecast14, recommend, competitorMix, narrative,
    holidayFor, isInRamadan, fetchWeather, wx,
    DOW_FULL, DOW_NAME,
    _ymd: ymd,
  };
})();
