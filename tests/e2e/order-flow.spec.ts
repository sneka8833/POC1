import { test, expect } from '../../src/fixtures/test.js';

// Keeps important screens visible for 2 seconds during the demo.
const demoPause = async (page: import('@playwright/test').Page) => {
  await page.waitForTimeout(2000);
};

test('SD-LOGIN-001 — Verify valid credentials reach the product listing', async ({
  page,
  loginPage,
  inventoryPage,
  standardAccount,
}) => {
  await page.goto('/');

  await expect(loginPage.usernameInput).toBeAttached();
  await expect(loginPage.passwordInput).toBeAttached();
  await expect(loginPage.loginButton).toBeAttached();

  await loginPage.signIn({
    username: standardAccount.username,
    password: standardAccount.password,
  });

  await expect(inventoryPage.productCards.first()).toBeVisible();
});

test('SD-CART-002 — Verify cart details for multiple selected products', async ({
  page,
  loginPage,
  inventoryPage,
  cartPage,
  standardAccount,
}) => {
  await page.goto('/');

  await loginPage.signIn({
    username: standardAccount.username,
    password: standardAccount.password,
  });

  await inventoryPage.sortByPriceAscending();

  await expect(inventoryPage.productCards.first()).toBeVisible();

  const sortedProducts = await inventoryPage.productCards.all();
  expect(sortedProducts.length).toBeGreaterThanOrEqual(2);

  const selectedProducts = await Promise.all(
    sortedProducts.slice(0, 2).map(async (product) => ({
      productName: await inventoryPage.getProductName(product),
      displayedPrice: await inventoryPage.getProductPrice(product),
    })),
  );

  expect(
    new Set(selectedProducts.map(({ productName }) => productName)).size,
  ).toBe(2);

  for (const { productName } of selectedProducts) {
    await inventoryPage.addProductToCart(productName);
  }

  await cartPage.cartBadge.click();

  await expect(cartPage.cartBadge).toHaveText('2');
  expect(await cartPage.getCartBadgeCount()).toBe(2);

  const cartLines = await cartPage.getCartLines();
  expect(cartLines).toHaveLength(2);

  for (const selectedProduct of selectedProducts) {
    const cartLine = cartLines.find(
      ({ productName }) => productName === selectedProduct.productName,
    );

    expect(cartLine).toBeDefined();
    expect(cartLine?.quantity).toBe(1);
    expect(cartLine?.displayedPrice).toBe(selectedProduct.displayedPrice);
  }
});

test('SD-CROSS-001 — Complete the successful purchase journey', async ({
  page,
  loginPage,
  inventoryPage,
  cartPage,
  checkoutInformationPage,
  checkoutOverviewPage,
  orderConfirmationPage,
  standardAccount,
  checkoutData,
}) => {
  // Allow more time for the slower demo execution.
  test.setTimeout(90000);

  // Stage 1: Login page
  await page.goto('/');
  await demoPause(page);

  await loginPage.signIn({
    username: standardAccount.username,
    password: standardAccount.password,
  });

  // Stage 2: Product listing
  await expect(inventoryPage.productCards.first()).toBeVisible();
  await demoPause(page);

  await inventoryPage.sortByPriceAscending();

  const sortedProducts = await inventoryPage.productCards.all();
  expect(sortedProducts.length).toBeGreaterThanOrEqual(2);

  const selectedProducts = await Promise.all(
    sortedProducts.slice(0, 2).map(async (product) => ({
      productName: await inventoryPage.getProductName(product),
      displayedPrice: await inventoryPage.getProductPrice(product),
    })),
  );

  expect(
    new Set(selectedProducts.map(({ productName }) => productName)).size,
  ).toBe(2);

  for (const { productName } of selectedProducts) {
    await inventoryPage.addProductToCart(productName);
  }

  // Stage 3: Shopping cart
  await cartPage.cartBadge.click();
  await demoPause(page);

  expect(await cartPage.getCartBadgeCount()).toBe(2);

  const cartLines = await cartPage.getCartLines();
  expect(cartLines).toHaveLength(2);

  for (const selectedProduct of selectedProducts) {
    const cartLine = cartLines.find(
      ({ productName }) => productName === selectedProduct.productName,
    );

    expect(cartLine).toBeDefined();
    expect(cartLine?.quantity).toBe(1);
    expect(cartLine?.displayedPrice).toBe(selectedProduct.displayedPrice);
  }

  // Stage 4: Checkout information
  await cartPage.goToCheckout();
  await demoPause(page);

  await checkoutInformationPage.enterCheckoutInformation(checkoutData);
  await checkoutInformationPage.continue();

  // Stage 5: Order overview
  await demoPause(page);

  const overviewLines = await checkoutOverviewPage.getOverviewLines();
  expect(overviewLines).toHaveLength(2);

  for (const selectedProduct of selectedProducts) {
    const cartLine = cartLines.find(
      ({ productName }) => productName === selectedProduct.productName,
    );
    const overviewLine = overviewLines.find(
      ({ productName }) => productName === selectedProduct.productName,
    );

    expect(cartLine).toBeDefined();
    expect(overviewLine).toBeDefined();
    expect(overviewLine?.quantity).toBe(cartLine?.quantity);
    expect(overviewLine?.displayedPrice).toBe(selectedProduct.displayedPrice);
  }

  await expect(checkoutOverviewPage.overviewItems).toHaveCount(2);
  await expect(page.getByText(/^Item total:/)).toBeVisible();
  await expect(page.getByText(/^Tax:/)).toBeVisible();
  await expect(page.getByText(/^Total:/)).toBeVisible();

  // Stage 6: Finish order
  await checkoutOverviewPage.finishOrder();

  await expect(orderConfirmationPage.confirmationMessage).toBeVisible();
  await demoPause(page);

  expect(await orderConfirmationPage.getConfirmationMessage()).toBe(
    'Thank you for your order!',
  );

  expect(await orderConfirmationPage.getCartBadgeCount()).toBe(0);
});