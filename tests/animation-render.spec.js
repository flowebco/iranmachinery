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

test('the 2D fallback draws and updates the animation over time', async ({ page }) => {
  await page.goto('/');
  const canvas = page.locator('#studio');
  await expect(canvas).toBeVisible();
  await page.waitForTimeout(300);
  const before = await canvasSignature(page);

  await page.waitForTimeout(5400);
  const after = await canvasSignature(page);

  expect(before.visiblePixels).toBeGreaterThan(20);
  expect(after.visiblePixels).toBeGreaterThan(20);
  expect(after.signature).not.toBe(before.signature);
});
