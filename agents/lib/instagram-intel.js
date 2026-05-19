/* ─── InstagramIntel · Rakip Instagram zekâsı + Reels fikir motoru ─
 * MenuSpy cache'inden IG handle, takipçi, post temalarını toplar
 * Gemini Google Search ile son IG post temalarını derinleştirir (opsiyonel)
 * Bizim için reels/içerik fikirleri üretir
 * ───────────────────────────────────────────────────────────────── */

const InstagramIntel = (() => {

  /* ─── Cache (21 gün) ─── */
  const TTL = 21 * 24 * 60 * 60 * 1000;
  const key = (c) => `baklava.iginlt.${c.osmId || c.id || c.name}`;
  function load(c) {
    try { const v = JSON.parse(localStorage.getItem(key(c)) || 'null'); return v && (Date.now() - v.ts) < TTL ? v : null; }
    catch { return null; }
  }
  function save(c, v) { try { localStorage.setItem(key(c), JSON.stringify({ ts: Date.now(), ...v })); } catch {} }

  /* ─── Cache'lenmiş MenuSpy verilerinden IG profil dökümü ─── */
  function analyze(competitors) {
    const profiles = competitors
      .map(c => {
        const r = (typeof MenuSpy !== 'undefined') ? MenuSpy.loadResearch(c) : null;
        const ig = r?.sosyal_medya;
        if (!ig?.instagram_handle) return null;
        const deep = load(c);
        return {
          c,
          handle: ig.instagram_handle.replace(/^@/, ''),
          url: ig.instagram_url || `https://instagram.com/${ig.instagram_handle.replace(/^@/, '')}`,
          followers: ig.tahmini_takipci || null,
          followersNum: parseFollowers(ig.tahmini_takipci),
          frequency: ig.post_sikligi || 'bilinmiyor',
          themes: ig.son_post_temalari || [],
          tiktok: ig.tiktok_handle || null,
          imza: r.imza_urunler || [],
          konsept: r.marka_profili?.konsept || '',
          atmosfer: r.marka_profili?.atmosfer || [],
          rivalThreat: r.tehdit_seviyesi || null,
          deepPosts: deep?.posts || null,
          deepThemes: deep?.themes || null,
          deepRanAt: deep?.ranAt || null,
        };
      })
      .filter(Boolean)
      .sort((a, b) => (b.followersNum || 0) - (a.followersNum || 0));

    /* ── Tema haritası (hangi tema kaç rakipte) ── */
    const themeMap = {};
    profiles.forEach(p => {
      [...p.themes, ...(p.deepThemes || [])].forEach(t => {
        const norm = (t || '').toLowerCase().trim();
        if (!norm || norm.length < 3) return;
        themeMap[norm] = themeMap[norm] || { name: t, count: 0, rivals: new Set() };
        themeMap[norm].count++;
        themeMap[norm].rivals.add(p.c.name);
      });
    });
    const topThemes = Object.values(themeMap)
      .map(t => ({ ...t, rivals: Array.from(t.rivals) }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 12);

    /* ── İçerik boşluğu: rakipte yaygın tema, bizde değil (varsayım) ── */
    /* (gerçek senaryo: bizim son IG temalarımızı bilmediğimizden, 2+ rakipte
        olan ama henüz repurposed olmamış tema fikirleri öneriyoruz) */
    const contentGaps = topThemes.filter(t => t.count >= 2);

    /* ── Reels fikirleri ── */
    const reelIdeas = buildReelIdeas(profiles, topThemes);

    /* ── Toplam izleyici ── */
    const totalFollowers = profiles.reduce((sum, p) => sum + (p.followersNum || 0), 0);
    const avgFollowers = profiles.length ? Math.round(totalFollowers / profiles.length) : 0;

    return {
      profiles,
      topThemes,
      contentGaps,
      reelIdeas,
      totalFollowers,
      avgFollowers,
      activeCount: profiles.filter(p => p.frequency === 'haftalik').length,
    };
  }

  function parseFollowers(s) {
    if (!s) return null;
    const m = String(s).toLowerCase().replace(/\s/g, '').match(/^([\d.,]+)\s*(k|m)?/);
    if (!m) return null;
    const n = parseFloat(m[1].replace(',', '.'));
    if (isNaN(n)) return null;
    if (m[2] === 'k') return Math.round(n * 1000);
    if (m[2] === 'm') return Math.round(n * 1000000);
    return Math.round(n);
  }

  /* ─── Reels fikir motoru ─── */
  function buildReelIdeas(profiles, topThemes) {
    const ideas = [];
    const ourMenu = (typeof MenuSpy !== 'undefined') ? MenuSpy.OUR_MENU : [];

    /* a) En yaygın tema → karşılık üret */
    if (topThemes[0]) {
      const t = topThemes[0];
      ideas.push({
        kind: 'counter',
        title: `"${t.name}" temasına bizim cevabımız`,
        why: `${t.count} rakip bu temayı kullanıyor — sen de görünür ol`,
        format: '15-25 sn dikey reel · trend müzik · 3 hızlı kesim',
        hook: 'İlk 2 saniye: ürün close-up + ses efekti',
        cta: 'Profilde menü linki / paket platform',
        rivalEvidence: t.rivals.slice(0, 3),
      });
    }

    /* b) Mutfak arkası — rakipler nadir kullanır, güven inşası */
    ideas.push({
      kind: 'process',
      title: 'Mutfak arkası — "el yapımı" anı',
      why: 'Yorumlardan en çok övülen üretim sürecini göster · güven inşası',
      format: '20-30 sn timelapse · ham madde → tabak',
      hook: '"Bu pizzayı 90 saniyede yapıyoruz" tarzı sayım',
      cta: 'Bugün dene · paket linki',
      rivalEvidence: [],
    });

    /* c) İmza ürün spotlight (rakiplerin imza ürünlerine karşı bizim fark) */
    const rivalImza = new Set();
    profiles.forEach(p => p.imza.forEach(i => rivalImza.add(i.toLowerCase())));
    const ourSignature = ourMenu.find(m => !rivalImza.has(m.ad.toLowerCase())) || ourMenu[0];
    if (ourSignature) {
      ideas.push({
        kind: 'signature',
        title: `"${ourSignature.ad}" — sadece bizde`,
        why: 'Diferansiyatör ürünü öne çıkar · yeni müşteri için sebep',
        format: '20 sn ASMR + sıcak servis kesimi',
        hook: 'Peynir uzaması / ilk dilim close-up',
        cta: `Menüde ${ourSignature.fiyat}₺ — şimdi sipariş`,
        rivalEvidence: [],
      });
    }

    /* d) Kullanıcı yorumu / UGC montajı */
    ideas.push({
      kind: 'social-proof',
      title: 'Müşteri yorumlarından "en güzel cümleler" reel\'i',
      why: 'Sosyal kanıt — yeni gelen müşterinin son tereddütünü kırar',
      format: '15-20 sn · yorum metni overlay + restoran b-roll',
      hook: 'En yıldız aldığımız 1 cümle ile başla',
      cta: 'Sen de dene · konum etiketi',
      rivalEvidence: [],
    });

    /* e) Trend / sezonluk hamle */
    const seasonalThemes = topThemes.filter(t => /yaz|kış|sezon|özel|yeni/.test(t.name.toLowerCase()));
    if (seasonalThemes[0]) {
      ideas.push({
        kind: 'trend',
        title: `Sezonluk fırsat: "${seasonalThemes[0].name}"`,
        why: `${seasonalThemes[0].count} rakipte sezonluk tema yakaladı — biz de katılalım`,
        format: '10-15 sn hızlı · sezona özel ürün/sunum',
        hook: 'Ortam ışığı + sezon emoji etkisi',
        cta: 'Sezonluk menüye git',
        rivalEvidence: seasonalThemes[0].rivals,
      });
    }

    /* f) Karşılaştırma reel (rakip vs biz, hafif esprili) */
    if (profiles.length >= 2) {
      ideas.push({
        kind: 'comparison',
        title: '"Aynı paranın karşılığı" mukayese',
        why: 'Net görsel mukayese — fiyat-değer dengesini öne çıkar',
        format: '15 sn · split-screen · porsiyon karşılaştırma',
        hook: 'Aynı bütçe, iki tabak — fark belli',
        cta: 'Hesabını yap · biz daha avantajlıyız',
        rivalEvidence: [],
      });
    }

    return ideas;
  }

  /* ─── Gemini ile derin IG araştırması (opsiyonel, tek rakip için) ─── */
  async function deepResearch(c, opts = {}) {
    const cached = !opts.force && load(c);
    if (cached) return cached;

    const r = (typeof MenuSpy !== 'undefined') ? MenuSpy.loadResearch(c) : null;
    const handle = r?.sosyal_medya?.instagram_handle;
    if (!handle) throw new Error('Instagram handle bilinmiyor — önce Menü Casusu derinleştirme yap.');

    const keys = (typeof GoogleServices !== 'undefined') ? GoogleServices.keys : null;
    if (!keys?.gemini) throw new Error('Gemini API anahtarı yok.');

    const ig = handle.replace(/^@/, '');
    const prompt = `Sen bir sosyal medya rekabet analistisin.
Restoran: "${c.name}" · Instagram: @${ig}
Görev: instagram.com/${ig} hesabını ve hakkında bahsedilenleri Google Search ile incele. Son 8-12 post/reel'in TEMASINI çıkar.

KURALLAR:
- ÇIKTI SADECE JSON OLMALI. Markdown, açıklama, citation, yorum YOK.
- post_url alanına SADECE geçerli "https://www.instagram.com/p/XXXX/" veya "/reel/XXXX/" formatında permalink yaz. Bulamazsan null yaz, asla açıklama yazma.
- icerik_tipi: "reel" | "carousel" | "foto" | "hikaye"
- tahmini_etkilesim: "yuksek" | "orta" | "dusuk"

ŞABLON:
{
  "themes": ["tema1", "tema2"],
  "posts": [
    {"tema": "...", "icerik_tipi": "reel", "tahmini_etkilesim": "orta", "ipucu": "...", "post_url": null}
  ],
  "etkilesim_seviyesi": "orta",
  "icerik_stili": "...",
  "guclu_yon": "...",
  "frsat": "..."
}`;

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(keys.gemini)}`;
    /* Gemini bazen Search grounding ile boş text döndürebiliyor (özellikle
       hedef hesap Instagram tarafından indexlenmemişse). 2 deneme yap:
       1. grounding ile (zengin sonuç)
       2. grounding'siz fallback (sadece model bilgisi — daha kısıtlı ama metin döner) */
    async function callGemini(useSearch) {
      const reqBody = {
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.2, maxOutputTokens: 8192 },
        ...(useSearch ? { tools: [{ google_search: {} }] } : {}),
      };
      const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(reqBody) });
      if (!r.ok) {
        const errBody = await r.text().catch(() => '');
        throw new Error(`Gemini ${r.status}${errBody ? ' · ' + errBody.slice(0, 200) : ''}`);
      }
      const data = await r.json();
      const cand = data.candidates?.[0];
      const text = cand?.content?.parts?.map(p => p.text).filter(Boolean).join('\n') || '';
      return { text, cand, finishReason: cand?.finishReason, raw: data };
    }

    let { text, cand, finishReason, raw } = await callGemini(true);

    if (!text) {
      console.warn('[InstagramIntel] Boş yanıt (search modu) — finishReason:', finishReason, '— content:', cand?.content, '— grounding:', cand?.groundingMetadata ? 'var' : 'yok');
      /* Search'siz tekrar dene — Gemini'nin kendi bilgisinden cevap üretmesini iste */
      try {
        ({ text, cand, finishReason, raw } = await callGemini(false));
      } catch (e) {
        console.error('[InstagramIntel] Fallback de başarısız:', e);
      }
    }

    if (!text) {
      console.error('[InstagramIntel] Tamamen boş — son raw:', raw);
      const why = finishReason === 'SAFETY'  ? 'içerik güvenlik filtresine takıldı'
                : finishReason === 'RECITATION' ? 'içerik tekrar (recitation) olarak işaretlendi'
                : finishReason === 'MAX_TOKENS' ? 'token limiti aşıldı'
                : `Gemini metin üretmedi (${finishReason || 'bilinmeyen'})`;
      throw new Error('Gemini boş yanıt: ' + why);
    }

    const parsed = robustJSONParse(text);
    if (!parsed) {
      console.error('[InstagramIntel] JSON parse hatası — finishReason:', finishReason, '— raw text:', text);
      const reason = finishReason === 'MAX_TOKENS'
        ? 'Yanıt token limitini aştı (kesildi)'
        : 'Geçersiz JSON';
      throw new Error(`JSON parse hatası — ${reason}. Console\'da raw text\'i incele.`);
    }

    const result = { ...parsed, ranAt: new Date().toISOString() };
    save(c, result);
    return result;
  }

  /* ─── Sağlam JSON parse (Gemini Search çıktısı genellikle dağınık) ─ */
  function robustJSONParse(raw) {
    if (!raw || typeof raw !== 'string') return null;

    /* 1) Doğrudan dene */
    try { return JSON.parse(raw); } catch {}

    /* 2) Markdown code fence içinden çek */
    const fence = raw.match(/```(?:json)?\s*([\s\S]+?)\s*```/i);
    if (fence) {
      try { return JSON.parse(fence[1]); } catch {}
      try { return JSON.parse(cleanJSON(fence[1])); } catch {}
    }

    /* 3) İlk { ile son } arasındaki en geniş alanı bul */
    const first = raw.indexOf('{');
    const last  = raw.lastIndexOf('}');
    if (first >= 0 && last > first) {
      const slice = raw.slice(first, last + 1);
      try { return JSON.parse(slice); } catch {}
      try { return JSON.parse(cleanJSON(slice)); } catch {}
    }

    return null;
  }

  /* Citation marker ([1], [1, 2]), yorum (// ...), trailing comma temizle */
  function cleanJSON(s) {
    return s
      /* Markdown citation linkleri  [text](url) */
      .replace(/\[([^\]]+)\]\(https?:[^)]+\)/g, '"$1"')
      /* Inline citation marker [1], [1, 2, 3] — JSON dışı */
      .replace(/\s*\[\d+(?:\s*,\s*\d+)*\]/g, '')
      /* // satır yorumları */
      .replace(/\/\/[^\n\r]*/g, '')
      /* /* blok yorumları */
      .replace(/\/\*[\s\S]*?\*\//g, '')
      /* Trailing comma — } veya ] öncesi */
      .replace(/,(\s*[}\]])/g, '$1')
      /* Tek tırnak → çift tırnak (basit yaklaşım, riskli olabilir, son çare) */
      ;
  }

  /* ─── Post bazlı karşı-hamle üreteci ───────────────────────────────
   * Bir rakibin spesifik postuna karşılık, bizim menü + güçlü yönlerimizi
   * kullanan somut bir reels/içerik fikri üretir.
   * ───────────────────────────────────────────────────────────────── */
  function buildCounterForPost(post, profile, opts = {}) {
    const ourMenu = opts.ourMenu || ((typeof MenuSpy !== 'undefined') ? MenuSpy.OUR_MENU : []);
    const tema = (post.tema || '').toLowerCase();
    const tip  = (post.icerik_tipi || 'reel').toLowerCase();
    const eng  = (post.tahmini_etkilesim || 'orta').toLowerCase();

    /* Rakibin imza ürünleri (bizde olmasın) */
    const rivalImzaSet = new Set((profile?.imza || []).map(s => (s||'').toLowerCase()));

    /* Tema → strateji eşlemesi */
    let kind = 'mirror';        // varsayılan
    let title = '';
    let angle = '';
    let format = '';
    let hook = '';
    let cta = '';
    let edge = '';

    /* a) yeni ürün / lansman */
    if (/yeni|lansman|launch|menü|menu/.test(tema)) {
      kind  = 'overlap';
      title = `"${post.tema}" lansmanına alternatif gösterim`;
      angle = 'Aynı tema — bizim versiyonumuzu farklı açıyla sun (boyut, malzeme kalitesi, hız).';
      format = `${tip === 'reel' ? '20-30 sn dikey reel' : '3-4 fotoğraf carousel'} · "yan yana hazırlık"`;
      hook  = `İlk 2 sn: "${profile?.c?.name || 'rakip'} bunu yaptı, biz şöyle yapıyoruz" benzeri ima yok — direkt ürün close-up`;
      cta   = 'Bugün dene — paket linki bio\'da';
      edge  = 'Hızlı hareket eden temaya 48 saat içinde gir, algoritma fırsatından yararlan.';
    }
    /* b) kampanya / indirim */
    else if (/kampanya|indirim|özel|fırsat|set|menü/.test(tema)) {
      kind  = 'counter';
      title = `Karşı kampanya: "${post.tema}"na cevap`;
      angle = 'Rakip indirim/set sunuyor — biz değer ekleyerek karşılık verelim (ücretsiz ekstra, +1, sadık müşteri).';
      format = '15 sn dikey reel · "aynı para, daha fazla" mukayese';
      hook  = '"Aynı bütçeyle iki masa" görsel mukayese';
      cta   = `Menüde ${ourMenu[0]?.ad || 'fırsat'} — şimdi sipariş`;
      edge  = 'Fiyatla yarışmak yerine değerle yarış — marjını koru.';
    }
    /* c) mekan / atmosfer */
    else if (/mekan|atmosfer|ambiyans|dekor|salon|terasi?/.test(tema)) {
      kind  = 'differentiate';
      title = `Mekan teması — bizim atmosferimizi öne çıkar`;
      angle = 'Rakip mekan göstermiş — biz farklı bir an (yoğun saat enerjisi, akşam ışığı, müşteri keyfi) yakalayalım.';
      format = '20 sn slow-motion · golden hour ışık';
      hook  = 'İlk kare: tabağın üstünden buhar / yakın plan dilim';
      cta   = 'Rezervasyon — konum tag\'i';
      edge  = 'Mekanı değil, deneyimi sat. Müşteri yüzü > duvar fotoğrafı.';
    }
    /* d) müşteri / yorum / UGC */
    else if (/müşteri|yorum|memnun|ailecek|grup|kutlama/.test(tema)) {
      kind  = 'mirror';
      title = `Müşteri anı — biz de UGC montajı yapalım`;
      angle = 'Aynı sosyal kanıt mekanizmasını kullan — ama bizim Google yorumlarımızdan en güçlü cümleyi öne al.';
      format = '15 sn · yorum metni overlay + masa b-roll';
      hook  = 'En yıldızlı yorumun ilk cümlesi büyük punto';
      cta   = 'Sen de dene — konum etiketi';
      edge  = 'Bizim yorumlarımız zaten elimizde — anında üretebiliriz, rakipten 1 hafta öndeyiz.';
    }
    /* e) mutfak / hazırlık / proses */
    else if (/mutfak|hazırlık|el\s*yapımı|fırın|şef|proses/.test(tema)) {
      kind  = 'mirror';
      title = `Mutfak arkası — bizim üretim kalitemiz`;
      angle = 'Rakip de proses gösterdi — biz daha hızlı, daha temiz, daha estetik versiyonu çekelim.';
      format = '20-30 sn timelapse · ham madde → tabak';
      hook  = '"Bu ürünü 90 saniyede yapıyoruz" sayım sayacı';
      cta   = 'Bugün gel, sıcak servis';
      edge  = 'Süreç videosu güveni katlar — özellikle yeni müşteri kararsızlığını kırar.';
    }
    /* f) trend / akım / müzik */
    else if (/trend|akım|viral|challenge|tiktok/.test(tema)) {
      kind  = 'overlap';
      title = `Aynı trende bizim katılımımız`;
      angle = 'Rakip trende girmişse algoritma ısınmıştır — 24-48 saat içinde versiyonumuzla katılalım.';
      format = '10-15 sn hızlı kesim · trend sesi';
      hook  = 'Trendin "twist" anı bizde gerçekleşsin — ürünümüzle son patlama';
      cta   = 'Profilde menü';
      edge  = 'Trend pencereleri kısa — agile olabilirsek rakipten çok daha az takipçili olsak bile etkileşim açığı kapanabilir.';
    }
    /* g) varsayılan: aynı tema, farklı açı */
    else {
      const ourSig = ourMenu.find(m => !rivalImzaSet.has(m.ad.toLowerCase())) || ourMenu[0];
      kind  = 'differentiate';
      title = `"${post.tema}" temasına bizim açımız`;
      angle = ourSig
        ? `Aynı tema — ama "${ourSig.ad}" üzerinden anlat. Diferansiyatör ürünü sahneye çıkar.`
        : 'Aynı temayı bizim güçlü yönümüzle (porsiyon, hız, atmosfer) tekrar yorumla.';
      format = '15-20 sn reel · 3 hızlı kesim';
      hook  = ourSig ? `İlk 2 sn: ${ourSig.ad} close-up` : 'Ürün yakın plan + ses efekti';
      cta   = ourSig ? `${ourSig.ad} — ${ourSig.fiyat}₺ · şimdi sipariş` : 'Menüde dene';
      edge  = 'Tema aynı kalsa bile ürün farklı — rakibin trafik dalgasına paralel binmek mümkün.';
    }

    /* Önem skoru: yüksek etkileşimli post + yaygın tema → daha yüksek öncelik */
    const priority = (eng === 'yuksek' ? 3 : eng === 'orta' ? 2 : 1)
                   + (kind === 'counter' ? 1 : 0);

    return { kind, title, angle, format, hook, cta, edge, priority };
  }

  return { analyze, deepResearch, load, parseFollowers, buildCounterForPost };
})();
