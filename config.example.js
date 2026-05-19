/* ─────────────────────────────────────────────────────────────
 * Baklava Labs — local configuration template
 *
 * KULLANIM:
 *   1) Bu dosyayı `config.local.js` olarak kopyala
 *   2) Aşağıdaki anahtarları kendi değerlerinle doldur
 *   3) `panel.html` / `index.html` içinde diğer scriptlerden ÖNCE yükle:
 *        <script src="config.local.js"></script>
 *
 * `config.local.js` `.gitignore`'da olduğu için repo'ya commit'lenmez.
 * ──────────────────────────────────────────────────────────── */

window.BAKLAVA_CONFIG = {
  // Google Cloud → APIs & Services → Credentials
  // Places API (New) için HTTP referrer kısıtlaması ekle.
  PLACES_KEY: '',

  // Google AI Studio → API Key (Gemini)
  GEMINI_KEY: '',

  // Supabase → Project Settings → API
  SUPABASE_URL: '',            // örn: https://xxxx.supabase.co
  SUPABASE_ANON_KEY: '',       // sb_publishable_... (RLS ile sınırlı)
};

// Node tarafı (server/server.js) için: PLACES_API_KEY env değişkenini kullan.
// .env dosyası örneği:
//   PLACES_API_KEY=AIza...
