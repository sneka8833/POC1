import { type Locator, type Page } from '@playwright/test';

type SortOption =
  | 'Name (A to Z)'
  | 'Name (Z to A)'
  | 'Price (low to high)'
  | 'Price (high to low)';

export class InventoryPage {
  readonly productCards: Locator;

  private readonly page: Page;
  private readonly sortControl: Locator;

  constructor(page: Page) {
    this.page = page;

    // Locate product cards using SauceDemo's CSS class.
    this.productCards = page.locator('.inventory_list .inventory_item');

    this.sortControl = page.getByRole('combobox', {
      name: 'Sort products',
    });
  }

  getProductByName(productName: string): Locator {
    return this.productCards.filter({
      has: this.page.getByText(productName, { exact: true }),
    });
  }

  async getProductName(product: Locator): Promise<string> {
    return (
      await product.locator('.inventory_item_name').innerText()
    ).trim();
  }

  async getProductPrice(product: Locator): Promise<string> {
    return (
      await product.locator('.inventory_item_price').innerText()
    ).trim();
  }

  async sortByNameAscending(): Promise<void> {
    await this.selectSortOption('Name (A to Z)');
  }

  async sortByNameDescending(): Promise<void> {
    await this.selectSortOption('Name (Z to A)');
  }

  async sortByPriceAscending(): Promise<void> {
    await this.selectSortOption('Price (low to high)');
  }

  async sortByPriceDescending(): Promise<void> {
    await this.selectSortOption('Price (high to low)');
  }

  async addProductToCart(productName: string): Promise<void> {
    await this.getProductByName(productName)
      .getByRole('button', {
        name: 'Add to cart',
        exact: true,
      })
      .click();
  }

  private async selectSortOption(option: SortOption): Promise<void> {
    await this.sortControl.selectOption({ label: option });
  }
}
