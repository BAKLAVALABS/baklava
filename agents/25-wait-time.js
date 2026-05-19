/* 25 · Wait Time Tracker — Popular Times
 * Faz 2: Google Popular Times + hedefli push reklam
 */
AGENT_DETAILS[25] = {
  kpis: [
    K('İzlenen rakip','6','canlı'),
    K('Push tetiklendi','8','bu hafta'),
    K('Dönüş','24','müşteri'),
    K('ROI','%380','push ROI'),
  ],
  commands: [
    C('Şu an durum','Tüm rakip doluluk'),
    C('Push tetikle','Dolu rakipler için'),
    C('Günlük rapor','Pik saatler'),
    C('Haftalık desen','Saat bazında dolu/boş'),
  ],
  history: [
    H('13:20','Rakip B dolu','Push 42 kişiye · 5 dönüş','info'),
    H('Dün 19:30','Rakip A kuyruk','Push · 18 kişi'),
  ],
  widgets: [
    W('list','Rakip Doluluk · Canlı',[
      {icon:'🔴',title:'Pizza Roma · %95 dolu',count:'Beklenen 30 dk',prod:'180m mesafe',trend:'Push hazır'},
      {icon:'🟡',title:'Burger Spot · %72',count:'Orta yoğunluk',prod:'320m',trend:'İzle'},
      {icon:'🟢',title:'Sushi Tokyo · %45',count:'Boş',prod:'450m',trend:'Sakin'},
      {icon:'🔴',title:'Köfteci Yusuf · %88',count:'Yoğun',prod:'520m',trend:'Push hazır'},
    ]),
    W('cards','Anlık Push Önerileri',[
      {icon:'📣',title:'Pizza Roma dolu · Push',desc:'180m hedefe "5 dk\'da Baklava\'da yer var" push.',cta:'Gönder'},
      {icon:'📣',title:'Köfteci Y. dolu · Push',desc:'Aynı tema, 520m hedef.',cta:'Gönder'},
    ]),
  ],
  sources: ['Google Popular Times','Konum servisi'],
  outputs: ['Push bildirim','Hedefli reklam'],
};
