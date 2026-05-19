/* 11 · Kampanya Stratejisti — CANLI
 * Rakip menü fiyatları + kampanyaları + platform kullanımı +
 * diyet trendi datasından bize özel kampanya önerileri üretir.
 * Veri kaynağı: MenuSpy cache (agents/lib/menu-spy.js)
 * Motor: agents/lib/campaign-strategy.js
 */
AGENT_DETAILS[11] = {
  live: true,
  minimal: true,
  widgets: [
    W('campaignStrategy', 'Rakip Kampanya İstihbaratı', { radius: 1500 }),
  ],
};
