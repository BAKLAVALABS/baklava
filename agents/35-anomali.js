/* 35 · Anomali Dedektörü — Isolation Forest
 * Faz 2: Kasa/garson/indirim/iade verisinde anomali tespiti
 */
AGENT_DETAILS[35] = {
  kpis: [
    K('Aktif anomali','4','2 yüksek','warn'),
    K('Bu ay tespit','18','5 gerçek'),
    K('Önlenen kayıp','₺2.840','tahmini'),
    K('Güven','%94','Isolation Forest'),
  ],
  commands: [
    C('Şimdi tara','Tüm kasa + garson'),
    C('Garson bazlı','Her personel'),
    C('İndirim kullanım','Kuponlar'),
    C('İade paternleri','Anormal davranış'),
  ],
  history: [
    H('14:08','Garson #7 anormal','İade oranı %340','warn'),
    H('Dün','Kasa #2 iptal','12 iptal · incele','warn'),
    H('3g önce','Pizza iade','Soğuk nedeni 5x'),
  ],
  widgets: [
    W('anomalyTable','Tespit Edilen Anomaliler','auto'),
    W('cards','Aksiyon Önerileri',[
      {icon:'🚨',title:'Garson #7 derin inceleme',desc:'İade oranı normalin 70 katı. Kasa videosu + müşteri yorumu eşleştir.',cta:'İncele'},
      {icon:'⚠️',title:'Kasa #2 iptal',desc:'12 iptal anormal. Sahip onayı gerektirir.',cta:'Onayla'},
      {icon:'📊',title:'İndirim kullanım',desc:'BIZ20 kodu 48x kullanıldı (beklenen 5-10). Dağıtım yolunu kontrol et.',cta:'Detay'},
    ]),
  ],
  sources: ['xPOS kasa','xPOS iade','İndirim kuponları','Isolation Forest'],
  outputs: ['Sahip uyarı','Yönetici raporu'],
};
