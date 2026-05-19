/* Baklava · Tüm veri buradan akar (Faz 1: mock) */

const GROUPS = [
  { id: 'core',   name: 'Çekirdek',         icon: '👑', color: '#d4a24a' },
  { id: 'ops',    name: 'İç Operasyon',     icon: '🏪', color: '#0d6e3b' },
  { id: 'content',name: 'İçerik',           icon: '🎨', color: '#9bcc4f' },
  { id: 'cust',   name: 'Müşteri',          icon: '🤝', color: '#15833f' },
  { id: 'world',  name: 'Dış Dünya',        icon: '🗺️', color: '#a87a1f' },
  { id: 'social', name: 'Sosyal Medya',     icon: '📱', color: '#5a8c3f' },
  { id: 'data',   name: 'Veri Bilimi',      icon: '🔬', color: '#0a5a30' },
];

/* Aktif ajan listesi — kullanıcı tarafından belirlenen sıra.
   Diğer ajanlar şu an pasif (panelde gözükmüyor). */
const AGENTS = [
  { id:36, group:'data',    name:'Recommender Engine',    tag:'Üst Satış',       desc:'QR menü / online platform / garson tablette kişisel öneri.', tech:'Collab Filter + LLM', state:'active', activity:'Ortalama sepet +%18 büyüdü.' },
  { id:8,  group:'content', name:'Visual Content',        tag:'Görsel Üret',     desc:'Profesyonel kalitede tabak fotoğrafı ve platform görseli üretir.', tech:'Imagen 3', state:'active', activity:'Bu ay 47 görsel üretildi.' },
  { id:18, group:'world',   name:'Rakip Analizi',         tag:'Çevre Tarama',    desc:'2 km yarıçaptaki tüm restoranları tarar; yeni açılış/kapanış alarmı.', tech:'Google Places', state:'active', activity:'2 yeni restoran tespit edildi.' },
  { id:19, group:'world',   name:'Yorum Madenci',         tag:'Rakip Yorumu',    desc:'Rakiplerin Google yorumlarını boyut bazlı analiz eder, fırsat çıkarır.', tech:'ABSA · BERTurk', state:'active', activity:'3 rakipte "yavaş servis" şikâyeti.' },
  { id:23, group:'world',   name:'Kampanya Takipçisi',    tag:'Rakip İndirim',   desc:'Rakip indirimlerini zaman çizelgesinde tutar, counter-offer kurgular.', tech:'Daily Scrape', state:'active', activity:'Rakip A %20 indirimde, karşı kampanya hazır.' },
  { id:31, group:'data',    name:'Sentiment Miner',       tag:'Yorum Boyutu',    desc:'Yorumları yemek/servis/fiyat/hız boyutlarına ayırır, somut puan verir.', tech:'ABSA · BERTurk', state:'active', activity:'Yemek 4.6 · Servis 3.2 · Fiyat 4.1.' },
  { id:33, group:'data',    name:'Forecast Engine',       tag:'Talep Tahmini',   desc:'Hava + etkinlik + sezon → saatlik sipariş tahmini, prep otomasyonu.', tech:'Prophet + LSTM', state:'active', activity:'Yarın 19:00\'da pik beklendi (RMSE 8.2).' },
  { id:1,  group:'ops',     name:'Pricing Agent',         tag:'Dinamik Fiyat',   desc:'Reçete maliyeti × rakip × komisyon → her ürüne uygun fiyat önerir.', tech:'Regression · Elastisite', state:'active', activity:'3 ürün için fiyat önerisi onayda.' },
  { id:2,  group:'ops',     name:'Menu Engineering',      tag:'Menü Analizi',    desc:'Yıldız/Kuyu/Bilmece/Saban Atı sınıflaması; zayıf ürünleri kaldırır.', tech:'Boston Matrisi', state:'active', activity:'Künefe → Yıldız, Salata → Kuyu olarak işaretlendi.' },
  { id:10, group:'content', name:'Yorum Yanıt Botu',      tag:'İtibar',          desc:'Tüm platform yorumlarına marka tonuna uygun yanıt taslağı hazırlar.', tech:'NLP · Sentiment', state:'active', activity:'124 yorum yanıtlandı, 4 onay bekliyor.' },
  { id:11, group:'content', name:'Kampanya Stratejisti',  tag:'Kampanya',        desc:'Düşük talep saatlerini bulur, indirim/kombo kurgular, platforma push eder.', tech:'A/B · Bayesian', state:'active', activity:'Salı 14-17 için "2 al 1 öde" hazırlandı.' },
  { id:9,  group:'social',  name:'Reels Studio',          tag:'Rakip IG · Reels',desc:'Rakiplerin Instagram aktivitelerinden tema haritası çıkarır, diferansiyatörlerimizle reels fikri üretir.', tech:'InstagramIntel · MenuSpy', state:'active', activity:'2 rakip temasından 5 reels fikri hazır.' },
];

