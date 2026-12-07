import { test as setup } from '../fixtures/baseTest';
import { STORAGE_STATE } from '../playwright.config';

setup('authenticate as standard_user', async ({ loginPage, inventoryPage, page }) => {
  // 1. Vamos a la página de login e iniciamos sesión con el usuario estándar
  await loginPage.goto();
  await loginPage.login('standard_user');

  // 2. Confirmamos que el login fue exitoso antes de guardar la sesión
  await inventoryPage.expectLoaded();

  // 3. Guardamos las cookies y el estado del navegador en .auth/user.json
  await page.context().storageState({ path: STORAGE_STATE });
});


