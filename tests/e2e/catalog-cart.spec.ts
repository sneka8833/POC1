import { test, expect } from '../../src/fixtures/test.js';
import type { InventoryPage } from '../../src/pages/InventoryPage.js';

test.beforeEach(
  async (
    { page, loginPage, inventoryPage, standardAccount },
    testInfo,
  ) => {
    test.skip(
      testInfo.project.name !== 'chromium',
      'T020 inventory sorting scenarios run on Chromium only.',
    );

    await page.goto('/');

    await loginPage.signIn({
      username: standardAccount.username,
      password: standardAccount.password,
    });

    // Wait until the inventory page and product cards are visible.
    await expect(inventoryPage.productCards.first()).toBeVisible();
  },
);

async function readNames(inventoryPage: InventoryPage): Promise<string[]> {
  const products = await inventoryPage.productCards.all();
  expect(products.length).toBeGreaterThan(0);

  return Promise.all(
    products.map((product) => inventoryPage.getProductName(product)),
  );
}

interface ProductPrice {
  readonly productName: string;
  readonly price: number;
}

async function readProductPrices(
  inventoryPage: InventoryPage,
): Promise<ProductPrice[]> {
  const products = await inventoryPage.productCards.all();
  expect(products.length).toBeGreaterThan(0);

  const productPrices = await Promise.all(
    products.map(async (product) => ({
      productName: await inventoryPage.getProductName(product),
      displayedPrice: await inventoryPage.getProductPrice(product),
    })),
  );

  return productPrices.map(({ productName, displayedPrice }) => {
    const price = Number(displayedPrice.replace(/[$,]/g, '').trim());
    expect(Number.isFinite(price)).toBe(true);

    return { productName, price };
  });
}

async function readPrices(inventoryPage: InventoryPage): Promise<number[]> {
  const products = await readProductPrices(inventoryPage);
  return products.map(({ price }) => price);
}

function findEqualPricePair(
  products: readonly ProductPrice[],
): { readonly price: number; readonly productNames: readonly string[] } | undefined {
  const firstProductByPrice = new Map<number, string>();

  for (const product of products) {
    const firstProductName = firstProductByPrice.get(product.price);

    if (firstProductName !== undefined) {
      return {
        price: product.price,
        productNames: [firstProductName, product.productName],
      };
    }

    firstProductByPrice.set(product.price, product.productName);
  }

  return undefined;
}

function verifyEqualPricePosition(
  products: readonly ProductPrice[],
  tiePrice: number,
  productNames: readonly string[],
  direction: 'ascending' | 'descending',
): void {
  const tiedProductIndexes = productNames.map((productName) =>
    products.findIndex(
      (product) =>
        product.productName === productName && product.price === tiePrice,
    ),
  );

  expect(tiedProductIndexes.every((index) => index >= 0)).toBe(true);

  const firstTieIndex = Math.min(...tiedProductIndexes);
  const lastTieIndex = Math.max(...tiedProductIndexes);
  const tieGroup = products.slice(firstTieIndex, lastTieIndex + 1);
  const beforeTie = products.slice(0, firstTieIndex);
  const afterTie = products.slice(lastTieIndex + 1);

  expect(tieGroup.every((product) => product.price === tiePrice)).toBe(true);

  expect(
    beforeTie.every((product) =>
      direction === 'ascending'
        ? product.price < tiePrice
        : product.price > tiePrice,
    ),
  ).toBe(true);

  expect(
    afterTie.every((product) =>
      direction === 'ascending'
        ? product.price > tiePrice
        : product.price < tiePrice,
    ),
  ).toBe(true);
}

test(
  'SD-CAT-001 - Verify available products expose the required details',
  async ({ inventoryPage }) => {
    const products = await inventoryPage.productCards.all();

    // Confirm that products are actually displayed.
    expect(products.length).toBeGreaterThan(0);

    for (const product of products) {
      const productName = await inventoryPage.getProductName(product);
      const displayedPrice = await inventoryPage.getProductPrice(product);

      expect(productName).not.toBe('');
      expect(displayedPrice).not.toBe('');

      await expect(
        product.getByRole('button', { name: 'Add to cart', exact: true }),
      ).toBeVisible();
    }
  },
);

test('SD-CAT-002 - Name ascending sorting', async ({ inventoryPage }) => {
  await inventoryPage.sortByNameAscending();

  const names = await readNames(inventoryPage);

  const expectedNames = [...names].sort((left, right) =>
    left.localeCompare(right),
  );

  expect(names).toEqual(expectedNames);
});

