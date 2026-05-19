/* ════════════════════════════════════════════════════════════════════
   Baklava — Static + Instagram Proxy Server
   ════════════════════════════════════════════════════════════════════
   - Statik dosyaları (panel + assets) serve eder (port 3000 default)
   - /api/instagram/:username endpoint'i Instagram public web profile
     API'sini proxy'ler (CORS bypass + 21 gün cache)

   ÇALIŞTIR: npm start  (kök dizinden)
   ════════════════════════════════════════════════════════════════════ */

const path    = require('path');
const express = require('express');
/* puppeteer-extra'yı puppeteer-core etrafında saralım (Chromium indirme yok)
   + Stealth plugin ile bot tespitini bypass et. */
const { addExtra } = require('puppeteer-extra');
const puppeteerCore = require('puppeteer-core');
const StealthPlugin = require('puppeteer-extra-plugin-stealth');
const puppeteer = addExtra(puppeteerCore);
puppeteer.use(StealthPlugin());

/* Chrome/Chromium path — env override + macOS + Linux */
const CHROME_PATHS = [
  // macOS
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Google Chrome Canary.app/Contents/MacOS/Google Chrome Canary',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser',
  // Linux
  '/usr/bin/google-chrome',
  '/usr/bin/google-chrome-stable',
  '/usr/bin/chromium-browser',
  '/usr/bin/chromium',
  '/snap/bin/chromium',
];
function findChrome() {
  const fs = require('fs');
  // env override en yüksek öncelik
  if (process.env.PUPPETEER_EXECUTABLE_PATH && fs.existsSync(process.env.PUPPETEER_EXECUTABLE_PATH)) {
    return process.env.PUPPETEER_EXECUTABLE_PATH;
  }
  return CHROME_PATHS.find(p => fs.existsSync(p)) || null;
}

const PORT       = process.env.PORT       || 3000;
const CACHE_TTL  = 1000 * 60 * 60 * 24 * 21;   // 21 gün
const FETCH_TIMEOUT = 12_000;             // 12 sn

const app = express();
app.disable('x-powered-by');

/* ─── In-memory cache ────────────────────────────────────────────────
   key: username (lowercase, no @)
   value: { ts: number, data: object | null, error?: string }
   ──────────────────────────────────────────────────────────────────── */
const cache = new Map();

function cleanUsername(raw) {
  if (!raw || typeof raw !== 'string') return null;
  return raw.trim().replace(/^@/, '').replace(/[^a-zA-Z0-9._]/g, '').toLowerCase() || null;
}

async function fetchWithTimeout(url, opts = {}, ms = FETCH_TIMEOUT) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), ms);
  try {
    return await fetch(url, { ...opts, signal: ctrl.signal });
  } finally {
    clearTimeout(t);
  }
}

/* ─── Instagram rate limiter ─────────────────────────────────────────
   Sıralı queue: aynı anda max 1 istek, istekler arası min 4 saniye.
   429 alındığında 30 dakika global lock — Instagram IP'yi kalıcı
   bloklamasın diye. ──────────────────────────────────────────────── */
let igLockUntil = 0;
let igChain = Promise.resolve();
const IG_DELAY_MS = 4000;
const IG_LOCK_AFTER_429_MS = 30 * 60 * 1000;
let lastIgCallAt = 0;

function igEnqueue(fn) {
  const job = igChain.then(async () => {
    if (Date.now() < igLockUntil) {
      const wait = Math.ceil((igLockUntil - Date.now()) / 1000);
      const e = new Error(`Instagram rate-limit · ${wait}s sonra tekrar dene`);
      e.code = 'IG_LOCKED';
      throw e;
    }
    const since = Date.now() - lastIgCallAt;
    if (since < IG_DELAY_MS) {
      await new Promise(r => setTimeout(r, IG_DELAY_MS - since));
    }
    lastIgCallAt = Date.now();
    return fn();
  });
  igChain = job.catch(() => {}); // chain devam etsin
  return job;
}

/* ─── Instagram public scraper ───────────────────────────────────────
   Strateji: i.instagram.com/api/v1/users/web_profile_info endpoint'i
   public profilleri auth gerektirmeden döndürüyor — sadece resmi web
   uygulamasının kullandığı X-IG-App-ID header'ı şart.
   ──────────────────────────────────────────────────────────────────── */
