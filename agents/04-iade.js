/* 04 · İade Dedektifi — Pattern · NLP
 * Faz 2: İade nedenlerini NLP ile kategorize, mutfağa kalite uyarısı
 */
AGENT_DETAILS[4] = {
  kpis: [
    K('Bu hafta iade','14','+3','warn'),
    K('İade oranı','%2.4','hedef <%2','warn'),
    K('En çok iade','Pizza','6 adet','warn'),
    K('Çözülen','11/14','%79'),
  ],
  commands: [
    C('Bu haftayı analiz','İade kalıplarını çıkar, nedeni grupla'),
    C('Pizza sorunu detay','Son 7g pizza iade nedenleri'),
    C('Garson bazlı dağılım','Garsonlara göre iade oranı'),
    C('Mutfak uyarısı','Tekrar eden nedenleri mutfağa bildir'),
  ],
  history: [
    H('14:08','Pizza iadesi tespit','Soğuk geldi şikayeti · mutfağa bildirildi','warn'),
    H('12:40','Künefe iadesi','Müşteri "fazla şerbetli" notu','info'),
    H('Dün','Lahmacun iadesi serisi','5 iade → fırın sıcaklığı uyarısı','warn'),
  ],
  widgets: [
    W('list','Son 7 Gün · İade Nedenleri',[
      {icon:'🔥',title:'Soğuk geldi',count:'5 iade',prod:'Pizza · Lahmacun',trend:'+2 bu hafta'},
      {icon:'🧂',title:'Tuzlu/baharatlı',count:'3 iade',prod:'Çorba · Pide',trend:'+1'},
      {icon:'⏰',title:'Geç teslim',count:'2 iade',prod:'Tüm ürünler',trend:'-1'},
      {icon:'🥩',title:'Pişme derecesi',count:'2 iade',prod:'Köfte · Steak',trend:'sabit'},
      {icon:'🔄',title:'Yanlış sipariş',count:'2 iade',prod:'Karma',trend:'+1'},
    ]),
    W('cards','Mutfak Uyarıları',[
      {icon:'🔥',title:'Pizza fırın sıcaklığı',desc:'5 "soğuk geldi" şikayeti · fırın 320°C\'de tutulmalı (şu an 290°C).',cta:'Mutfağa bildir'},
      {icon:'🚚',title:'Paket servis süresi',desc:'Ort. 38 dk (hedef 25 dk) · Kurye sürücüsü ile koordinasyon.',cta:'Detay'},
    ]),
  ],
  sources: ['xPOS iade kayıtları','Müşteri yorumları','Kurye süreleri'],
  outputs: ['Mutfak ekranı','Yönetici raporu'],
};
