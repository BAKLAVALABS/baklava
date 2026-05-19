/* 19 · Yorum Madenci — ABSA · BERTurk
 * Faz 2: Rakip yorumlarını ABSA ile boyut bazlı analiz
 */
AGENT_DETAILS[19] = {
  kpis: [
    K('Taranan yorum','2.847','son 30g'),
    K('Boyut analizi','5','yemek/servis/hız/fiyat/ambians'),
    K('Fırsat tespit','4','rakip zayıflığı'),
    K('Güven skoru','%89','BERTurk'),
  ],
  commands: [
    C('Tüm rakipleri tara','6 rakip için 30g yorum'),
    C('Şikayet temaları','Rakiplerde tekrarlanan'),
    C('Övgü analizi','Güçlü yönleri özetle'),
    C('Bizimle karşılaştır','Boyut bazlı sentiment grafiği'),
  ],
  history: [
    H('Bu sabah','2.847 yorum analizi','6 rakip · ABSA · 5 boyut'),
    H('Dün','Pizza Roma "soğuk pizza" tema','30g 18 şikayet · fırsat','info'),
  ],
  widgets: [
    W('competitorSentiment','Rakip Boyut Puanları (Bizim - Rakip)',[
      {aspect:'Yemek',ours:4.6,comps:[{n:'Pizza Roma',s:4.1},{n:'Burger Spot',s:3.8},{n:'Köfteci Y.',s:4.4}]},
      {aspect:'Servis',ours:3.2,comps:[{n:'Pizza Roma',s:3.6},{n:'Burger Spot',s:2.9},{n:'Köfteci Y.',s:4.2}]},
      {aspect:'Hız',ours:3.7,comps:[{n:'Pizza Roma',s:3.4},{n:'Burger Spot',s:2.4},{n:'Köfteci Y.',s:3.9}]},
      {aspect:'Fiyat',ours:4.1,comps:[{n:'Pizza Roma',s:3.7},{n:'Burger Spot',s:4.4},{n:'Köfteci Y.',s:3.8}]},
    ]),
    W('cards','Rakip Zayıflığı = Bizim Fırsat',[
      {icon:'❄️',title:'Pizza Roma · "soğuk pizza"',desc:'30g 18 şikayet. Sıcak garantisi pazarlama mesajı yapılabilir.',cta:'Kampanya kurgula'},
      {icon:'⏰',title:'Burger Spot · "yavaş servis"',desc:'Puan 2.9. Hız üstünlüğü Reels brief\'i.',cta:'Reels brief'},
    ]),
  ],
  sources: ['Google Reviews','YS','TY','BERTurk ABSA'],
  outputs: ['Sahip raporu','Kampanya Stratejisti','Reels Studio'],
};
