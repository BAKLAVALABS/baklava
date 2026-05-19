/* 28 · DM Yanıtlayıcı — Multi-channel NLP
 * Faz 2: IG/WA/FB DM otomasyonu + rezervasyonu xPOS'a yazma
 */
AGENT_DETAILS[28] = {
  kpis: [
    K('Bugün DM','47','yanıtlandı'),
    K('Ort. süre','18 sn','7/24'),
    K('Rezervasyon','6','xPOS\'a düştü'),
    K('Onayda','3','insan kontrolü','warn'),
  ],
  commands: [
    C('Bekleyenler','Yanıtlanmamış DM'),
    C('Rezervasyon','Otomatik masa ataması'),
    C('Spam filtrele','Bot mesajları ele'),
    C('Ton güncelle','Platform bazlı'),
  ],
  history: [
    H('14:38','IG @gourmet_ist','4 kişi rezervasyon · onayda','pending'),
    H('14:22','WA +90 533','Paket sipariş kabul'),
    H('13:55','IG @foodie_tr','Menü sorgu'),
  ],
  widgets: [
    W('dmLog','Aktif DM\'ler',[
      {from:'@gourmet_ist',channel:'IG',text:'Bu akşam 4 kişilik rezervasyon var mı?',time:'14:38',state:'onayda'},
      {from:'+90 533 *** **12',channel:'WA',text:'Lahmacun 2 adet paket lütfen.',time:'14:22',state:'yanıtlandı'},
      {from:'@foodie_tr',channel:'IG',text:'Smash burger menüde var mı?',time:'13:55',state:'yanıtlandı'},
      {from:'+90 535 *** **77',channel:'WA',text:'Glütensiz seçeneğiniz var mı?',time:'13:30',state:'yanıtlandı'},
      {from:'Mehmet K.',channel:'FB',text:'Cumartesi 8 kişi rezervasyon.',time:'12:48',state:'onayda'},
    ]),
  ],
  sources: ['IG API','WA Business','FB','Marka tonu'],
  outputs: ['Platform yanıtı','xPOS rezervasyon','CRM'],
};
