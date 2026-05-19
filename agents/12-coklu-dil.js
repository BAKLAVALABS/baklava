/* 12 · Çoklu Dil Menü — Gemini Pro
 * Faz 2: Gemini Pro ile kültürel uyarlamalı çeviri
 */
AGENT_DETAILS[12] = {
  kpis: [
    K('Aktif dil','9','+2 (RU, FA)'),
    K('Çeviri kalitesi','4.8/5','native review'),
    K('Bu ay turist görüntü','347','+%62'),
    K('Yenilenen','12','son menü güncellemesi'),
  ],
  commands: [
    C('Tüm dilleri güncelle','Yeni menü öğelerini 9 dile çevir'),
    C('Yeni dil ekle','Japonca\'yı 10. dil olarak'),
    C('Kültürel uyarlama','Halal menü Arapça versiyonu'),
    C('QR menü test','Konuma göre dil değişimi'),
  ],
  history: [
    H('Dün','Almanca menü güncellendi','3 yeni ürün eklendi'),
    H('Hafta başı','Rusça desteği eklendi','47 ürün çevrildi · native review','pending'),
  ],
  widgets: [
    W('list','Desteklenen Diller',[
      {icon:'🇹🇷',title:'Türkçe',count:'Ana dil',prod:'47/47 ürün',trend:'güncel'},
      {icon:'🇬🇧',title:'English',count:'%100',prod:'47/47',trend:'güncel'},
      {icon:'🇩🇪',title:'Deutsch',count:'%100',prod:'47/47',trend:'güncel'},
      {icon:'🇫🇷',title:'Français',count:'%100',prod:'47/47',trend:'güncel'},
      {icon:'🇪🇸',title:'Español',count:'%100',prod:'47/47',trend:'güncel'},
      {icon:'🇸🇦',title:'العربية',count:'%100',prod:'47/47 + Halal uyarlama',trend:'güncel'},
      {icon:'🇷🇺',title:'Русский',count:'%96',prod:'45/47',trend:'pending'},
      {icon:'🇮🇷',title:'فارسی',count:'%92',prod:'43/47',trend:'pending'},
      {icon:'🇨🇳',title:'中文',count:'%100',prod:'47/47',trend:'güncel'},
    ]),
  ],
  sources: ['Menü verisi','Marka tonu','Kültürel kılavuzlar'],
  outputs: ['QR menü','IG bio','TripAdvisor'],
};
