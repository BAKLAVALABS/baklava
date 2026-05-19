/* 22 · Trend Avcısı — Google Trends · IG
 * Faz 2: Trends API + sosyal sinyaller ile momentum skoru
 */
AGENT_DETAILS[22] = {
  kpis: [
    K('Aktif trend','5','yükselişte'),
    K('Momentum skoru','94','Smash burger'),
    K('Bizim adapsiyon','2','menüye eklendi'),
    K('Erken tespit','-14 gün','rakipten önce'),
  ],
  commands: [
    C('Bugünün trendi','5 en hızlı yükselen'),
    C('Bölgesel trend','İstanbul Kadıköy için özel'),
    C('Smash burger detay','Fizibilite ve reçete'),
    C('TikTok izle','Viral yemek formatları'),
  ],
  history: [
    H('Bu sabah','Smash burger momentum','94 → 97 · TikTok viral 2.4M','info'),
    H('2g önce','Vegan tatlı yükselişi','Boşluk Dedektörü ile çapraz doğrulama','info'),
  ],
  widgets: [
    W('trendListFull','Aktif Trendler · Momentum Sıralı','auto'),
    W('cards','Trend Aksiyon Önerileri',[
      {icon:'🔥',title:'Smash Burger · 94',desc:'Pilot test · 30g 84 satış. Tam menüye eklenebilir.',cta:'Onayla'},
      {icon:'🌱',title:'Vegan Tatlı · 71',desc:'Boşluk Dedektörü ile çakışıyor. Reçete Optimize 2 prototip.',cta:'Prototip gör'},
    ]),
  ],
  sources: ['Google Trends','TikTok #fyp','IG Explore','Twitter trends'],
  outputs: ['Menü Engineering','Reels Studio','Sahip raporu'],
};