async function scrapeInstagram(username) {
  const url = `https://www.instagram.com/api/v1/users/web_profile_info/?username=${encodeURIComponent(username)}`;
  const res = await fetchWithTimeout(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36',
      'X-IG-App-ID': '936619743392459',
      'Accept': '*/*',
      'Accept-Language': 'tr-TR,tr;q=0.9,en;q=0.8',
      'Sec-Fetch-Site': 'same-origin',
    },
  });

  if (!res.ok) {
    if (res.status === 404) throw new Error('USER_NOT_FOUND');
    if (res.status === 429) {
      // Global lock — 30 dakika boyunca Instagram'a hiç istek atma
      igLockUntil = Date.now() + IG_LOCK_AFTER_429_MS;
      console.warn(`[IG] 429 alındı → ${IG_LOCK_AFTER_429_MS/60000}dk global lock`);
    }
    throw new Error(`Instagram returned ${res.status}`);
  }

  const j = await res.json();
  const u = j?.data?.user;
  if (!u) throw new Error('USER_NOT_FOUND');

  if (u.is_private) {
    return {
      username: u.username,
      full_name: u.full_name,
      biography: u.biography,
      profile_pic_url: proxify(u.profile_pic_url_hd || u.profile_pic_url),
      profile_pic_url_original: u.profile_pic_url_hd || u.profile_pic_url,
      followers: u.edge_followed_by?.count || 0,
      following: u.edge_follow?.count || 0,
      posts_count: u.edge_owner_to_timeline_media?.count || 0,
      is_private: true,
      posts: [],
      scraped_at: new Date().toISOString(),
    };
  }

  const edges = u.edge_owner_to_timeline_media?.edges || [];
  const posts = edges.slice(0, 12).map(e => {
    const n = e.node;
    const caption = n.edge_media_to_caption?.edges?.[0]?.node?.text || '';
    const thumb = n.thumbnail_src || n.display_url;
    const disp  = n.display_url;
    return {
      id: n.id,
      shortcode: n.shortcode,
      url: `https://www.instagram.com/${n.is_video ? 'reel' : 'p'}/${n.shortcode}/`,
      type: n.__typename === 'GraphVideo' ? 'reel'
          : n.__typename === 'GraphSidecar' ? 'carousel'
          : 'foto',
      thumbnail: proxify(thumb),
      display_url: proxify(disp),
      thumbnail_original: thumb,
      display_url_original: disp,
      is_video: !!n.is_video,
      video_url: proxify(n.video_url) || null,
      caption: caption.slice(0, 600),
      likes: n.edge_liked_by?.count || n.edge_media_preview_like?.count || 0,
      comments: n.edge_media_to_comment?.count || 0,
      timestamp: n.taken_at_timestamp,
      dimensions: n.dimensions,
    };
  });

  return {
    username: u.username,
    full_name: u.full_name,
    biography: u.biography,
    profile_pic_url: proxify(u.profile_pic_url_hd || u.profile_pic_url),
    profile_pic_url_original: u.profile_pic_url_hd || u.profile_pic_url,
    followers: u.edge_followed_by?.count || 0,
    following: u.edge_follow?.count || 0,
    posts_count: u.edge_owner_to_timeline_media?.count || 0,
    is_verified: !!u.is_verified,
    is_private: false,
    external_url: u.external_url || null,
    category: u.category_name || null,
    posts,
    scraped_at: new Date().toISOString(),
  };
}

/* ─── API: /api/instagram/:username ──────────────────────────────────
   Query params:
     ?force=1  → cache'i bypass et
   ──────────────────────────────────────────────────────────────────── */
app.get('/api/instagram/:username', async (req, res) => {
  const username = cleanUsername(req.params.username);
  if (!username) return res.status(400).json({ error: 'invalid_username' });

  const force = req.query.force === '1' || req.query.force === 'true';
  const now = Date.now();
  const hit = cache.get(username);

  if (!force && hit && (now - hit.ts) < CACHE_TTL && hit.data) {
    return res.json({ ...hit.data, _cached: true, _cache_age_ms: now - hit.ts });
  }

  try {
    const data = await igEnqueue(() => scrapeInstagram(username));
    cache.set(username, { ts: now, data });
    res.json({ ...data, _cached: false });
  } catch (e) {
    const msg = String(e.message || e);
    if (msg === 'USER_NOT_FOUND') return res.status(404).json({ error: 'user_not_found', username });

    /* Eski cache varsa onu döndür (graceful degrade) */
    if (hit?.data) {
      return res.json({ ...hit.data, _cached: true, _stale: true, _error: msg });
    }
    if (e.code === 'IG_LOCKED') {
      return res.status(429).json({ error: 'instagram_locked', detail: msg, retry_after_s: Math.ceil((igLockUntil - Date.now())/1000) });
    }
    res.status(502).json({ error: 'instagram_fetch_failed', detail: msg });
  }
});

/* ─── Image proxy ────────────────────────────────────────────────────
   Instagram CDN `Cross-Origin-Resource-Policy: same-origin` gönderdiği
   için tarayıcı doğrudan <img src> ile çekemiyor. Burada server-side
   fetch ile çekip same-origin olarak geri veriyoruz.
   ──────────────────────────────────────────────────────────────────── */
const imgCache = new Map(); // url → { ts, buf, type }
const IMG_TTL = 1000 * 60 * 60 * 24 * 21; // 21 gün
const IMG_MAX_BYTES = 8 * 1024 * 1024;    // 8 MB

