import { expect, test } from '@playwright/test';

test('hero search opens the catalog with matching machines', async ({ page }) => {
  await page.route('https://cdn.jsdelivr.net/npm/three@latest/build/three.module.js', (route) => route.abort());
  await page.goto('/');

  const search = page.locator('.hero-search input[name="q"]');
  await expect(search).toHaveAccessibleName('نام دستگاه یا صنعت');
  await expect(page.locator('.hero-search-label')).toHaveCount(0);
  await expect(page.locator('.hero-search-control > svg')).toHaveCount(0);
  const searchOrb = page.locator('.hero-search .lg-round-submit');
  await expect(searchOrb).toHaveAccessibleName('جست‌وجو');
  await expect(searchOrb.locator('svg')).toHaveCount(1);
  await search.fill('تراش');
  await search.press('Enter');

  const dialog = page.getByRole('dialog');
  await expect(dialog.getByRole('heading', { name: 'نتایج جست‌وجو' })).toBeVisible();
  await expect(dialog.locator('.list button')).toHaveCount(1);
  await expect(dialog.getByRole('button', { name: 'دستگاه تراش CNC' })).toBeVisible();
});

test('company registration CTA explains the existing email request path', async ({ page }) => {
  await page.route('https://cdn.jsdelivr.net/npm/three@latest/build/three.module.js', (route) => route.abort());
  await page.goto('/');
  await page.getByRole('button', { name: 'ثبت شرکت' }).click();

  const dialog = page.getByRole('dialog');
  await expect(dialog.getByRole('heading', { name: 'درخواست عضویت شرکت' })).toBeVisible();
  await expect(dialog.getByRole('link', { name: 'ارسال ایمیل درخواست عضویت' })).toHaveAttribute(
    'href',
    /^mailto:info@iranmachinery\.com\?subject=/
  );
});

test('header keeps its navigation and registration CTA aligned and accessible', async ({ page }) => {
  await page.route('https://cdn.jsdelivr.net/npm/three@latest/build/three.module.js', (route) => route.abort());
  await page.goto('/');
  await expect(page.getByRole('button', { name: 'نحوهٔ کار' })).toHaveCount(0);
  await expect(page.locator('.dropdown')).toHaveCount(0);
  const brand = page.getByRole('link', { name: 'صفحهٔ اصلی ایران ماشینری' });
  const cta = page.getByRole('button', { name: 'ثبت شرکت' });
  const nav = page.getByRole('navigation', { name: 'ناوبری اصلی' });
  const textIsLeftOfIcon = (control) => control.evaluate((element) => {
    const textNode = [...element.childNodes].find(
      (node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim()
    );
    const icon = element.querySelector('svg');
    if (!textNode || !icon) return false;

    const textRange = document.createRange();
    textRange.selectNodeContents(textNode);
    return textRange.getBoundingClientRect().right <= icon.getBoundingClientRect().left;
  });
  const checkIconOrder = async () => {
    for (const control of [brand, cta]) {
      expect(await textIsLeftOfIcon(control)).toBe(true);
    }
  };

  const checkAlignment = async () => {
    const [brandBox, ctaBox] = await Promise.all([brand.boundingBox(), cta.boundingBox()]);
    expect(brandBox).not.toBeNull();
    expect(ctaBox).not.toBeNull();
    expect(brandBox.x).toBeGreaterThan(ctaBox.x + ctaBox.width);
  };

  await checkAlignment();
  await checkIconOrder();
  const contrast = await cta.evaluate((element) => {
    const luminance = (color) => {
      const channels = color.match(/\d+/g).slice(0, 3).map(Number).map((value) => {
        const channel = value / 255;
        return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
    };
    const styles = getComputedStyle(element);
    const foreground = luminance(styles.color);
    const background = luminance(styles.backgroundColor);
    return (Math.max(foreground, background) + 0.05) / (Math.min(foreground, background) + 0.05);
  });
  expect(contrast).toBeGreaterThanOrEqual(4.5);

  await page.setViewportSize({ width: 390, height: 844 });
  await checkAlignment();
  await checkIconOrder();
  await expect(nav.getByRole('link', { name: 'ناحیهٔ کاربری' })).toHaveAttribute('href', '/panel');
  await expect(nav.getByRole('link', { name: 'مقالات' })).toHaveAttribute('href', '/blog');
  await expect(nav.getByRole('button', { name: 'ارتباط' })).toBeVisible();
  await expect(cta).toBeVisible();

  const hasHeaderOverflow = await page.locator('.site-header').evaluate((header) => {
    const bounds = header.getBoundingClientRect();
    return bounds.left < 0 || bounds.right > document.documentElement.clientWidth;
  });
  expect(hasHeaderOverflow).toBe(false);
  expect(await nav.evaluate((element) => element.scrollWidth > element.clientWidth + 1)).toBe(false);

  await nav.getByRole('button', { name: 'ارتباط' }).click();
  await expect(page.getByRole('dialog').getByRole('heading', { name: 'تماس با ما' })).toBeVisible();
  await page.getByRole('button', { name: 'بستن' }).click();
  await cta.click();
  await expect(page.getByRole('dialog').getByRole('heading', { name: 'درخواست عضویت شرکت' })).toBeVisible();

  await page.setViewportSize({ width: 320, height: 720 });
  await page.getByRole('button', { name: 'بستن' }).click();
  await checkAlignment();
  const hasNarrowHeaderOverflow = await page.locator('.site-header').evaluate((header) => {
    const bounds = header.getBoundingClientRect();
    return bounds.left < 0 || bounds.right > document.documentElement.clientWidth;
  });
  expect(hasNarrowHeaderOverflow).toBe(false);
  expect(await nav.evaluate((element) => element.scrollWidth > element.clientWidth + 1)).toBe(false);
});
