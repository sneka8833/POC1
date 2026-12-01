import { expect, type Locator, type Page } from '@playwright/test';

export interface CartLine {
  readonly productName: string;
  readonly quantity: number;
  readonly displayedPrice: string;
}

export class CartPage {
  readonly cartBadge: Locator;
  readonly cartItems: Locator;

  private readonly cartList: Locator;
  private readonly checkoutButton: Locator;
  private readonly firstNameInput: Locator;

  constructor(page: Page) {
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');

    this.cartList = page.locator('[data-test="cart-list"]');

    this.cartItems = this.cartList.locator(
      '[data-test="inventory-item"]',
    );

    this.checkoutButton = page.getByRole('button', {
      name: 'Checkout',
      exact: true,
    });

    this.firstNameInput = page.getByRole('textbox', {
      name: 'First Name',
      exact: true,
    });
  }

  async getCartBadgeCount(): Promise<number> {
    if ((await this.cartBadge.count()) === 0) {
      return 0;
    }

    const badgeText = (await this.cartBadge.innerText()).trim();
    const count = Number(badgeText);

    if (
      badgeText.length === 0 ||
      !Number.isSafeInteger(count) ||
      count < 0
    ) {
      throw new Error('Cart badge does not contain a valid item count.');
    }

    return count;
  }

  async getCartLines(): Promise<CartLine[]> {
    await this.cartList.waitFor({ state: 'visible' });

    const cartItems = await this.cartItems.all();

    return Promise.all(
      cartItems.map(async (cartItem) => ({
        productName: await this.getProductName(cartItem),
        quantity: await this.getProductQuantity(cartItem),
        displayedPrice: await this.getDisplayedPrice(cartItem),
      })),
    );
  }

  async getProductName(cartItem: Locator): Promise<string> {
    return (
      await cartItem
        .locator('[data-test="inventory-item-name"]')
        .innerText()
    ).trim();
  }

  async getProductQuantity(cartItem: Locator): Promise<number> {
    const quantityText = (
      await cartItem.locator('[data-test="item-quantity"]').innerText()
    ).trim();

    const quantity = Number(quantityText);

    if (
      quantityText.length === 0 ||
      !Number.isSafeInteger(quantity) ||
      quantity < 0
    ) {
      throw new Error('Cart line does not contain a valid quantity.');
    }

    return quantity;
  }

  async getDisplayedPrice(cartItem: Locator): Promise<string> {
    return (
      await cartItem
        .locator('[data-test="inventory-item-price"]')
        .innerText()
    ).trim();
  }

  async goToCheckout(): Promise<void> {
    await this.checkoutButton.click();

    // Wait until the checkout information page is ready.
    await expect(this.firstNameInput).toBeVisible();
  }
}