app.get('/api/ig-img', async (req, res) => {
  const target = req.query.url;
  if (!target || typeof target !== 'string') return res.status(400).send('missing url');

  /* Sadece Instagram/Facebook CDN'ine izin ver — SSRF koruması */
  let parsed;
  try { parsed = new URL(target); } catch { return res.status(400).send('invalid url'); }
  if (!/\.(fbcdn|cdninstagram)\.net$/i.test(parsed.hostname) && !/\.instagram\.com$/i.test(parsed.hostname)) {
    return res.status(400).send('forbidden host');
  }

  /* Cache hit */
  const now = Date.now();
  const hit = imgCache.get(target);
  if (hit && (now - hit.ts) < IMG_TTL) {
    res.setHeader('Content-Type', hit.type);
    res.setHeader('Cache-Control', 'public, max-age=1814400'); // 21 gün
    res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
    return res.end(hit.buf);
  }

  try {
    const r = await fetchWithTimeout(target, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36',
        'Accept': 'image/avif,image/webp,image/apng,image/*,*/*;q=0.8',
        'Referer': 'https://www.instagram.com/',
      },
    }, 10_000);
    if (!r.ok) return res.status(r.status).send('upstream ' + r.status);

    const type = r.headers.get('content-type') || 'image/jpeg';
    const ab = await r.arrayBuffer();
    if (ab.byteLength > IMG_MAX_BYTES) return res.status(413).send('too large');
    const buf = Buffer.from(ab);

    imgCache.set(target, { ts: now, buf, type });
    /* Basit LRU — 500'ü aşınca en eski 100'ü sil */
    if (imgCache.size > 500) {
      const oldest = [...imgCache.entries()].sort((a, b) => a[1].ts - b[1].ts).slice(0, 100);
      oldest.forEach(([k]) => imgCache.delete(k));
    }

    res.setHeader('Content-Type', type);
    res.setHeader('Cache-Control', 'public, max-age=1814400');
    res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
    res.end(buf);
  } catch (e) {
    res.status(502).send('fetch failed: ' + (e.message || e));
  }
});

/* Instagram CDN URL → proxy URL */
function proxify(url) {
  if (!url || typeof url !== 'string') return url;
  if (!/\.(fbcdn|cdninstagram)\.net|instagram\.com/i.test(url)) return url;
  return `/api/ig-img?url=${encodeURIComponent(url)}`;
}

/* ════════════════════════════════════════════════════════════════════
   GOOGLE MAPS — TÜM YORUMLAR (sayfalı scraper)

   Google Places API'si max 5 yorum verir. Bu endpoint Google Maps'in
   kendi UI'sının kullandığı dahili "listentitiesreviews" endpoint'ine
   sayfalı istek atarak işletmenin TÜM yorumlarını çeker.

   Akış:
     1. placeId → Places API (New) → googleMapsUri (içinde cid var)
     2. cid → /maps/preview/review/listentitiesreviews (sayfalı, 10/sayfa)
     3. Her sayfayı parse et, birleştir, döndür.

   Endpoint:
     GET /api/google-reviews/:placeId?sort=newest&max=100
       sort: newest | mostRelevant | highest | lowest   (default: newest)
       max:  toplam çekilecek max yorum                (default: 100)
   ════════════════════════════════════════════════════════════════════ */

const PLACES_API_KEY = process.env.PLACES_API_KEY || '';
const REVIEWS_CACHE_TTL = 1000 * 60 * 60 * 6; // 6 saat
const reviewsCache = new Map(); // placeId+sort → { ts, data }

const SORT_MAP = { newest: 2, mostRelevant: 1, highest: 3, lowest: 4 };

/** placeId → metadata + Google Maps URL (puppeteer'a bunu vereceğiz). */
async function _placeMeta(placeId) {
  const url = `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?languageCode=tr`;
  const res = await fetchWithTimeout(url, {
    headers: {
      'X-Goog-Api-Key': PLACES_API_KEY,
      'X-Goog-FieldMask': 'googleMapsUri,displayName,userRatingCount,id',
    },
  });
  if (!res.ok) throw new Error('Places API ' + res.status + ': ' + await res.text());
  const j = await res.json();
  return {
    placeId: j.id,
    name: j.displayName?.text || '',
    totalReviews: j.userRatingCount || 0,
    googleMapsUri: j.googleMapsUri || '',
  };
}

/* Browser singleton — her istekte yeniden açma maliyeti çok */
let _browserP = null;
function _getBrowser() {
  if (_browserP) return _browserP;
  const exec = findChrome();
  if (!exec) throw new Error('Sistem Chrome bulunamadı. Linux için: apt install -y chromium-browser veya google-chrome-stable. Veya PUPPETEER_EXECUTABLE_PATH env değişkenini set et.');
  const userDataDir = path.join(__dirname, '.chrome-profile');
  _browserP = puppeteer.launch({
    executablePath: exec,
    headless: process.env.HEADFUL === '1' ? false : 'new',
    userDataDir,
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-blink-features=AutomationControlled',
      '--disable-features=IsolateOrigins,site-per-process',
      '--lang=tr-TR',
      '--window-size=1280,1000',
    ],
    defaultViewport: null,
  }).catch(e => { _browserP = null; throw e; });
  return _browserP;
}

/* Sıralama tipi → Google UI'sındaki menü item index */
const SORT_UI = { newest: 1, mostRelevant: 0, highest: 2, lowest: 3 };

