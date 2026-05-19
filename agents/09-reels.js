/* 09 · Reels Studio — CANLI
 * Rakiplerin Instagram aktivitelerinden tema haritası çıkarır,
 * bizim diferansiyatörlerimiz + rakip temalardan reels fikirleri üretir.
 * Veri kaynağı: MenuSpy cache + InstagramIntel cache
 * Motor: agents/lib/instagram-intel.js
 */
AGENT_DETAILS[9] = {
  live: true,
  minimal: true,
  widgets: [
    W('reelsRival', 'Rakip Instagram + Reels Zekâsı', { radius: 1500 }),
  ],
};
