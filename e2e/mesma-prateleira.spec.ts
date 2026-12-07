import { expect, test } from '@playwright/test';

test.describe('Mesma Prateleira — Fluxos principais E2E', () => {
  test('compara 500g vs 1kg e destaca o menor preço por quilo', async ({ page }) => {
    await page.goto('/');

    const card1 = page.getByRole('article', { name: 'Produto 1' });
    const card2 = page.getByRole('article', { name: 'Produto 2' });

    await card1.getByLabel('Nome opcional do item 1').fill('Café 500g');
    await card1.getByLabel('Preço (R$)').fill('15,00');
    await card1.getByLabel('Quantidade').fill('500');
    await card1.getByLabel('Unidade').selectOption('g');

    await card2.getByLabel('Nome opcional do item 2').fill('Café 1kg');
    await card2.getByLabel('Preço (R$)').fill('28,00');
    await card2.getByLabel('Quantidade').fill('1');
    await card2.getByLabel('Unidade').selectOption('kg');

    const heading = page.getByRole('heading', { name: /Café 1kg/ });
    await expect(heading).toBeVisible();
    await expect(heading).toContainText('28,00/kg');
    await expect(page.getByText(/6,7% mais barato que a segunda opção/)).toBeVisible();
  });

  test('alerta sobre unidades incompatíveis e permite alinhar com um clique', async ({ page }) => {
    await page.goto('/');

    const card1 = page.getByRole('article', { name: 'Produto 1' });
    const card2 = page.getByRole('article', { name: 'Produto 2' });

    await card1.getByLabel('Preço (R$)').fill('10,00');
    await card1.getByLabel('Quantidade').fill('500');
    await card1.getByLabel('Unidade').selectOption('g');

    await card2.getByLabel('Preço (R$)').fill('12,00');
    await card2.getByLabel('Quantidade').fill('500');
    await card2.getByLabel('Unidade').selectOption('ml');

    const alert = page.getByRole('alert');
    await expect(alert).toBeVisible();
    await expect(alert).toContainText('Unidades incompatíveis');

    await alert.getByRole('button', { name: /Alinhar todos/ }).click();
    await expect(alert).toBeHidden();
    await expect(page.getByRole('heading', { name: /Item #1/ })).toContainText('20,00/kg');
  });

  test('carrega exemplo, salva no histórico e reabre via navegação SPA', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('button', { name: 'Carregar exemplo' }).click();
    await page.getByRole('button', { name: /Azeite de Oliva/ }).click();

    await expect(page.getByRole('heading', { name: /Lata 1L/ })).toContainText('79,90/L');

    await page.getByLabel('Título opcional da comparação').fill('Azeite da Semana');
    await page.getByRole('button', { name: 'Salvar comparação' }).click();
    await expect(page.getByRole('button', { name: 'Salvo no histórico!' })).toBeVisible();

    await page.getByRole('link', { name: 'Histórico' }).click();
    await expect(page).toHaveURL(/\/historico$/);
    await expect(page.getByText('Azeite da Semana')).toBeVisible();

    await page.getByRole('button', { name: 'Reabrir' }).first().click();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByRole('heading', { name: /Lata 1L/ })).toBeVisible();
  });

  test('navega para a página Sobre e exibe reduflação e monetização mock', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('link', { name: 'Sobre' }).click();
    await expect(page).toHaveURL(/\/sobre$/);
    await expect(page.getByRole('heading', { name: /O que é reduflação/ })).toBeVisible();
    await expect(
      page.getByRole('heading', { name: 'Ofertas patrocinadas da semana' }),
    ).toBeVisible();
  });
});
