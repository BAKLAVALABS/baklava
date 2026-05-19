/* 01 · Pricing Agent — Dinamik Fiyat
 * Faz 2: Regression + elastisite modeli ile fiyat optimizasyonu
 */
AGENT_DETAILS[1] = {
  kpis: [
    K('Bugün öneri','8','5 onaylandı'),
    K('Marj artışı','+3.2%','hedef +2.5%'),
    K('Bekleyen','3','1 acil','warn'),
    K('Doğruluk','%92','son 30g'),
  ],
  commands: [
    C('Tüm fiyatları yenile','Tüm menü için yeni fiyat öner'),
    C('Zararda olanlar','Maliyet altı ürünleri tespit et'),
    C('Rakibe göre konumla','Pizza Roma\'nın fiyatlarına göre'),
    C('Mevsimsel ayarla','Yaz menüsü fiyatları'),
  ],
  history: [
    H('14:32','Domates %18 zammı tespit edildi','4 reçete etkilendi','warn'),
    H('14:35','Margherita 145₺ önerildi','Onayda','pending'),
    H('14:35','Quattro Formaggi 178₺ önerildi','Onayda','pending'),
    H('14:35','Pepperoni 165₺ önerildi','Onayda','pending'),
    H('09:14','YS komisyonu %23→%25 güncellendi','Tüm fiyatlar etkilendi','info'),
    H('Dün 18:00','Künefe 92₺ önerildi','Onaylandı · 3 platforma push'),
    H('Dün 12:30','Lahmacun 38₺ önerildi','Reddedildi (çok düşük)','warn'),
  ],
  widgets: [
    W('priceTable','Bugünkü Fiyat Önerileri · Onayda',[
      {product:'Margherita',current:130,suggested:145,cost:62,margin:'%57',reason:'Domates %18 zam · rakip 152₺',conf:94},
      {product:'Quattro Formaggi',current:160,suggested:178,cost:78,margin:'%56',reason:'Peynir %12 zam',conf:91},
      {product:'Pepperoni',current:150,suggested:165,cost:71,margin:'%57',reason:'Et %9 zam · talep yüksek',conf:88},
    ]),
    W('cards','Diğer Fiyat İçgörüleri',[
      {icon:'📉',title:'Sezar Salata maliyet altında',desc:'Mevcut 65₺, maliyet 38₺, marj %42. Öneri: 72₺.',cta:'Uygula'},
      {icon:'⚡',title:'Künefe elastisitesi yüksek',desc:'Son %5 zam → talep yalnız -%1. Daha agresif konumlama mümkün.',cta:'Detay'},
      {icon:'🎯',title:'İskender platform üstü',desc:'YS\'de 175₺, rakip ort. 142₺ — %23 üst.',cta:'Karşılaştır'},
    ]),
  ],
  sources: ['Reçete maliyetleri (xPOS)','Menü Casusu','Platform komisyonları','Tedarikçi cari'],
  outputs: ['Yemeksepeti','Trendyol Yemek','Getir','QR Menü'],
};
