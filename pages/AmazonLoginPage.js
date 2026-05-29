const { expect } = require('@playwright/test');

class AmazonLoginPage {
  constructor(page) {
    this.page = page;
    this.emailInput = page.locator('#ap_email, #ap_email_login');
    this.continueButton = page.locator('#continue');
    this.passwordInput = page.locator('#ap_password');
    this.signInButton = page.locator('#signInSubmit');
    this.authError = page.locator('#auth-error-message-box, .a-alert-error');
  }

  async gotoSignIn() {
    await this.page.goto('/ap/signin');
    await expect(this.emailInput).toBeVisible();
  }

  async enterEmail(email) {
    await this.emailInput.fill(email);
    await this.continueButton.click();
  }

  async enterPassword(password) {
    await expect(this.passwordInput).toBeVisible();
    await this.passwordInput.fill(password);
    await this.signInButton.click();
  }

  async expectAuthError() {
    await expect(this.authError).toBeVisible();
  }
}

module.exports = { AmazonLoginPage };