/** Puppeteer ile Maps yorumlar paneline gir, scroll ederek tüm yorumları topla. */
async function _scrapeAllReviews(meta, opts = {}) {
  const max = Math.min(opts.max || 200, 500);
  const sortIdx = SORT_UI[opts.sort] ?? SORT_UI.newest;
  const browser = await _getBrowser();
  const page = await browser.newPage();
  try {
    await page.setUserAgent('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36');
    await page.setViewport({ width: 1280, height: 1000 });
    await page.setExtraHTTPHeaders({ 'Accept-Language': 'tr-TR,tr;q=0.9,en;q=0.8' });

    /* Maps place URL — yorumlar tab'ı manuel açılır */
    const mapsUrl = `https://www.google.com/maps/place/?q=place_id:${encodeURIComponent(meta.placeId)}&hl=tr`;
    await page.goto(mapsUrl, { waitUntil: 'networkidle2', timeout: 30000 });

    /* Çerez consent */
    try {
      await page.evaluate(() => {
        const buttons = [...document.querySelectorAll('button, [role="button"]')];
        const accept = buttons.find(b => /tümünü kabul|accept all|reddet|reject all/i.test(b.textContent || b.getAttribute('aria-label') || ''));
        if (accept) accept.click();
      });
      await new Promise(r => setTimeout(r, 1500));
    } catch {}

    /* Yorumlar paneline gir — Maps yeni UI'da "Yorumlar" sekmesi yok,
       rating'in yanındaki "(N)" sayı linki ya da aria-label'da "Yorumlar" geçen
       buton işe yarıyor. */
    await page.waitForSelector('h1, [role="main"]', { timeout: 15000 }).catch(() => {});
    await new Promise(r => setTimeout(r, 2000));
    const clicked = await page.evaluate(() => {
      const all = [
        ...document.querySelectorAll('button'),
        ...document.querySelectorAll('a'),
        ...document.querySelectorAll('[role="tab"]'),
        ...document.querySelectorAll('[role="button"]'),
      ];
      /* Yöntem A: aria-label "X yorum" veya "Yorumlar" */
      let target = all.find(el => {
        const lbl = el.getAttribute('aria-label') || '';
        return /\d+\s*yorum/i.test(lbl) || /^yorumlar?$/i.test(lbl.trim()) ||
               /\d+\s*review/i.test(lbl) || /^reviews?$/i.test(lbl.trim());
      });
      /* Yöntem B: text content === "(NNN)" rating sayısı linki */
      if (!target) {
        target = all.find(el => {
          const txt = (el.textContent || '').trim();
          return /^\(?\d{2,5}\)?$/.test(txt) && /F7nice|fontDisplayLarge|aria-label/i.test(el.outerHTML.slice(0, 200) + el.parentElement?.outerHTML?.slice(0,200));
        });
      }
      /* Yöntem C: text "Yorumlar" tam eşleşme */
      if (!target) {
        target = all.find(el => {
          const txt = (el.textContent || '').trim();
          return txt === 'Yorumlar' || txt === 'Reviews' || /^\d{1,5}\s*yorum$/i.test(txt);
        });
      }
      /* Yöntem D: g.co/yıldız sayısı/rating yanındaki link/button (DkEaL ya da F7nice clas)  */
      if (!target) {
        const ratingArea = document.querySelector('div.F7nice, div.skqShb, span.MW4etd');
        if (ratingArea) {
          const btn = ratingArea.closest('button') || ratingArea.querySelector('button') || ratingArea.parentElement?.querySelector('button,a');
          if (btn) target = btn;
        }
      }
      if (target) {
        target.click();
        return target.tagName + ':' + (target.getAttribute('aria-label') || target.textContent || '').slice(0, 60);
      }
      return null;
    });
    if (process.env.SCRAPE_DEBUG) console.log('[reviews][debug] clicked:', clicked);
    await new Promise(r => setTimeout(r, 3000));

    /* Sıralamayı 'En yeniler' yap */
    if (opts.sort === 'newest') {
      try {
        await page.evaluate(() => {
          /* Sıralama menüsü butonu */
          const sortBtn = [...document.querySelectorAll('button')].find(b => {
            const t = (b.getAttribute('aria-label') || b.textContent || '');
            return /sırala|sort/i.test(t) && (t.includes('alâkalı') || t.includes('newest') || t.includes('Sırala') || t.length < 60);
          });
          if (sortBtn) sortBtn.click();
        });
        await new Promise(r => setTimeout(r, 800));
        await page.evaluate(() => {
          const items = [...document.querySelectorAll('[role="menuitemradio"], [role="menuitem"], div.fxNQSd')];
          const newest = items.find(i => /en yeni|newest/i.test(i.textContent || ''));
          if (newest) newest.click();
        });
        await new Promise(r => setTimeout(r, 2000));
      } catch {}
    }


    /* Scroll: Maps'in yorumlar feed scroll container'ı */
    let prevCount = 0, sameCountTimes = 0;
    const startedAt = Date.now();
    while (Date.now() - startedAt < 90_000) {
      const cnt = await page.evaluate(() => document.querySelectorAll('div[data-review-id]').length);
      console.log('[reviews] cnt=' + cnt);
      if (cnt >= max) break;
      if (cnt === prevCount) {
        sameCountTimes++;
        if (sameCountTimes >= 6) break;
      } else {
        sameCountTimes = 0;
      }
      prevCount = cnt;
      await page.evaluate(() => {
        /* Maps yorum feed scroll container — m6QErb klası altında tabindex=-1 */
        const cands = [
          ...document.querySelectorAll('div.m6QErb[tabindex="-1"]'),
          ...document.querySelectorAll('div[role="main"] div[tabindex="-1"]'),
          ...document.querySelectorAll('div[aria-label*="yorum"], div[aria-label*="reviews"]'),
        ];
        const sc = cands[cands.length - 1] || document.scrollingElement;
        if (sc) {
          sc.scrollTop = sc.scrollHeight;
        }
        /* Son review kartına da scrollIntoView */
        const lastCard = document.querySelectorAll('div[data-review-id]');
        if (lastCard.length) {
          lastCard[lastCard.length - 1].scrollIntoView({ block: 'end', behavior: 'instant' });
        }
      });
      await new Promise(r => setTimeout(r, 850));
    }

    /* DEBUG: sayfa HTML/screenshot dump (scroll sonrası) */
    if (process.env.SCRAPE_DEBUG) {
      const fs = require('fs');
      const html = await page.content();
      fs.writeFileSync('/tmp/scrape-debug.html', html);
      await page.screenshot({ path: '/tmp/scrape-debug.png', fullPage: true });
      console.log('[reviews][debug] /tmp/scrape-debug.html + .png yazıldı (scroll sonrası)');
    }

    /* "Daha fazla" butonlarını tıkla ki tam metin görünsün */
    await page.evaluate(() => {
      document.querySelectorAll('button.w8nwRe, button[aria-label*="Daha fazla"], button[aria-label*="More"]').forEach(b => {
        try { b.click(); } catch {}
      });
    });
    await new Promise(r => setTimeout(r, 600));

    const reviews = await page.evaluate(() => {
      const cards = [...document.querySelectorAll('div[data-review-id]')];
      return cards.map(card => {
        const reviewId = card.getAttribute('data-review-id') || '';
        /* Yazar — Maps'te .d4r55 */
        const author = card.querySelector('.d4r55, [class*="d4r55"]')?.textContent?.trim()
                     || card.querySelector('button[aria-label] .d4r55')?.textContent?.trim()
                     || '';
        const photo = card.querySelector('img.NBa7we, img[class*="NBa7we"], button img')?.src || '';
        /* Yıldız — span.kvMYJc rolesinde yıldızlar var */
        const starsEl = card.querySelector('[role="img"][aria-label*="yıldız"], [role="img"][aria-label*="star"], span.kvMYJc');
        const starLabel = starsEl?.getAttribute('aria-label') || '';
        const m = starLabel.match(/(\d+)/);
        const rating = m ? parseInt(m[1], 10) : 0;
        const relativeTime = card.querySelector('.rsqaWe, [class*="rsqaWe"], span.DU9Pgb')?.textContent?.trim() || '';
        /* Yorum metni: .wiI7pd */
        const textEl = card.querySelector('.wiI7pd, [class*="wiI7pd"]');
        const text = textEl?.textContent?.trim() || '';
        /* Sahip yanıtı */
        const ownerWrap = card.querySelector('.CDe7pd, [class*="CDe7pd"]');
        const ownerReply = ownerWrap ? {
          text: ownerWrap.querySelector('.wiI7pd, [class*="wiI7pd"]')?.textContent?.trim() || '',
          relativeTime: ownerWrap.querySelector('.DZSIDd, [class*="DZSIDd"]')?.textContent?.trim() || '',
        } : null;
        return { reviewId, author, photo, rating, text, relativeTime,
                 ownerReply: ownerReply && ownerReply.text ? ownerReply : null };
      }).filter(r => r.author && r.author.length > 1);
    });

    return reviews;
  } finally {
    await page.close().catch(() => {});
  }
}

