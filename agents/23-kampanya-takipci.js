/* 23 · Kampanya Takipçisi — Daily Scrape
 * Faz 2: Rakip kampanya scraper + counter-offer generator
 */
AGENT_DETAILS[23] = {
  kpis: [
    K('İzlenen kampanya','8','aktif'),
    K('Tehdit kampanya','2','counter hazır','warn'),
    K('Counter-offer','3','hazırlandı'),
    K('Pazar payı koruma','%92','tahmini'),
  ],
  commands: [
    C('Aktif kampanyalar','Şu an çalışanları listele'),
    C('Pizza Roma %20 detay','%20 indirim kampanyası analiz'),
    C('Counter-offer üret','Tüm rakip kampanyalara'),
    C('Zaman çizelgesi','Son 3 ay rakip takvim'),
  ],
  history: [
    H('Bu sabah','Pizza Roma %20 başladı','48s aktif · counter hazır','warn'),
    H('Dün','Burger Spot kampanya','2 gün içinde bitiyor','info'),
  ],
  widgets: [
    W('list','İzlenen Rakip Kampanyaları',[
      {icon:'🚨',title:'Pizza Roma · %20 indirim',count:'48 saat kaldı',prod:'Tüm pizza kategorisi',trend:'Tehdit · counter hazır'},
      {icon:'⚡',title:'Burger Spot · 2 al 1 öde',count:'2 gün kaldı',prod:'Burger',trend:'Bitiyor'},
      {icon:'🎁',title:'Köfteci Yusuf · Aile paketi',count:'7 gün',prod:'Grup sipariş',trend:'Sabit'},
    ]),
    W('cards','Counter-offer Önerileri',[
      {icon:'🛡️',title:'Pizza Roma\'ya karşılık',desc:'"Daha sıcak, daha hızlı" temalı %15 + ücretsiz kurye.',cta:'Hazırla'},
      {icon:'🎯',title:'Burger Spot\'a',desc:'Hız avantajıyla "10 dk garanti" kampanyası.',cta:'Yayınla'},
    ]),
  ],
  sources: ['Menü Casusu','Platform scraper'],
  outputs: ['Kampanya Stratejisti','Sahip raporu'],
};
