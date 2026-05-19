/* 07 · Reçete Optimize — LLM Lezzet
 * Faz 2: Gemini ile lezzet profili korunarak alternatif malzeme
 */
AGENT_DETAILS[7] = {
  kpis: [
    K('Taranan reçete','47/47','%100'),
    K('Optimize öneri','8','3 onaylandı'),
    K('Maliyet düşüşü','%4.6','ortalama'),
    K('Lezzet skoru','4.6/5','değişmedi'),
  ],
  commands: [
    C('Tüm reçeteleri tara','Her reçete için %5 düşürücü alternatif'),
    C('Lezzet kaybı %0 hedef','Profil korunarak ucuzlat'),
    C('Vegan/diyet varyant','Mevcutların vegan + glütensiz versiyonu'),
    C('Mevsimsel uyarla','Yaz için hafifletilmiş reçete'),
  ],
  history: [
    H('2g önce','Margherita reçetesi optimize','Mozzarella → karışım peynir · -%6 maliyet'),
    H('Hafta başı','Caesar dressing önerisi','Onayda · -%8 maliyet','pending'),
  ],
  widgets: [
    W('recipeTable','Optimizasyon Önerileri',[
      {recipe:'Margherita',change:'Mozzarella %70 → Karışım %50/%20',save:'%6',flavor:'%99',state:'Uygulandı'},
      {recipe:'Caesar Salata',change:'Anchois yağı → ev yapımı',save:'%8',flavor:'%97',state:'Onayda'},
      {recipe:'Pesto Pasta',change:'Çam fıstığı → ay çekirdeği',save:'%14',flavor:'%92',state:'Test edilecek'},
      {recipe:'Tiramisu',change:'Mascarpone %100 → %70 + labne',save:'%11',flavor:'%96',state:'Test edilecek'},
    ]),
  ],
  sources: ['Reçeteler','Malzeme fiyatları','Müşteri lezzet puanları'],
  outputs: ['Mutfak şefi','Maliyet hesabı'],
};
