// Генерує og.png (1200×630) та apple-touch-icon.png (180×180): node tools/make-images.cjs
const { chromium } = require('playwright');
const path = require('path');
const root = path.resolve(__dirname, '..');
const fs = require('fs');
const font = (f) => 'data:font/woff2;base64,' + fs.readFileSync(path.join(root, 'src/assets/fonts', f)).toString('base64');
const css = `@font-face{font-family:U;src:url(${font('unbounded-cyrillic-wght-normal.woff2')});font-weight:200 900;unicode-range:U+0400-04FF}
@font-face{font-family:U;src:url(${font('unbounded-latin-wght-normal.woff2')});font-weight:200 900;unicode-range:U+0000-00FF}
@font-face{font-family:O;src:url(${font('onest-cyrillic-wght-normal.woff2')});font-weight:100 900}
@font-face{font-family:O;src:url(${font('onest-latin-wght-normal.woff2')});font-weight:100 900;unicode-range:U+0000-00FF}
*{margin:0;box-sizing:border-box}body{font-family:O}`;
const og = `<html><head><style>${css}
.w{width:1200px;height:630px;background:#F5F4F0;position:relative;overflow:hidden;padding:72px 80px;display:flex;flex-direction:column;justify-content:space-between}
.road{position:absolute;inset:0}
h1{font-family:U;font-size:86px;line-height:1;letter-spacing:-3px;color:#111318;font-weight:700}
h1 span{color:#E30613}
.top{display:flex;align-items:center;gap:18px;font-weight:700;font-size:26px;letter-spacing:2px;color:#111318}
.cities{display:flex;gap:12px;font-size:26px;font-weight:600}
.cities b{padding:12px 22px;border-radius:999px;background:#111318;color:#fff}
.price{position:absolute;right:80px;top:72px;background:#fff;border-radius:24px;padding:26px 30px;box-shadow:0 20px 50px -20px rgba(0,0,0,.3);text-align:right}
.price small{display:block;font-size:20px;color:#5B5F68}.price strong{font-family:U;font-size:48px;letter-spacing:-2px}
</style></head><body><div class="w">
<svg class="road" viewBox="0 0 1200 630"><path d="M-40 600C300 580 480 470 700 440S1050 330 1260 120" stroke="#111318" stroke-opacity=".06" stroke-width="130" fill="none" stroke-linecap="round"/><path d="M-40 600C300 580 480 470 700 440S1050 330 1260 120" stroke="#111318" stroke-opacity=".25" stroke-width="4" stroke-dasharray="26 22" fill="none"/></svg>
<div class="top" style="position:relative"><svg width="64" height="64" viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="#E30613"/><path d="M24 9.5 39 36H9L24 9.5Z" fill="#fff"/><text x="24" y="33" text-anchor="middle" font-family="O" font-weight="800" font-size="15" fill="#111318">У</text></svg>АВТОШКОЛА «АВТО СІТІ»</div>
<div class="price"><small>навчання «під ключ»</small><strong>від 35 000 грн</strong></div>
<h1 style="position:relative">Права категорії B<br><span>на Київщині</span></h1>
<div class="cities" style="position:relative"><b>Бровари</b><b>Бориспіль</b><b>Переяслав</b><b>Березань</b></div>
</div></body></html>`;
const icon = `<html><head><style>${css}</style></head><body><svg width="180" height="180" viewBox="0 0 48 48"><rect width="48" height="48" fill="#E30613"/><path d="M24 9.5 39 36H9L24 9.5Z" fill="#fff"/><text x="24" y="33" text-anchor="middle" font-family="O" font-weight="800" font-size="15" fill="#111318">У</text></svg></body></html>`;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  await p.setContent(og); await p.waitForTimeout(400);
  await p.screenshot({ path: path.join(root, 'src/assets/img/og.png') });
  await p.setViewportSize({ width: 180, height: 180 });
  await p.setContent(icon); await p.waitForTimeout(200);
  await p.screenshot({ path: path.join(root, 'src/assets/img/apple-touch-icon.png'), clip: { x: 0, y: 0, width: 180, height: 180 } });
  await b.close();
  console.log('ok');
})();
