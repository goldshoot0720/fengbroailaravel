// Run with Playwright and a local SQLite test server mounted at /fengbroailaravel/.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const base = 'https://fengaialwaysdata.alwaysdata.net/fengbroailaravel/';

(async () => {
    const browser = await chromium.launch({ channel: 'chrome' });
    try {
        const page = await browser.newPage({ viewport: { width: 384, height: 832 }, serviceWorkers: 'block' });
        page.setDefaultTimeout(4000);
        let release;
        const stalled = new Promise(resolve => { release = resolve; });
        await page.route('**/*', async route => {
            const url = route.request().url();
            if (!url.startsWith(base)) {
                if (route.request().resourceType() === 'stylesheet') await stalled;
                return route.abort();
            }
            const path = new URL(url).pathname;
            if (!/\/(index\.php|manifest\.json)$|\/assets\/|\/icon-/.test(path)) return route.abort();
            const response = await route.fetch({ url: url.replace(base, 'http://127.0.0.1:18971/fengbroailaravel/'), maxRedirects: 0 });
            await route.fulfill({ response });
        });
        await page.goto(base + 'index.php', { waitUntil: 'commit' });
        const full = page.locator('[data-home-view="full"]');
        const ready = await full.waitFor({ timeout: 2000 }).then(() => true, () => false);
        release();
        await page.waitForLoadState('domcontentloaded');
        const manifest = await page.evaluate(async () => (await fetch(document.querySelector('link[rel=manifest]').href)).json());
        assert.equal(new URL(manifest.scope, base).href, base);
        const dashboard = new URL(manifest.start_url, base).href;
        assert.equal(dashboard, base + 'index.php?page=dashboard');
        await full.click();
        assert.equal(page.url(), dashboard);
        await page.goBack();
        assert.equal(page.url(), base + 'index.php');
        assert.ok(await page.locator('#homeViewCompact').isVisible());
        await page.goForward();
        assert.ok(await page.locator('#homeViewFull').isVisible());
        await page.setViewportSize({ width: 1280, height: 800 });
        await page.goto(dashboard, { waitUntil: 'domcontentloaded' });
        assert.ok(await page.locator('#homeViewFull').isVisible());
        const compact = page.locator('[data-home-view="compact"]');
        await compact.press('Enter');
        assert.ok(await page.locator('#homeViewCompact').isVisible());
        await page.goBack();
        assert.ok(await page.locator('#homeViewFull').isVisible());
        assert.ok(ready, 'Home controls blocked by external stylesheets');
    } finally {
        await browser.close();
    }
})();
