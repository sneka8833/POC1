import { test, expect } from '../../src/fixtures/test.js';

test('SD-LOGIN-001 — Verify valid credentials reach the product listing', async ({
  page,
  loginPage,
  inventoryPage,
  standardAccount,
}, testInfo) => {
  test.skip(
    testInfo.project.name !== 'chromium',
    'SD-LOGIN-001 runs on Chromium only.',
  );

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
}, testInfo) => {
  test.skip(
    testInfo.project.name !== 'chromium',
    'SD-CART-002 runs on Chromium only.',
  );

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
  await page.goto('/');

  await loginPage.signIn({
    username: standardAccount.username,
    password: standardAccount.password,
  });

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

  await cartPage.cartBadge.click();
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

  await cartPage.goToCheckout();
  await checkoutInformationPage.enterCheckoutInformation(checkoutData);
  await checkoutInformationPage.continue();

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

  await checkoutOverviewPage.finishOrder();

  await expect(orderConfirmationPage.confirmationMessage).toBeVisible();
  expect(await orderConfirmationPage.getConfirmationMessage()).toBe(
    'Thank you for your order!',
  );
  expect(await orderConfirmationPage.getCartBadgeCount()).toBe(0);
});
