import { type Locator, type Page } from '@playwright/test';

export interface CheckoutOverviewLine {
  readonly productName: string;
  readonly quantity: number;
  readonly displayedPrice: string;
}

export class CheckoutOverviewPage {
  readonly overviewItems: Locator;

  private readonly itemTotal: Locator;
  private readonly tax: Locator;
  private readonly total: Locator;
  private readonly finishButton: Locator;

  constructor(page: Page) {
    // Locate each product displayed in Checkout Overview.
    this.overviewItems = page.locator('.cart_list .cart_item');

    this.itemTotal = page.getByText(/^Item total:/);
    this.tax = page.getByText(/^Tax:/);
    this.total = page.getByText(/^Total:/);

    this.finishButton = page.getByRole('button', {
      name: 'Finish',
      exact: true,
    });
  }

  async getOverviewLines(): Promise<CheckoutOverviewLine[]> {
    // Wait for at least one overview product to appear.
    await this.overviewItems.first().waitFor({
      state: 'visible',
    });

    const itemCount = await this.overviewItems.count();
    const overviewLines: CheckoutOverviewLine[] = [];

    for (let index = 0; index < itemCount; index++) {
      const overviewItem = this.overviewItems.nth(index);

      overviewLines.push({
        productName: await this.getProductName(overviewItem),
        quantity: await this.getProductQuantity(overviewItem),
        displayedPrice: await this.getDisplayedPrice(overviewItem),
      });
    }

    return overviewLines;
  }

  async getProductName(overviewItem: Locator): Promise<string> {
    return (
      await overviewItem.locator('.inventory_item_name').innerText()
    ).trim();
  }

  async getDisplayedPrice(overviewItem: Locator): Promise<string> {
    return (
      await overviewItem.locator('.inventory_item_price').innerText()
    ).trim();
  }

  async getProductQuantity(overviewItem: Locator): Promise<number> {
    const quantityText = (
      await overviewItem.locator('.cart_quantity').innerText()
    ).trim();

    const quantity = Number(quantityText);

    if (
      quantityText.length === 0 ||
      !Number.isSafeInteger(quantity) ||
      quantity <= 0
    ) {
      throw new Error('Overview line does not contain a valid quantity.');
    }

    return quantity;
  }

  async getItemTotal(): Promise<string> {
    return (await this.itemTotal.innerText()).trim();
  }

  async getTax(): Promise<string> {
    return (await this.tax.innerText()).trim();
  }

  async getTotal(): Promise<string> {
    return (await this.total.innerText()).trim();
  }

  async finishOrder(): Promise<void> {
    await this.finishButton.click();
  }
}
