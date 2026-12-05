import { dismissPresentation } from './helpers/presentation';
import { expect, test } from '@playwright/test';

for (const locale of ['pt', 'en', 'es'] as const) {
  test(`${locale}: eight answers lead to a suggestion before any contact data`, async ({ page }) => {
    await page.addInitScript(language => {
      localStorage.setItem('b2wide-language', language);
      localStorage.setItem('b2wide-cookie-consent-v1', JSON.stringify({ necessary: true, functional: false, analytics: false, marketing: false, updatedAt: new Date().toISOString() }));
      sessionStorage.setItem('b2wide-boot-seen', '1');
    }, locale);
    await page.goto('/#contact');
    if (await page.locator('dialog[data-presentation][open]').count()) await dismissPresentation(page);
    const quiz = page.locator('#contact');
    await expect(quiz).toHaveCount(1);
    await expect(quiz.locator('[aria-controls="quiz-panel"]')).toHaveAttribute('aria-expanded', 'true');
    for (let step = 0; step < 8; step += 1) await quiz.getByRole('group').getByRole('button').first().click();
    await expect(quiz.getByRole('group')).toHaveCount(0);
    await expect(quiz.locator('form')).toHaveCount(0);
    await expect(page.locator('#cta-final a[href^="https://wa.me/"]')).toHaveCount(1);
  });
}

test('a saved lead is sent on to WhatsApp with the answers', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('b2wide-cookie-consent-v1', JSON.stringify({ necessary: true, functional: false, analytics: false, marketing: false, updatedAt: new Date().toISOString() }));
    sessionStorage.setItem('b2wide-boot-seen', '1');
  });
  let saved: { answers: unknown[] } | undefined;
  await page.route('**/api/contact', route => { saved = route.request().postDataJSON(); return route.fulfill({ json: { ok: true } }); });
  await page.route('**/api/security/config', route => route.fulfill({ json: { required: false, configured: false, siteKey: '' } }));
  await page.route('https://wa.me/**', route => route.fulfill({ contentType: 'text/html', body: 'whatsapp' }));
  await page.goto('/#contact');
  if (await page.locator('dialog[data-presentation][open]').count()) await dismissPresentation(page);
  const quiz = page.locator('#contact');
  for (let step = 0; step < 8; step += 1) await quiz.getByRole('group').getByRole('button').first().click();
  await quiz.getByRole('button', { name: 'Conversar com a equipe' }).click();
  await quiz.getByLabel('Nome').fill('Teste Quiz');
  await quiz.getByLabel('E-mail').fill('teste@example.com');
  await quiz.getByLabel('Telefone').fill('64 99999-9999');
  await quiz.getByRole('button', { name: 'Enviar e abrir o WhatsApp' }).click();
  await page.waitForURL(/wa\.me\/5564992091421/);
  expect(saved?.answers).toHaveLength(8);
  const text = new URL(page.url()).searchParams.get('text');
  expect(text).toContain('Teste Quiz');
  expect(text).toContain('8. ');
});
