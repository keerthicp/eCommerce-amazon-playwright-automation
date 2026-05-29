const { expect, test } = require('@playwright/test');
const { AmazonHomePage } = require('../pages/AmazonHomePage');

test('TC003 - Open product details from search results', async ({ page }) => {
  const amazonHomePage = new AmazonHomePage(page);

  await amazonHomePage.goto();
  await amazonHomePage.searchProduct('laptop stand');
  await amazonHomePage.openFirstSearchResult();

  await expect(page.locator('#productTitle')).toBeVisible();
  await expect(page.locator('#dp, #centerCol')).toBeVisible();
});