/** Türkçe relative time → kabaca ISO publishTime. */
function _relTimeToISO(rel) {
  if (!rel) return '';
  const now = Date.now();
  const m = rel.toLowerCase().match(/(\d+)\s*(saniye|dakika|saat|gün|hafta|ay|yıl|second|minute|hour|day|week|month|year)/);
  if (!m) return '';
  const n = parseInt(m[1], 10);
  const unit = m[2];
  const ms = {
    'saniye': 1000, 'second': 1000,
    'dakika': 60_000, 'minute': 60_000,
    'saat': 3_600_000, 'hour': 3_600_000,
    'gün': 86_400_000, 'day': 86_400_000,
    'hafta': 604_800_000, 'week': 604_800_000,
    'ay': 2_628_000_000, 'month': 2_628_000_000,
    'yıl': 31_536_000_000, 'year': 31_536_000_000,
  }[unit] || 0;
  return new Date(now - n * ms).toISOString();
}

app.get('/api/google-reviews/:placeId', async (req, res) => {
  const placeId = String(req.params.placeId || '').trim();
  if (!/^[A-Za-z0-9_-]{20,}$/.test(placeId)) {
    return res.status(400).json({ error: 'invalid_place_id' });
  }
  const sort = (req.query.sort in SORT_UI) ? req.query.sort : 'newest';
  const max  = Math.min(parseInt(req.query.max, 10) || 100, 500);
  const force = req.query.force === '1';
  const cacheKey = `${placeId}::${sort}::${max}`;

  const now = Date.now();
  const hit = reviewsCache.get(cacheKey);
  if (!force && hit && (now - hit.ts) < REVIEWS_CACHE_TTL) {
    return res.json({ ...hit.data, _cached: true, _cache_age_ms: now - hit.ts });
  }

  try {
    const meta = await _placeMeta(placeId);
    console.log(`[reviews] scraping ${meta.name} (${meta.totalReviews} total) sort=${sort} max=${max}`);
    const t0 = Date.now();
    const raw = await _scrapeAllReviews(meta, { max, sort });
    const elapsed = Date.now() - t0;

    /* Tekilleştir + publishTime üret */
    const seen = new Set();
    const enriched = [];
    for (const r of raw) {
      const key = r.reviewId || (r.author + '::' + r.text.slice(0, 50));
      if (seen.has(key)) continue;
      seen.add(key);
      enriched.push({ ...r, publishTime: _relTimeToISO(r.relativeTime) });
    }
    /* Sort by publishTime DESC */
    enriched.sort((a, b) => (b.publishTime || '').localeCompare(a.publishTime || ''));

    const out = {
      placeId,
      name: meta.name,
      totalReviewsOnGoogle: meta.totalReviews,
      fetched: enriched.length,
      reviews: enriched,
      scrapedAt: new Date().toISOString(),
      scrapeMs: elapsed,
    };
    reviewsCache.set(cacheKey, { ts: now, data: out });
    console.log(`[reviews] ✓ ${enriched.length} yorum (${(elapsed/1000).toFixed(1)}sn)`);
    res.json({ ...out, _cached: false });
  } catch (e) {
    console.error('[google-reviews]', e);
    res.status(502).json({ error: 'fetch_failed', detail: String(e.message || e) });
  }
});

