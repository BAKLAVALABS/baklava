/* 26 · Content Calendar — Hava + Etkinlik
 * Faz 2: Hava + etkinlik + satış trend ile aylık takvim
 */
AGENT_DETAILS[26] = {
  kpis: [
    K('Bu ay post','28','planlı'),
    K('Doldurulmuş','%85','takvim'),
    K('Haftalık tema','4','döngüsel'),
    K('Onayda','6','bekliyor','warn'),
  ],
  commands: [
    C('Aylık plan','Hava + etkinlik + satış ile takvim'),
    C('Tatil takvimi','Ramazan ayı için özel'),
    C('Yeni tema','Haftalık konu öner'),
    C('Reels planı','3 reels/hafta'),
  ],
  history: [
    H('Bu sabah','Mart takvimi hazır','28 post · 4 platform'),
    H('Dün','Yaz teması brief','4 hafta konsepti'),
  ],
  widgets: [
    W('calendarTable','Önümüzdeki 3 Gün','auto'),
    W('cards','Haftalık Temalar',[
      {icon:'☕',title:'Kahve Pazartesisi',desc:'Her pazartesi kahve + tatlı odaklı içerik.',cta:'Detay'},
      {icon:'🔥',title:'Mutfak Arkası Çarşamba',desc:'Personel + hazırlık videoları.',cta:'Detay'},
      {icon:'👥',title:'UGC Cuma',desc:'Müşteri içerikleri paylaşımı.',cta:'Detay'},
      {icon:'🥮',title:'Tatlı Pazarı',desc:'Künefe ve baklava öne çıkan.',cta:'Detay'},
    ]),
  ],
  sources: ['Hava API','Etkinlik takvimi','Forecast','Trendler'],
  outputs: ['Auto-Post','Reels','Visual'],
};
