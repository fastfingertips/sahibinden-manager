#!/usr/bin/env node
import { Buffer } from 'node:buffer';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath, URL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT, '.output', 'chrome-mv3');
const PORT = Number(process.env.SM_STORE_PORT || 4173);

if (!fs.existsSync(DIST_DIR)) {
  console.error('Missing .output/chrome-mv3. Run `npm run build` first.');
  process.exit(1);
}

const pkgVersion = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8')).version;

const SAMPLE_STORAGE = {
  isExtensionEnabled: true,
  isFullGridEnabled: true,
  compactViewMode: 'mini',
  'sm-downloader-enabled': true,
  isVisitedHighlightEnabled: true,
  isVisitedLastBadgeEnabled: true,
  isVisitedFirstBadgeEnabled: true,
  isVisitedCommentBadgeEnabled: true,
  isUnvisitedOpenerEnabled: true,
  unvisitedOpenerCount: 5,
  isUnvisitedOpenerShortcutEnabled: true,
  isUnvisitedOpenerButtonEnabled: true,
  isNotesEnabled: true,
  isPriceHistoryEnabled: true,
  isHideEliminatedEnabled: false,
  isHideVisitedEnabled: false,
  isHideRefurbishedEnabled: true,
  isHideAdsEnabled: true,
  isAutoExpandQnAEnabled: true,
  isKeyboardNavEnabled: true,
  isKeyboardNewTabEnabled: true,
  isEliminatedHighlightEnabled: true,
  isCompactParamGuvendeEnabled: true,
  isPriceHeatmapEnabled: true,
  'filtered-ads-count': 1142,
  'filtered-yepy-count': 98,
  'viewed-listings': Object.fromEntries(
    Array.from({ length: 142 }, (_, idx) => [
      String(1350000000 + idx),
      {
        id: String(1350000000 + idx),
        title: `Örnek İlan #${idx + 1}`,
        url: `https://www.sahibinden.com/ilan/${1350000000 + idx}`,
        firstVisitedAt: Date.now() - (idx + 1) * 3600_000,
        lastVisitedAt: Date.now() - idx * 1200_000,
        visitCount: 1,
      },
    ]),
  ),
  'listing-notes': {
    1350000001: {
      adId: '1350000001',
      text: 'Ekspertiz raporu temiz, satıcıyla hafta sonu görüşülecek.',
      title: '2020 Model Otomatik Vites Sedan',
      url: 'https://www.sahibinden.com/ilan/1350000001',
      createdAt: Date.now() - 86400_000,
      updatedAt: Date.now() - 3600_000,
    },
    1350000002: {
      adId: '1350000002',
      text: 'Tramer kaydı soruldu, dönüş bekleniyor.',
      title: '2019 Model Düşük Kilometre Hatchback',
      url: 'https://www.sahibinden.com/ilan/1350000002',
      createdAt: Date.now() - 172800_000,
      updatedAt: Date.now() - 7200_000,
    },
  },
  'eliminated-listings': {
    1350000010: {
      adId: '1350000010',
      reason: 'Ağır hasar kayıtlı',
      title: '2017 Model Manuel Vites',
      url: 'https://www.sahibinden.com/ilan/1350000010',
      createdAt: Date.now() - 43200_000,
      updatedAt: Date.now() - 43200_000,
    },
  },
};

const PREVIEW_STYLE = `<style>html, body, * { scrollbar-width: none !important; } *::-webkit-scrollbar { display: none !important; width: 0 !important; height: 0 !important; }</style>`;

