const { expect, test } = require('@playwright/test');
const { AmazonHomePage } = require('../pages/AmazonHomePage');

test('TC006 - Filter products by brand', async ({ page }) => {
  const amazonHomePage = new AmazonHomePage(page);

  await amazonHomePage.goto();
  await amazonHomePage.searchProduct('running shoes');
  await amazonHomePage.filterByBrand('adidas');

  await expect(page.locator('[data-component-type="s-search-result"]').first()).toBeVisible();
});
