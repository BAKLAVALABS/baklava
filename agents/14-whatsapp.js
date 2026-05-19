/* 14 · WhatsApp Sipariş — WA Business API
 * Faz 2: WA Business API + Iyzico ile sıfır insan eli sipariş
 */
AGENT_DETAILS[14] = {
  kpis: [
    K('Bugün sipariş','31','WA üzerinden'),
    K('Ort. tutar','₺142','+%8'),
    K('Yanıt süresi','12 sn','-8 sn'),
    K('Tamamlanma','%96','4 terk'),
  ],
  commands: [
    C('Bugün WA siparişleri','Bugünkü WhatsApp siparişlerini listele'),
    C('Yarım kalan sepetler','Sipariş bırakanlara hatırlatma'),
    C('Menü mesajı yenile','WA business mesaj kalıbı'),
    C('Ödeme link test','Iyzico/Stripe test'),
  ],
  history: [
    H('14:22','WA: +90 533','2 lahmacun paket · ₺78 · ödendi · mutfakta'),
    H('13:14','WA: +90 538','4 pizza grup · ₺412 · ödendi · hazırlanıyor'),
    H('12:35','WA: +90 530','Menü sorgu · yeni müşteri kayıt','info'),
  ],
  widgets: [
    W('waLog','Aktif WhatsApp Konuşmalar',[
      {from:'+90 533 *** **12',name:'Mehmet K.',last:'Sipariş hazır, kapıda',items:'2 Lahmacun + Ayran · ₺94',state:'tamamlandı',time:'14:22'},
      {from:'+90 538 *** **02',name:'Ali Ş.',last:'Adres aldım, 30 dk',items:'4 Pizza Grup · ₺412',state:'hazırlanıyor',time:'13:14'},
      {from:'+90 530 *** **44',name:'Yeni müşteri',last:'Vegan seçenek var mı?',items:'—',state:'aktif',time:'12:35'},
      {from:'+90 537 *** **65',name:'Fatma Ö.',last:'Rezervasyon · 4 kişi',items:'Cumartesi 20:00',state:'onayda',time:'12:18'},
    ]),
  ],
  sources: ['WA Business API','Menü','xPOS sipariş','Iyzico'],
  outputs: ['Mutfak','Kurye sistemi','CRM'],
};
