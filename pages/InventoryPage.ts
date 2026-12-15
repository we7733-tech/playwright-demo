import { type Locator, type Page } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly cartBadge: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
  }

  async addProduct(product: 'sauce-labs-bike-light' | 'sauce-labs-bolt-t-shirt') {
    await this.page.locator(`[data-test="add-to-cart-${product}"]`).click();
  }
}
