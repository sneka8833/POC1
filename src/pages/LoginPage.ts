import { type Locator, type Page } from '@playwright/test';
import type { SauceDemoCredentials } from '../support/environment.js';

export class LoginPage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  private readonly loginError: Locator;

  constructor(page: Page) {
    const loginForm = page.getByRole('form', { name: 'Login' });

    this.usernameInput = loginForm.getByRole('textbox', { name: 'Username' });
    this.passwordInput = loginForm.getByRole('textbox', { name: 'Password' });
    this.loginButton = loginForm.getByRole('button', { name: 'Login' });
    this.loginError = loginForm.getByRole('alert');
  }

  async signIn(credentials: SauceDemoCredentials): Promise<void> {
    await this.usernameInput.fill(credentials.username);
    await this.passwordInput.fill(credentials.password);
    await this.loginButton.click();
  }

  async getLoginErrorMessage(): Promise<string> {
    await this.loginError.waitFor({ state: 'visible' });
    return (await this.loginError.innerText()).trim();
  }
}
