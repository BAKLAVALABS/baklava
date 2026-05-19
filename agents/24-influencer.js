/* 24 · Influencer Radar — IG · TikTok
 * Faz 2: IG/TikTok API ile bölgesel food blogger skorlama
 */
AGENT_DETAILS[24] = {
  kpis: [
    K('Mikro influencer','12','skorlandı'),
    K('Makro','3','değerlendirildi'),
    K('Aktif işbirliği','2','devam'),
    K('ROI','%240','tahmini'),
  ],
  commands: [
    C('Skorla','Bölgedeki food blogger\'ları'),
    C('İşbirliği taslak','Top 3 için mail'),
    C('Bütçe hesabı','Beklenen erişim × maliyet'),
    C('Reels için','Repost fırsatları'),
  ],
  history: [
    H('Bu sabah','12 influencer skorlandı','Takipçi + etkileşim + uyum'),
    H('Dün','@gourmet_ist işbirliği','Cuma akşamı ziyaret'),
  ],
  widgets: [
    W('list','Top Influencer\'lar',[
      {icon:'⭐',title:'@gourmet_ist · skor 87',count:'24K takip · %8.4 etkileşim',prod:'Tatlı + yerel',trend:'Aktif işbirliği'},
      {icon:'🌟',title:'@foodie_tr · skor 78',count:'38K · %6.1',prod:'Fast food',trend:'Mail gönderildi'},
      {icon:'✨',title:'@istanbulfood · skor 72',count:'92K · %4.2',prod:'Karma',trend:'İzle'},
      {icon:'💫',title:'@yemek_gunlugu · skor 69',count:'18K · %9.1',prod:'Niş gurme',trend:'Taslak hazır'},
    ]),
    W('cards','İşbirliği Taslakları',[
      {icon:'📧',title:'@foodie_tr için',desc:'"Smash burger lansmanımız için sizi davet ediyoruz..."',cta:'Gönder'},
      {icon:'📧',title:'@yemek_gunlugu için',desc:'"Künefe özel reçetemiz için özel akşam..."',cta:'Gönder'},
    ]),
  ],
  sources: ['IG API','TikTok','Manuel skorlama'],
  outputs: ['Email','IG DM','Sahip'],
};
