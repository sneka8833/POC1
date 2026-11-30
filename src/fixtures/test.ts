import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { InventoryPage } from '../pages/InventoryPage.js';
import { CartPage } from '../pages/CartPage.js';
import { CheckoutInformationPage } from '../pages/CheckoutInformationPage.js';
import { CheckoutOverviewPage } from '../pages/CheckoutOverviewPage.js';
import { OrderConfirmationPage } from '../pages/OrderConfirmationPage.js';
import {
  getSauceDemoCredentials,
  type SauceDemoCredentials,
} from '../support/environment.js';
import {
  getStandardUserAccount,
  lockedOutUserAccount,
  type AvailableAccountProfile,
  type UnavailableAccountProfile,
} from '../../tests/data/accounts.js';
import {
  checkoutData,
  type CheckoutData,
} from '../../tests/data/checkout-data.js';

export interface TestFixtures {
  readonly loginPage: LoginPage;
  readonly inventoryPage: InventoryPage;
  readonly cartPage: CartPage;
  readonly checkoutInformationPage: CheckoutInformationPage;
  readonly checkoutOverviewPage: CheckoutOverviewPage;
  readonly orderConfirmationPage: OrderConfirmationPage;
  readonly credentials: SauceDemoCredentials;
  readonly standardAccount: AvailableAccountProfile;
  readonly lockedOutAccount: UnavailableAccountProfile;
  readonly checkoutData: CheckoutData;
}

export const test = base.extend<TestFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutInformationPage: async ({ page }, use) => {
    await use(new CheckoutInformationPage(page));
  },
  checkoutOverviewPage: async ({ page }, use) => {
    await use(new CheckoutOverviewPage(page));
  },
  orderConfirmationPage: async ({ page }, use) => {
    await use(new OrderConfirmationPage(page));
  },
  credentials: async ({}, use) => {
    await use(getSauceDemoCredentials());
  },
  standardAccount: async ({}, use) => {
    await use(getStandardUserAccount());
  },
  lockedOutAccount: async ({}, use) => {
    await use({
      ...lockedOutUserAccount,
      missingData: [...lockedOutUserAccount.missingData],
    });
  },
  checkoutData: async ({}, use) => {
    await use({ ...checkoutData });
  },
});

export { expect };
