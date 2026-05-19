/* 30 · Topluluk Yöneticisi — Multi-channel NLP
 * Faz 2: Mention/reaction izleme + sadık müşteri tespiti
 */
AGENT_DETAILS[30] = {
  kpis: [
    K('Etkileşim','247','bu hafta'),
    K('Sadık tanındı','12','tekrar yorumcu'),
    K('Ort. yanıt','14 sn','24/7'),
    K('Takipçi artışı','+84','bu hafta'),
  ],
  commands: [
    C('Mention yanıtla','Tüm kanallar'),
    C('Sadık tanı','Tekrar eden yorumcu'),
    C('Kriz yönet','Olumsuz dalga'),
    C('Haftalık özet','Topluluk raporu'),
  ],
  history: [
    H('Bugün','2 sadık tanındı','@foodielover + @tatlici_gezgin'),
    H('Dün','Negatif dalga yönetildi','3 yorumda hızlı yanıt'),
  ],
  widgets: [
    W('cards','Sadık Müşteri Sinyalleri',[
      {icon:'⭐',title:'@foodielover',desc:'Son 30g 8 pozitif mention. VIP masa daveti önerisi.',cta:'Davet'},
      {icon:'⭐',title:'@tatlici_gezgin',desc:'12 kez menümüzü paylaştı. Influencer Radar\'a yönlendirildi.',cta:'Skorla'},
      {icon:'⚠️',title:'Negatif dalga izle',desc:'@kritikyazar son 7g 2 negatif. Özel yaklaşım gerekir.',cta:'Yaklaş'},
    ]),
  ],
  sources: ['IG','TikTok','FB','Yorum Yanıt'],
  outputs: ['Yanıt','CRM','Influencer Radar'],
};
