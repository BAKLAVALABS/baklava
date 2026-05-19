/* 20 · Menü Casusu — CANLI (Faz 2 aktif!)
 * Veri kaynakları:
 *   1) Rakip scan AI analizleri (review-tabanlı menu_tahmini)
 *   2) Gemini + Google Search ile gerçek web menü/fiyat araştırması
 * Modül: agents/lib/menu-spy.js
 */
AGENT_DETAILS[20] = {
  live: true,
  minimal: true,
  widgets: [
    W('menuSpy', 'Rakip Menü Zekâsı', { radius: 1500 }),
  ],
};
