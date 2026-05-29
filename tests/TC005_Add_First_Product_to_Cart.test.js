const { test } = require('@playwright/test');
const { AmazonHomePage } = require('../pages/AmazonHomePage');

test('TC005 - Add first product to cart', async ({ page }) => {
  const amazonHomePage = new AmazonHomePage(page);

  await amazonHomePage.goto();
  await amazonHomePage.searchProduct('usb c cable');
  await amazonHomePage.addFirstProductToCart();
});
