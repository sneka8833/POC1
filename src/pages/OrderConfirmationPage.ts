import { type Locator, type Page } from '@playwright/test';

export class OrderConfirmationPage {
  readonly confirmationMessage: Locator;
  readonly cartBadge: Locator;

  constructor(page: Page) {
    this.confirmationMessage = page.locator('[data-test="complete-header"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
  }

  async getConfirmationMessage(): Promise<string> {
    await this.confirmationMessage.waitFor({ state: 'visible' });
    return (await this.confirmationMessage.innerText()).trim();
  }

  async getCartBadgeCount(): Promise<number> {
    if ((await this.cartBadge.count()) === 0) {
      return 0;
    }

    const badgeText = (await this.cartBadge.innerText()).trim();
    const count = Number(badgeText);

    if (badgeText.length === 0 || !Number.isSafeInteger(count) || count < 0) {
      throw new Error('Cart badge does not contain a valid item count.');
    }

    return count;
  }
}
