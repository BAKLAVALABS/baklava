/* 32 · YOLOv11 Stok Sayacı — Computer Vision
 * Faz 2: 4 kamera RTSP + Ultralytics YOLOv11 ile stok sayımı
 */
AGENT_DETAILS[32] = {
  kpis: [
    K('Sayım/gün','4','kamera'),
    K('xPOS fark','±%2.3','ortalama'),
    K('Fire/hile','3','bu ay bulundu','warn'),
    K('Doğruluk','%96','YOLOv11'),
  ],
  commands: [
    C('Şimdi say','Tüm kameralar'),
    C('Gece sayımı','23:00 otomatik'),
    C('Sapma raporu','xPOS ile'),
    C('Kamera test','Görüntü kalitesi'),
  ],
  history: [
    H('23:00','Buzdolabı sayımı','xPOS ile -%3.2 sapma','warn'),
    H('Dün 23:00','Sayım normal','±%1.2'),
    H('3g önce','Domates fire','1.2kg kayıp · fire raporu'),
  ],
  widgets: [
    W('cameraGrid','Kamera Durumu',[
      {name:'Buzdolabı A',state:'aktif',last:'23:00 sayım',items:'42 kategori'},
      {name:'Kiler',state:'aktif',last:'23:05',items:'28 kategori'},
      {name:'Dondurucu',state:'aktif',last:'23:10',items:'18 kategori'},
      {name:'Depo',state:'bakımda',last:'dün',items:'62 kategori'},
    ]),
    W('list','Tespit Edilen Sapmalar · Bu Ay',[
      {icon:'⚠️',title:'Domates fire',count:'1.2 kg',prod:'3 gün önce',trend:'Fire raporu açıldı'},
      {icon:'🚨',title:'Mozzarella sapma',count:'400 gr',prod:'1 hafta önce',trend:'İncelemede'},
      {icon:'📉',title:'Et kayıt sapma',count:'600 gr',prod:'2 hafta önce',trend:'Çözüldü · yanlış giriş'},
    ]),
  ],
  sources: ['4 Kamera (RTSP)','YOLOv11 (Ultralytics)','xPOS stok'],
  outputs: ['Stok güncelleme','Fire raporu','İade Dedektifi'],
};
