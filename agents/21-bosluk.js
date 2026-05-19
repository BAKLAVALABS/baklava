/* 21 · Boşluk Dedektörü — Trend × Talep
 * Faz 2: Trend verisi + arama hacmi + rakip menü ile boşluk tespiti
 */
AGENT_DETAILS[21] = {
  kpis: [
    K('Tespit edilen boşluk','4','+1 bu hafta'),
    K('En yüksek skor','92','vegan tatlı'),
    K('Test edilen','2','pilot menüde'),
    K('Başarı oranı','%50','1/2'),
  ],
  commands: [
    C('Yeni boşluk ara','Sunulmayan ama talepli ürün'),
    C('Vegan boşluğu detay','Fizibilite çıkar'),
    C('Akşam menüsü','22:00-02:00 açık olmayan'),
    C('Kahvaltı boşluğu','08-11 saatleri fırsat'),
  ],
  history: [
    H('Bu hafta','Vegan tatlı boşluğu tespit','2km içinde 0 vegan tatlıcı · arama yüksek','info'),
    H('2 hafta önce','Smash burger boşluğu','Pilot · 30g 84 satış'),
  ],
  widgets: [
    W('list','Tespit Edilen Pazar Boşlukları',[
      {icon:'🌱',title:'Vegan Tatlı · skor 92',count:'0 rakip 2km',prod:'Aylık arama 1.840 (yükselişte)',trend:'Pilot ürün öner'},
      {icon:'🌙',title:'Gece menüsü 23:00+ · skor 78',count:'2 rakip sınırlı',prod:'Sosyal medya talep',trend:'Fizibilite hazır'},
      {icon:'🥗',title:'Sağlıklı öğle kutuları · skor 71',count:'1 rakip kalite düşük',prod:'Ofis çalışanı yoğunluğu',trend:'Pilot onayda'},
      {icon:'☕',title:'Specialty kahve · skor 64',count:'3 rakip orta kalite',prod:'Trend yükseliyor',trend:'İzleniyor'},
    ]),
  ],
  sources: ['Menü Casusu','Google Trends','Rakip Haritalama','IG aramalar'],
  outputs: ['Sahip raporu','Menü Engineering'],
};