const CHROME_SHIM_SCRIPT = `${PREVIEW_STYLE}<script>
(function () {
  const store = ${JSON.stringify(SAMPLE_STORAGE)};
  const getSubset = (keys) => {
    if (!keys) return { ...store };
    if (typeof keys === 'string') return { [keys]: store[keys] };
    if (Array.isArray(keys)) {
      const out = {};
      for (const k of keys) out[k] = store[k];
      return out;
    }
    const out = {};
    for (const [k, defVal] of Object.entries(keys)) {
      out[k] = k in store ? store[k] : defVal;
    }
    return out;
  };
  const noopEvent = () => ({ addListener: () => {}, removeListener: () => {}, hasListener: () => false });
  const makeStorageArea = () => ({
    get: async (keys, cb) => {
      const res = getSubset(keys);
      if (typeof cb === 'function') cb(res);
      return res;
    },
    set: async (items, cb) => {
      Object.assign(store, items);
      if (typeof cb === 'function') cb();
    },
    remove: async (keys, cb) => {
      for (const k of Array.isArray(keys) ? keys : [keys]) delete store[k];
      if (typeof cb === 'function') cb();
    },
    clear: async (cb) => {
      for (const k of Object.keys(store)) delete store[k];
      if (typeof cb === 'function') cb();
    },
    getBytesInUse: async (_keys, cb) => {
      const bytes = new Blob([JSON.stringify(store)]).size;
      if (typeof cb === 'function') cb(bytes);
      return bytes;
    },
    onChanged: noopEvent(),
  });
  const localArea = makeStorageArea();
  window.chrome = {
    runtime: {
      id: 'sahibinden-manager-preview',
      getManifest: () => ({ version: ${JSON.stringify(pkgVersion)}, name: 'Sahibinden Manager' }),
      getURL: (p) => (p.startsWith('/') ? p : '/' + p),
      sendMessage: async () => undefined,
      onMessage: noopEvent(),
    },
    storage: {
      local: localArea,
      sync: makeStorageArea(),
      session: makeStorageArea(),
      onChanged: noopEvent(),
    },
    tabs: {
      query: async (_q, cb) => {
        const tabs = [{ id: 1, url: 'https://www.sahibinden.com/otomobil', active: true }];
        if (typeof cb === 'function') cb(tabs);
        return tabs;
      },
      create: async () => ({ id: 2 }),
      onUpdated: noopEvent(),
      onActivated: noopEvent(),
      onRemoved: noopEvent(),
    },
    windows: {
      getCurrent: async () => ({ id: 1 }),
    },
  };
})();
</script>`;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.json': 'application/json',
};

const icon128Data = `data:image/png;base64,${fs.readFileSync(path.join(ROOT, 'public', 'icon', '128.png')).toString('base64')}`;

function renderPromoSmallHtml() {
  return `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 440px; height: 280px; overflow: hidden;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    background: linear-gradient(145deg, #0f172a 0%, #1e293b 100%);
    color: #f8fafc;
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    text-align: center; padding: 24px;
  }
  img { width: 56px; height: 56px; border-radius: 12px; margin-bottom: 12px; }
  h1 { font-size: 24px; font-weight: 800; margin-bottom: 6px; }
  h1 span { color: #facc15; }
  p { font-size: 13px; color: #cbd5e1; line-height: 1.45; max-width: 340px; margin-bottom: 14px; }
  .chips { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; }
  .chip { background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.14); border-radius: 6px; padding: 4px 10px; font-size: 11px; color: #e2e8f0; }
</style>
</head>
<body>
  <img src="${icon128Data}" alt="" />
  <h1>Sahibinden <span>Manager</span></h1>
  <p>Kompakt liste, ziyaret takibi, ilan eleme, not defteri ve gelişmiş filtreleme araçları</p>
  <div class="chips">
    <span class="chip">Kompakt &amp; Metin Tablosu</span>
    <span class="chip">Not &amp; Eleme</span>
    <span class="chip">CSV Dışa Aktarım</span>
    <span class="chip" style="background: rgba(250, 204, 21, 0.16); border-color: rgba(250, 204, 21, 0.45); color: #fde047; font-weight: 600;">+20 Özellik</span>
  </div>
</body>
</html>`;
}

