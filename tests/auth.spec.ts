import { test, expect } from '../fixtures/baseTest';

test.describe('Authentication & Session Flows', () => {
  test.describe('Unauthenticated scenarios', () => {
    // Sobrescribimos el storageState global para arrancar sin sesión en estas pruebas
    test.use({ storageState: { cookies: [], origins: [] } });

    test('should show error message for locked_out_user', async ({ loginPage }) => {
      await loginPage.goto();
      await loginPage.login('locked_out_user');
      await loginPage.expectErrorMessage('Sorry, this user has been locked out.');
    });

    test('should show error message for invalid credentials', async ({ loginPage }) => {
      await loginPage.goto();
      await loginPage.login('standard_user', 'wrong_password');
      await loginPage.expectErrorMessage('Username and password do not match any user in this service');
    });
  });

  test('should allow an authenticated user to logout', async ({ inventoryPage, loginPage, page }) => {
    await inventoryPage.goto();
    await inventoryPage.logout();

    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(loginPage.loginButton).toBeVisible();
  });
});