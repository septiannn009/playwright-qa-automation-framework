import { test, expect } from '@playwright/test';

/**
 * Advanced UI-API Mocking Example
 * Menunjukkan bagaimana API mocking mempengaruhi UI secara real-time.
 */
test.describe('UI-API Integration Mocking', () => {

  test('UI harus terupdate saat API di-mock dengan sukses', async ({ page }) => {
    // 2. Intercept API request menggunakan URL absolut yang robust
    await page.route('**/api/login', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          success: true,
          message: "Login Success",
          user: "Admin"
        })
      });
    });

    // 1. Membangun UI sementara untuk simulasi
    await page.setContent(`
      <input id="username" placeholder="Username" />
      <input id="password" type="password" placeholder="Password" />
      <button id="login">Login</button>
      <div id="result"></div>
      <div id="user"></div>

      <script>
        document.getElementById('login').addEventListener('click', async () => {
          // Menggunakan URL absolut agar mudah di-intercept oleh Playwright
          const resp = await fetch('https://mock-api.local/api/login', { method: 'POST' });
          const data = await resp.json();
          document.getElementById('result').innerText = data.message;
          document.getElementById('user').innerText = data.user;
        });
      </script>
    `);

    // 3. Trigger aksi UI
    await page.click('#login');

    // 4. Verifikasi perubahan UI
    const resultArea = page.locator('#result');
    const userArea = page.locator('#user');

    await expect(resultArea).toHaveText('Login Success');
    await expect(userArea).toHaveText('Admin');
  });
});
