/* 05 · Atık Tahminci — Time Series
 * Faz 2: SKT + Forecast verisi ile prep listesi + flash kampanya
 */
AGENT_DETAILS[5] = {
  kpis: [
    K('Bu ay atık','4.2kg','-%32'),
    K('Tasarruf','₺840','bu ay'),
    K('Risk altında','3 ürün','48 saat içinde','warn'),
    K('Flash kampanya','18','çalıştırıldı'),
  ],
  commands: [
    C('Yarın için prep','Yarının prep listesini Forecast verisi ile'),
    C('Bugün ne tüketilmeli','Son kullanma tarihi yaklaşan stoklar'),
    C('Flash kampanya öner','Risk altındaki ürünler için indirim'),
    C('Tedarikçi siparişi azalt','Atık geçmişine göre sonraki sipariş'),
  ],
  history: [
    H('Bu sabah','Yarın prep listesi hazır','12 kalem · -%18 önceki haftaya göre'),
    H('Dün 17:00','2.4kg domates için flash kampanya','%30 indirim · 2 saatte satıldı'),
    H('2g önce','Yoğurt SKT uyarısı','Mutfağa "bu hafta tükettir" notu','warn'),
  ],
  widgets: [
    W('list','Risk Altındaki Stoklar · 48 Saat',[
      {icon:'🍅',title:'Domates · 1.8kg',count:'SKT 2 gün',prod:'Pizza · Salata reçete',trend:'Flash öneri hazır'},
      {icon:'🥛',title:'Mozzarella · 600gr',count:'SKT 3 gün',prod:'Pizza · Caprese',trend:'Tüketim hızlı'},
      {icon:'🥗',title:'Roka · 250gr',count:'SKT 1 gün',prod:'Salatalar',trend:'⚠️ Acil tüketim'},
    ]),
    W('cards','Flash Kampanya Önerileri',[
      {icon:'⚡',title:'Roka Salata %35 indirim',desc:'Bugün 14-22 · 250gr roka tüketimi için. Tahmini 18 sipariş.',cta:'Yayınla'},
      {icon:'🍕',title:'Margherita Combo',desc:'Domates + mozzarella ikilisini tüketir. 2 pizza + kola %20.',cta:'Yayınla'},
    ]),
  ],
  sources: ['Stok hareketleri','Reçete miktarları','Forecast','SKT tarihleri'],
  outputs: ['Mutfak prep listesi','Kampanya Stratejisti','Tedarikçi sipariş'],
};
