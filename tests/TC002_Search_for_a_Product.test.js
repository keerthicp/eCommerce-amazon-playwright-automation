const { expect, test } = require('@playwright/test');
const { AmazonHomePage } = require('../pages/AmazonHomePage');

test('TC002 - Search for a product', async ({ page }) => {
  const amazonHomePage = new AmazonHomePage(page);

  await amazonHomePage.goto();
  await amazonHomePage.searchProduct('wireless headphones');

  await expect(page.locator('[data-component-type="s-search-result"]').first()).toBeVisible();
  await expect(page.locator('body')).toContainText(/wireless headphones/i);
});
