/* 31 · Sentiment Miner — ABSA · BERTurk
 * Faz 2: Aspect-based sentiment analizi ile boyut bazlı puanlama
 */
AGENT_DETAILS[31] = {
  kpis: [
    K('Yorum','942','son 30g'),
    K('Boyut ort.','4.02/5','+0.14'),
    K('Zayıf boyut','Servis 3.2','dikkat','warn'),
    K('Güven','%89','BERTurk'),
  ],
  commands: [
    C('Tümünü analiz','Tüm platformlar ABSA'),
    C('Boyut detay','Servis neden 3.2?'),
    C('Zaman serisi','Son 90g trend'),
    C('Kelime bulutu','En sık geçen'),
  ],
  history: [
    H('Bu sabah','942 yorum analiz','Yemek 4.6 · Servis 3.2'),
    H('Dün','Yeni şikayet teması','"Bekleme süresi"','info'),
  ],
  widgets: [
    W('sentimentBars','Boyut Bazlı Puanlar · Son 30 Gün','auto'),
    W('cards','Sentiment İçgörüler',[
      {icon:'🍽️',title:'Yemek çok iyi · 4.6',desc:'Künefe, Margherita, İskender en sık övülenler.',cta:'Detay'},
      {icon:'⏰',title:'Servis düşük · 3.2',desc:'"Yavaş", "beklettik", "soğudu" · Vardiya + Kurye etki.',cta:'Aksiyon'},
      {icon:'💰',title:'Fiyat dengeli · 4.1',desc:'Genel uygun algı, platform fiyatlarında şüphe var.',cta:'Detay'},
    ]),
  ],
  sources: ['Google','YS','TY','IG','BERTurk'],
  outputs: ['Sahip','Kampanya','Yorum Yanıt','İade Dedektifi'],
};
