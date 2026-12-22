// Renders scripts/og/og.html to public/og.jpg (needs Chrome installed).
import { fileURLToPath } from 'url';
import { chromium } from 'playwright';
import sharp from 'sharp';

const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 4 });
await page.goto(new URL('./og.html', import.meta.url).href, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
// Shoot at 4x and scale down to 2x: Chrome leaves jagged edges on perspective-transformed photos
await sharp(await page.screenshot())
  .resize(2400)
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile(fileURLToPath(new URL('../../public/og.jpg', import.meta.url)));
await browser.close();