function renderPromoMarqueeHtml() {
  const realSearchPath = path.join(ROOT, 'assets', 'store', 'screenshot-4-1280x800.png');
  const previewImg = fs.existsSync(realSearchPath)
    ? `data:image/png;base64,${fs.readFileSync(realSearchPath).toString('base64')}`
    : icon128Data;

  return `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1400px; height: 560px; overflow: hidden;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
    color: #f8fafc;
    display: flex; align-items: center; justify-content: space-between;
    padding: 40px 48px; gap: 36px;
  }
  .left { width: 490px; flex-shrink: 0; }
  .brand { display: flex; align-items: center; gap: 14px; margin-bottom: 18px; }
  .brand img { width: 52px; height: 52px; border-radius: 12px; }
  h1 { font-size: 38px; font-weight: 800; line-height: 1.15; }
  h1 span { color: #facc15; }
  p { font-size: 17px; color: #cbd5e1; line-height: 1.5; margin-bottom: 24px; }
  .chips { display: flex; flex-wrap: wrap; gap: 10px; }
  .chip { background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.16); border-radius: 8px; padding: 8px 14px; font-size: 13px; color: #e2e8f0; }
  .right {
    width: 704px; height: 440px; border-radius: 12px; overflow: hidden;
    box-shadow: 0 24px 60px rgba(0, 0, 0, 0.48);
    border: 1px solid rgba(255,255,255,0.18);
    background: #fff; flex-shrink: 0;
  }
  .right img { width: 100%; height: 100%; object-fit: contain; display: block; }
</style>
</head>
<body>
  <div class="left">
    <div class="brand">
      <img src="${icon128Data}" alt="" />
      <h1>Sahibinden <span>Manager</span></h1>
    </div>
    <p>Sahibinden.com aramalarını daha hızlı ve düzenli yönetin: kompakt liste, ziyaret rozetleri, not defteri, eleme ve yerel veri yedekleme.</p>
    <div class="chips">
      <span class="chip">Kompakt &amp; Metin Tablosu</span>
      <span class="chip">Ziyaret &amp; Not Takibi</span>
      <span class="chip">Reklam &amp; Yepy Gizleme</span>
      <span class="chip">%100 Yerel Veri</span>
      <span class="chip" style="background: rgba(250, 204, 21, 0.16); border-color: rgba(250, 204, 21, 0.45); color: #fde047; font-weight: 600;">+20 Özellik</span>
    </div>
  </div>
  <div class="right"><img src="${previewImg}" alt="Sahibinden Manager Gerçek Arayüz" /></div>
</body>
</html>`;
}

function renderCleanDetailHtml() {
  const detailPath = path.join(ROOT, 'assets', 'store', 'screenshot-3-1280x800.png');
  const detailImg = fs.existsSync(detailPath)
    ? `data:image/png;base64,${fs.readFileSync(detailPath).toString('base64')}`
    : '';

  return `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { width: 1280px; height: 800px; overflow: hidden; position: relative; background: #fff; }
  img.base { width: 1280px; height: 800px; display: block; object-fit: cover; }
  .blur-mask {
    position: absolute;
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    background: rgba(248, 250, 252, 0.35);
    border-radius: 6px;
  }
  /* Sağdaki satıcı/galeri iletişim ve isim kartı */
  .mask-seller { top: 82px; left: 904px; width: 326px; height: 376px; }
  /* Araç fotoğrafındaki sarı plaka ve sol alt galeri filigranı */
  .mask-plate { top: 338px; left: 244px; width: 148px; height: 48px; }
  .mask-logo { top: 410px; left: 66px; width: 76px; height: 68px; }
</style>
</head>
<body>
  <img class="base" src="${detailImg}" alt="" />
  <div class="blur-mask mask-seller"></div>
  <div class="blur-mask mask-plate"></div>
  <div class="blur-mask mask-logo"></div>
</body>
</html>`;
}

function renderPopupDualHtml() {
  return `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1280px; height: 800px; overflow: hidden;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    background: linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%);
    color: #0f172a;
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    padding: 28px 40px;
  }
  .header { text-align: center; margin-bottom: 20px; }
  .header h1 { font-size: 24px; font-weight: 800; margin-bottom: 4px; }
  .header p { font-size: 14px; color: #475569; }
  .row { display: flex; gap: 36px; align-items: flex-start; justify-content: center; }
  .card { display: flex; flex-direction: column; align-items: center; gap: 8px; }
  .label { font-size: 12px; font-weight: 700; color: #334155; letter-spacing: 0.04em; text-transform: uppercase; }
  iframe {
    border: 1px solid #cbd5e1; border-radius: 12px;
    box-shadow: 0 20px 50px rgba(15, 23, 42, 0.16);
    background: #fff;
  }
</style>
</head>
<body>
  <div class="header">
    <h1>Sahibinden Manager — Web Yönetim Paneli &amp; Açılır Menü</h1>
    <p>Ziyaret istatistikleri, notlar, elenen ilanlar, ayarlar ve tarayıcılar arası JSON yedekleme</p>
  </div>
  <div class="row">
    <div class="card">
      <span class="label">Açılır Menü (Popup)</span>
      <iframe src="/popup.html" width="380" height="630"></iframe>
    </div>
    <div class="card">
      <span class="label">Web Yönetim Paneli</span>
      <iframe src="/options.html" width="760" height="630"></iframe>
    </div>
  </div>
</body>
</html>`;
}

