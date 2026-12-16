import { test, expect } from '@playwright/test';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { preview } from 'vite';

let server;
let baseURL;
test.beforeAll(async () => {
  server = await preview({
    configFile: 'vite.config.mjs',
    preview: { host: '127.0.0.1', port: 0 },
  });
  baseURL = 'http://127.0.0.1:' + server.httpServer.address().port;
});
test.afterAll(async () => {
  if (server) await new Promise(resolve => server.httpServer.close(resolve));
});

const maria = 'Мария Долганова';
const note = 'Мария, здравствуйте! Пишу статью о белках-шаперонах. Могу прислать тезисы для рецензии?';
const button = (page, name) => page.getByRole('button', { name, exact: true });

for (const width of [360, 390, 1280]) {
  test('Поиск и локальный диалог · ' + width, async ({ page }) => {
    const errors = [];
    page.on('pageerror', err => errors.push(err.message));
    page.on('request', req => {
      if (/^https?:/.test(req.url()) && new URL(req.url()).hostname !== '127.0.0.1') errors.push(req.url());
    });
    await page.setViewportSize({ width, height: 844 });
    await page.goto(baseURL);
    const heading = page.getByRole('heading', { name: 'Наука начинается с контакта' });
    await expect(heading).toBeVisible();
    await expect(heading.locator('.welcome-emoji')).toHaveText(['🔬', '🧬']);
    expect(await heading.evaluate(el => Math.round(el.clientHeight / parseFloat(getComputedStyle(el).lineHeight)))).toBe(2);
    await button(page, 'Открыть демо').click();
    const portrait = page.getByAltText(maria, { exact: true });
    const photo = await portrait.getAttribute('src');
    expect(photo).toMatch(/\.jpg$/);
    await button(page, 'Биология').click();
    await expect(page.getByText('Влад Белый', { exact: false })).toHaveCount(0);
    await button(page, 'Поиск исследователей').click();
    await page.getByPlaceholder('Поиск исследователей...').fill('Генетика');
    await page.getByText(maria, { exact: false }).first().click();
    await expect(page.getByText(/Готова рецензировать/)).toBeVisible();
    await expect(portrait).toHaveAttribute('src', photo);
    await expect(page.evaluate(() => document.documentElement.scrollWidth)).resolves.toBe(width);
    await button(page, 'В избранное').click();
    await button(page, 'Написать сообщение').click();
    await expect(page.locator('header img')).toHaveAttribute('src', photo);
    await expect(button(page, 'Отправить')).toBeDisabled();
    await page.getByLabel('Сообщение', { exact: true }).fill(note);
    await button(page, 'Отправить').click();
    await expect(page.getByText(note)).toBeVisible();
    await button(page, 'Назад').click();
    await button(page, 'Сообщения').click();
    await expect(page.locator('button').filter({ hasText: maria }).locator('img')).toHaveAttribute('src', photo);
    await page.getByText('Влад Белый').click();
    await expect(page.getByText(note)).toHaveCount(0);
    await button(page, 'Назад').click();
    await button(page, 'Профиль').click();
    await page.getByText('Избранное').click();
    await expect(portrait).toHaveAttribute('src', photo);
    await page.getByText(maria).click();
    await expect(page.getByText(note)).toBeVisible();
    expect(errors).toEqual([]);
  });
}

test('Автономный HTML открывается без сети, пустой поиск сбрасывается', async ({ context, page }) => {
  await context.setOffline(true);
  await page.goto(pathToFileURL(resolve('dist/Cinaps.html')).href);
  await button(page, 'Открыть демо').click();
  await button(page, 'Поиск исследователей').click();
  await page.getByPlaceholder('Поиск исследователей...').fill('zzzz-test');
  await page.getByText('Сбросить фильтры и поиск').click();
  await expect(page.getByText(maria, { exact: false })).toBeVisible();
  const photos = await page.locator('img:not([alt="Мой профиль"])').evaluateAll(async nodes => {
    await Promise.all(nodes.map(img => img.decode()));
    return {
      count: nodes.length,
      unique: new Set(nodes.map(img => img.src)).size,
      offline: nodes.every(img => img.src.startsWith('data:image/jpeg;base64,') &&
        img.naturalWidth >= 640 && img.naturalHeight >= 640),
    };
  });
  expect(photos).toEqual({ count: 30, unique: 30, offline: true });
});

test('Выход очищает профиль, избранное и локальную переписку', async ({ page }) => {
  await page.goto(baseURL);
  await button(page, 'Открыть демо').click();
  await page.getByText(maria, { exact: false }).first().click();
  await button(page, 'В избранное').click();
  await button(page, 'Написать сообщение').click();
  await page.getByLabel('Сообщение', { exact: true }).fill(note);
  await button(page, 'Отправить').click();
  await button(page, 'Назад').click();
  await button(page, 'Профиль').click();
  await button(page, 'Данные аккаунта').click();
  await page.getByLabel('Имя', { exact: true }).fill('Галина');
  await button(page, 'Сохранить изменения').click();
  await button(page, 'Сообщения').click();
  await expect(page.getByText(note)).toBeVisible();
  await button(page, 'Профиль').click();
  await expect(page.getByText('Галина, 25')).toBeVisible();
  await button(page, 'Выйти из аккаунта').click();
  await button(page, 'Открыть демо').click();
  await button(page, 'Сообщения').click();
  await expect(page.getByText(note)).toHaveCount(0);
  await button(page, 'Профиль').click();
  await expect(page.getByText('Исследователь, 25')).toBeVisible();
  await button(page, 'Избранное').click();
  await expect(page.getByText('Пока никого нет')).toBeVisible();
});

test('Демо-анкета открывает каталог и сохраняет выбранную специальность', async ({ context, page }) => {
  await context.setOffline(true);
  await page.goto(pathToFileURL(resolve('dist/Cinaps.html')).href);
  await button(page, 'Я здесь впервые').click();
  await button(page, 'Далее').click();
  await button(page, 'Далее').click();
  await button(page, 'Создать демо-профиль').click();
  await button(page, 'Продолжить').click();
  await page.getByPlaceholder('Имя', { exact: true }).fill('Анна');
  await button(page, 'Продолжить').click();
  await button(page, 'Биология').click();
  await button(page, 'Генетика').click();
  await button(page, 'Продолжить').click();
  await button(page, 'Открыть каталог').click();
  await expect(page.getByRole('heading', { name: 'Исследователи', exact: true })).toBeVisible();
  await button(page, 'Профиль').click();
  await expect(page.getByText('Анна, 25')).toBeVisible();
  await expect(page.getByText('Генетика', { exact: true })).toBeVisible();
});