/* ════════════════════════════════════════════════════════════════════
   GOOGLE MAPS — POPÜLER SAATLER (Popular Times)
   ════════════════════════════════════════════════════════════════════
   Places API'de bu veri yok; Maps UI'sından scrape ediyoruz.
   - Haftalık histogram: 7 gün × 24 saat → her saat 0-100 doluluk %'si
   - Live busy (eğer açıksa): "şu anda %X dolu"
   Cache: 24 saat (haftalık histogram günlük değişmez)
   ──────────────────────────────────────────────────────────────────── */

const POPTIMES_TTL = 1000 * 60 * 60 * 24; // 24 saat
const popTimesCache = new Map(); // placeId → { ts, data }

/* Türkçe gün adı → JS getDay() index (0=Paz..6=Cmt) */
const DAY_NAME_TO_IDX = {
  'pazar': 0, 'sunday': 0,
  'pazartesi': 1, 'monday': 1,
  'salı': 2, 'sali': 2, 'tuesday': 2,
  'çarşamba': 3, 'carsamba': 3, 'wednesday': 3,
  'perşembe': 4, 'persembe': 4, 'thursday': 4,
  'cuma': 5, 'friday': 5,
  'cumartesi': 6, 'saturday': 6,
};

async function _scrapePopularTimes(meta) {
  const browser = await _getBrowser();
  const page = await browser.newPage();
  try {
    await page.setUserAgent('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36');
    await page.setViewport({ width: 1280, height: 1000 });
    await page.setExtraHTTPHeaders({ 'Accept-Language': 'tr-TR,tr;q=0.9,en;q=0.8' });

    const mapsUrl = `https://www.google.com/maps/place/?q=place_id:${encodeURIComponent(meta.placeId)}&hl=tr`;
    await page.goto(mapsUrl, { waitUntil: 'networkidle2', timeout: 30000 });

    /* Çerez consent */
    try {
      await page.evaluate(() => {
        const buttons = [...document.querySelectorAll('button, [role="button"]')];
        const accept = buttons.find(b => /tümünü kabul|accept all|reddet|reject all/i.test(b.textContent || b.getAttribute('aria-label') || ''));
        if (accept) accept.click();
      });
      await new Promise(r => setTimeout(r, 1200));
    } catch {}

    await page.waitForSelector('h1, [role="main"]', { timeout: 15000 }).catch(() => {});
    await new Promise(r => setTimeout(r, 1500));

    /* Genelde popüler saatler "Hakkında" / sağ panel scroll'unda görünür.
       Önce sağ paneli aşağı kaydır ki histogram render olsun. */
    await page.evaluate(() => {
      const candidates = [
        ...document.querySelectorAll('div[role="main"] div[tabindex="-1"]'),
        ...document.querySelectorAll('div.m6QErb[tabindex="-1"]'),
      ];
      const sc = candidates[candidates.length - 1] || document.scrollingElement;
      if (sc) { sc.scrollTop = 800; }
    });
    await new Promise(r => setTimeout(r, 1000));
    await page.evaluate(() => {
      const candidates = [
        ...document.querySelectorAll('div[role="main"] div[tabindex="-1"]'),
        ...document.querySelectorAll('div.m6QErb[tabindex="-1"]'),
      ];
      const sc = candidates[candidates.length - 1] || document.scrollingElement;
      if (sc) { sc.scrollTop = 1600; }
    });
    await new Promise(r => setTimeout(r, 1500));

    /* Popüler saatler bölümü için sentinel — yoksa veri yok demektir. */
    const hasSection = await page.evaluate(() => {
      const all = document.body.innerText || '';
      return /popüler\s*saatler|popular\s*times/i.test(all);
    });
    if (!hasSection) {
      return { available: false, days: null, live: null };
    }

    /* Tüm günler için histogram'ı topla. Google Maps her günün barlarını
       7 ayrı div'de tutuyor; tab'a tıklayarak sırayla aktif et. */
    const dayResults = {};

    /* Önce DOM'dan gün tab'larını bul */
    const dayTabs = await page.$$('button[aria-label*="Pazartesi"], button[aria-label*="Salı"], button[aria-label*="Çarşamba"], button[aria-label*="Perşembe"], button[aria-label*="Cuma"], button[aria-label*="Cumartesi"], button[aria-label*="Pazar"]');

    /* Yedek: gün tab'larını doğrudan day-name'le ara */
    let tabHandles = dayTabs;
    if (!tabHandles.length) {
      tabHandles = await page.evaluateHandle(() => {
        const days = ['Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi','Pazar'];
        const buttons = [...document.querySelectorAll('button')];
        return days.map(d => buttons.find(b => (b.getAttribute('aria-label') || b.textContent || '').trim() === d || (b.getAttribute('aria-label') || '').includes(`${d}, `))).filter(Boolean);
      });
    }

    /* Her gün için tab'a tıkla, histogram bar'larını oku */
    const TR_DAYS = ['Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi','Pazar'];
    for (const dayName of TR_DAYS) {
      try {
        const clicked = await page.evaluate((dn) => {
          const btn = [...document.querySelectorAll('button')].find(b => {
            const lbl = (b.getAttribute('aria-label') || '').trim();
            const txt = (b.textContent || '').trim();
            return lbl === dn || txt === dn || lbl.startsWith(`${dn}, `);
          });
          if (btn) { btn.click(); return true; }
          return false;
        }, dayName);
        if (clicked) await new Promise(r => setTimeout(r, 350));

        /* Histogram bar'larını oku — aria-label format:
           "Saat 14:00 itibarıyla genellikle %62 dolu" / "X% busy at 2 PM" */
        const bars = await page.evaluate(() => {
          const out = new Array(24).fill(null);
          const candidates = [
            ...document.querySelectorAll('div[aria-label*="dolu"]'),
            ...document.querySelectorAll('div[aria-label*="busy"]'),
            ...document.querySelectorAll('[role="img"][aria-label*="dolu"]'),
            ...document.querySelectorAll('[role="img"][aria-label*="busy"]'),
          ];
          candidates.forEach(el => {
            const lbl = el.getAttribute('aria-label') || '';
            /* Saat çıkar: "saat 14" / "at 2 PM" / "14:00" */
            let hour = null;
            let m = lbl.match(/saat\s*(\d{1,2})/i);
            if (m) hour = parseInt(m[1], 10);
            if (hour == null) {
              m = lbl.match(/at\s*(\d{1,2})\s*(am|pm)?/i);
              if (m) {
                hour = parseInt(m[1], 10);
                if (m[2] && /pm/i.test(m[2]) && hour < 12) hour += 12;
                if (m[2] && /am/i.test(m[2]) && hour === 12) hour = 0;
              }
            }
            if (hour == null) return;
            /* Yüzde çıkar */
            const p = lbl.match(/%\s*(\d{1,3})|(\d{1,3})\s*%/);
            const pct = p ? parseInt(p[1] || p[2], 10) : null;
            if (pct == null || pct < 0 || pct > 100) return;
            if (hour >= 0 && hour < 24 && out[hour] == null) out[hour] = pct;
          });
          return out;
        });

        dayResults[dayName] = bars;
      } catch (e) {
        dayResults[dayName] = new Array(24).fill(null);
      }
    }

    /* Live busy ("şu anda %X dolu") */
    const live = await page.evaluate(() => {
      const txt = document.body.innerText || '';
      const m = txt.match(/şu\s*an\s*[%\s]*(\d{1,3})\s*%?\s*dolu/i)
             || txt.match(/(\d{1,3})\s*%\s*dolu.*şu\s*anda/i)
             || txt.match(/now.*?(\d{1,3})\s*%\s*busy/i)
             || txt.match(/(\d{1,3})\s*%\s*busy.*?now/i);
      return m ? parseInt(m[1], 10) : null;
    });

    /* Her gün için boş ise mevcut → fail; en az 1 günde data varsa ok */
    const totalDataPoints = Object.values(dayResults).reduce((s, arr) =>
      s + (arr ? arr.filter(x => x != null).length : 0), 0);
    if (totalDataPoints < 5) {
      return { available: false, days: null, live: null, _reason:'no_data' };
    }

    /* Anahtar normalizasyonu: 0=Paz..6=Cmt index'le */
    const days = {};
    Object.entries(dayResults).forEach(([k, arr]) => {
      const idx = DAY_NAME_TO_IDX[k.toLowerCase()];
      if (idx != null) days[idx] = arr;
    });

    return { available: true, days, live };
  } finally {
    await page.close().catch(() => {});
  }
}

