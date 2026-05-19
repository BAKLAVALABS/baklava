/* 08 · Visual Content — Imagen 3
 * Faz 2: Imagen 3 API ile menü görseli üretimi
 */
AGENT_DETAILS[8] = {
  kpis: [
    K('Bu ay üretim','47','+12'),
    K('Kalite skoru','4.7/5','+0.2'),
    K('Onay oranı','%92','ilk denemede'),
    K('Maliyet/görsel','₺2.40','ajansa göre -%95'),
  ],
  commands: [
    C('Tüm menü için','47 ürün için profesyonel tabak fotoğrafı'),
    C('Yeni eklenenler','Geçen hafta eklenenlere görsel'),
    C('Platform kapakları','IG/FB/YS/TY için optimize'),
    C('Mevsimsel set','Yaz kampanyası için 5 tematik'),
  ],
  history: [
    H('14:20','Künefe için yeni görsel','4 varyant üretildi · 1 seçildi'),
    H('Bu sabah','Margherita platform set','YS + TY + Getir için optimize'),
    H('Dün','Smash Burger konsept','Trend Avcısı önerisiyle 6 prototip','pending'),
  ],
  widgets: [
    W('gallery','Son Üretimler · Bu Hafta',[
      {name:'Künefe Klasik',tag:'Tabak',use:'Menü'},
      {name:'Margherita YS',tag:'Platform',use:'Yemeksepeti'},
      {name:'Caesar Salata',tag:'Tabak',use:'Menü'},
      {name:'Kahve Trio',tag:'Reklam',use:'IG Story'},
      {name:'Smash Burger Konsept',tag:'Prototip',use:'Test'},
      {name:'Yaz Limonata',tag:'Mevsimsel',use:'Kampanya'},
    ]),
    W('cards','Visual İçgörüler',[
      {icon:'🎨',title:'Yeni stil testi',desc:'Karanlık zemin + altın aydınlatma %18 fazla etkileşim.',cta:'Test et'},
      {icon:'📱',title:'Platform optimize',desc:'IG 1:1, YS 4:3 — her platform için farklı render.',cta:'Onayla'},
    ]),
  ],
  sources: ['Menü ürünleri','Marka kılavuzu','Imagen 3 API'],
  outputs: ['QR Menü','IG/TikTok','Yemeksepeti','Reels Studio'],
};
