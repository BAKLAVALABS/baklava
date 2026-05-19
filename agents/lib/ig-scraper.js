/* ════════════════════════════════════════════════════════════════════
   IG Scraper — Backend proxy client
   ────────────────────────────────────────────────────────────────────
   Backend Instagram proxy'sine (server/server.js) çağrı yapar.
   Public profillerin gerçek post görselleri + caption + beğeni
   sayılarını döndürür. localStorage cache'i ile hızlı UI.
   ════════════════════════════════════════════════════════════════════ */
window.IgScraper = (function () {
  /* v2 — image URL'leri /api/ig-img proxy üzerinden geçer.
     Eski v1 cache'leri otomatik invalide olur (farklı prefix). */
  const CACHE_KEY_PREFIX = 'ig-scrape:v2:';
  const OLD_PREFIXES = ['ig-scrape:v1:'];
  const CLIENT_TTL = 1000 * 60 * 60 * 24 * 21; // 21 gün (Baklava genel cache politikası)

  /* Eski versiyon cache'lerini temizle (raw Instagram CDN URL'leri içeriyor) */
  try {
    for (let i = localStorage.length - 1; i >= 0; i--) {
      const k = localStorage.key(i);
      if (k && OLD_PREFIXES.some(p => k.startsWith(p))) localStorage.removeItem(k);
    }
  } catch {}

  /* ─── Backend reachable? ─── */
  let _available = null; // null = bilinmiyor, true/false = test edildi
  async function isAvailable() {
    if (_available !== null) return _available;
    try {
      const res = await fetch('/api/health', { method: 'GET' });
      _available = res.ok;
    } catch {
      _available = false;
    }
    return _available;
  }

  function loadCache(username) {
    try {
      const raw = localStorage.getItem(CACHE_KEY_PREFIX + username);
      if (!raw) return null;
      const obj = JSON.parse(raw);
      if (Date.now() - (obj.ts || 0) > CLIENT_TTL) return null;
      return obj.data;
    } catch { return null; }
  }

  function saveCache(username, data) {
    try {
      localStorage.setItem(CACHE_KEY_PREFIX + username, JSON.stringify({ ts: Date.now(), data }));
    } catch {}
  }

  function cleanHandle(raw) {
    if (!raw) return null;
    return String(raw).trim().replace(/^@/, '').replace(/\/+$/, '').toLowerCase();
  }

  /**
   * Bir Instagram kullanıcısının profilini ve son postlarını getirir.
   * @param {string} handle — @username veya username
   * @param {{ force?: boolean, useClientCache?: boolean }} opts
   * @returns {Promise<object|null>}
   */
  async function fetchProfile(handle, opts = {}) {
    const username = cleanHandle(handle);
    if (!username) return null;

    if (!opts.force && opts.useClientCache !== false) {
      const cached = loadCache(username);
      if (cached) return cached;
    }

    if (!(await isAvailable())) return null;

    try {
      const url = `/api/instagram/${encodeURIComponent(username)}${opts.force ? '?force=1' : ''}`;
      const res = await fetch(url);
      if (!res.ok) {
        if (res.status === 404) {
          /* Profil yok → tekrar denememek için boş kaydet */
          const empty = { username, not_found: true, posts: [] };
          saveCache(username, empty);
          return empty;
        }
        return null;
      }
      const data = await res.json();
      saveCache(username, data);
      return data;
    } catch (e) {
      console.warn('[IgScraper] fetch hata:', e);
      return null;
    }
  }

  function clearCache(handle) {
    const username = cleanHandle(handle);
    if (!username) return;
    localStorage.removeItem(CACHE_KEY_PREFIX + username);
    fetch(`/api/instagram/${encodeURIComponent(username)}`, { method: 'DELETE' }).catch(() => {});
  }

  /* Senkron cache peek — modal'ı hemen açmak için */
  function _peekCache(handle) {
    const username = cleanHandle(handle);
    return username ? loadCache(username) : null;
  }

  return { fetchProfile, isAvailable, clearCache, _peekCache };
})();