/* ── placeId çözümleyici — name + lat/lng ─────────────────────────── */
const placeIdCache = new Map(); // "name@lat,lng" → placeId

async function _resolvePlaceId(name, lat, lng) {
  const key = `${name}@${(+lat).toFixed(4)},${(+lng).toFixed(4)}`;
  if (placeIdCache.has(key)) return placeIdCache.get(key);

  const url = 'https://places.googleapis.com/v1/places:searchText';
  const body = {
    textQuery: name,
    maxResultCount: 1,
    languageCode: 'tr',
    regionCode: 'TR',
    locationBias: {
      circle: { center: { latitude: +lat, longitude: +lng }, radius: 200 },
    },
  };
  const r = await fetchWithTimeout(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Goog-Api-Key': PLACES_API_KEY,
      'X-Goog-FieldMask': 'places.id,places.displayName,places.location',
    },
    body: JSON.stringify(body),
  });
  if (!r.ok) throw new Error('Places searchText ' + r.status + ': ' + await r.text());
  const j = await r.json();
  const id = j.places?.[0]?.id || null;
  if (id) placeIdCache.set(key, id);
  return id;
}

app.get('/api/place-id', async (req, res) => {
  const name = String(req.query.name || '').trim();
  const lat  = parseFloat(req.query.lat);
  const lng  = parseFloat(req.query.lng);
  if (!name || isNaN(lat) || isNaN(lng)) {
    return res.status(400).json({ error: 'name, lat, lng gerekli' });
  }
  try {
    const placeId = await _resolvePlaceId(name, lat, lng);
    if (!placeId) return res.status(404).json({ error: 'not_found' });
    res.json({ placeId, name, lat, lng });
  } catch (e) {
    res.status(502).json({ error: 'resolve_failed', detail: String(e.message || e) });
  }
});

