/* 17 · Compliance Agent — eFatura · Vergi
 * Faz 2: GİB API + eFatura entegrasyonu, otomatik beyan hazırlığı
 */
AGENT_DETAILS[17] = {
  kpis: [
    K('Bu ay eFatura','248','%100 başarılı'),
    K('KDV','₺18.420','tahakkuk'),
    K('KDV iadesi','₺4.250','talep edilebilir'),
    K('Vergi takvimi','3 yaklaşan','15 gün içinde','warn'),
  ],
  commands: [
    C('Aylık rapor','Bu ayın muhasebeci raporu'),
    C('KDV iadesi tara','Geri alınabilir kalemler'),
    C('Yaklaşan vergi','Önümüzdeki 30 gün takvim'),
    C('BSMV hesabı','Bu ay beyanı hazırla'),
  ],
  history: [
    H('Bu sabah','Mart raporu hazır','Muhasebeciye email gönderildi'),
    H('Dün','eFatura yığını','47 fatura · %100 onay'),
    H('Hafta başı','KDV iadesi tespit','₺4.250 talep edilebilir','info'),
  ],
  widgets: [
    W('taxItems','Vergi & Yasal Takvim',[
      {item:'eFatura · Mart',due:'Geçmiş',amount:'248 adet',status:'tamamlandı'},
      {item:'KDV Beyannamesi',due:'15 gün',amount:'₺18.420',status:'hazırlanıyor'},
      {item:'BSMV',due:'22 gün',amount:'₺2.140',status:'planlandı'},
      {item:'Muhtasar (Stopaj)',due:'28 gün',amount:'₺3.840',status:'planlandı'},
      {item:'SGK Bildirgesi',due:'30 gün',amount:'6 personel',status:'planlandı'},
      {item:'KDV İadesi Talebi',due:'açık',amount:'₺4.250',status:'talep edilebilir'},
    ]),
  ],
  sources: ['xPOS satış','eFatura sistemi','GİB API','Cari hesap'],
  outputs: ['Muhasebeci','GİB','Sahip raporu'],
};
