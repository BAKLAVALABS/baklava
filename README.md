# 🥮 Baklava · Restoranın AI Genel Müdürü

Restoran sahibinin yerine fiyat ayarlayan, içerik üreten, müşteriyle konuşan,
kampanya kurgulayan, atığı tahmin eden, tedarikçiyle pazarlık eden **37 otonom
yapay zekâ ajanından** oluşan B2B SaaS panel.

## 🚀 Çalıştırma

Sıfır build, sıfır dependency. Sadece `index.html`'i tarayıcıda aç:

```bash
# Yöntem 1: Direkt aç
open index.html

# Yöntem 2: Basit local server (önerilen)
python3 -m http.server 8080
# → http://localhost:8080
```

## 📂 Klasör Yapısı

```
baklava-panel/
├── index.html      # SPA shell (sidebar + topbar + view)
├── styles.css      # Tüm stiller, baklava temalı
├── data.js         # 37 ajan + mock veri
├── app.js          # Router + view renderer'lar
└── assets/
    └── logo.jpg    # Marka logosu
```

## 🎨 Tasarım Sistemi

**Renkler:**
- `--green: #0d6e3b` — Ana yeşil (fıstık benzeri)
- `--gold: #d4a24a` — Şerbet altın
- `--pistachio: #9bcc4f` — Açık fıstık
- `--bg: #faf8f3` — Krem arka plan

**Logo:** Sidebar'da, favicon'da ve kapak alanında baklava görseli kullanılır.

## 📑 Sayfalar

| Yol | İçerik |
|---|---|
| **Dashboard** | Mudur (CEO Agent) paneli, doğal dil komut, KPI metrikleri, aktivite feed, aktif ajanlar |
| **Ajanlar** | 37 ajan, 6 grup sekmesi, kart bazlı görünüm, detay modali |
| **Müşteriler** | RFM segment donut'u, DM yanıt kutusu, müşteri tablosu |
| **Pazar Zekâsı** | Rakip haritası (radial), trend listesi, rakip detay tablosu |
| **Sosyal Medya** | İçerik takvimi, çoklu kanal DM, UGC repost, etkileşim metrikleri |
| **Raporlar** | Saatlik satış grafiği, 7 günlük forecast, sentiment bar'ları, anomali tablosu |
| **Ayarlar** | Restoran bilgi, xPOS bağlantı durumu, marka tonu, plan & faturalandırma |

## 🤖 37 Ajan · 6 Grup

| Grup | Sayı | Örnek Ajanlar |
|---|---|---|
| 👑 **Çekirdek** | 1 | CEO Agent "Mudur" |
| 🏪 **İç Operasyon** | 7 | Pricing, Vardiya, Atık, Tedarikçi |
| 🎨 **İçerik** | 5 | Visual, Reels, Yorum Yanıt, Kampanya |
| 🤝 **Müşteri** | 5 | Sesli Sipariş, WhatsApp, Alerjen, CRM |
| 🗺️ **Dış Dünya** | 8 | Rakip Harita, Yorum Madenci, Trend |
| 📱 **Sosyal Medya** | 5 | Calendar, Auto-Post, DM, UGC |
| 🔬 **Veri Bilimi** | 6 | Sentiment, YOLOv11, Forecast, Anomali |

## ⌨️ Kısayollar

- **⌘K / Ctrl+K** — Arama kutusuna odaklan
- **Esc** — Açık modali kapat

## 🛣️ Yol Haritası

### ✅ Faz 1 (mevcut) — UI / UX
- Tüm sayfalar, tüm ajan kartları, mock veri
- Detay modali, navigasyon, tema

### ⏳ Faz 2 — Bağlantı
- xPOS AppData (IndexedDB v4) okuma
- Gemini 2.0 API entegrasyonu
- Function calling ile ajanları gerçek tetikleme
- WhatsApp / IG / TikTok API'ler

### ⏳ Faz 3 — Akıl
- Vertex AI üzerinde özel ajan eğitimi
- YOLOv11 stok kamerası
- Prophet forecast pipeline
- Real-time push notifications

---

🥮 **Baklava** · Restoran AI Mutfağı
