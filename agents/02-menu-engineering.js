/* 02 · Menu Engineering — CANLI (Faz 2 aktif!)
 * Veri kaynakları:
 *   - MenuSpy.aggregate() — çevre rakiplerin menü zekâsı
 *   - MenuSpy.OUR_MENU — bizim menümüz
 *   - MenuEngQueue — diğer ajanlardan gelen brief'ler
 *   - xPOS satış + reçete maliyeti (mock — Faz 3'te gerçek bağlanacak)
 */
AGENT_DETAILS[2] = {
  live: true,
  minimal: true,
  widgets: [
    W('menuEngineering', 'Menü Mühendisliği · Rakip Karşılaştırma + Aksiyon', { radius: 1500 }),
  ],
};
