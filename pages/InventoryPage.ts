import { Page, Locator, expect } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly pageTitle: Locator;
  readonly sortDropdown: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;
  readonly burgerMenuButton: Locator;
  readonly logoutLink: Locator;
  readonly productImages: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageTitle = page.getByTestId('title');
    this.sortDropdown = page.getByTestId('product-sort-container');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.burgerMenuButton = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.getByTestId('logout-sidebar-link');
    this.productImages = page.locator('.inventory_item_img img');
  }

  async goto() {
    await this.page.goto('/inventory.html');
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL(/.*inventory\.html/);
    await expect(this.pageTitle).toHaveText('Products');
  }

  // Agrega cualquier producto dinámico convirtiendo su nombre al formato de data-test de SauceDemo
  async addProductToCart(productName: string) {
    const formattedName = productName.toLowerCase().replace(/\s+/g, '-');
    await this.page.getByTestId(`add-to-cart-${formattedName}`).click();
  }

  // Elimina un producto desde el catálogo
  async removeProductFromCart(productName: string) {
    const formattedName = productName.toLowerCase().replace(/\s+/g, '-');
    await this.page.getByTestId(`remove-${formattedName}`).click();
  }

  // Ordena productos ('az', 'za', 'lohi', 'hilo')
  async sortBy(option: 'az' | 'za' | 'lohi' | 'hilo') {
    await this.sortDropdown.selectOption(option);
  }

  async getAllPrices(): Promise<number[]> {
    const priceTexts = await this.page.getByTestId('inventory-item-price').allInnerTexts();
    return priceTexts.map((text) => parseFloat(text.replace('$', '')));
  }

  async goToCart() {
    await this.cartLink.click();
  }

  async logout() {
    await this.burgerMenuButton.click();
    await this.logoutLink.click();
  }
}