/* ─── Sayfa içerikleri için mock veri ─── */

const MOCK = {
  metrics: [
    { label:'Bugünkü Satış',  value:'14.260₺', delta:'+12%', tone:'pos', icon:'💰' },
    { label:'Aktif Ajan',      value:'10/12',  delta:'+1',   tone:'pos', icon:'🤖' },
    { label:'Bekleyen Onay',   value:'7',       delta:'2 acil', tone:'warn', icon:'⏳' },
    { label:'Tahmini Yarın',   value:'18.400₺', delta:'+29%', tone:'pos', icon:'📈' },
  ],

  feed: [
    { time:'14:32', agent:'Pricing Agent',     text:'Domates fiyatı %18 arttı → Margherita 145₺ önerisi.', state:'pending' },
    { time:'14:21', agent:'Sesli Sipariş',     text:'+90 532 *** **48 numarasından 2 kişilik rezervasyon.', state:'done' },
    { time:'14:08', agent:'Anomali Dedektörü',  text:'Garson #7 iade oranı %340 anormal — incele.', state:'warn' },
    { time:'13:45', agent:'Reels Studio',      text:'Künefe reels yayına alındı (IG + TikTok).', state:'done' },
    { time:'13:12', agent:'Yorum Yanıt Botu',   text:'Yemeksepeti 1★ yoruma yanıt taslağı hazır.', state:'pending' },
    { time:'12:50', agent:'Kampanya Stratejisti',text:'Salı 14-17 boş saatler için "2 al 1 öde" kahve.', state:'pending' },
    { time:'12:31', agent:'Trend Avcısı',      text:'"Smash burger" akımı yükselişte — menüye ekleme öner.', state:'info' },
    { time:'12:18', agent:'CRM Win-Back',      text:'23 müşteriye geri kazanma SMS\'i gönderildi.', state:'done' },
  ],

  customers: [
    { name:'Ayşe Yılmaz',   seg:'VIP',    visits:34, last:'2 gün önce',  fav:'Künefe',     phone:'+90 532 *** **48' },
    { name:'Mehmet Kaya',   seg:'Sadık',  visits:18, last:'5 gün önce',  fav:'Margherita', phone:'+90 533 *** **12' },
    { name:'Zeynep Demir',  seg:'Yeni',   visits:2,  last:'1 gün önce',  fav:'—',          phone:'+90 535 *** **77' },
    { name:'Ali Şahin',     seg:'Kayıp',  visits:7,  last:'42 gün önce', fav:'Lahmacun',   phone:'+90 538 *** **02' },
    { name:'Fatma Öz',      seg:'Risk',   visits:12, last:'18 gün önce', fav:'Pide',       phone:'+90 537 *** **65' },
    { name:'Can Arslan',    seg:'VIP',    visits:41, last:'1 gün önce',  fav:'İskender',   phone:'+90 532 *** **91' },
    { name:'Selin Polat',   seg:'Sadık',  visits:23, last:'3 gün önce',  fav:'Sushi',      phone:'+90 534 *** **18' },
    { name:'Burak Ergün',   seg:'Yeni',   visits:1,  last:'Bugün',       fav:'—',          phone:'+90 530 *** **44' },
  ],

  segments: [
    { name:'Sadık',  count:84, color:'#0d6e3b' },
    { name:'VIP',    count:32, color:'#d4a24a' },
    { name:'Yeni',   count:67, color:'#9bcc4f' },
    { name:'Risk',   count:41, color:'#a87a1f' },
    { name:'Kayıp',  count:24, color:'#7a8c80' },
  ],

  // Sensei Devil's Pizza Makarna & Coffee — Çankaya / Ankara (gerçek konum)
  restaurantLocation: {
    lat: 39.9247736,
    lng: 32.8246249,
    name: "Sensei Devil's Pizza Makarna & Coffee",
    address: 'Çukurambar / Çankaya, Ankara',
    osmId: 'g/11lgjr8qqy',
  },

  competitors: [
    { name:'Pizza Roma',     dist:'180m', rating:4.2, reviews:847,  trend:'+12 yorum',  status:'tehdit', lat:40.98445, lng:29.02520 },
    { name:'Burger Spot',    dist:'320m', rating:3.9, reviews:1240, trend:'-1★',        status:'fırsat', lat:40.98220, lng:29.02830 },
    { name:'Sushi Tokyo',    dist:'450m', rating:4.6, reviews:432,  trend:'yeni',       status:'izle',   lat:40.98610, lng:29.02950 },
    { name:'Köfteci Yusuf',  dist:'520m', rating:4.4, reviews:2100, trend:'kampanya',   status:'rakip',  lat:40.98080, lng:29.02320 },
    { name:'Kebap Diyarı',   dist:'780m', rating:4.1, reviews:1580, trend:'sabit',      status:'rakip',  lat:40.97890, lng:29.03080 },
    { name:'Cafe Lavanta',   dist:'890m', rating:4.7, reviews:312,  trend:'+influencer',status:'izle',   lat:40.98990, lng:29.03210 },
  ],

  trends: [
    { name:'Smash Burger',    momentum:94, region:'Tüm TR',  src:'Google + IG' },
    { name:'Vegan Tatlı',     momentum:71, region:'İstanbul',src:'TikTok' },
    { name:'Korean Fried',    momentum:62, region:'Ankara',  src:'IG' },
    { name:'Künefe Box',      momentum:58, region:'Tüm TR',  src:'Google' },
    { name:'Soğuk Demleme',   momentum:44, region:'İzmir',   src:'Trends' },
  ],

  posts: [
    { date:'14 Mayıs',  time:'12:00', platform:'IG',     type:'Reels', topic:'Künefe yapım videosu', state:'planlı' },
    { date:'14 Mayıs',  time:'18:30', platform:'TikTok', type:'Video', topic:'Mutfak arkası', state:'planlı' },
    { date:'15 Mayıs',  time:'10:00', platform:'IG',     type:'Story', topic:'Bugünün spesiyali', state:'planlı' },
    { date:'15 Mayıs',  time:'19:00', platform:'X',      type:'Post',  topic:'Yeni menü duyuru', state:'taslak' },
    { date:'16 Mayıs',  time:'13:00', platform:'FB',     type:'Foto',  topic:'Müşteri UGC repost', state:'onayda' },
    { date:'16 Mayıs',  time:'20:00', platform:'IG',     type:'Reels', topic:'Smash burger trend', state:'taslak' },
  ],

  dms: [
    { from:'@gourmet_ist',  channel:'IG',   text:'Bu akşam 4 kişilik rezervasyon var mı?', time:'14:38', state:'yanıtlandı' },
    { from:'+90 533...',     channel:'WA',   text:'Lahmacun 2 adet, paket lütfen.',          time:'14:22', state:'yanıtlandı' },
    { from:'@foodie_tr',    channel:'IG',   text:'Smash burger menüde var mı?',              time:'13:55', state:'yanıtlandı' },
    { from:'+90 535...',     channel:'WA',   text:'Glütensiz seçeneğiniz var mı?',            time:'13:30', state:'yanıtlandı' },
    { from:'Mehmet K.',      channel:'FB',   text:'Cumartesi 8 kişilik rezervasyon.',         time:'12:48', state:'onayda' },
  ],

  salesByHour: [
    {h:'09', v: 420},{h:'10', v: 680},{h:'11', v:1240},{h:'12', v:2840},
    {h:'13', v:2160},{h:'14', v: 980},{h:'15', v: 540},{h:'16', v: 420},
    {h:'17', v: 760},{h:'18', v:1880},{h:'19', v:3120},{h:'20', v:2680},
    {h:'21', v:1840},{h:'22', v: 980},
  ],

  forecast: [
    {d:'Pzt',v:11400},{d:'Sal',v: 9800},{d:'Çar',v:12600},
    {d:'Per',v:14200},{d:'Cum',v:18900},{d:'Cmt',v:22400},{d:'Paz',v:18400},
  ],

  sentimentBars: [
    { label:'Yemek',  score:4.6, count:312 },
    { label:'Servis', score:3.2, count:188 },
    { label:'Fiyat',  score:4.1, count:204 },
    { label:'Hız',    score:3.7, count:142 },
    { label:'Ambians',score:4.4, count: 96 },
  ],

  anomalies: [
    { who:'Garson #7',     metric:'İade oranı', value:'%340', expected:'%2-5',  severity:'yüksek' },
    { who:'Kasa #2',       metric:'İptal sayısı', value:'12 adet', expected:'1-2', severity:'orta' },
    { who:'Ürün: Pizza',   metric:'İade nedeni', value:'soğuk', expected:'—',     severity:'orta' },
    { who:'İndirim kodu',  metric:'Kullanım',    value:'48x',   expected:'5-10', severity:'düşük' },
  ],
};
