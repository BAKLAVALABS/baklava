/* ════════════════════════════════════════════════════════════════════
   Post Studio — Sosyal medya post taslakları + kaydedilmiş rakip hamleleri
   ────────────────────────────────────────────────────────────────────
   • saveCounter(c, post, counter) → rakip postu + bizim karşı hamleyi kaydet
   • saveDraft(draft) → kendi taslağımızı kaydet
   • list*() / remove*() → erişim
   • expandWithGemini(seed) → tema/hook/CTA'dan tam post (caption + hashtag
     + görsel konsepti) üretir
   ════════════════════════════════════════════════════════════════════ */
window.PostStudio = (function () {
  const KEY_COUNTERS = 'baklava.poststudio.counters.v1';
  const KEY_DRAFTS   = 'baklava.poststudio.drafts.v1';
  const TTL = 21 * 24 * 60 * 60 * 1000; // 21 gün — Baklava genel cache politikası

  /* ─── State helpers ─────────────────────────────────────────────── */
  function _read(key) {
    try {
      const arr = JSON.parse(localStorage.getItem(key) || '[]');
      if (!Array.isArray(arr)) return [];
      const now = Date.now();
      /* TTL'den eski kayıtları temizle (createdAt yoksa kayıt eski sayılır) */
      const fresh = arr.filter(x => x && (!x.createdAt || (now - x.createdAt) < TTL));
      if (fresh.length !== arr.length) localStorage.setItem(key, JSON.stringify(fresh));
      return fresh;
    } catch { return []; }
  }
  function _write(key, arr) {
    try { localStorage.setItem(key, JSON.stringify(arr)); } catch {}
  }
  function _id() {
    return 'p_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
  }

  /* ─── Counters (kaydedilmiş rakip hamleleri) ────────────────────── */
  function listCounters() { return _read(KEY_COUNTERS); }

  function saveCounter(c, post, counter) {
    const all = listCounters();
    /* Aynı rakibin aynı post URL'i veya teması daha önce kaydedilmişse update */
    const dupKey = post.post_url || (c.name + '::' + post.tema);
    const idx = all.findIndex(x => (x.post.post_url || (x.competitor.name + '::' + x.post.tema)) === dupKey);
    const entry = {
      id: idx >= 0 ? all[idx].id : _id(),
      createdAt: idx >= 0 ? all[idx].createdAt : Date.now(),
      updatedAt: Date.now(),
      status: idx >= 0 ? all[idx].status : 'todo', // todo | drafted | scheduled | published
      competitor: { name: c.name, osmId: c.osmId || c.id || null, handle: c._handle || null },
      post: {
        tema: post.tema,
        icerik_tipi: post.icerik_tipi,
        tahmini_etkilesim: post.tahmini_etkilesim,
        ipucu: post.ipucu || '',
        post_url: post.post_url || null,
        thumbnail: post.thumbnail || null,
        display_url: post.display_url || null,
        likes: post.likes || 0,
        comments: post.comments || 0,
        is_video: !!post.is_video,
      },
      counter: {
        kind: counter.kind, title: counter.title, angle: counter.angle,
        format: counter.format, hook: counter.hook, cta: counter.cta,
        edge: counter.edge, priority: counter.priority,
      },
      generatedDraft: idx >= 0 ? all[idx].generatedDraft : null,
    };
    if (idx >= 0) all[idx] = entry; else all.unshift(entry);
    _write(KEY_COUNTERS, all);
    return entry;
  }

  function removeCounter(id) {
    _write(KEY_COUNTERS, listCounters().filter(x => x.id !== id));
  }

  function updateCounter(id, patch) {
    const all = listCounters();
    const idx = all.findIndex(x => x.id === id);
    if (idx < 0) return null;
    all[idx] = { ...all[idx], ...patch, updatedAt: Date.now() };
    _write(KEY_COUNTERS, all);
    return all[idx];
  }

  /* ─── Drafts (kendi taslaklarımız) ──────────────────────────────── */
  function listDrafts() { return _read(KEY_DRAFTS); }

  function saveDraft(draft) {
    const all = listDrafts();
    const id = draft.id || _id();
    const idx = all.findIndex(x => x.id === id);
    const entry = {
      ...draft,
      id,
      createdAt: idx >= 0 ? all[idx].createdAt : Date.now(),
      updatedAt: Date.now(),
      status: draft.status || 'draft', // draft | scheduled | published
    };
    if (idx >= 0) all[idx] = entry; else all.unshift(entry);
    _write(KEY_DRAFTS, all);
    return entry;
  }

  function removeDraft(id) {
    _write(KEY_DRAFTS, listDrafts().filter(x => x.id !== id));
  }

  /* ─── Counts ─── */
  function counts() {
    return { counters: listCounters().length, drafts: listDrafts().length };
  }

  /* ─── Gemini composer ────────────────────────────────────────────
     Seed: { tema, format, hook, cta, platform, ourBrand?, fromCounter? }
     Out: { caption, hashtags[], visual_concept, music_vibe, suggested_time, voiceover? }
     ───────────────────────────────────────────────────────────────── */
  async function expandWithGemini(seed) {
    const keys = (typeof GoogleServices !== 'undefined') ? GoogleServices.keys : null;
    if (!keys?.gemini) throw new Error('Gemini API anahtarı yok.');

    const ourBrand = seed.ourBrand || {
      name: 'Baklava Pizza & Kafe',
      tone: 'sıcak, lezzet odaklı, samimi Türkçe',
      strengths: ['el yapımı pizza', 'baklava deneyimi', 'mahalle samimiyeti'],
    };

    let ctx = '';
    if (seed.fromCounter) {
      ctx = `\nBu post bir RAKİP POSTUNA KARŞI HAMLE olarak üretiliyor. Rakip: ${seed.fromCounter.competitor || '?'} · Rakibin teması: "${seed.fromCounter.rivalTema || '?'}"${seed.fromCounter.rivalIpucu ? ` · Rakibin caption/yaklaşımı: "${(seed.fromCounter.rivalIpucu||'').slice(0,200)}"` : ''}${seed.fromCounter.rivalFormat ? ` · Format: ${seed.fromCounter.rivalFormat}` : ''}. Hedef: AYNI TEMADA — rakibin yaptığı içeriğin daha iyi/daha samimi/daha autentik versiyonu. Konuyu DEĞİŞTİRME (Anneler günü ise anneler günü, atmosfer ise atmosfer).`;
    } else if (seed.similarTo) {
      ctx = `\nBu post, BENZER STİL/TEMADAKİ bir RAKİP POSTUNDAN İLHAM ALINARAK üretiliyor (kopya değil). Rakip: ${seed.similarTo.competitor || '?'} · Rakibin teması: "${seed.similarTo.rivalTema || '?'}"${seed.similarTo.rivalIpucu ? ` · Rakibin yaklaşımı: "${(seed.similarTo.rivalIpucu||'').slice(0,200)}"` : ''}${seed.similarTo.rivalFormat ? ` · Format: ${seed.similarTo.rivalFormat}` : ''}. Hedef: aynı içerik kategorisinde yarış — aynı temayı bizim marka tonumuzla yeniden yorumla. Konuyu DEĞİŞTİRME.`;
    }

    const hasRival = !!(seed.fromCounter || seed.similarTo);
    const visualGuide = `Tek paragrafta Türkçe sahne tarifi — neyi gösterdiğini net belirt (yemek/insan/atmosfer/dekor/özel gün/anı vs. bağlama göre). SAKIN 'Instagram post', 'sosyal medya', 'caption', 'header', 'profil resmi', 'çerçeve', 'şablon' GİBİ KELİMELER KULLANMA.`;
    
    const imagePromptGuide = hasRival
      ? `Rakibin postuna uygun, Imagen'e gönderilecek İNGİLİZCE bir görsel prompt'u (60-120 kelime). Konu rakibin temasıyla aynı kategoride olmalı (anneler günü ise aile/sıcaklık, atmosfer ise mekan/içecek, yemek ise yemek — RAKİBİN KONUSU NEYSE O). Detaylı: subject, composition, lighting, mood, color palette, depth-of-field. KURAL: "child", "children", "kid", "baby", "toddler", "minor" gibi kelimeler KULLANMA — Imagen bunları filtreliyor. Onun yerine "adult", "elderly mother", "two adults", "warm hands", "intergenerational adults" gibi yetişkin odaklı ifadeler kullan. Asla "Instagram post" veya UI öğesi tarif etme — sadece fotoğrafın kendisi.`
      : `Imagen'e gönderilecek İNGİLİZCE görsel prompt'u (60-120 kelime). Tema/konuya uygun sahne: subject, composition, lighting, mood, color palette, depth-of-field. KURAL: "child"/"children"/"kid"/"baby" kullanma — yetişkin odaklı yaz. Asla "Instagram post" veya UI öğesi tarif etme — sadece fotoğrafın kendisi.`;

    const prompt = `Sen Türkiye'de bir restoran için sosyal medya içerik üretici bir uzmansın.
Marka: "${ourBrand.name}" · Ton: ${ourBrand.tone} · Güçlü yönler: ${(ourBrand.strengths||[]).join(', ')}.
${ctx}
Üretilecek post:
- Platform: ${seed.platform || 'instagram'}
- Format: ${seed.format || 'reel'}
- Tema/Konu: "${seed.tema || ''}"
- Hook (ilk 2 sn): "${seed.hook || ''}"
- CTA: "${seed.cta || ''}"

${hasRival ? `KRİTİK KURAL — RAKİBİN POSTU NE ŞEKİLDE BİR İÇERİKSE GÖRSEL DE O OLACAK:
- Anneler Günü/Babalar Günü/duygu temalı ise → AİLE, SICAKLIK, EL ELE, GÖZ YAŞARTAN sahne (YEMEK DEĞİL)
- Bayram/kutlama ise → KUTLAMA SAHNESİ, MASA ETRAFINDA İNSANLAR
- Atmosfer/mekan ise → KAFE/RESTORAN İÇİ, IŞIK, AMBİYANS
- Trend/akım ise → O TRENDIN GÖRSELİ
- SADECE rakip direkt YEMEK gösteriyorsa biz de yemek gösterebiliriz
- ASLA "marka pizza satıyor" diye otomatik pizza/margherita/baklava görseli üretme. Tema duygusalsa duygu göster, kutlamaysa kutlama göster.
- image_prompt İngilizce yazılırken pizza/margherita gibi marka ürünlerinden BAHSETME — tema neyse onu tarif et.` : ''}

ÇIKTI: SADECE GEÇERLİ JSON. Markdown ve açıklama YOK. Kısa tut, gereksiz açıklama ekleme.
{
  "caption": "Türkçe, 2-4 cümle, emoji destekli, samimi caption",
  "hashtags": ["#tag1","#tag2","..."],
  "visual_concept": "${visualGuide}",
  "image_prompt": "${imagePromptGuide}"
}`;

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(keys.gemini)}`;
    const body = {
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.7, maxOutputTokens: 4096, responseMimeType: 'application/json' },
    };
    const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    if (!res.ok) {
      const errBody = await res.text().catch(() => '');
      throw new Error(`Gemini ${res.status}${errBody ? ' · ' + errBody.slice(0, 200) : ''}`);
    }
    const j = await res.json();
    const text = j.candidates?.[0]?.content?.parts?.map(p => p.text).filter(Boolean).join('\n') || '';

    let parsed;
    try { parsed = JSON.parse(text); }
    catch {
      const m = text.match(/\{[\s\S]+\}/);
      if (m) try { parsed = JSON.parse(m[0]); } catch {}
    }
    if (!parsed) {
      console.error('[PostStudio] Gemini parse hatası — raw:', text);
      throw new Error('Gemini geçersiz JSON döndürdü.');
    }
    return parsed;
  }

  /* ─── Görsel üretimi (Imagen 4 Fast — Gemini API) ─────────────────
     Model: imagen-4.0-fast-generate-001  (~$0.02/görsel, 1024x1024)
     Format'a göre aspect ratio otomatik:
       reel/hikaye → 9:16  ·  carousel → 1:1  ·  foto → 3:4
     Dönüş: { dataUrl, mimeType, model, costUsd }
     ──────────────────────────────────────────────────────────────── */
  /* Imagen v1beta destekli aspect ratio'lar: 1:1, 9:16, 16:9, 4:3, 3:4
     (4:5 desteklenmiyor → Instagram foto için 3:4 en yakını) */
  const ASPECT_BY_FORMAT = {
    reel: '9:16',
    hikaye: '9:16',
    carousel: '1:1',
    foto: '3:4',
  };
  const SUPPORTED_ASPECTS = ['1:1', '9:16', '16:9', '4:3', '3:4'];

  /* Fallback zinciri — Gemini API v1beta'da şu an Imagen 4 modelleri çalışıyor.
     Imagen 3 modelleri kaldırıldı (404). */
  const IMAGE_MODEL_FALLBACK = [
    { id: 'imagen-4.0-fast-generate-001',   costUsd: 0.02, name: 'Imagen 4 Fast' },
    { id: 'imagen-4.0-generate-001',        costUsd: 0.04, name: 'Imagen 4' },
  ];
  const IMAGE_MODELS = {
    fast: IMAGE_MODEL_FALLBACK[0],
    pro:  IMAGE_MODEL_FALLBACK[1],
  };

  function _buildImagePrompt(seed) {
    /* seed: { imagePrompt?, visualConcept?, tema?, overlayText? }
       Gemini doğrudan İngilizce Imagen-ready bir prompt üretiyor (`imagePrompt`).
       overlayText varsa Imagen'e o metni görselin içine render etmesi söylenir. */
    const corePrompt = (seed.imagePrompt || seed.visualConcept || seed.tema || '').trim();
    const overlayText = (seed.overlayText || '').trim();
    
    /* Üst-prefix — Imagen ilk token'lara daha çok ağırlık veriyor.
       Sahte Instagram UI üretimini önlemek için EN BAŞTA hatırlat. */
    const PREFIX = 'A single, pure, full-bleed photograph (NOT a screenshot, NOT a social media post, NOT an Instagram UI mockup, NO heart/comment/share icons, NO profile avatar circle, NO username bar, NO search bar at the bottom, NO three-dot menu).';
    
    let textRules;
    if (overlayText) {
      /* Kullanıcı yazı istedi → Imagen'e metni render ettir */
      textRules = [
        `Render this exact text prominently and legibly inside the photograph: "${overlayText}"`,
        'Use clean bold modern sans-serif typography with strong contrast (white text with subtle shadow, or text on a semi-transparent dark band)',
        'Place the text in a balanced lower-third or bottom-center area where it does not obscure the main subject',
        'Text must be sharp, clear, and easy to read — not blurred',
        'NO other text, NO watermarks, NO logos beyond the specified text',
        'STILL no Instagram/social media UI elements anywhere',
      ];
    } else {
      textRules = [
        'NO text overlays, NO captions in the image, NO watermarks, NO logos, NO writing of any kind',
        'STILL no Instagram/social media UI elements anywhere',
      ];
    }
    
    const STYLE = 'Photorealistic, natural lighting, professional photography, edge-to-edge composition with no borders or frames';
    
    return `${PREFIX} ${corePrompt}. ${STYLE}. ${textRules.join('. ')}.`.replace(/\s+/g, ' ').trim();
  }

  async function _tryImagenModel(tier, prompt, aspect, keys, opts = {}) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${tier.id}:predict?key=${encodeURIComponent(keys.gemini)}`;
    const body = {
      instances: [{ prompt }],
      parameters: {
        sampleCount: 1,
        aspectRatio: aspect,
        /* allow_adult yetişkin OK ama çocuk içeren sahneleri (anneler günü, aile, kutlama)
           sessizce filtreliyor. allow_all hem yetişkin hem çocuk üretebilir. */
        personGeneration: opts.personGeneration || 'allow_all',
      },
    };
    console.log('[PostStudio] Imagen deneme:', tier.id, { aspect, promptLen: prompt.length, personGeneration: body.parameters.personGeneration });
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const rawText = await res.text();
    if (!res.ok) {
      console.warn(`[PostStudio] ${tier.id} → HTTP ${res.status}`, rawText.slice(0, 400));
      const err = new Error(`${tier.name} (${res.status}): ${rawText.slice(0, 200)}`);
      err.status = res.status;
      err.canFallback = (res.status === 404 || res.status === 403 || res.status === 400);
      throw err;
    }
    let j;
    try { j = JSON.parse(rawText); }
    catch { throw new Error(`${tier.name}: JSON parse hatası`); }

    const pred = j.predictions?.[0];
    const b64 = pred?.bytesBase64Encoded;
    const mime = pred?.mimeType || 'image/png';

    /* RAI filtresi ile reddedildi (açık reason) */
    if (!b64 && pred?.raiFilteredReason) {
      console.warn('[PostStudio] RAI filtresi:', pred.raiFilteredReason);
      const err = new Error(`İçerik filtresi: ${pred.raiFilteredReason}`);
      err.canFallback = false;
      throw err;
    }
    /* Sessiz filtre — pred var ama b64 yok, raiFilteredReason da yok.
       Genelde person generation (çocuk içeren sahneler) sessizce reddediliyor. */
    if (!b64) {
      console.warn(`[PostStudio] ${tier.id} → görsel dönmedi. Full response:`, JSON.stringify(j).slice(0, 800));
      console.warn(`[PostStudio] Prompt (ilk 300):`, prompt.slice(0, 300));
      const safetyInfo = pred?.safetyAttributes ? ` · safety: ${JSON.stringify(pred.safetyAttributes).slice(0,200)}` : '';
      const err = new Error(`${tier.name}: görsel dönmedi (büyük ihtimalle sessiz içerik filtresi — insan/çocuk içeren sahne)${safetyInfo}`);
      err.canFallback = true;
      err.silentFilter = true;
      throw err;
    }
    return {
      dataUrl: `data:${mime};base64,${b64}`,
      mimeType: mime,
      model: tier.name,
      costUsd: tier.costUsd,
      aspectRatio: aspect,
      promptUsed: prompt,
    };
  }

  async function generateImage(seed) {
    /* seed: { visualConcept|tema, format?, aspectRatio?, model?, brandName? } */
    const keys = (typeof GoogleServices !== 'undefined') ? GoogleServices.keys : null;
    if (!keys?.gemini) throw new Error('Gemini API anahtarı yok. Ayarlar sayfasından gir.');

    const aspect = seed.aspectRatio || ASPECT_BY_FORMAT[seed.format] || '1:1';
    const prompt = _buildImagePrompt(seed);

    /* Pro tier istendi → sadece onu dene */
    if (seed.model === 'pro') {
      return await _tryImagenModel(IMAGE_MODELS.pro, prompt, aspect, keys);
    }

    /* Fast tier → fallback zinciri dene */
    const errors = [];
    for (const tier of IMAGE_MODEL_FALLBACK) {
      try {
        const result = await _tryImagenModel(tier, prompt, aspect, keys);
        if (errors.length > 0) {
          console.info(`[PostStudio] ${tier.name} başarılı oldu (${errors.length} model atlandı)`);
        }
        return result;
      } catch (err) {
        errors.push(err);
        if (!err.canFallback) {
          /* RAI filtresi gibi durumlarda fallback denemenin anlamı yok */
          throw err;
        }
        /* Aksi halde sonraki modeli dene */
      }
    }
    /* Hepsi başarısız oldu */
    const combinedMsg = errors.map(e => '• ' + e.message).join('\n');
    /* Tüm hatalar sessiz filtre ise daha anlamlı mesaj */
    const allSilent = errors.every(e => e.silentFilter);
    if (allSilent) {
      throw new Error(`Imagen görseli sessizce filtreledi (çocuk/aile/insan sahnesi olabilir).\n\nÇözüm: Tema/Hook alanlarında "çocuk", "bebek", "aile" gibi kelimeler yerine "yetişkin", "anne", "kucaklayan eller", "sıcak masa" gibi yetişkin odaklı ifadeler kullan. Veya yemek/atmosfer odaklı bir konsept dene.\n\nTeknik detay:\n${combinedMsg}`);
    }
    throw new Error(`Tüm Imagen modelleri başarısız:\n${combinedMsg}\n\nÇözüm: Google AI Studio'da projende Imagen erişimi açık olmalı (billing gerekli).`);
  }

  return {
    listCounters, saveCounter, removeCounter, updateCounter,
    listDrafts, saveDraft, removeDraft,
    counts, expandWithGemini, generateImage,
    IMAGE_MODELS,
  };
})();
