/* 18 · Rakip Analizi — CANLI (Faz 2 aktif!)
 * Veri kaynağı: OpenStreetMap (Overpass API) — anahtarsız, ücretsiz
 * Modül: agents/lib/competitor-scan.js
 */
AGENT_DETAILS[18] = {
  live: true,
  minimal: true,
  widgets: [
    W('liveMap','Çevredeki Rakipler', { radius: 1500 }),
  ],
};
