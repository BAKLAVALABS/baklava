/* 34 · Müşteri Kümeleyici — K-means · DBSCAN
 * Faz 2: RFM analizi + 5 segment otomasyonu
 */
AGENT_DETAILS[34] = {
  kpis: [
    K('Toplam','248','müşteri'),
    K('Segment','5','RFM'),
    K('VIP','32','+4'),
    K('Risk','41','SMS hedef','warn'),
  ],
  commands: [
    C('Yeniden küme','RFM ile segmente'),
    C('VIP listesi','En değerli 20'),
    C('Risk müşteri','18-30g uzak'),
    C('Kampanya öner','Segment bazlı'),
  ],
  history: [
    H('Bu sabah','Yeniden kümeleme','248 müşteri · 5 segment'),
    H('Dün','Fatma → Risk','18g uzaklık'),
    H('3g önce','Burak → Yeni','İlk ziyaret'),
  ],
  widgets: [
    W('segmentDonut','RFM Segmentleri','auto'),
    W('cards','Segment Stratejileri',[
      {icon:'💎',title:'VIP (32 müşteri)',desc:'Özel masa, doğum günü hediye, erken erişim. CRM Win-Back ile ödül.',cta:'Kampanya'},
      {icon:'⚠️',title:'Risk (41)',desc:'18-30g uzak. Acil SMS + %20 indirim. Churn riski yüksek.',cta:'SMS'},
      {icon:'🆕',title:'Yeni (67)',desc:'İkinci ziyaret için %15 kupon · alışkanlık kazandır.',cta:'Hoşgeldin'},
    ]),
  ],
  sources: ['xPOS sipariş geçmişi','Müşteri DB','K-means + DBSCAN'],
  outputs: ['CRM Win-Back','Kampanya','Recommender'],
};
