const { expect } = require('@playwright/test');

class AmazonHomePage {
  constructor(page) {
    this.page = page;
    this.searchBox = page.locator('#twotabsearchtextbox');
    this.searchButton = page.locator('#nav-search-submit-button');
    this.categoryDropdown = page.locator('#searchDropdownBox');
    this.cartLink = page.locator('#nav-cart');
    this.accountListLink = page.locator('#nav-link-accountList');
  }

  async goto() {
    await this.page.goto('/');
    await this.dismissOptionalPopups();
    await this.ensureNotBlocked();
  }

  async verifyHomePageLoaded() {
    await expect(this.page).toHaveTitle(/Amazon/i);
    await expect(this.searchBox).toBeVisible();
    await expect(this.cartLink).toBeVisible();
  }

  async searchProduct(productName) {
    await this.searchBox.fill(productName);
    await this.searchButton.click();
    await this.ensureNotBlocked();
    await expect(this.page).toHaveURL(/k=|field-keywords=/);
  }

  async searchProductInCategory(categoryLabel, productName) {
    await this.categoryDropdown.selectOption({ label: categoryLabel });
    await this.searchProduct(productName);
  }

  async openFirstSearchResult() {
    const firstResult = this.page
      .locator('[data-component-type="s-search-result"] h2 a')
      .first();

    await expect(firstResult).toBeVisible();
    await firstResult.click();
    await this.ensureNotBlocked();
    await expect(this.page.locator('#productTitle')).toBeVisible();
  }

  async filterByBrand(brandName) {
    const brandFilter = this.page
      .getByRole('link', { name: new RegExp(`^${this.escapeRegExp(brandName)}$`, 'i') })
      .or(this.page.locator(`li[aria-label*="${brandName}"] a`).first());

    await expect(brandFilter.first()).toBeVisible();
    await brandFilter.first().click();
    await this.ensureNotBlocked();
    await expect(this.page).toHaveURL(/rh=|p_89/);
  }

  async addFirstProductToCart() {
    await this.openFirstSearchResult();

    const addToCartButton = this.page.locator('#add-to-cart-button');
    await expect(addToCartButton).toBeVisible();
    await addToCartButton.click();
    await this.dismissOptionalPopups();

    await expect(
      this.page.locator('#NATC_SMART_WAGON_CONF_MSG_SUCCESS, #attachDisplayAddBaseAlert, h1')
    ).toBeVisible();
  }

  async dismissOptionalPopups() {
    const continueShopping = this.page.getByRole('button', { name: /continue shopping/i }).first();
    if (await continueShopping.isVisible().catch(() => false)) {
      await continueShopping.click();
    }

    const dismissButton = this.page
      .locator('input[data-action-type="DISMISS"], button[aria-label="Close"]')
      .first();
    if (await dismissButton.isVisible().catch(() => false)) {
      await dismissButton.click();
    }
  }

  async ensureNotBlocked() {
    const bodyText = await this.page.locator('body').innerText({ timeout: 10_000 }).catch(() => '');
    expect(bodyText, 'Amazon returned an anti-automation or service block page').not.toMatch(
      /captcha|enter the characters you see below|sorry, we just need to make sure/i
    );
  }

  escapeRegExp(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }
}

module.exports = { AmazonHomePage };
