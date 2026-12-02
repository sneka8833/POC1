import { test, expect } from '@playwright/test';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

test('Verify products are sorted by customer rating from highest to lowest', async ({
  page,
}) => {
  // Open our local demo webpage
  const filePath = resolve('demo/rating-sort.html');
  await page.goto(pathToFileURL(filePath).href);

  // Select customer rating from highest to lowest
  await page.getByLabel('Sort products:').selectOption('rating-desc');

  // Read the displayed product ratings
  const ratings = await page.locator('.product .rating').allTextContents();

  const actualRatings = ratings.map(Number);

  // Verify the ratings are in descending order
  expect(actualRatings).toEqual([4.8, 4.6, 4.2, 3.5]);

  // Verify the displayed product order
  const productNames = await page.locator('.product h2').allTextContents();

  expect(productNames).toEqual([
    'Bike Light',
    'Jacket',
    'T-Shirt',
    'Backpack',
  ]);
});