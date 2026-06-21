import { Page, Locator } from '@playwright/test';
import { BasePage } from './base.page';

/**
 * LoginPage for https://opensource-demo.orangehrmlive.com
 * Locators are based on Name/Placeholder which are stable for this app.
 */
export class LoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly validationError: Locator;
  readonly authError: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.getByPlaceholder('Username');
    this.passwordInput = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.validationError = page.locator('.oxd-input-field-error-message');
    this.authError = page.locator('.oxd-alert-content-text');
  }

  async navigate() {
    await super.navigate('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
