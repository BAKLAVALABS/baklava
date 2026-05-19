/* 33 · Forecast Engine — CANLI (Faz 2 aktif!)
 * Veri kaynağı: Open-Meteo (hava · ücretsiz, anahtarsız)
 *               + Türkiye resmi/dini bayram takvimi 2025-2027
 *               + CompetitorScan (çevre rakip mutfak dağılımı)
 * Motor: agents/lib/forecast-engine.js
 */
AGENT_DETAILS[33] = {
  live: true,
  minimal: true,
  widgets: [
    W('forecastEngine', '14 Günlük Talep Tahmini · Hava + Etkinlik + Çevre', { radius: 1500 }),
  ],
};
