/* 10 · Yorum Yanıt Botu — CANLI (Faz 2 aktif!)
 * Veri: Google Places (kendi restoranımızın yorumları)
 * AI: Gemini 2.5 Flash — yanıt taslağı üretir
 * Modüller: agents/lib/our-restaurant.js · agents/lib/review-reply.js
 *
 * Akış: kullanıcı Ayarlar'dan restoranını seçer → bu widget Google'dan
 * son yorumları çeker → her yoruma AI ile yanıt taslağı üretilir →
 * kullanıcı düzenler, onaylar, kopyalar ve Google'da yapıştırır.
 */
AGENT_DETAILS[10] = {
  live: true,
  minimal: true,
  widgets: [
    W('liveReviews', 'Google Yorumları & AI Yanıt Taslakları'),
  ],
};
