// Renders every panel in panels.html to ../<id>.png at 2x.
// Run with: npx -y -p playwright node render.mjs   (uses the Chrome you have installed)
import { chromium } from 'playwright';

const here = new URL('.', import.meta.url);
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ deviceScaleFactor: 2, viewport: { width: 900, height: 900 } });
await page.goto(new URL('panels.html', here).href);
await page.evaluate(() => document.fonts.ready);
for (const id of ['hero', 'firescript', 'roboboat', 'rosman', 'sofar', 'hackathons', 'kidney-bot', 'homelab', 'site']) {
	const path = decodeURIComponent(new URL(`../${id}.png`, here).pathname).replace(/^\/(\w:)/, '$1');
	await page.locator('#' + id).screenshot({ path, omitBackground: true });
}
await browser.close();
