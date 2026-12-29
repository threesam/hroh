const { test, expect } = require('@playwright/test');

for (const width of [375, 1280]) {
  test(`film, credits, articles and contact at ${width}px`, async ({ page, baseURL }) => {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.setViewportSize({ width, height: 820 });
    // Use the public reader origin accepted by Sanity, but serve only the local export.
    const site = 'https://hardroadofhope.com';
    await page.route('**/*', async route => {
      const request = route.request();
      const url = new URL(request.url());
      if (request.method() === 'GET' && url.origin === site) {
        const response = await route.fetch({
          url: baseURL + url.pathname + url.search,
          maxRedirects: 0,
        });
        return route.fulfill({ response });
      }
      if (request.method() === 'GET' &&
        (url.hostname === 'cdn.sanity.io' || url.hostname.endsWith('.apicdn.sanity.io'))) {
        return route.continue();
      }
      return route.fulfill({ status: 200, body: '', contentType: 'application/javascript' });
    });

    await page.goto(site + '/?test');
    await expect(page.locator('main h1')).toHaveText(/hard road of hope/i);
    await expect(page.locator('main h2').first()).toHaveText('Eleanor Goldfield');
    await expect.poll(() => page.locator('main img').first().evaluate(img => img.naturalWidth))
      .toBeGreaterThan(0);
    const order = page.getByRole('link', { name: 'Order Now' });
    await expect(order).toHaveAttribute('href', 'https://gumroad.com/l/HardRoadOfHope');
    await order.focus();
    await expect(order).toBeFocused();

    await page.getByRole('link', { name: 'Trailers' }).click();
    await expect(page.locator('main iframe')).toHaveCount(2);
    await expect(order).toHaveAttribute('href', 'https://gumroad.com/l/HardRoadOfHope');

    const nav = page.getByRole('navigation');
    await nav.getByText('About').click();
    await expect(page.locator('#director')).toHaveText('Eleanor Goldfield');
    await nav.getByText('Blog').click();
    const entry = page.locator('main a[href^="blog/"]').first();
    const title = await entry.locator('h3').innerText();
    await entry.click();
    await expect(page.locator('main h1')).toHaveText(title);
    await expect(page).toHaveURL(/\/blog\/.+/);
    await nav.getByText('Contact').click();
    await expect(page.getByText('ArtKillingApathy', { exact: true }))
      .toHaveAttribute('href', 'https://artkillingapathy.com/contact');
    if (width > 768) {
      await expect(page.locator('#contact-sketch canvas')).toBeAttached();
    } else {
      await expect(page.getByAltText('brand symbol for ActOut!')).toBeVisible();
    }
    await page.unrouteAll({ behavior: 'wait' });
    expect(errors).toEqual([]);
  });
}