function renderExportExactHtml() {
  const marqueeB64 = fs.existsSync(path.join(ROOT, 'assets', 'store', 'promo-marquee-1400x560.png'))
    ? `data:image/png;base64,${fs.readFileSync(path.join(ROOT, 'assets', 'store', 'promo-marquee-1400x560.png')).toString('base64')}`
    : '';
  const shot4B64 = fs.existsSync(path.join(ROOT, 'assets', 'store', 'screenshot-4-1280x800.png'))
    ? `data:image/png;base64,${fs.readFileSync(path.join(ROOT, 'assets', 'store', 'screenshot-4-1280x800.png')).toString('base64')}`
    : '';

  return `<!doctype html>
<html lang="tr">
<head><meta charset="utf-8" /></head>
<body>
<pre id="status">Exporting...</pre>
<script>
(async () => {
  const resizeAndSave = (src, w, h, name) => new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = async () => {
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      const ctx = c.getContext('2d');
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, 0, 0, w, h);
      const res = await fetch('/save-png?name=' + encodeURIComponent(name), {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain' },
        body: c.toDataURL('image/png'),
      });
      resolve(await res.text());
    };
    img.onerror = reject;
    img.src = src;
  });
  const results = [];
  if (${JSON.stringify(Boolean(marqueeB64))}) {
    results.push(await resizeAndSave(${JSON.stringify(marqueeB64)}, 1400, 560, 'promo-marquee-1400x560.png'));
  }
  if (${JSON.stringify(Boolean(shot4B64))}) {
    results.push(await resizeAndSave(${JSON.stringify(shot4B64)}, 1280, 800, 'screenshot-4-1280x800.png'));
  }
  document.getElementById('status').textContent = 'DONE:\\n' + results.join('\\n');
})();
</script>
</body>
</html>`;
}

const server = http.createServer((req, res) => {
  const cleanUrl = (req.url || '/').split('?')[0];
  if (cleanUrl === '/promo-small.html') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(renderPromoSmallHtml());
    return;
  }
  if (cleanUrl === '/promo-marquee.html') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(renderPromoMarqueeHtml());
    return;
  }
  if (cleanUrl === '/screenshot-3-clean.html') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(renderCleanDetailHtml());
    return;
  }
  if (cleanUrl === '/export-exact.html') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(renderExportExactHtml());
    return;
  }
  if (cleanUrl === '/save-png' && req.method === 'POST') {
    const reqUrl = new URL(req.url || '/', `http://127.0.0.1:${PORT}`);
    const name = path.basename(reqUrl.searchParams.get('name') || '');
    if (!/^[a-z0-9._-]+\.png$/i.test(name)) {
      res.writeHead(400);
      res.end('Invalid filename');
      return;
    }
    const chunks = [];
    req.on('data', (c) => chunks.push(c));
    req.on('end', () => {
      const dataUrl = Buffer.concat(chunks).toString('utf8');
      const b64 = dataUrl.replace(/^data:image\/png;base64,/, '');
      const outPath = path.join(ROOT, 'assets', 'store', name);
      const buf = Buffer.from(b64, 'base64');
      fs.writeFileSync(outPath, buf);
      const w = buf.readUInt32BE(16);
      const h = buf.readUInt32BE(20);
      res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end(`${name}: ${w}x${h}`);
    });
    return;
  }
  if (cleanUrl === '/showcase-panel.html') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(renderPopupDualHtml());
    return;
  }

  const rel = cleanUrl === '/' ? 'options.html' : cleanUrl.replace(/^\/+/, '');
  const filePath = path.join(DIST_DIR, rel);
  if (!filePath.startsWith(DIST_DIR) || !fs.existsSync(filePath)) {
    res.writeHead(404);
    res.end('Not found');
    return;
  }
  const ext = path.extname(filePath);
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  if (ext === '.html') {
    const html = fs.readFileSync(filePath, 'utf8');
    res.end(
      html.replace('<script type="module"', `${CHROME_SHIM_SCRIPT}\n    <script type="module"`),
    );
  } else {
    fs.createReadStream(filePath).pipe(res);
  }
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Store preview server listening at http://127.0.0.1:${PORT}`);
});
