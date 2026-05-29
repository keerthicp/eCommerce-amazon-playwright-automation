const { expect, test } = require('@playwright/test');
const { AmazonHomePage } = require('../pages/AmazonHomePage');

test('TC004 - Search by category using dropdown', async ({ page }) => {
  const amazonHomePage = new AmazonHomePage(page);

  await amazonHomePage.goto();
  await amazonHomePage.searchProductInCategory('Books', 'clean code');

  await expect(page.locator('[data-component-type="s-search-result"]').first()).toBeVisible();
  await expect(page.locator('body')).toContainText(/clean code/i);
});
