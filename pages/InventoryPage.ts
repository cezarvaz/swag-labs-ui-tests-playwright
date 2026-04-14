import { expect, type Locator, type Page } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly pageTitle: Locator;
  readonly inventoryItems: Locator;
  readonly productNames: Locator;
  readonly productPrices: Locator;
  readonly backpackLink: Locator;
  readonly backpackAddButton: Locator;
  readonly backpackRemoveButton: Locator;
  readonly cartLink: Locator;
  readonly cartBadge: Locator;
  readonly sortDropdown: Locator;
  readonly menuButton: Locator;
  readonly logoutLink: Locator;
  readonly backToProductsButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageTitle = page.getByTestId('title');
    this.inventoryItems = page.getByTestId('inventory-item');
    this.productNames = page.getByTestId('inventory-item-name');
    this.productPrices = page.getByTestId('inventory-item-price');
    this.backpackLink = page.getByTestId('item-4-title-link');
    this.backpackAddButton = page.getByTestId('add-to-cart-sauce-labs-backpack');
    this.backpackRemoveButton = page.getByTestId('remove-sauce-labs-backpack');
    this.cartLink = page.locator('.shopping_cart_link');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.sortDropdown = page.getByTestId('product-sort-container');
    this.menuButton = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.getByTestId('logout-sidebar-link');
    this.backToProductsButton = page.getByTestId('back-to-products');
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/inventory\.html$/);
    await expect(this.pageTitle).toHaveText('Products');
    await expect(this.inventoryItems.first()).toBeVisible();
    await expect(this.cartLink).toBeVisible();
  }

  async sortBy(value: 'az' | 'za' | 'lohi' | 'hilo'): Promise<void> {
    await this.sortDropdown.selectOption(value);
  }

  async addBackpackToCart(): Promise<void> {
    await this.backpackAddButton.click();
  }

  async removeBackpackFromCart(): Promise<void> {
    await this.backpackRemoveButton.click();
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
    await expect(this.page).toHaveURL(/\/cart\.html$/);
  }

  async reload(): Promise<void> {
    await this.page.reload();
  }

  async openBackpackDetails(): Promise<void> {
    await this.backpackLink.click();
  }

  async goBackToProducts(): Promise<void> {
    await this.backToProductsButton.click();
    await expect(this.page).toHaveURL(/\/inventory\.html$/);
  }

  async logout(): Promise<void> {
    await this.menuButton.click();
    await this.logoutLink.click();
  }

  async getVisiblePrices(): Promise<number[]> {
    const rawPrices = await this.productPrices.allInnerTexts();
    return rawPrices.map((price) => Number.parseFloat(price.replace('$', '')));
  }

  async getVisibleNames(): Promise<string[]> {
    const names = await this.productNames.allInnerTexts();
    return names.map((name) => name.trim());
  }
}
