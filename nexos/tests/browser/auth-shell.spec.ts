import { test, expect, type Page } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.route('**/api/security/config', route => route.fulfill({ json: { required: false, configured: false, siteKey: '' } }));
  await page.addInitScript(() => localStorage.setItem('b2wide-cookie-consent-v1', JSON.stringify({ necessary: true, functional: false, analytics: false, marketing: false, updatedAt: new Date().toISOString() })));
});

const fixed = ['/portal/acesso', '/portal/acesso?mode=forgot', '/portal/acesso?mfa=required', '/portal/redefinir', '/portal/redefinir?token=x'];
const sizes = [{ width: 1366, height: 768 }, { width: 390, height: 844 }, { width: 360, height: 640 }];

async function expectFixedSheet(page: Page, size: { width: number; height: number }) {
  await expect(page.locator('canvas')).toHaveCount(0);
  expect(await page.evaluate(() => document.scrollingElement!.scrollHeight <= innerHeight)).toBe(true);
  const box = (await page.locator('[data-auth-sheet]').boundingBox())!;
  if (size.width >= 1024) {
    // Desktop: halves. Showcase card on the left; access sits loose (no card) on the right half.
    const showcase = (await page.getByRole('complementary', { name: 'Sobre a B2WIDE' }).boundingBox())!;
    await expect(page.getByRole('heading', { name: 'Mais clareza para gerir.' })).toBeVisible();
    expect(Math.round(box.x)).toBe(size.width / 2);
    expect(Math.round(box.x + box.width)).toBe(size.width);
    expect(Math.round(box.y + box.height)).toBe(size.height);
    expect(Math.round(showcase.x)).toBe(16);
    expect(Math.round(showcase.x + showcase.width)).toBe(size.width / 2);
    await expect(page.locator('[data-auth-sheet]')).toHaveCSS('border-top-width', '0px');
    await expect(page.locator('[data-auth-sheet]')).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
    return;
  }
  await expect(page.locator('[data-auth-backdrop] img')).toBeVisible();
  await expect(page.getByRole('complementary', { name: 'Sobre a B2WIDE' })).toBeHidden();
  expect(Math.round(box.y + box.height)).toBe(size.height);
  expect(await page.locator('[data-auth-backdrop] img').evaluate(el => getComputedStyle(el).filter)).toBe('none');
}

for (const path of fixed) for (const size of sizes) {
  test(`${path} @${size.width}x${size.height}: split screen on desktop, bottom sheet on phones, no page scroll`, async ({ page }) => {
    await page.setViewportSize(size);
    await page.goto(path);
    await expectFixedSheet(page, size);
  });
}

test('short viewport (keyboard open) scrolls inside the sheet, never the page', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 400 });
  await page.goto('/portal/acesso');
  const submit = page.getByRole('button', { name: 'Entrar', exact: true });
  await submit.scrollIntoViewIfNeeded();
  await expect(submit).toBeInViewport();
  expect(await page.evaluate(() => document.scrollingElement!.scrollTop)).toBe(0);
});

test('legal page scrolls with a fixed backdrop and the sheet reaching the page end', async ({ page }) => {
  await page.goto('/privacidade');
  expect(await page.evaluate(() => document.scrollingElement!.scrollHeight > innerHeight)).toBe(true);
  await page.evaluate(() => scrollTo(0, document.scrollingElement!.scrollHeight));
  const sheet = await page.locator('[data-auth-sheet]').boundingBox();
  expect(Math.round(sheet!.y + sheet!.height)).toBe(page.viewportSize()!.height);
  await expect(page.locator('[data-auth-backdrop]')).toHaveCSS('position', 'fixed');
  await expect(page.locator('canvas')).toHaveCount(0);
});

test('forced colors keep the sheet and fields bordered on phones', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ forcedColors: 'active' });
  await page.goto('/portal/acesso');
  await expect(page.locator('[data-auth-sheet]')).not.toHaveCSS('border-top-style', 'none');
  await expect(page.getByLabel('E-mail', { exact: true })).not.toHaveCSS('border-top-style', 'none');
});

const steps: [string, string, (page: Page) => Promise<void>][] = [
  ['login', 'Entrar', async () => {}],
  ['forgot', 'Enviar link de redefinição', async page => { await page.getByRole('button', { name: 'Esqueceu a senha?' }).click(); }],
  ['email code', 'Enviar código de verificação', async page => { await page.getByRole('button', { name: 'Entrar com código por e-mail' }).click(); }],
  ['login error', 'Entrar', async page => {
    await page.route('**/api/auth/sign-in/email', route => route.fulfill({ status: 401, json: { code: 'INVALID_EMAIL_OR_PASSWORD' } }));
    await page.getByLabel('E-mail', { exact: true }).fill('person@example.com');
    await page.getByLabel('Senha', { exact: true }).fill('wrong-password');
    await page.getByRole('button', { name: 'Entrar', exact: true }).click();
    await expect(page.locator('#login-feedback')).toBeVisible();
  }],
];
for (const [name, action, open] of steps) for (const size of [{ width: 360, height: 640 }, { width: 390, height: 400 }]) {
  test(`${name} step @${size.width}x${size.height}: the page never scrolls and "${action}" stays reachable`, async ({ page }) => {
    await page.setViewportSize(size);
    await page.goto('/portal/acesso');
    await open(page);
    const button = page.getByRole('button', { name: action, exact: true });
    await button.scrollIntoViewIfNeeded();
    await expect(button).toBeInViewport();
    expect(await page.evaluate(() => document.scrollingElement!.scrollTop)).toBe(0);
    expect(await page.evaluate(() => document.scrollingElement!.scrollHeight <= innerHeight)).toBe(true);
  });
}
