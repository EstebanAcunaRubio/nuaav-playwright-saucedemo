import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  // 1. Declaramos las propiedades (los elementos de la pantalla)
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  // 2. En el constructor conectamos cada elemento con su selector real en SauceDemo
  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.getByTestId('username');
    this.passwordInput = page.getByTestId('password');
    this.loginButton = page.getByTestId('login-button');
    this.errorMessage = page.getByTestId('error');
  }

  // 3. Métodos (acciones que el usuario realiza en esta pantalla)
  async goto() {
    // Usa la baseURL ('https://www.saucedemo.com') configurada en playwright.config.ts
    await this.page.goto('/');
  }

  async login(username: string, password: string = 'secret_sauce') {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async expectErrorMessage(expectedText: string) {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toContainText(expectedText);
  }
}