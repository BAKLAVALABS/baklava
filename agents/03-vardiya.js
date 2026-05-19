/* 03 · Vardiya Optimizer — Forecast × Cost
 * Faz 2: Personel saatlik × talep tahmini ile optimal vardiya
 */
AGENT_DETAILS[3] = {
  kpis: [
    K('Bu hafta tasarruf','₺2.840','+%18'),
    K('Doluluk skoru','%82','hedef %75'),
    K('Fazla mesai','4 saat','-12 saat'),
    K('Eksik personel','2 vardiya','Cumartesi','warn'),
  ],
  commands: [
    C('Hafta planı','Önümüzdeki 7 gün için optimal vardiya planı üret'),
    C('Cmt pik hazırlığı','Cumartesi 19-23 için kaç kişi gerekli?'),
    C('Maliyet azalt','Aynı doluluk için en az personel'),
    C('İzin uyumlu','Personel izinleri ile çakıştırma'),
  ],
  history: [
    H('Bu sabah','Hafta planı çıkarıldı','23 vardiya · ₺2.840 tasarruf','pending'),
    H('Dün','Cuma vardiyası onaylandı','4 → 5 kişi (yağmurlu hava)'),
    H('2g önce','Ahmet izin talebi işlendi','Yerine Burcu atandı'),
  ],
  widgets: [
    W('shiftTable','Bu Hafta · Önerilen Vardiyalar',[
      {day:'Pzt',tot:4,m:2,n:2,hours:32,cost:1280,demand:'Düşük'},
      {day:'Sal',tot:3,m:1,n:2,hours:24,cost:960,demand:'Çok düşük'},
      {day:'Çar',tot:4,m:2,n:2,hours:32,cost:1280,demand:'Orta'},
      {day:'Per',tot:5,m:2,n:3,hours:40,cost:1600,demand:'Orta-Yüksek'},
      {day:'Cum',tot:6,m:2,n:4,hours:48,cost:1920,demand:'Yüksek'},
      {day:'Cmt',tot:7,m:3,n:4,hours:56,cost:2240,demand:'Pik 🔥'},
      {day:'Paz',tot:5,m:2,n:3,hours:40,cost:1600,demand:'Orta-Yüksek'},
    ]),
  ],
  sources: ['Personel saatlik (xPOS)','Forecast Engine','İzin takvimi'],
  outputs: ['Personel WA grubu','Vardiya tablosu'],
};
