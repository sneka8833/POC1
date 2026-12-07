import { test, expect } from '@playwright/test';

test('Verify simulated SSO login and logout flow', async ({ page }) => {
  await page.goto('http://localhost:3000/login');
  await page.waitForTimeout(2000);

  await expect(
    page.getByRole('heading', { name: 'QA Automation Demo Application' })
  ).toBeVisible();

  await page.getByRole('link', { name: 'Login with SSO' }).click();
  await page.waitForTimeout(2000);

  await expect(page).toHaveURL(/identity-provider/);

  await page.getByLabel('Company Email:').fill('sneka@company.com');
  await page.waitForTimeout(2000);

  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.waitForTimeout(2000);

  await expect(
    page.getByRole('heading', { name: 'SSO Login Successful' })
  ).toBeVisible();

  await expect(page.locator('#user-email')).toHaveText(
    'Logged in as: sneka@company.com'
  );

  await page.waitForTimeout(2000);

  await page.getByRole('link', { name: 'Logout' }).click();
  await page.waitForTimeout(2000);

  await expect(page).toHaveURL(/login/);

  await page.goto('http://localhost:3000/dashboard');
  await page.waitForTimeout(2000);

  await expect(page).toHaveURL(/login/);
});