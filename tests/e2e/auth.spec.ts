import { test, expect } from '@playwright/test';

test.describe('Authentication Flows', () => {
  test('accessing protected route without auth redirects to sign-in', async ({ page }) => {
    await page.goto('/dashboard');
    await expect(page).toHaveURL(/\/sign-in/);
  });

  test('sign-in page renders correctly', async ({ page }) => {
    await page.goto('/sign-in');
    await expect(page.locator('h1')).toContainText(/entrar|sign.?in/i);
  });

  test('sign-up page renders correctly', async ({ page }) => {
    await page.goto('/sign-up');
    await expect(page.locator('h1')).toContainText(/criar|registrar|sign.?up|create/i);
  });

  test('public routes are accessible without auth', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL(/\/$/);
  });
});
