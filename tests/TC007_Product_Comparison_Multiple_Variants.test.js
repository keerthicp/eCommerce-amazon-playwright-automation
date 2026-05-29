const { expect, test } = require('@playwright/test');
const { AmazonHomePage } = require('../pages/AmazonHomePage');

test('TC007 - Product comparison with multiple variants', async ({ page }) => {
  const amazonHomePage = new AmazonHomePage(page);

  await amazonHomePage.goto();
  await amazonHomePage.searchProduct('iphone case');
  await amazonHomePage.openFirstSearchResult();

  const variantOptions = page.locator(
    '#variation_color_name li, #variation_size_name li, #twister_feature_div li'
  );
  const variantCount = await variantOptions.count();

  expect(variantCount, 'Expected at least two variant options on the product page').toBeGreaterThan(1);

  const productTitle = (await page.locator('#productTitle').innerText()).trim();
  await variantOptions.nth(0).click();
  const firstSelection = await page.locator('#productTitle').innerText();

  await variantOptions.nth(1).click();
  const secondSelection = await page.locator('#productTitle').innerText();

  expect(firstSelection.trim().length).toBeGreaterThan(0);
  expect(secondSelection.trim().length).toBeGreaterThan(0);
  expect(productTitle.length).toBeGreaterThan(0);
});
