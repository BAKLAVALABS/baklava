/* 36 · Recommender Engine — Collab Filter + LLM
 * Faz 2: Collaborative filtering + LLM ile kişisel ürün önerisi
 */
AGENT_DETAILS[36] = {
  kpis: [
    K('Sepet artışı','+%18','ortalama'),
    K('Öneri/gün','340','QR menü + garson tablet'),
    K('Kabul oranı','%24','iyi sektör <%15'),
    K('Bu ay ek gelir','₺4.820','attribued'),
  ],
  commands: [
    C('Sepet analizi','Hangi ürünler birlikte alınıyor'),
    C('Garson upsell','Tablete öneri push'),
    C('QR menü kişisel','Müşteriye göre sıralama'),
    C('Çapraz satış','Yan ürün önerileri'),
  ],
  history: [
    H('Bu sabah','340 öneri sunuldu','82 kabul · %24 oran'),
    H('Dün','Margherita + Cola combo','En çok kabul gören kombinasyon'),
    H('Hafta başı','Model güncellendi','%4 doğruluk artışı'),
  ],
  widgets: [
    W('cards','Öne Çıkan Öneriler',[
      {icon:'🍕',title:'Margherita → Cola (87%)',desc:'Pizza alanların %87\'si gazlı içecek alıyor. Garson tableti otomatik öner.',cta:'Aktif'},
      {icon:'🥮',title:'İskender → Künefe (62%)',desc:'İskender sonrası tatlı eğilimi. Sepet ortalama +₺68.',cta:'Aktif'},
      {icon:'☕',title:'Kahvaltı → Çay servisi (94%)',desc:'Sabah kahvaltısı alanların neredeyse hepsi çay alıyor. Otomatik dahil et.',cta:'Aktif'},
      {icon:'🎯',title:'Ayşe için kişisel',desc:'Son 5 ziyaretinde hep Caesar Salata aldı. Bugün vegan tatlı öner.',cta:'Push'},
    ]),
  ],
  sources: ['xPOS sepet geçmişi','Müşteri Kümeleyici','Collaborative Filter','Gemini'],
  outputs: ['QR Menü','Garson tablet','Yemeksepeti','Push'],
};
