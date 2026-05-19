/* 06 · Tedarikçi Pazarlık — LLM + Cari
 * Faz 2: Piyasa fiyatı karşılaştırma + Gemini ile pazarlık maili
 */
AGENT_DETAILS[6] = {
  kpis: [
    K('Bu ay tasarruf','₺3.420','+%9.2'),
    K('Aktif pazarlık','4','2 başarılı'),
    K('Tedarikçi sayısı','12','değerlendiriliyor'),
    K('Alternatif bulundu','7','%18 ucuz'),
  ],
  commands: [
    C('Maliyetleri tara','Tüm cari hesapları piyasa fiyatı ile karşılaştır'),
    C('Et tedarikçisini pazarlık','Pazarlık maili hazırla'),
    C('Alternatif bul','Domates için 3 alternatif tedarikçi'),
    C('Toplu sipariş indirimi','Aylık toplu sipariş ile indirim talep'),
  ],
  history: [
    H('Dün','Et tedarikçisi pazarlık maili gönderildi','Hala yanıt yok (24s)','pending'),
    H('3g önce','Süt tedarikçisi indirim kabul etti','%6 indirim · aylık ₺680'),
    H('Hafta başı','Yeni domates tedarikçisi bulundu','%14 ucuz · kalite test ediliyor','info'),
  ],
  widgets: [
    W('negotiations','Aktif Pazarlıklar',[
      {supplier:'Anadolu Et',item:'Dana kuşbaşı',current:'420₺/kg',market:'380₺/kg',target:'395₺',state:'Mail gönderildi · 24s',save:'₺850/ay'},
      {supplier:'Marmara Süt',item:'Mozzarella',current:'180₺/kg',market:'168₺/kg',target:'170₺',state:'Kabul · uygulanacak',save:'₺240/ay'},
      {supplier:'Toptan Sebze',item:'Domates',current:'34₺/kg',market:'28₺/kg',target:'30₺',state:'Alternatif test',save:'₺720/ay'},
      {supplier:'Pera Un',item:'Pizza unu',current:'48₺/kg',market:'45₺/kg',target:'46₺',state:'Pazarlık taslağı hazır',save:'₺180/ay'},
    ]),
  ],
  sources: ['Cari hesap (xPOS)','Piyasa fiyat verisi','Tedarikçi geçmişi'],
  outputs: ['Email taslakları','Cari hesap','Sahip onayı'],
};
