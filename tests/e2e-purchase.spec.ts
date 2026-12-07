import { test, expect } from '../fixtures/baseTest';

test.describe('E-Commerce Core Flows (Authenticated)', () => {
  // Antes de cada test, navegamos directo al inventario aprovechando el storageState
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.goto();
    await inventoryPage.expectLoaded();
  });

  test('should complete a full end-to-end purchase flow', async ({
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    // 1. Agregar productos al carrito
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.addProductToCart('Sauce Labs Bike Light');
    await expect(inventoryPage.cartBadge).toHaveText('2');

    // 2. Ir al carrito y verificar que estén los productos
    await inventoryPage.goToCart();
    await cartPage.expectLoaded();
    await cartPage.expectItemInCart('Sauce Labs Backpack');
    await cartPage.expectItemInCart('Sauce Labs Bike Light');

    // 3. Completar los 3 pasos del checkout
    await cartPage.proceedToCheckout();
    await checkoutPage.fillCustomerInfo('Esteban', 'Acuna', '110111');
    await checkoutPage.finishOrder();

    // 4. Validar confirmación final
    await checkoutPage.expectOrderComplete();
  });

  test('should add and remove items updating cart badge dynamically', async ({
    inventoryPage,
    cartPage,
  }) => {
    await inventoryPage.addProductToCart('Sauce Labs Bolt T-Shirt');
    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.goToCart();
    await cartPage.removeItem('Sauce Labs Bolt T-Shirt');

    // El badge del carrito debe desaparecer cuando queda en 0 artículos
    await expect(inventoryPage.cartBadge).toBeHidden();
  });

  test('should sort products by price from low to high', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('lohi');

    const prices = await inventoryPage.getAllPrices();
    const sortedPrices = [...prices].sort((a, b) => a - b);

    expect(prices).toEqual(sortedPrices);
  });

  test('should validate required fields on checkout customer form', async ({
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    await inventoryPage.addProductToCart('Sauce Labs Onesie');
    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();

    // Intentar continuar dejando los campos vacíos
    await checkoutPage.fillCustomerInfo('', '', '');
    await checkoutPage.expectErrorMessage('Error: First Name is required');
  });
});