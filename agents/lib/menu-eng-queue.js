/* ─────────────────────────────────────────────────────────────────
 * MenuEngineeringQueue — Diğer ajanların gönderdiği menü brief'lerini
 * tek bir gelen-kutusunda toplar. Menu Engineering ajanı bu kutuyu
 * okuyup karar/aksiyon olarak işler.
 *
 * localStorage anahtarı: baklava.menuEng.queue.v1
 * ───────────────────────────────────────────────────────────────── */

const MenuEngQueue = (() => {
  const LS_KEY = 'baklava.menuEng.queue.v1';

  function _read() {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (!raw) return [];
      const arr = JSON.parse(raw);
      return Array.isArray(arr) ? arr : [];
    } catch { return []; }
  }
  function _write(arr) {
    try { localStorage.setItem(LS_KEY, JSON.stringify(arr)); } catch {}
    try { window.dispatchEvent(new CustomEvent('menu-eng-queue-changed')); } catch {}
  }

  /**
   * @param {object} item { source, tag, title, desc, suggestedAction?, payload? }
   *   - source: gönderen ajan adı (ör. "Forecast Engine")
   *   - tag: kısa etiket ("Boşluk" | "Tehdit" | "Fiyat" | ...)
   *   - title, desc: insan okur metin
   *   - suggestedAction: 'add' | 'remove' | 'reprice' | 'highlight' | 'test'
   */
  function push(item) {
    if (!item || !item.title) return null;
    const all = _read();
    const id = 'meq_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);
    const entry = {
      id,
      ts: Date.now(),
      status: 'open',
      source: item.source || 'Sistem',
      tag: item.tag || 'Genel',
      title: item.title,
      desc: item.desc || '',
      suggestedAction: item.suggestedAction || null,
      payload: item.payload || null,
    };
    all.unshift(entry);
    /* Tekrar düşmeyi engelle: aynı (source+title) varsa eski olanı sil */
    const key = entry.source + '::' + entry.title;
    const dedup = [entry, ...all.slice(1).filter(x => (x.source + '::' + x.title) !== key)];
    /* En fazla 50 öğe tut */
    _write(dedup.slice(0, 50));
    return entry;
  }

  function list(opts = {}) {
    const all = _read();
    if (opts.status) return all.filter(x => x.status === opts.status);
    return all;
  }

  function setStatus(id, status) {
    const all = _read();
    const idx = all.findIndex(x => x.id === id);
    if (idx === -1) return false;
    all[idx].status = status;
    all[idx].statusAt = Date.now();
    _write(all);
    return true;
  }
  function remove(id) {
    const all = _read().filter(x => x.id !== id);
    _write(all);
  }
  function clear() {
    _write([]);
  }
  function counts() {
    const all = _read();
    return {
      total: all.length,
      open: all.filter(x => x.status === 'open').length,
      done: all.filter(x => x.status === 'done').length,
      dismissed: all.filter(x => x.status === 'dismissed').length,
    };
  }

  return { push, list, setStatus, remove, clear, counts };
})();
