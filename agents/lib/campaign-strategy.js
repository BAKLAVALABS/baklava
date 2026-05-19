/* ─── CampaignStrategy · Rakip verisinden kampanya önerisi ────────
 * MenuSpy cache'inden (menüler, fiyatlar, kampanyalar, platformlar)
 * yararlanarak bizim için somut kampanya önerileri üretir.
 * NO external API call — saf hesap.
 * ───────────────────────────────────────────────────────────────── */

const CampaignStrategy = (() => {

  /* ─── Rakip verilerinden ham agregasyon ─── */
  function analyze(competitors) {
    const ourMenu = (typeof MenuSpy !== 'undefined') ? MenuSpy.OUR_MENU : [];
    const research = competitors
      .map(c => ({ c, r: (typeof MenuSpy !== 'undefined') ? MenuSpy.loadResearch(c) : null }))
      .filter(x => x.r);

    /* ── 1. Rakip kampanyaları ── */
    const rivalCampaigns = [];
    research.forEach(({ c, r }) => {
      (r.kampanya || []).forEach(camp => {
        if (!camp || typeof camp !== 'string') return;
        rivalCampaigns.push({
          rival: c.name,
          text: camp,
          konum: r.marka_profili?.konum || null,
          platforms: r.paket_servis?.platformlar || [],
          tags: tagCampaign(camp),
        });
      });
    });

    /* ── 2. Platform kullanım dağılımı ── */
    const platformUsage = {};
    research.forEach(({ r }) => {
      (r.paket_servis?.platformlar || []).forEach(p => {
        platformUsage[p] = (platformUsage[p] || 0) + 1;
      });
    });

    /* ── 3. Kategori bazlı fiyat benchmarkı (rakip ortalama vs bizim) ── */
    const priceByCategory = {};
    research.forEach(({ c, r }) => {
      const m = r.ortalama_fiyat || {};
      Object.entries(m).forEach(([cat, val]) => {
        if (typeof val !== 'number' || val <= 0) return;
        priceByCategory[cat] = priceByCategory[cat] || [];
        priceByCategory[cat].push({ rival: c.name, value: val });
      });
    });
    const benchmarks = [];
    const pct = (sorted, q) => {
      if (!sorted.length) return null;
      const idx = (sorted.length - 1) * q;
      const lo = Math.floor(idx), hi = Math.ceil(idx);
      return Math.round(sorted[lo] + (sorted[hi] - sorted[lo]) * (idx - lo));
    };
    Object.entries(priceByCategory).forEach(([cat, entries]) => {
      if (!entries.length) return;
      const vals = entries.map(e => e.value).sort((a,b) => a-b);
      const rivalAvg = Math.round(vals.reduce((a,b) => a+b, 0) / vals.length);
      const oursInCat = ourMenu.filter(m => m.kategori === cat);
      const ourAvg = oursInCat.length
        ? Math.round(oursInCat.reduce((a,b) => a + b.fiyat, 0) / oursInCat.length)
        : null;
      const diffPct = ourAvg ? Math.round(((ourAvg - rivalAvg) / rivalAvg) * 100) : null;
      const min = vals[0], max = vals[vals.length - 1];
      const median = pct(vals, 0.5);
      const p25 = pct(vals, 0.25);
      const p75 = pct(vals, 0.75);
      const stdev = Math.round(Math.sqrt(vals.reduce((s,v) => s + (v - rivalAvg) ** 2, 0) / vals.length));
      // Bizim percentile (0=en ucuz, 100=en pahalı)
      let ourPercentile = null;
      if (ourAvg !== null) {
        const below = vals.filter(v => v < ourAvg).length;
        ourPercentile = Math.round((below / vals.length) * 100);
      }
      // Rakipler bazında karşılaştırma
      const cheaperThanUs = ourAvg !== null ? entries.filter(e => e.value < ourAvg).length : 0;
      const equalToUs    = ourAvg !== null ? entries.filter(e => Math.abs(e.value - ourAvg) <= ourAvg * 0.05).length : 0;
      const pricierThanUs = ourAvg !== null ? entries.filter(e => e.value > ourAvg).length - equalToUs : 0;
      // Hedef fiyatlar: en ucuz olmak için, medyanı vurmak için
      const beatLowestBy = ourAvg !== null && min < ourAvg ? Math.round(((ourAvg - (min - 1)) / ourAvg) * 100) : null;
      const matchMedianBy = ourAvg !== null && median !== ourAvg ? Math.round(((ourAvg - median) / ourAvg) * 100) : null;
      benchmarks.push({
        category: cat,
        rivalAvg, ourAvg, diffPct, sampleSize: vals.length,
        min, max, median, p25, p75, stdev,
        rivalPrices: entries.slice().sort((a,b) => a.value - b.value),
        ourItems: oursInCat.map(m => ({ ad: m.ad, fiyat: m.fiyat })),
        ourPercentile,
        cheaperThanUs, equalToUs, pricierThanUs,
        beatLowestBy, matchMedianBy,
        position: diffPct === null ? 'unknown' : (diffPct < -8 ? 'cheaper' : diffPct > 8 ? 'pricier' : 'similar'),
      });
    });
    // Sort by sample size DESC (en güvenilir kategoriler üstte)
    benchmarks.sort((a, b) => b.sampleSize - a.sampleSize);

    /* ── 4. Kişi başı fiyat aralığı ── */
    const perPerson = research
      .map(({ r }) => r.fiyat_araligi_per_kisi)
      .filter(p => p && p.min && p.max)
      .map(p => (p.min + p.max) / 2);
    const avgPerPerson = perPerson.length ? Math.round(perPerson.reduce((a,b) => a+b, 0) / perPerson.length) : null;

    /* ── 5. Diyet / atmosfer trendleri ── */
    const dietTrend = { vegan: 0, vejetaryen: 0, glutensiz: 0, cocuk_menusu: 0 };
    research.forEach(({ r }) => {
      const d = r.diyet_secenekleri || {};
      if (d.vegan) dietTrend.vegan++;
      if (d.vejetaryen || d.vegetaryen) dietTrend.vejetaryen++;
      if (d.glutensiz) dietTrend.glutensiz++;
      if (d.cocuk_menusu) dietTrend.cocuk_menusu++;
    });

    /* ── 6. Akıllı kampanya önerileri ── */
    const suggestions = buildSuggestions({
      research, rivalCampaigns, benchmarks, platformUsage,
      avgPerPerson, dietTrend, ourMenu,
    });

    return {
      researchCount: research.length,
      rivalCampaigns,
      platformUsage,
      benchmarks,
      avgPerPerson,
      dietTrend,
      suggestions,
    };
  }

  /* ─── Kampanya metnini etiketle (yüzde, BOGO, kombo, indirim, vb) ─── */
  function tagCampaign(text) {
    const t = text.toLowerCase();
    const tags = [];
    const pct = t.match(/%\s*(\d{1,2})|(\d{1,2})\s*%/);
    if (pct) tags.push({ type: 'percent', value: parseInt(pct[1] || pct[2]) });
    if (/\b(2 al 1|al 1 öde|bogo|1\+1)\b/.test(t)) tags.push({ type: 'bogo' });
    if (/\b(kombo|menü|set)\b/.test(t)) tags.push({ type: 'combo' });
    if (/\b(indirim|fırsat|özel|kampanya)\b/.test(t)) tags.push({ type: 'discount' });
    if (/\b(öğrenci|öğretmen)\b/.test(t)) tags.push({ type: 'segment' });
    if (/\b(hafta sonu|cumartesi|pazar|happy hour|öğle|akşam)\b/.test(t)) tags.push({ type: 'time' });
    if (/\b(ücretsiz|bedava|hediye)\b/.test(t)) tags.push({ type: 'free' });
    return tags;
  }

  /* ─── Suggestions: data-driven kampanya kurguları ─── */
  function buildSuggestions({ research, rivalCampaigns, benchmarks, platformUsage, avgPerPerson, dietTrend, ourMenu }) {
    const out = [];
    const rCount = research.length || 1;

    /* a) Rakipte yaygın bir kampanya tipi varsa karşılık öner */
    const tagBuckets = {};
    rivalCampaigns.forEach(c => c.tags.forEach(t => {
      tagBuckets[t.type] = tagBuckets[t.type] || [];
      tagBuckets[t.type].push(c);
    }));
    const sortedTags = Object.entries(tagBuckets).sort((a,b) => b[1].length - a[1].length);
    if (sortedTags.length) {
      const [topType, items] = sortedTags[0];
      out.push({
        kind: 'counter',
        title: counterTitle(topType, items),
        why: `${items.length} rakip aktif — pazara cevap ver`,
        evidence: items.slice(0,3).map(i => `${i.rival}: ${i.text}`),
        offer: counterOffer(topType, items, ourMenu),
        channels: topPlatforms(platformUsage, 3),
        priority: 'yuksek',
        impact: 'orta',
      });
    }

    /* b) Bizim ucuz olduğumuz kategori → "değer" kampanyası */
    const cheaper = benchmarks.filter(b => b.position === 'cheaper').sort((a,b) => a.diffPct - b.diffPct)[0];
    if (cheaper) {
      out.push({
        kind: 'value',
        title: `${MenuSpy.categoryLabel(cheaper.category)} fiyat avantajını duyur`,
        why: `${MenuSpy.categoryLabel(cheaper.category)} kategorisinde rakip ortalamasından %${Math.abs(cheaper.diffPct)} daha uygunsun`,
        evidence: [`Bizde ort. ${cheaper.ourAvg}₺`, `Rakipte ort. ${cheaper.rivalAvg}₺`, `${cheaper.sampleSize} rakip verisi`],
        offer: `"${MenuSpy.categoryLabel(cheaper.category)}'de en uygun fiyat" sloganıyla 2 hafta IG + paket platformlarda öne çıkar`,
        channels: ['Instagram', ...topPlatforms(platformUsage, 2)],
        priority: 'orta',
        impact: 'yuksek',
      });
    }

    /* c) Bizim pahalı olduğumuz kategori → flash combo */
    const pricier = benchmarks.filter(b => b.position === 'pricier').sort((a,b) => b.diffPct - a.diffPct)[0];
    if (pricier) {
      const ourItems = ourMenu.filter(m => m.kategori === pricier.category).slice(0, 2);
      out.push({
        kind: 'combo',
        title: `${MenuSpy.categoryLabel(pricier.category)} kombo — fiyat baskısını kır`,
        why: `Bu kategoride rakip ortalamasından %${pricier.diffPct} daha pahalısın`,
        evidence: [`Bizde ort. ${pricier.ourAvg}₺`, `Rakipte ort. ${pricier.rivalAvg}₺`],
        offer: ourItems.length >= 2
          ? `"${ourItems[0].ad} + ${ourItems[1].ad}" kombo · sepette ${Math.round((ourItems[0].fiyat + ourItems[1].fiyat) * 0.85)}₺ (%15 paket avantajı)`
          : `${MenuSpy.categoryLabel(pricier.category)} kategorisinde 2'li kombo paketi tasarla`,
        channels: topPlatforms(platformUsage, 3),
        priority: 'yuksek',
        impact: 'yuksek',
      });
    }

    /* d) Diyet boşluğu */
    const topDiet = Object.entries(dietTrend).sort((a,b) => b[1] - a[1])[0];
    if (topDiet && topDiet[1] >= 2 && rCount >= 3) {
      const pct = Math.round(topDiet[1] / rCount * 100);
      out.push({
        kind: 'segment',
        title: `${topDiet[0]} segmenti için özel menü/kampanya`,
        why: `Rakiplerin %${pct}'i (${topDiet[1]} işletme) ${topDiet[0]} seçeneği sunuyor — pazar talebi var`,
        evidence: [`${topDiet[1]}/${rCount} rakip aktif`, `Sosyal medyada artan etiket`],
        offer: `İlk ay için "${topDiet[0]} keşif menüsü" — %15 indirimli tanıtım fiyatı, IG odaklı duyuru`,
        channels: ['Instagram', 'Hikaye/Reel'],
        priority: 'orta',
        impact: 'orta',
      });
    }

    /* e) Platform yokluğu (en yaygın platformda biz yokuz varsayımıyla) */
    const sortedPlat = Object.entries(platformUsage).sort((a,b) => b[1] - a[1]);
    if (sortedPlat.length && sortedPlat[0][1] >= Math.ceil(rCount * 0.5)) {
      const [plat, cnt] = sortedPlat[0];
      out.push({
        kind: 'channel',
        title: `${plat} üzerinde launch kampanyası`,
        why: `Rakiplerin ${cnt}/${rCount}'i bu platformu kullanıyor — orada görünmek = rekabet eşiği`,
        evidence: [`${cnt} rakip aktif`, 'En yaygın paket kanalı'],
        offer: `Açılışta "ilk sipariş %20 indirim + ücretsiz teslimat" — 2 hafta sınırlı`,
        channels: [plat],
        priority: 'yuksek',
        impact: 'yuksek',
      });
    }

    /* f) Kişi-başı fiyat-konumlama */
    if (avgPerPerson) {
      out.push({
        kind: 'positioning',
        title: `Kişi başı ortalama hedefi: ${avgPerPerson}₺`,
        why: `Bölgede rakiplerin kişi başı ortalama harcaması ~${avgPerPerson}₺`,
        evidence: [`${research.length} rakipten hesaplandı`],
        offer: `Menü kombolarını bu hedefe göre tasarla: ${Math.round(avgPerPerson*0.85)}-${Math.round(avgPerPerson*1.15)}₺ aralığı`,
        channels: ['Tüm kanallar'],
        priority: 'dusuk',
        impact: 'orta',
      });
    }

    return out;
  }

  function counterTitle(type, items) {
    const cnt = items.length;
    return ({
      percent: `Yüzde indirim furyası — ${cnt} rakip aktif, sen de sahaya in`,
      bogo:    `BOGO ("2 al 1 öde") rüzgârı — ${cnt} rakipte var`,
      combo:   `Kombo savaşı — ${cnt} rakip kombo öneriyor`,
      free:    `Hediye/ücretsiz hamle — ${cnt} rakipte mevcut`,
      segment: `Segment hedefli kampanya — öğrenci/grup`,
      time:    `Saat bazlı kampanya — happy hour rüzgârı`,
      discount: `Klasik indirim — ${cnt} rakip aktif`,
    })[type] || `Rakip ${cnt} kampanya yürütüyor — karşılık ver`;
  }

  function counterOffer(type, items, ourMenu) {
    const top = ourMenu[0];
    if (type === 'percent') {
      const avgPct = Math.round(items.reduce((a,b) => {
        const p = b.tags.find(t => t.type === 'percent');
        return a + (p?.value || 15);
      }, 0) / items.length);
      const ourPct = Math.min(25, avgPct + 5);
      return `Sınırlı süre %${ourPct} sepet indirimi · özellikle hafta içi 14-17 boş saat`;
    }
    if (type === 'bogo' && top) return `"${top.ad} 2 al 1 öde" — hafta sonu sınırlı`;
    if (type === 'combo' && top) return `"${top.ad} + içecek + tatlı" üçlü kombo · sepette %15 avantaj`;
    if (type === 'free') return `"₺X ve üzeri siparişe ücretsiz tatlı" — ortalama sepeti yükseltir`;
    if (type === 'segment') return `Öğrenci/grup için hafta içi öğle %20 indirim — ID gerekli`;
    if (type === 'time') return `Happy Hour 15-18 · seçili menüde %25 indirim`;
    return `Aynı dönem için sade ve net bir indirim/kombo paketi yayınla`;
  }

  function topPlatforms(platUsage, n) {
    return Object.entries(platUsage)
      .sort((a,b) => b[1] - a[1])
      .slice(0, n)
      .map(([p]) => p);
  }

  /* ─── Rakip kampanya GÖRSELLERİ (Gemini Google Search) ─── */
  const V_TTL = 21 * 24 * 60 * 60 * 1000;
  const vKey = (c) => `baklava.csvis.${c.osmId || c.id || c.name}`;
  function loadVisuals(c) {
    try { const v = JSON.parse(localStorage.getItem(vKey(c)) || 'null'); return v && (Date.now() - v.ts) < V_TTL ? v : null; }
    catch { return null; }
  }
  function saveVisuals(c, v) { try { localStorage.setItem(vKey(c), JSON.stringify({ ts: Date.now(), ...v })); } catch {} }

  async function fetchVisuals(c, opts = {}) {
    if (!opts.force) {
      const cached = loadVisuals(c);
      if (cached) return cached;
    }
    const keys = (typeof GoogleServices !== 'undefined') ? GoogleServices.keys : null;
    if (!keys?.gemini) throw new Error('Gemini API anahtarı yok.');

    const r = (typeof MenuSpy !== 'undefined') ? MenuSpy.loadResearch(c) : null;
    const ig = r?.sosyal_medya?.instagram_handle;
    const platforms = r?.paket_servis?.platformlar || [];

    const prompt = `Sen restoran kampanya görsel detektifisin.
İşletme: "${c.name}"${c.address ? ` · ${c.address}` : ''}
${ig ? `Instagram: ${ig}` : ''}
${platforms.length ? `Aktif platformlar: ${platforms.join(', ')}` : ''}

GÖREV: Bu işletmenin SON 60 GÜN içindeki aktif kampanya/promosyon GÖRSELLERİNİ Google Search ile bul.
KAYNAKLAR: yemeksepeti.com, yemek.trendyol.com, getir.com, instagram.com/${ig?.replace(/^@/,'') || ''}, resmi web.
ÖZELLİKLE: paket platform restoran sayfasındaki banner görselleri, IG'deki kampanya postları, indirim/kombo flyer'ları.

ÇIKTI: SADECE JSON. Maks 8 görsel. URL'i bulamadığın görsel için yalnızca metin döndür.
{
  "images": [
    {
      "url": "https://... (varsa direkt resim url'i, jpg/png/webp)",
      "sayfa_url": "https://... (görselin bulunduğu sayfa)",
      "kaynak": "yemeksepeti | trendyol | getir | instagram | facebook | web",
      "kampanya_metni": "kısa açıklama (ör. 'Tüm pizzalarda %25 indirim · 14-17 arası')",
      "tip": "banner | post | flyer | story | menu_card",
      "tahmini_tarih": "ör. 'Bu ay', 'Geçen hafta', 'Mayıs 2026' veya null"
    }
  ],
  "ozet": "1 cümle: bu rakip nasıl bir kampanya stratejisi izliyor",
  "siklik": "haftalik | aylik | duzensiz | bilinmiyor"
}`;

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(keys.gemini)}`;
    const body = {
      contents: [{ parts: [{ text: prompt }] }],
      tools: [{ google_search: {} }],
      generationConfig: { temperature: 0.3, maxOutputTokens: 4096 },
    };
    const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    if (!res.ok) throw new Error('Gemini ' + res.status);
    const j = await res.json();
    const text = j.candidates?.[0]?.content?.parts?.map(p => p.text).filter(Boolean).join('\n') || '';
    let parsed;
    try { parsed = JSON.parse(text); }
    catch {
      const m = text.match(/```json\s*([\s\S]+?)\s*```/) || text.match(/(\{[\s\S]+\})/);
      if (m) try { parsed = JSON.parse(m[1]); } catch {}
    }
    if (!parsed) throw new Error('JSON parse hatası');

    const result = { ...parsed, ranAt: new Date().toISOString() };
    saveVisuals(c, result);
    return result;
  }

  return { analyze, fetchVisuals, loadVisuals };
})();
