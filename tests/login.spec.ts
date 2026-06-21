import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import loginData from '../test-data/login.data.json';

test.describe('OrangeHRM Login Feature - Data Driven', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigate();
  });

  for (const data of loginData) {
    test(`TC-OHRM: ${data.description}`, async ({ page }) => {
      await loginPage.login(data.username, data.password);

      if (data.errorType) {
        if (data.errorType === 'validation') {
          await expect(loginPage.validationError).toBeVisible();
          await expect(loginPage.validationError).toContainText(data.expectedError);
        } else if (data.errorType === 'authentication') {
          await expect(loginPage.authError).toBeVisible();
          await expect(loginPage.authError).toContainText(data.expectedError);
        }
      } else {
        await expect(page).toHaveURL(/.*dashboard/);
      }
    });
  }
});
