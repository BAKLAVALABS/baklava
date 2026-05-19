/* 29 · UGC Repost — Mention Detection
 * Faz 2: IG/TikTok mention izleme + izin akışı + kupon dağıtımı
 */
AGENT_DETAILS[29] = {
  kpis: [
    K('Bu hafta UGC','6','paylaşıldı'),
    K('İzin oranı','%82','14/17'),
    K('Kupon dağıtıldı','11','teşekkür'),
    K('Erişim','24.8K','repost'),
  ],
  commands: [
    C('Yeni mention','Son 24 saat'),
    C('İzin al','Paylaşım taslağı'),
    C('Repost planla','Takvimle uyumlu'),
    C('Kupon dağıt','Teşekkür kodu'),
  ],
  history: [
    H('Bugün','@gourmet_ist repost','IG · 4.2K görüntü'),
    H('Dün','3 mention','2 izin alındı'),
  ],
  widgets: [
    W('gallery','Son UGC İçerikleri',[
      {name:'@gourmet_ist · "Künefe efsane"',tag:'İzin ✓',use:'Repost edildi'},
      {name:'@foodie_tr · "İskender"',tag:'İzin ✓',use:'Planlı Cuma'},
      {name:'@istanbulfood · "Atmosfer"',tag:'İzin bekleniyor',use:'Mail gönderildi'},
      {name:'@yemek_gunlugu · "Hizmet"',tag:'İzin ✓',use:'Reels edit'},
    ]),
    W('cards','Repost Aksiyonları',[
      {icon:'📸',title:'Bugün · @gourmet_ist',desc:'Repost + "BAKLAVA10" teşekkür kupon kodu gönderildi.',cta:'İncele'},
      {icon:'🎯',title:'Fırsat · @foodie_tr',desc:'38K takipçi, %6.1 etkileşim — büyük erişim potansiyeli.',cta:'Koordinat'},
    ]),
  ],
  sources: ['IG mention','TikTok','UGC izin kayıt'],
  outputs: ['Repost','Kupon kodu','Reels'],
};
