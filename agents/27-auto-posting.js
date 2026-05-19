/* 27 · Auto-Posting Studio — IG Graph · TikTok API
 * Faz 2: 5 platform için format-uyumlu yayın + optimum saat
 */
AGENT_DETAILS[27] = {
  kpis: [
    K('Kuyrukta','18','7 gün'),
    K('Yayınlanan','47','bu ay'),
    K('Optimal saat','%92','doğruluk'),
    K('Platform','5','senkron'),
  ],
  commands: [
    C('Kuyruğu yayınla','Onaylıları gönder'),
    C('Optimal saat','Her platform için'),
    C('Toplu zamanlama','Tek seferde'),
    C('Acil yayın','Şimdi gönder'),
  ],
  history: [
    H('14:00','IG Story','Günün spesiyali · 3.2K görüntü'),
    H('13:30','TikTok','Smash burger · 12.4K'),
    H('Bu sabah','FB + X','Menü duyurusu'),
  ],
  widgets: [
    W('calendarTable','Yayın Kuyruğu','auto-extend'),
    W('cards','Platform Optimum Saatler',[
      {icon:'📸',title:'Instagram',desc:'Reels 19:00 · Story 12:00 · hafta sonu 11:00.',cta:'Analiz'},
      {icon:'🎵',title:'TikTok',desc:'18:00-22:00 altın saat · Cuma-Pazar pik.',cta:'Analiz'},
      {icon:'👔',title:'Facebook',desc:'13:00 öğle · 20:00 akşam.',cta:'Analiz'},
      {icon:'🐦',title:'X/Twitter',desc:'09:00 sabah · 17:00 öğleden sonra.',cta:'Analiz'},
    ]),
  ],
  sources: ['Calendar','Visual','Reels','Platform API'],
  outputs: ['IG','TikTok','FB','X','Threads'],
};
