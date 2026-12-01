import { test, expect } from '../../src/fixtures/test.js';
import type { LoginPage } from '../../src/pages/LoginPage.js';
import type { InventoryPage } from '../../src/pages/InventoryPage.js';
import type { CartPage } from '../../src/pages/CartPage.js';
import type { CheckoutInformationPage } from '../../src/pages/CheckoutInformationPage.js';
import type { CheckoutOverviewPage } from '../../src/pages/CheckoutOverviewPage.js';
import type { Page } from '@playwright/test';

test('SD-LOGIN-002 - Incorrect password is rejected', async ({
  page,
  loginPage,
  inventoryPage,
  standardAccount,
}, testInfo) => {
  test.skip(
    testInfo.project.name !== 'chromium',
    'T022 rejected sign-in scenarios run on Chromium only.',
  );

  await page.goto('/');
  await loginPage.signIn({
    username: standardAccount.username,
    password: `${standardAccount.password}-mismatched`,
  });

  const loginError = await loginPage.getLoginErrorMessage();
  expect(loginError.length).toBeGreaterThan(0);
  await expect(loginPage.usernameInput).toBeVisible();
  await expect(inventoryPage.productCards).toHaveCount(0);
});

test('SD-LOGIN-003 - Locked-out account is rejected', async ({
  lockedOutAccount,
}, testInfo) => {
  test.skip(
    testInfo.project.name !== 'chromium',
    'T022 rejected sign-in scenarios run on Chromium only.',
  );

  test.skip(true, lockedOutAccount.reason);
});

interface CheckoutSetupFixtures {
  readonly page: Page;
  readonly loginPage: LoginPage;
  readonly inventoryPage: InventoryPage;
  readonly cartPage: CartPage;
  readonly standardAccount: {
    readonly username: string;
    readonly password: string;
  };
}

async function reachCheckoutInformation({
  page,
  loginPage,
  inventoryPage,
  cartPage,
  standardAccount,
}: CheckoutSetupFixtures): Promise<void> {
  await page.goto('/');
  await loginPage.signIn({
    username: standardAccount.username,
    password: standardAccount.password,
  });

  await expect(inventoryPage.productCards.first()).toBeVisible();

  const products = await inventoryPage.productCards.all();
  expect(products.length).toBeGreaterThan(0);

  const productName = await inventoryPage.getProductName(products[0]);
  await inventoryPage.addProductToCart(productName);
  await cartPage.cartBadge.click();
  await cartPage.goToCheckout();
}

async function verifyIncompleteCheckout(
  checkoutInformationPage: CheckoutInformationPage,
  checkoutOverviewPage: CheckoutOverviewPage,
  expectedField: RegExp,
): Promise<void> {
  await checkoutInformationPage.continue();

  const error = await checkoutInformationPage.getValidationErrorMessage();
  expect(error).toMatch(expectedField);
  await expect(checkoutInformationPage.continueButton).toBeVisible();
  await expect(checkoutOverviewPage.overviewItems).toHaveCount(0);
}

test('SD-CHK-001 - First name missing', async (
  {
    page,
    loginPage,
    inventoryPage,
    cartPage,
    checkoutInformationPage,
    checkoutOverviewPage,
    standardAccount,
    checkoutData,
  },
  testInfo,
) => {
  test.skip(
    testInfo.project.name !== 'chromium',
    'T023 checkout validation scenarios run on Chromium only.',
  );

  await reachCheckoutInformation({
    page,
    loginPage,
    inventoryPage,
    cartPage,
    standardAccount,
  });

  await checkoutInformationPage.enterCheckoutInformation({
    firstName: '',
    lastName: checkoutData.lastName,
    postalCode: checkoutData.postalCode,
  });
  await verifyIncompleteCheckout(
    checkoutInformationPage,
    checkoutOverviewPage,
    /First Name/i,
  );
});

test('SD-CHK-002 - Last name missing', async (
  {
    page,
    loginPage,
    inventoryPage,
    cartPage,
    checkoutInformationPage,
    checkoutOverviewPage,
    standardAccount,
    checkoutData,
  },
  testInfo,
) => {
  test.skip(
    testInfo.project.name !== 'chromium',
    'T023 checkout validation scenarios run on Chromium only.',
  );

  await reachCheckoutInformation({
    page,
    loginPage,
    inventoryPage,
    cartPage,
    standardAccount,
  });

  await checkoutInformationPage.enterCheckoutInformation({
    firstName: checkoutData.firstName,
    lastName: '',
    postalCode: checkoutData.postalCode,
  });
  await verifyIncompleteCheckout(
    checkoutInformationPage,
    checkoutOverviewPage,
    /Last Name/i,
  );
});

test('SD-CHK-003 - Postal code missing', async (
  {
    page,
    loginPage,
    inventoryPage,
    cartPage,
    checkoutInformationPage,
    checkoutOverviewPage,
    standardAccount,
    checkoutData,
  },
  testInfo,
) => {
  test.skip(
    testInfo.project.name !== 'chromium',
    'T023 checkout validation scenarios run on Chromium only.',
  );

  await reachCheckoutInformation({
    page,
    loginPage,
    inventoryPage,
    cartPage,
    standardAccount,
  });

  await checkoutInformationPage.enterCheckoutInformation({
    firstName: checkoutData.firstName,
    lastName: checkoutData.lastName,
    postalCode: '',
  });
  await verifyIncompleteCheckout(
    checkoutInformationPage,
    checkoutOverviewPage,
    /Postal Code/i,
  );
});

test('SD-CHK-004 - All checkout fields empty', async (
  {
    page,
    loginPage,
    inventoryPage,
    cartPage,
    checkoutInformationPage,
    checkoutOverviewPage,
    standardAccount,
  },
  testInfo,
) => {
  test.skip(
    testInfo.project.name !== 'chromium',
    'T023 checkout validation scenarios run on Chromium only.',
  );

  await reachCheckoutInformation({
    page,
    loginPage,
    inventoryPage,
    cartPage,
    standardAccount,
  });

  await verifyIncompleteCheckout(
    checkoutInformationPage,
    checkoutOverviewPage,
    /First Name/i,
  );
});

test('SD-CHK-007 - Progressive checkout validation', async (
  {
    page,
    loginPage,
    inventoryPage,
    cartPage,
    checkoutInformationPage,
    checkoutOverviewPage,
    standardAccount,
    checkoutData,
  },
  testInfo,
) => {
  test.skip(
    testInfo.project.name !== 'chromium',
    'T023 checkout validation scenarios run on Chromium only.',
  );

  await reachCheckoutInformation({
    page,
    loginPage,
    inventoryPage,
    cartPage,
    standardAccount,
  });

  await verifyIncompleteCheckout(
    checkoutInformationPage,
    checkoutOverviewPage,
    /First Name/i,
  );

  await checkoutInformationPage.firstNameInput.fill(checkoutData.firstName);
  await verifyIncompleteCheckout(
    checkoutInformationPage,
    checkoutOverviewPage,
    /Last Name/i,
  );

  await checkoutInformationPage.lastNameInput.fill(checkoutData.lastName);
  await verifyIncompleteCheckout(
    checkoutInformationPage,
    checkoutOverviewPage,
    /Postal Code/i,
  );

  await checkoutInformationPage.postalCodeInput.fill(checkoutData.postalCode);
  await checkoutInformationPage.continue();
  await expect(checkoutOverviewPage.overviewItems.first()).toBeVisible();
});
