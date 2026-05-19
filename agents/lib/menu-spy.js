/* ─── MenuSpy · Menü Casusu kütüphanesi ───────────────────────────
 * 1) Önbellekteki rakip AI analizlerinden menü zekâsı çıkarır
 *    (review-tabanlı menu_tahmini + siklikla_bahsedilen_urunler)
 * 2) Tek tıkla Gemini + Google Search ile gerçek menü/fiyat araştırması
 * 3) Sonuçları localStorage'da 21 gün cache'ler
 * ───────────────────────────────────────────────────────────────── */

const MenuSpy = (() => {

  /* ─── Bizim menümüz (Sensei Devil's Pizza Makarna & Coffee) ─── */
  const OUR_MENU = [
    // Pizza
    { ad: 'Margherita Pizza',       kategori: 'pizza',   fiyat: 180 },
    { ad: 'Pepperoni Pizza',        kategori: 'pizza',   fiyat: 220 },
    { ad: 'Sucuklu Pizza',          kategori: 'pizza',   fiyat: 210 },
    { ad: 'Quattro Formaggi Pizza', kategori: 'pizza',   fiyat: 240 },
    { ad: 'Truffle Pizza',          kategori: 'pizza',   fiyat: 290 },
    { ad: 'Tavuklu BBQ Pizza',      kategori: 'pizza',   fiyat: 220 },
    // Makarna
    { ad: 'Penne Arrabbiata',       kategori: 'makarna', fiyat: 160 },
    { ad: 'Spaghetti Carbonara',    kategori: 'makarna', fiyat: 175 },
    { ad: 'Fettuccine Alfredo',     kategori: 'makarna', fiyat: 175 },
    { ad: 'Penne Bolognese',        kategori: 'makarna', fiyat: 170 },
    { ad: 'Lasagna',                kategori: 'makarna', fiyat: 195 },
    // Kahve
    { ad: 'Americano',              kategori: 'kahve',   fiyat: 65  },
    { ad: 'Latte',                  kategori: 'kahve',   fiyat: 75  },
    { ad: 'Cappuccino',             kategori: 'kahve',   fiyat: 75  },
    { ad: 'Mocha',                  kategori: 'kahve',   fiyat: 90  },
    { ad: 'Türk Kahvesi',           kategori: 'kahve',   fiyat: 55  },
    { ad: 'Filtre Kahve',           kategori: 'kahve',   fiyat: 60  },
    // Salata
    { ad: 'Sezar Salata',           kategori: 'salata',  fiyat: 145 },
    { ad: 'Akdeniz Salata',         kategori: 'salata',  fiyat: 130 },
    // Tatlı
    { ad: 'Tiramisu',               kategori: 'tatli',   fiyat: 110 },
    { ad: 'Brownie',                kategori: 'tatli',   fiyat: 95  },
    { ad: 'Cheesecake',             kategori: 'tatli',   fiyat: 105 },
  ];

  /* ─── Kategori çıkarımı (keyword tabanlı) ─── */
  const CATEGORY_KEYWORDS = {
    pizza:    ['pizza','margherita','margarita','pepperoni','sucuk','quattro','formaggi','calzone','funghi','prosciutto','vejetaryen','vegan pizza','truffle pizza'],
    makarna:  ['makarna','spagetti','spaghetti','penne','fettuccine','tagliatelle','lasagna','lazanya','rigatoni','farfalle','ravioli','tortellini','carbonara','bolognese','alfredo','arrabbiata','pomodoro','pesto','linguine'],
    kahve:    ['kahve','espresso','americano','latte','cappuccino','mocha','macchiato','flat white','cortado','türk kahvesi','filtre','soğuk demleme','cold brew','frappuccino','iced coffee','iced latte'],
    icecek:   ['çay','soda','limonata','smoothie','milkshake','meyve suyu','meşrubat','kola','ayran','su','sıcak çikolata','matcha'],
    salata:   ['salata','sezar','caesar','akdeniz','quinoa','greek','ton balıklı','tavuk salata','salad'],
    tatli:    ['tatlı','tiramisu','brownie','cheesecake','sufle','soufflé','baklava','künefe','muhallebi','kazandibi','sütlaç','dondurma','waffle','pancake','panna cotta','kek','pasta','cake','mousse','pudding'],
    sandwic:  ['burger','hamburger','sandwich','sandviç','tost','panini','wrap','dürüm','bagel','club sandwich'],
    kahvalti: ['kahvaltı','breakfast','omelet','omelette','menemen','sahanda yumurta','granola','yoğurt kase','pancake','tost ekmeği','kruvasan','croissant'],
    aperatif: ['patates','soğan halka','onion ring','mozzarella stick','nugget','kanat','wings','nachos','meze','aperatif','starter','başlangıç'],
  };

  function categorize(name) {
    if (!name) return 'diger';
    const n = name.toLowerCase().trim();
    for (const [cat, keys] of Object.entries(CATEGORY_KEYWORDS)) {
      if (keys.some(k => n.includes(k))) return cat;
    }
    return 'diger';
  }

  function categoryLabel(cat) {
    return ({
      pizza:'Pizza', makarna:'Makarna', kahve:'Kahve', icecek:'İçecek',
      salata:'Salata', tatli:'Tatlı', sandwic:'Sandviç & Burger',
      kahvalti:'Kahvaltı', aperatif:'Aperatif', diger:'Diğer',
    })[cat] || cat;
  }

  /* ─── Normalize: aynı ürünü farklı yazımları eşleştir ─── */
  function normalizeName(name) {
    return (name || '')
      .toLowerCase()
      .replace(/[ıİ]/g,'i').replace(/[şŞ]/g,'s').replace(/[çÇ]/g,'c')
      .replace(/[ğĞ]/g,'g').replace(/[üÜ]/g,'u').replace(/[öÖ]/g,'o')
      .replace(/[^a-z0-9 ]/g,' ')
      .replace(/\s+/g,' ')
      .trim();
  }

  /* ─── Yorumlardan elde edilen menü verilerini topla ─── */
  function aggregate(competitors, opts = {}) {
    const ourMenu = opts.ourMenu || OUR_MENU;
    const allItems = new Map(); // norm -> { name, count, rivalNames:Set, category }
    const perRival = new Map(); // rivalName -> { items:[], priceFeel, score, c }
    const priceFeel = { ucuz:0, uygun:0, normal:0, pahali:0, bilinmiyor:0 };
    let analyzed = 0;

    for (const c of competitors) {
      const cache = (typeof cdCacheLoad === 'function') ? cdCacheLoad(c) : null;
      const ai = cache?.ai;
      if (!ai) continue;
      analyzed++;

      // Bu rakibe ait menü işaretleri
      const items = [];
      const seen = new Set();
      const addItem = (raw) => {
        const norm = normalizeName(raw);
        if (!norm || norm.length < 3 || seen.has(norm)) return;
        seen.add(norm);
        const cat = categorize(raw);
        items.push({ name: raw, norm, category: cat });
        const cur = allItems.get(norm) || { name: raw, count: 0, rivalNames: new Set(), category: cat };
        cur.count++;
        cur.rivalNames.add(c.name);
        // Daha güzel yazılmış adı tut (büyük harfli, eğer çok kısa ise değiştirme)
        if (raw.length > cur.name.length && /[A-ZĞŞÇÖÜİ]/.test(raw)) cur.name = raw;
        allItems.set(norm, cur);
      };

      (ai.menu_tahmini || []).forEach(addItem);
      (ai.siklikla_bahsedilen_urunler || []).forEach(addItem);

      // Fiyat algı
      const fa = (ai.fiyat_algisi || 'bilinmiyor').toLowerCase();
      if (fa.includes('ucuz') || fa.includes('uygun')) priceFeel.uygun++;
      else if (fa.includes('pahalı') || fa.includes('pahali')) priceFeel.pahali++;
      else if (fa.includes('normal')) priceFeel.normal++;
      else priceFeel.bilinmiyor++;

      perRival.set(c.name, {
        c,
        items,
        priceFeel: ai.fiyat_algisi || 'bilinmiyor',
        threat: ai.tehdit_seviyesi || 'düşük',
        rating: cache?.place?.rating || c.google?.rating || 0,
        reviews: cache?.place?.reviewCount || c.google?.reviewCount || 0,
      });
    }

    // Top items sıralama
    const topItems = Array.from(allItems.values())
      .map(x => ({ ...x, rivals: Array.from(x.rivalNames) }))
      .sort((a,b) => b.count - a.count);

    // Kategoriye göre grupla
    const byCategory = {};
    topItems.forEach(it => {
      if (!byCategory[it.category]) byCategory[it.category] = [];
      byCategory[it.category].push(it);
    });

    // Bizim menü normleri
    const ourNorms = new Set(ourMenu.map(m => normalizeName(m.ad)));
    const ourCats  = new Set(ourMenu.map(m => m.kategori));

    // Eksik (rakiplerde var, bizde yok)
    const gaps = topItems
      .filter(it => it.count >= 2 && !ourNorms.has(it.norm))
      .slice(0, 15);

    // Sadece bizde olan
    const ourOnly = ourMenu.filter(m => !allItems.has(normalizeName(m.ad)));

    // Kategori bazlı kapsama (bizim ürün sayımız vs rakiplerin)
    const coverage = {};
    Object.keys(CATEGORY_KEYWORDS).concat(['diger']).forEach(cat => {
      const ours  = ourMenu.filter(m => m.kategori === cat).length;
      const rival = (byCategory[cat] || []).length;
      if (ours || rival) coverage[cat] = { ours, rival };
    });

    return {
      analyzed,
      totalCompetitors: competitors.length,
      uniqueItems: allItems.size,
      topItems,
      byCategory,
      gaps,
      ourOnly,
      coverage,
      priceFeel,
      perRival: Array.from(perRival.values()),
    };
  }

  /* ─── localStorage cache (21 gün) ─── */
  const RESEARCH_TTL_MS = 21 * 24 * 60 * 60 * 1000;
  function cacheKey(c) {
    return `baklava.menuspy.${c.osmId || c.id || (c.name + ':' + c.lat + ',' + c.lng)}`;
  }
  function loadResearch(c) {
    // 1) Exact key match in menuspy cache
    try {
      const raw = localStorage.getItem(cacheKey(c));
      if (raw) {
        const v = JSON.parse(raw);
        if (v?.ts && (Date.now() - v.ts) <= RESEARCH_TTL_MS) return v;
      }
    } catch {}
    // 2) gcache → menuspy field (Supabase-synced)
    try {
      const gc = (typeof cdCacheLoad === 'function') ? cdCacheLoad(c) : null;
      if (gc?.menuspy?.ts && (Date.now() - gc.menuspy.ts) <= RESEARCH_TTL_MS) return gc.menuspy;
      // 2b) gcache root level: bazı eski sürümler doğrudan sosyal_medya/menu'yı gcache'e yazmış olabilir
      if (gc?.sosyal_medya) return gc;
    } catch {}
    // 3) Name-based fallback: scan all menuspy keys for matching name
    try {
      const target = (c.name || '').toLowerCase();
      if (target) {
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (!k || !k.startsWith('baklava.menuspy.')) continue;
          const raw = localStorage.getItem(k);
          if (!raw) continue;
          const v = JSON.parse(raw);
          if (!v?.ts || (Date.now() - v.ts) > RESEARCH_TTL_MS) continue;
          // Key may contain competitor name
          if (k.toLowerCase().includes(target)) return v;
        }
      }
    } catch {}
    return null;
  }
  function saveResearch(c, payload) {
    const obj = { ts: Date.now(), ...payload };
    try {
      localStorage.setItem(cacheKey(c), JSON.stringify(obj));
    } catch {}
    // gcache'e de yaz → Supabase'e otomatik senkron olur
    try {
      if (typeof cdCacheSave === 'function') cdCacheSave(c, { menuspy: obj });
    } catch {}
  }

  /* ─── Gemini + Google Search ile gerçek menü araştırması ─── */
  async function researchOnline(c, opts = {}) {
    if (!opts.force) {
      const cached = loadResearch(c);
      if (cached) return { ...cached, fromCache: true };
    }
    const keys = (typeof GoogleServices !== 'undefined') ? GoogleServices.keys : null;
    if (!keys || !keys.gemini) throw new Error('Gemini API anahtarı yok. Önce ayarlardan ekleyin.');

    const ourName = (typeof MOCK !== 'undefined' && MOCK.restaurantLocation?.name) || "Sensei Devil's";
    const websiteHint = c.website ? `Resmi web sitesi: ${c.website}` : '';
    const addressHint = c.address ? `Adres: ${c.address}` : 'Bölge: Çukurambar / Çankaya / Ankara';

    const prompt = `Sen bir restoran rekabet istihbarat uzmanısın.
Görev: "${c.name}" isimli işletmeyi web'den 360° araştır. Bizim restoranımız: "${ourName}". Aynı bölgedeyiz.
${addressHint}
${websiteHint}

ARAŞTIRMA KAYNAKLARI (sırayla dene, hepsini kullan):
1. Yemeksepeti.com  2. Trendyol Yemek (yemek.trendyol.com)  3. Getir Yemek (getir.com/yemek)
4. Resmi web sitesi  5. Google Maps menü kartı + fotoğraflar
6. Instagram (instagram.com/[handle]) — bio, son post temaları, takipçi
7. Facebook business sayfası  8. TripAdvisor / Foursquare / Zomato (varsa)
9. Haber/blog yazıları, food blogger içerikleri

ÇIKTI: SADECE JSON. Kod fence/metin EKLEME. Eksik alanları null veya [] bırak:
{
  "kaynak": "yemeksepeti.com / trendyol.com / official_site / instagram / google_maps / multiple / not_found",
  "kaynak_url": "https://... (ana kaynak)",
  "guvenirlik": "yuksek | orta | dusuk",
  "guvenirlik_aciklama": "1 cümle: kaç farklı kaynaktan teyit edildi",

  "marka_profili": {
    "konum": "premium | orta-ust | orta | uygun | ekonomik",
    "konsept": "1 cümle: ne tip mekan, hangi misyon (ör. 'New York stili pizza house')",
    "hedef_kitle": "kim (ör. 'genç profesyoneller, aileler')",
    "atmosfer": ["açıklayıcı 3-5 etiket: cosy, modern, fast-casual, fine-dining, vb"]
  },

  "menu": [
    { "ad": "Margherita Pizza", "kategori": "pizza|makarna|kahve|icecek|salata|tatli|sandwic|kahvalti|aperatif|diger", "fiyat": 180, "para": "TL", "not": "açıklayıcı not" }
  ],
  "ortalama_fiyat": { "pizza": 200, "makarna": 150, "kahve": 80 },
  "fiyat_araligi_per_kisi": { "min": 150, "max": 350 },

  "imza_urunler": ["en sevilen 3-5 ürün (yorumlar/IG'den)"],
  "yeni_eklenenler": ["son aylarda menüye eklenen ürünler (varsa)"],
  "kampanya": ["aktif kampanya/indirim/combo (varsa, fiyat dahil)"],
  "sezonluk": ["sezonluk öne çıkan ürünler/promo (varsa)"],

  "diyet_secenekleri": {
    "vejetaryen": true|false|null,
    "vegan": true|false|null,
    "glutensiz": true|false|null,
    "laktozsuz": true|false|null,
    "cocuk_menusu": true|false|null
  },

  "paket_servis": {
    "platformlar": ["yemeksepeti","trendyol","getir","migros_yemek","kendi_kanali"],
    "kendi_paket_sitesi": "https://... veya null",
    "min_sepet": null,
    "teslimat_ucreti": null
  },

  "sosyal_medya": {
    "instagram_handle": "@username (varsa)",
    "instagram_url": "https://instagram.com/...",
    "tahmini_takipci": "ör: '12.5K', '3.8K' (Gemini bulabildiğinde)",
    "post_sikligi": "haftalik | aylik | duzensiz | bilinmiyor",
    "son_post_temalari": ["son aylarda IG'de öne çıkan 3-5 tema (yeni ürün, kampanya, atmosfer fotoğrafı vs.)"],
    "facebook_url": null,
    "tiktok_handle": null
  },

  "fiziksel": {
    "kapasite_tahmini": "ör: '40-50 kişi' veya null",
    "rezervasyon": true|false|null,
    "park_yeri": true|false|null,
    "açik_alan": true|false|null
  },

  "guclu_sinyaller": ["yorumlar/web'de en çok övülen 2-4 nokta"],
  "zayif_sinyaller": ["yorumlar/web'de eleştirilen 2-4 nokta"],

  "vs_${normalizeName(ourName).replace(/ /g,'_').slice(0,28)}": {
    "fiyat": "daha pahali | benzer | daha ucuz | bilinmiyor",
    "menu_genisligi": "daha geniş | benzer | daha dar | bilinmiyor",
    "marka_gucu": "daha güçlü | benzer | daha zayıf | bilinmiyor",
    "ozet": "1-2 cümle: bize göre konumu"
  },

  "ozet": "2-3 cümle: tip, fiyat, dikkat çeken nokta, rekabet tehdidi",
  "aksiyon_onerileri": [
    "Bu rakibe karşı somut bir eylem (ör. 'X ürününü menüye eklemeyi değerlendir')",
    "..."
  ]
}

KURAL: Maksimum 35 menü kalemi. Fiyatları sayı yaz, bilmiyorsan null. Tahmin ettiğin yerleri 'not'a yaz. Eğer hiçbir kaynakta menü bulamazsan menu=[] ve özette ne aradığını/neden bulunmadığını yaz.`;

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(keys.gemini)}`;
    const body = {
      contents: [{ parts: [{ text: prompt }] }],
      tools: [{ google_search: {} }],
      generationConfig: {
        temperature: 0.3,
        maxOutputTokens: 16384,
      },
    };

    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      const t = await res.text();
      throw new Error('Gemini ' + res.status + ': ' + t.slice(0, 200));
    }
    const j = await res.json();
    const text = j.candidates?.[0]?.content?.parts?.map(p => p.text).filter(Boolean).join('\n') || '';
    if (!text) throw new Error('Gemini boş yanıt döndü.');

    // JSON'u text'ten çıkar (fence olabilir)
    let parsed;
    try { parsed = JSON.parse(text); }
    catch {
      const m = text.match(/```json\s*([\s\S]+?)\s*```/) || text.match(/(\{[\s\S]+\})/);
      if (m) {
        try { parsed = JSON.parse(m[1]); } catch (e) {}
      }
    }
    if (!parsed) throw new Error('Gemini JSON parse edilemedi: ' + text.slice(0, 220));

    // Grounding metadata: Gemini'nin hangi kaynaklardan beslendiği
    const gmeta = j.candidates?.[0]?.groundingMetadata;
    const sources = (gmeta?.groundingChunks || [])
      .map(ch => ({ url: ch.web?.uri || '', title: ch.web?.title || '' }))
      .filter(s => s.url);

    const result = { ...parsed, sources, ranAt: new Date().toISOString() };
    saveResearch(c, result);
    return result;
  }

  /* ─── Bulk: tüm rakipleri paralel araştır ─── */
  async function researchAll(competitors, opts = {}) {
    const concurrency = opts.concurrency || 12; // Tier 1 Gemini (200 RPM) için paralel
    const force = !!opts.force;
    const onProgress = opts.onProgress || (() => {});
    const targets = competitors.slice();
    const results = new Map();
    const errors = new Map();
    let done = 0;

    async function worker() {
      while (targets.length) {
        const c = targets.shift();
        if (!c) return;
        try {
          // Force=true ise cache'i yok say; aksi halde cache varsa atla
          if (!force) {
            const cached = loadResearch(c);
            if (cached) {
              results.set(c.name, { ...cached, fromCache: true });
              done++;
              onProgress({ done, total: competitors.length, current: c.name, status: 'cached' });
              continue;
            }
          }
          onProgress({ done, total: competitors.length, current: c.name, status: 'running' });
          const res = await researchOnline(c, { force });
          results.set(c.name, res);
          done++;
          onProgress({ done, total: competitors.length, current: c.name, status: 'ok' });
        } catch (e) {
          errors.set(c.name, e.message || String(e));
          done++;
          onProgress({ done, total: competitors.length, current: c.name, status: 'error', error: e.message });
        }
        // Gemini'nin kendi global rate limiter'ı var; ek bekleme yok
      }
    }

    const workers = Array.from({ length: concurrency }, () => worker());
    await Promise.all(workers);
    return { results, errors };
  }

  /* ─── Araştırma sonuçlarını karşılaştır (comparison view için) ─── */
  function buildComparison(competitors) {
    const rows = [];
    for (const c of competitors) {
      const r = loadResearch(c);
      if (!r) continue;
      const sm = r.sosyal_medya || {};
      const mp = r.marka_profili || {};
      const ds = r.diyet_secenekleri || {};
      const ps = r.paket_servis || {};
      const fa = r.fiyat_araligi_per_kisi || {};
      rows.push({
        c,
        name: c.name,
        konum: mp.konum || '—',
        konsept: mp.konsept || '—',
        hedef: mp.hedef_kitle || '—',
        ig: sm.instagram_handle || '',
        igUrl: sm.instagram_url || '',
        takipci: sm.tahmini_takipci || '—',
        menuCount: (r.menu || []).length,
        imza: r.imza_urunler || [],
        kampanya: (r.kampanya || []).length,
        platformlar: ps.platformlar || [],
        diyet: Object.entries(ds).filter(([,v]) => v === true).map(([k]) => k),
        fiyatMin: fa.min || null,
        fiyatMax: fa.max || null,
        ozet: r.ozet || '',
        guvenirlik: r.guvenirlik || '—',
        ranAt: r.ranAt,
      });
    }
    return rows;
  }

  return {
    OUR_MENU,
    categorize,
    categoryLabel,
    normalizeName,
    aggregate,
    researchOnline,
    researchAll,
    buildComparison,
    loadResearch,
    saveResearch,
    CATEGORY_KEYWORDS,
  };
})();
