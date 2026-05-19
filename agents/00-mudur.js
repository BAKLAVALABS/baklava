/* 00 · CEO Agent "Mudur" — Orchestrator
 * Faz 2: Gemini 2.0 + ADK ile gerçek ajan koordinasyonu
 */
AGENT_DETAILS[0] = {
  kpis: [
    K('Koordinasyon','247','+18 olay'),
    K('Aktif ajan','24/37','+3'),
    K('Bekleyen onay','7','2 acil','warn'),
    K('Doğruluk','%96.4','+1.2pt'),
  ],
  commands: [
    C('Bugünü özetle','Bugünün olaylarını 3 cümlede özetle'),
    C('Yarını planla','Yarınki talep ve vardiya planı'),
    C('Toplu onay','Bekleyen tüm onayları işle'),
    C('Acil rapor','Uyarı ve anomalileri listele'),
    C('Sesli rapor','Gece raporunu şimdi seslendir'),
  ],
  history: [
    H('14:32','Pricing tetiklendi','3 fiyat önerisi onayda','pending'),
    H('14:21','Sesli Sipariş yanıtladı','2 kişilik rezervasyon'),
    H('14:08','Anomali Dedektörü uyardı','Garson #7 iade anormal','warn'),
    H('13:45','Reels yayında','IG + TikTok'),
    H('13:12','Yorum yanıt taslağı','1★ yorum için onayda','pending'),
    H('12:50','Kampanya hazırlandı','Salı 14-17 "2 al 1 öde"','pending'),
    H('12:18','CRM SMS','23 müşteriye gönderildi'),
  ],
  widgets: [
    W('cards','Mudur Önerisi · Bugün İçin Aksiyon Planı',[
      {icon:'🌧️',title:'Yarın yağmur, talep +%29',desc:'Forecast Engine tahmini. Vardiyaya 1 kişi ekle, prep listesini büyüt.',cta:'Onayla'},
      {icon:'🍅',title:'Domates fiyatı %18 arttı',desc:'Pricing Agent · Margherita 145₺ önerildi · 3 platforma push hazır.',cta:'Detay'},
      {icon:'🚨',title:'Garson #7 anomalisi',desc:'Anomali Dedektörü · İade oranı %340 sapma · kasa kayıtlarını incele.',cta:'İncele'},
      {icon:'📈',title:'Smash burger trendi yükseliyor',desc:'Trend Avcısı momentum 94 · menüye ekle fizibilite çıkarayım mı?',cta:'Fizibilite'},
    ]),
    W('agentMatrix','Tüm Ajanların Anlık Durumu','auto'),
  ],
  sources: ['Tüm 36 ajan','xPOS AppData','Hava API','Etkinlik takvimi'],
  outputs: ['Sesli rapor','Push bildirim','WhatsApp özet','Email rapor'],
};
