/* 16 · CRM Win-Back — Churn Pred
 * Faz 2: Churn modeli + kişisel SMS/WA kampanya
 */
AGENT_DETAILS[16] = {
  kpis: [
    K('Bu hafta SMS','23','8 dönüş (%35)'),
    K('Geri kazanılan','8 müşteri','₺1.840 gelir'),
    K('Hedef segment','67','30g+ uzak'),
    K('ROI','%410','kampanya bazlı'),
  ],
  commands: [
    C('Bu haftanın kampanyası','Kayıp müşterilere kişisel SMS'),
    C('VIP win-back','60g uzaklara özel teklif'),
    C('Doğum günü serisi','Bu ay doğum günü olanlara kupon'),
    C('A/B mesaj testi','2 farklı ton ile A/B'),
  ],
  history: [
    H('Bu sabah','23 müşteriye SMS','"Ali Bey, künefe seni özledi 🥮 %20 kupon: BIZ20"'),
    H('Dün','8 dönüş tespit','Toplam ₺1.840 · ort. ₺230'),
  ],
  widgets: [
    W('list','Hedef Müşteriler · 30 Gün+ Uzak',[
      {icon:'😔',title:'Ali Şahin · Kayıp · 42 gün',count:'7 ziyaret',prod:'Favori: Lahmacun',trend:'SMS gönderildi · dönüş yok'},
      {icon:'⚠️',title:'Fatma Öz · Risk · 18 gün',count:'12 ziyaret',prod:'Favori: Pide',trend:'SMS planlı yarın'},
      {icon:'⚠️',title:'Burcu T. · Risk · 22 gün',count:'9 ziyaret',prod:'Favori: Salata',trend:'Kupon hazır'},
    ]),
    W('cards','Kişisel SMS Taslakları',[
      {icon:'💬',title:'Ali Bey için',desc:'"Ali Bey, lahmacununuz biz olmadan tadını yitirdi 😔 Bu hafta %25 ekstra: ALI25"',cta:'Gönder'},
      {icon:'💬',title:'Fatma Hanım için',desc:'"Fatma Hanım, sıcak pidenizi özledik 🥮 Cuma akşamı sürpriz: FATMA20"',cta:'Gönder'},
    ]),
  ],
  sources: ['Müşteri Kümeleyici','xPOS sipariş geçmişi','Marka tonu'],
  outputs: ['SMS gateway','WA Business','Email'],
};
