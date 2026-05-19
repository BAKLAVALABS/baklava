/* 13 · Sesli Sipariş — Gemini Live API
 * Faz 2: Telefon hattı + Gemini Live API ile Türkçe sesli ajan
 */
AGENT_DETAILS[13] = {
  kpis: [
    K('Bugün çağrı','24','+18 sipariş'),
    K('Yanıt oranı','%100','0 kaçırılan'),
    K('Ort. süre','2 dk 18 sn','-32 sn'),
    K('Müşteri puanı','4.6/5','çağrı sonrası'),
  ],
  commands: [
    C('Bugünün çağrıları','Tüm çağrı dökümünü göster'),
    C('Sesi test et','Marka tonu ile yeni karşılama'),
    C('Yoğun saat modu','18-22 arası tam otomatik'),
    C('Rezervasyon kontrolü','Tablo uygunluğunu kontrol et'),
  ],
  history: [
    H('14:21','Çağrı: +90 532 *** **48','2 kişi rezervasyon · 19:00 · masa #4'),
    H('13:42','Çağrı: +90 535 *** **77','Paket sipariş · 2 lahmacun + ayran · ₺94'),
    H('12:18','Çağrı: +90 533 *** **12','Menü sorgulandı (vegan)','info'),
  ],
  widgets: [
    W('voiceLog','Son Çağrılar · Transkript',[
      {time:'14:21',from:'+90 532 *** **48',dur:'2:14',summary:'2 kişi rezervasyon · 19:00',conf:97,items:[
        {who:'AI',text:'Baklava Mutfak, ben Mudur, size nasıl yardımcı olabilirim hocam?'},
        {who:'Müşteri',text:'İyi akşamlar, akşam 7 için 2 kişilik yer ayırtmak istiyorum.'},
        {who:'AI',text:'Tabii hocam. 19:00 için 2 kişilik masamız var. İsim alabilir miyim?'},
        {who:'Müşteri',text:'Mehmet Yılmaz.'},
        {who:'AI',text:'Tamamdır Mehmet Bey, 19:00 masa #4 sizin adınıza. Görüşmek üzere!'},
      ]},
      {time:'13:42',from:'+90 535 *** **77',dur:'3:08',summary:'Paket sipariş ₺94',conf:94,items:[
        {who:'AI',text:'Baklava Mutfak, Mudur ben — nasıl yardım edebilirim?'},
        {who:'Müşteri',text:'Paket sipariş, 2 lahmacun ve 1 ayran.'},
        {who:'AI',text:'2 lahmacun + 1 ayran = 94₺. Adresi alabilir miyim?'},
        {who:'Müşteri',text:'Bağdat Cd. No:88 D:4.'},
        {who:'AI',text:'Aldım Mehmet Bey, 25 dakikada kapınızda. xPOS\'a düştü ✓'},
      ]},
    ]),
  ],
  sources: ['Telefon hattı','Menü','Rezervasyon tablosu','Alerjen DB'],
  outputs: ['xPOS sipariş','Mutfak ekranı','Müşteri DB'],
};