test('SD-CAT-002 - Name descending sorting', async ({ inventoryPage }) => {
  await inventoryPage.sortByNameDescending();

  const names = await readNames(inventoryPage);

  const expectedNames = [...names].sort((left, right) =>
    right.localeCompare(left),
  );

  expect(names).toEqual(expectedNames);
});

test(
  'SD-CAT-002 and SD-CAT-003 - Price ascending sorting and boundaries',
  async ({ inventoryPage }) => {
    await inventoryPage.sortByPriceAscending();

    const prices = await readPrices(inventoryPage);
    const ascendingPrices = [...prices].sort((left, right) => left - right);

    expect(prices).toEqual(ascendingPrices);
    expect(prices[0]).toBe(Math.min(...prices));
    expect(prices[prices.length - 1]).toBe(Math.max(...prices));
  },
);

test(
  'SD-CAT-002 and SD-CAT-004 - Price descending sorting, boundaries and ties',
  async ({ inventoryPage }) => {
    await inventoryPage.sortByPriceDescending();

    const prices = await readPrices(inventoryPage);
    const descendingPrices = [...prices].sort((left, right) => right - left);

    expect(prices).toEqual(descendingPrices);
    expect(prices[0]).toBe(Math.max(...prices));
    expect(prices[prices.length - 1]).toBe(Math.min(...prices));
  },
);

test('SD-CAT-004 - Equal-price products in ascending order', async ({
  inventoryPage,
}) => {
  await inventoryPage.sortByPriceAscending();

  const products = await readProductPrices(inventoryPage);
  const prices = products.map(({ price }) => price);

  expect(prices).toEqual([...prices].sort((left, right) => left - right));

  const tiePair = findEqualPricePair(products);

  test.skip(
    tiePair === undefined,
    'Not applicable: live inventory has no equal-price product pair.',
  );

  if (tiePair !== undefined) {
    verifyEqualPricePosition(
      products,
      tiePair.price,
      tiePair.productNames,
      'ascending',
    );
  }
});

test('SD-CAT-004 - Equal-price products in descending order', async ({
  inventoryPage,
}) => {
  await inventoryPage.sortByPriceDescending();

  const products = await readProductPrices(inventoryPage);
  const prices = products.map(({ price }) => price);

  expect(prices).toEqual([...prices].sort((left, right) => right - left));

  const tiePair = findEqualPricePair(products);

  test.skip(
    tiePair === undefined,
    'Not applicable: live inventory has no equal-price product pair.',
  );

  if (tiePair !== undefined) {
    verifyEqualPricePosition(
      products,
      tiePair.price,
      tiePair.productNames,
      'descending',
    );
  }
});

test('SD-CART-001 - Add one product and verify the cart line', async ({
  inventoryPage,
  cartPage,
}) => {
  const products = await inventoryPage.productCards.all();
  expect(products.length).toBeGreaterThan(0);

  const selectedProduct = {
    productName: await inventoryPage.getProductName(products[0]),
    displayedPrice: await inventoryPage.getProductPrice(products[0]),
  };

  await inventoryPage.addProductToCart(selectedProduct.productName);
  await cartPage.cartBadge.click();

  expect(await cartPage.getCartBadgeCount()).toBe(1);

  const cartLines = await cartPage.getCartLines();

  expect(cartLines).toHaveLength(1);
  expect(cartLines[0].productName).toBe(selectedProduct.productName);
  expect(cartLines[0].quantity).toBe(1);
  expect(cartLines[0].displayedPrice).toBe(selectedProduct.displayedPrice);
});

test('SD-CART-002 - Add two distinct products and verify the cart lines', async ({
  inventoryPage,
  cartPage,
}) => {
  const products = await inventoryPage.productCards.all();
  expect(products.length).toBeGreaterThanOrEqual(2);

  const liveProducts = await Promise.all(
    products.map(async (product) => ({
      productName: await inventoryPage.getProductName(product),
      displayedPrice: await inventoryPage.getProductPrice(product),
    })),
  );

  const selectedProducts = liveProducts
    .filter(
      (product, index, allProducts) =>
        allProducts.findIndex(
          ({ productName }) => productName === product.productName,
        ) === index,
    )
    .slice(0, 2);

  expect(selectedProducts).toHaveLength(2);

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
});
