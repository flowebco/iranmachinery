import { expect, test } from '@playwright/test';

async function canvasSignature(page) {
  return page.locator('#studio').evaluate((canvas) => {
    const context = canvas.getContext('2d');
    const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
    let signature = 0;
    let visiblePixels = 0;

    for (let i = 0; i < data.length; i += 4 * 19) {
      if (data[i + 3] > 0) visiblePixels += 1;
      signature = (signature + data[i] + data[i + 1] + data[i + 2] + data[i + 3]) % 2147483647;
    }

    return { signature, visiblePixels };
  });
}

test.describe('2D fallback renderer', () => {
  test.beforeEach(async ({ page }) => {
    await page.route('https://cdn.jsdelivr.net/npm/three@latest/build/three.module.js', (route) => route.abort());
    await page.addInitScript(() => {
      const getContext = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (type, ...args) {
        if (type === 'webgl2') return null;
        return getContext.call(this, type, ...args);
      };
    });
  });

  test('draws and updates the animation over time', async ({ page }) => {
    await page.goto('/');
    const canvas = page.locator('#studio');
    await expect(canvas).toBeVisible();
    await page.waitForFunction(() => window.iranMachineryAnimation && performance.now() > 4600);
    await page.waitForTimeout(100);
    const before = await canvasSignature(page);

    await page.waitForTimeout(5400);
    const after = await canvasSignature(page);

    expect(before.visiblePixels).toBeGreaterThan(20);
    expect(after.visiblePixels).toBeGreaterThan(20);
    expect(after.signature).not.toBe(before.signature);
  });
});

test('WebGL renderer creates a context and visibly advances the animation', async ({ page }) => {
  const pageErrors = [];
  page.on('pageerror', (error) => pageErrors.push(error.message));
  await page.goto('/');

  const canvas = page.locator('#studio');
  await expect.poll(() => canvas.evaluate((element) => Boolean(element.getContext('webgl2')))).toBe(true);
  await page.waitForTimeout(300);
  const before = await canvas.screenshot();

  await page.waitForTimeout(5400);
  const after = await canvas.screenshot();

  expect(after.equals(before)).toBe(false);
  expect(pageErrors).toEqual([]);
});
