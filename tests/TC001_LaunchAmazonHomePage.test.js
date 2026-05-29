const { test } = require('@playwright/test');
const { AmazonHomePage } = require('../pages/AmazonHomePage');

test('TC001 - Launch Amazon home page', async ({ page }) => {
  const amazonHomePage = new AmazonHomePage(page);

  await amazonHomePage.goto();
  await amazonHomePage.verifyHomePageLoaded();
});
