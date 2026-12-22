import { expect, test } from '@playwright/test';
import { pageIndex } from '../src/data/page-index';
import { routes } from '../src/data/site';

test('старі адреси, sitemap, 404 та захист від індексації', async ({ request }) => {
  for (const path of ['/', ...Object.keys(pageIndex)]) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
    expect(response.headers()['x-robots-tag'], path).toBe('noindex, nofollow');
    expect(await response.text(), path).toContain('<h1');
  }
  const invalid = await request.get('/tovary/ohradki');
  expect(invalid.status()).toBe(404);
  expect(await invalid.text()).toContain('Сторінку не знайдено');
  expect(await (await request.get('/robots.txt')).text()).toContain('Disallow: /');
  expect(await (await request.get('/sitemap.xml')).text()).toContain('/memoriali/58-bednenko');
});

test('мобільна навігація, клавіатура та доступний дзвінок', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.getByRole('banner').getByRole('link', { name: /068 769 59 59\s+цілодобово/i })).toHaveAttribute('href', 'tel:+380687695959');
  const trigger = page.getByRole('button', { name: 'Меню' });
  await trigger.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Закрити' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
  await trigger.click();
  await page.getByRole('navigation', { name: 'Види послуг' }).getByRole('link', { name: 'Кремація' }).click();
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(page.getByRole('heading', { name: 'Кремація', exact: true })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto('/');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

test('реставрація, пошук, фільтри та демонстраційна форма', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  await page.goto(routes.restoration);
  const slider = page.getByRole('slider');
  await slider.focus();
  await page.keyboard.press('ArrowRight');
  await expect(slider).toHaveValue('51');
  await page.getByRole('radio', { name: 'Сімейний портрет' }).check();
  await expect(slider).toHaveValue('50');
  await page.getByRole('switch', { name: 'Колоризація' }).check();
  await expect(page.getByAltText('Сімейний портрет після реставрації')).toHaveAttribute('src', /006_3.webp/);

  await page.goto(routes.memorial);
  await page.getByRole('searchbox').fill('СЕНЬКО Валерій');
  await expect(page.getByRole('heading', { name: 'Сенько Валерій Сергійович' })).toBeVisible();
  await page.getByRole('radio', { name: /^Зниклий безвісти/ }).check();
  await expect(page.getByRole('status')).toHaveText('За цим запитом записів немає.');

  await page.goto(routes.flags);
  await page.getByRole('radio', { name: 'Блокаут' }).check();
  await expect(page.getByRole('radio', { name: 'Односторонній' })).toBeDisabled();
  await page.getByRole('radio', { name: '5 шт.' }).check();
  await expect(page.getByRole('row')).toHaveCount(5);
  await expect(page.locator('output')).toContainText(/12\s980 грн/);
  await expect(page.getByRole('cell', { name: /12\s980 грн/ })).toBeVisible();
  await page.setViewportSize({ width: 320, height: 740 });
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);

  await page.goto(routes.contact);
  await page.getByLabel('Ваше ім’я').fill('Олена');
  await page.getByLabel('Телефон', { exact: true }).fill('abc');
  await page.getByRole('button', { name: 'Перевірити дані' }).click();
  await expect(page.getByRole('status')).toHaveCount(0);
  await page.getByLabel('Телефон', { exact: true }).fill('+380671234567');
  await page.getByRole('button', { name: 'Перевірити дані' }).click();
  await expect(page.getByRole('status')).toContainText('Звернення не надіслано');
  expect(errors).toEqual([]);
});
