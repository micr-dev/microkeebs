// Renders scripts/og/og.html to public/og.jpg (needs Chrome installed).
import { fileURLToPath } from 'url';
import { chromium } from 'playwright';

const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.goto(new URL('./og.html', import.meta.url).href, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: fileURLToPath(new URL('../../public/og.jpg', import.meta.url)), type: 'jpeg', quality: 88 });
await browser.close();
