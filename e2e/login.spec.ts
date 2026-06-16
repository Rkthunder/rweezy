import { test, expect } from '@playwright/test';

test('login page should show rweezy title', async ({ page }) => {
  await page.goto('http://localhost:5173/login');
  await expect(page.locator('h1')).toHaveText('Rweezy');
});

test('login page should have google sign in button', async ({ page }) => {
  await page.goto('http://localhost:5173/login');
  await expect(page.getByRole('button', { name: /sign in with google/i })).toBeVisible();
});
