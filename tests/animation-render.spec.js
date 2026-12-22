import { expect, test } from '@playwright/test';
import { PNG } from 'pngjs';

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

test('the 2D and WebGL markers land at the same canvas-relative position', async ({ browser }) => {
  test.setTimeout(60_000);
  const positions = {};

  for (const renderer of ['2d', 'webgl']) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    if (renderer === '2d') {
      await page.route('https://cdn.jsdelivr.net/npm/three@latest/build/three.module.js', (route) => route.abort());
      await page.addInitScript(() => {
        const getContext = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function (type, ...args) {
          if (type === 'webgl2') return null;
          return getContext.call(this, type, ...args);
        };
      });
    }

    await page.goto('/');
    await page.waitForFunction(() =>
      window.iranMachineryAnimation &&
      document.querySelector('#studio').dataset.markerDrop !== undefined
    );

    const reported = await page.locator('#studio').evaluate((canvas) => ({
      position: JSON.parse(canvas.dataset.markerScreenPosition),
      progress: Number(canvas.dataset.markerDrop),
      size: { width: canvas.width, height: canvas.height },
    }));
    expect(reported.progress).toBe(0);
    expect(reported.position.x).toBeGreaterThan(0);
    expect(reported.position.x).toBeLessThan(1);
    expect(reported.position.y).toBeGreaterThan(0);
    expect(reported.position.y).toBeLessThan(1);
    const screenshot = PNG.sync.read(await page.locator('#studio').screenshot());
    const marker = findLightMarker(screenshot, reported.position, reported.size);
    expect(Math.abs(marker.x / reported.size.width - reported.position.x)).toBeLessThan(0.01);
    expect(Math.abs(marker.y / reported.size.height - reported.position.y)).toBeLessThan(0.01);
    positions[renderer] = {
      x: marker.x / reported.size.width,
      y: marker.y / reported.size.height
    };
    await page.close();
  }

  expect(Math.abs(positions['2d'].x - positions.webgl.x)).toBeLessThan(0.01);
  expect(Math.abs(positions['2d'].y - positions.webgl.y)).toBeLessThan(0.01);
});

function findLightMarker(image, expected, canvasSize) {
  const centerX = Math.round(expected.x * canvasSize.width);
  const centerY = Math.round(expected.y * canvasSize.height);
  const scale = image.width / canvasSize.width;
  const radius = Math.round(18 * scale);
  let totalX = 0;
  let totalY = 0;
  let weight = 0;

  for (let y = Math.max(0, Math.round(centerY * scale) - radius); y < Math.min(image.height, Math.round(centerY * scale) + radius); y++) {
    for (let x = Math.max(0, Math.round(centerX * scale) - radius); x < Math.min(image.width, Math.round(centerX * scale) + radius); x++) {
      const offset = (y * image.width + x) * 4;
      const pixelWeight = image.data[offset + 3] *
        (Math.min(image.data[offset], image.data[offset + 1], image.data[offset + 2]) > 195 ? 1 : 0);
      totalX += x * pixelWeight;
      totalY += y * pixelWeight;
      weight += pixelWeight;
    }
  }

  expect(weight).toBeGreaterThan(1000);
  return { x: totalX / weight / scale, y: totalY / weight / scale };
}
