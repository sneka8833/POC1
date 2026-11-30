export interface CheckoutData {
  readonly firstName: string;
  readonly lastName: string;
  readonly postalCode: string;
}

export const checkoutData: CheckoutData = {
  firstName: 'Test',
  lastName: 'User',
  postalCode: '12345',
};

export function selectProductsFromLiveInventory<Product>(
  inventory: readonly Product[],
  count: number,
): readonly Product[] {
  if (!Number.isInteger(count) || count < 1) {
    throw new RangeError('Product selection count must be a positive integer.');
  }

  if (inventory.length < count) {
    throw new Error(
      `Cannot select ${count} product(s): live inventory contains ${inventory.length}.`,
    );
  }

  return inventory.slice(0, count);
}