app.get('/api/popular-times/:placeId', async (req, res) => {
  const placeId = String(req.params.placeId || '').trim();
  if (!/^[A-Za-z0-9_-]{20,}$/.test(placeId)) {
    return res.status(400).json({ error: 'invalid_place_id' });
  }
  const force = req.query.force === '1';
  const now = Date.now();
  const hit = popTimesCache.get(placeId);
  if (!force && hit && (now - hit.ts) < POPTIMES_TTL) {
    return res.json({ ...hit.data, _cached: true, _cache_age_ms: now - hit.ts });
  }
  try {
    const meta = await _placeMeta(placeId);
    console.log(`[popTimes] scraping ${meta.name}`);
    const t0 = Date.now();
    const result = await _scrapePopularTimes(meta);
    const elapsed = Date.now() - t0;
    const out = {
      placeId, name: meta.name,
      ...result,
      scrapedAt: new Date().toISOString(),
      scrapeMs: elapsed,
    };
    popTimesCache.set(placeId, { ts: now, data: out });
    console.log(`[popTimes] ${result.available ? '✓' : '✗ veri yok'} (${(elapsed/1000).toFixed(1)}sn)`);
    res.json({ ...out, _cached: false });
  } catch (e) {
    console.error('[popular-times]', e);
    res.status(502).json({ error: 'fetch_failed', detail: String(e.message || e) });
  }
});

/* Sunucu kapanışında browser'ı düzgün kapat */
process.on('SIGTERM', async () => { if (_browserP) { try { (await _browserP).close(); } catch {} } process.exit(0); });
process.on('SIGINT',  async () => { if (_browserP) { try { (await _browserP).close(); } catch {} } process.exit(0); });

/* Cache temizleme — debug/admin için */
app.delete('/api/instagram/:username', (req, res) => {
  const username = cleanUsername(req.params.username);
  if (username) cache.delete(username);
  res.json({ ok: true, cleared: username });
});

/* Sağlık kontrolü */
app.get('/api/health', (req, res) => {
  res.json({ ok: true, cacheSize: cache.size, uptime: process.uptime() });
});

/* ─── Statik panel ───────────────────────────────────────────────────
   server/ klasörünün bir üst dizini (panel kökü) statik servis edilir.
   ──────────────────────────────────────────────────────────────────── */
const ROOT = path.join(__dirname, '..');
app.use(express.static(ROOT, { extensions: ['html'] }));

/* SPA fallback — bilinmeyen path'lerde panel.html'e dön */
app.get(/^(?!\/api\/).+/, (req, res) => {
  res.sendFile(path.join(ROOT, 'panel.html'), err => {
    if (err) res.status(404).end();
  });
});

app.listen(PORT, () => {
  console.log(`╔════════════════════════════════════════════════════╗`);
  console.log(`║  Baklava panel + Instagram proxy ayakta           ║`);
  console.log(`║  → http://localhost:${PORT}                            ║`);
  console.log(`║  → API: /api/instagram/:username                  ║`);
  console.log(`╚════════════════════════════════════════════════════╝`);
});
