const { expect, test } = require('@playwright/test');
const { AmazonLoginPage } = require('../pages/AmazonLoginPage');

test.describe('Code practice examples', () => {
  test('Open sign-in page without submitting credentials', async ({ page }) => {
    const loginPage = new AmazonLoginPage(page);

    await loginPage.gotoSignIn();

    await expect(page).toHaveURL(/signin/);
    await expect(loginPage.emailInput).toBeVisible();
  });
});
