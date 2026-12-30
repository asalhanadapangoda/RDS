import { expect, test } from '@playwright/test';

test.describe('RDS Group Public Website & Integrated Admin E2E', () => {
  test('homepage displays all flagship sections and navigates to project explorer', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('ENGINEERING STRENGTH');
    await page.getByRole('link', { name: /Explore Projects/i }).first().click();
    await expect(page).toHaveURL(/\/projects/);
    await expect(page.getByText(/RG Brothers Warehouse Complex/i)).toBeVisible();
  });

  test('avelora studio switches to dedicated warm interior identity', async ({ page }) => {
    await page.goto('/businesses/avelora');
    await expect(page.locator('[data-brand="avelora"]')).toBeVisible();
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Transforming Spaces');
  });

  test('unauthenticated visitor to /admin/dashboard is redirected to /admin/login', async ({ page }) => {
    await page.goto('/admin/dashboard');
    await expect(page).toHaveURL(/\/admin\/login/);
    await expect(page.getByText(/Admin CMS Sign In/i)).toBeVisible();
  });
});
