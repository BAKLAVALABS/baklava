/* 15 · Alerjen & Diyet — Reçete Filtreleme
 * Faz 2: 14 alerjen kataloğu + reçete eşleştirme + kontaminasyon uyarısı
 */
AGENT_DETAILS[15] = {
  kpis: [
    K('Müşteri profili','34','+7 bu ay'),
    K('Filtrelenen menü','47→23','glütensiz'),
    K('Mutfak uyarısı','0','son 30g'),
    K('Vegan seçenek','12','+3 yeni'),
  ],
  commands: [
    C('Yeni profil oluştur','Müşteri için alerjen ve diyet'),
    C('Reçete tara','14 ana alerjene karşı'),
    C('Vegan menü çıkar','Mevcuttan tam vegan liste'),
    C('Kontaminasyon uyarısı','Aynı yağda fıstık + glütensiz risk'),
  ],
  history: [
    H('Dün','Çağrı: glütensiz müşteri','12 ürün önerildi · profil kayıt'),
    H('Hafta başı','Tüm reçete taraması','47 reçete · 0 etiketsiz alerjen'),
  ],
  widgets: [
    W('list','Kayıtlı Müşteri Profilleri',[
      {icon:'🌾',title:'Glütensiz · 8 müşteri',count:'12 menü öğesi uygun',prod:'Mutfak kontaminasyon uyarısı aktif',trend:'+2 bu ay'},
      {icon:'🥜',title:'Fıstık alerjisi · 4',count:'5 menü öğesi uygun',prod:'Yüksek risk · ayrı tava',trend:'+1'},
      {icon:'🥛',title:'Laktoz · 11',count:'18 menü öğesi uygun',prod:'Süt alternatif var',trend:'+3'},
      {icon:'🌿',title:'Vegan · 7',count:'12 menü öğesi uygun',prod:'Tam menü',trend:'+2'},
      {icon:'🥩',title:'Vejetaryen · 4',count:'24 menü öğesi uygun',prod:'—',trend:'sabit'},
    ]),
  ],
  sources: ['Reçete malzemeleri','Müşteri DB','14 alerjen kataloğu'],
  outputs: ['QR menü filtre','Mutfak alerji uyarısı','Müşteri profili'],
};
