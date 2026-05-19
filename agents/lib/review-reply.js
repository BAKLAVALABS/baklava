/* ─────────────────────────────────────────────────────────────────
 * ReviewReply — Yorum Yanıt Botu motoru
 *
 * Görev: Google'dan çekilen müşteri yorumlarına Gemini ile marka
 * tonuna uygun yanıt taslağı üretir. Yanıtları localStorage'da tutar
 * (kullanıcı düzenlediğinde / onayladığında / kopyaladığında durum
 * değişir).
 * ───────────────────────────────────────────────────────────────── */

const ReviewReply = (() => {

  const LS_PREFIX = 'baklava.reviewReply.';
  /* Her yoruma stabil id üret: author + publishTime + ilk 24 karakter */
  function reviewId(r) {
    const t = (r.text || '').slice(0, 24).replace(/\s+/g, '_');
    return `${(r.author||'?').replace(/\s+/g,'_')}|${r.publishTime||''}|${t}`;
  }
  function _key(restaurantId, rid) {
    return LS_PREFIX + (restaurantId || 'default') + '::' + rid;
  }

  function loadDraft(restaurantId, rid) {
    try {
      const raw = localStorage.getItem(_key(restaurantId, rid));
      return raw ? JSON.parse(raw) : null;
    } catch { return null; }
  }
  function saveDraft(restaurantId, rid, draft) {
    if (!draft) { localStorage.removeItem(_key(restaurantId, rid)); return; }
    localStorage.setItem(_key(restaurantId, rid), JSON.stringify({ ...draft, savedAt: Date.now() }));
  }
  function listAll(restaurantId) {
    const out = [];
    const prefix = LS_PREFIX + (restaurantId || 'default') + '::';
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k || !k.startsWith(prefix)) continue;
      try {
        const d = JSON.parse(localStorage.getItem(k));
        if (d) out.push({ rid: k.slice(prefix.length), ...d });
      } catch {}
    }
    return out;
  }

  /* ─── Gemini ile yanıt üret ───
     review: { author, rating, text, relativeTime }
     opts:   { ourName, brandTone, hitap, signature, language }
     return: { text, lang } */
  async function generateReply(review, opts = {}) {
    const keys = (typeof GoogleServices !== 'undefined') ? GoogleServices.keys : null;
    if (!keys?.gemini) throw new Error('Gemini API anahtarı yok.');
    if (!review?.text) throw new Error('Yorum metni boş.');

    const ourName    = opts.ourName    || 'restoranımız';
    const brandTone  = opts.brandTone  || 'sıcak, samimi, profesyonel';
    const hitap      = opts.hitap      || '';
    const signature  = opts.signature  || '';
    const stars      = review.rating || 0;
    const negative   = stars > 0 && stars <= 3;

    const prompt = `Sen bir Türk restoranı için müşteri yorumlarına yanıt yazan bir marka iletişim uzmanısın.
Restoran: "${ourName}"
Marka tonu: ${brandTone}
${hitap ? `Müşteriye hitap şekli: "${hitap}" (örnek: "${hitap}, ...")` : `Müşteriye doğrudan adıyla hitap et veya nazik 'Siz' ile yaz. "Hocam", "Abi", "Kardeş" gibi günlük hitaplar KULLANMA.`}

MÜŞTERİ YORUMU:
- Yıldız: ${stars}/5
- Yazar: ${review.author || 'Anonim'}
- Tarih: ${review.relativeTime || '?'}
- Metin: "${(review.text || '').replace(/"/g, "'").slice(0, 800)}"

GÖREV: Bu yoruma Google Maps üzerinde halka açık görünecek bir yanıt yaz.
KURALLAR:
- Yanıt SADECE düz Türkçe metin olsun. JSON, etiket, markdown YOK.
- 2-4 cümle, 280 karakteri geçme.
- İsmiyle hitap edebilirsen et (yorumu yazan yazar adından).
${negative
  ? `- Yıldız düşük: gerçekten dinlediğini hissettir, sorumluluğu üstlen, somut bir iyileştirme/önlem belirt. Tazminat sözü VERME (kuponu sahibi karar versin). Savunmacı OLMA.`
  : `- Yıldız yüksek: içten teşekkür et, yorumda geçen spesifik bir detayı (yemek, servis, atmosfer vb.) öv, samimi bir davet kapat.`}
- 1-2 emoji kullanabilirsin (yerinde olsun, abartma).
${signature ? `- İmza olarak sona şunu ekle: "— ${signature}"` : ''}
- ASLA şikayet sahibinin sözünü tekrar etme; kısa ve içten ol.

YANIT METNİ (sadece yanıt, başka bir şey yok):`;

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(keys.gemini)}`;
    const body = {
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.65, maxOutputTokens: 1024 },
    };
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      const txt = await res.text().catch(() => '');
      throw new Error('Gemini ' + res.status + (txt ? ' · ' + txt.slice(0, 200) : ''));
    }
    const j = await res.json();
    const text = j.candidates?.[0]?.content?.parts?.map(p => p.text).filter(Boolean).join('\n').trim() || '';
    if (!text) throw new Error('Boş yanıt — model üretmedi.');
    return { text, lang: 'tr' };
  }

  return { reviewId, loadDraft, saveDraft, listAll, generateReply };
})();
