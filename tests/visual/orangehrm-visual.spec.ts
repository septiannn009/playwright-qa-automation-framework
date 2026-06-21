import { test, expect } from '@playwright/test';

/**
 * Visual Regression Testing - OrangeHRM Login
 * Standar industri untuk Component-Level Visual Testing.
 */
test.describe('Visual Regression - Login Component', () => {

  test('Formulir login harus sesuai dengan baseline visual', async ({ page }) => {
    // Navigasi ke halaman
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    // 1. Locator spesifik untuk komponen login
    const loginCard = page.locator('.orangehrm-login-slot');

    // 2. Pastikan komponen siap (stabil dan visible)
    await expect(loginCard).toBeVisible();

    // 3. Visual Assertion
    await expect(loginCard).toHaveScreenshot('login-component.png', {
      animations: 'disabled',
      scale: 'css',
      maxDiffPixelRatio: 0.02, // 2% toleransi pixel untuk render font
    });
  });
});
