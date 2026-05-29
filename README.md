# eCommerce Amazon Automation

Playwright automation project for Amazon eCommerce flows using JavaScript page objects and tests.

## Base URL

```text
https://www.amazon.com/
```

## Folder Structure

```text
pages/
  AmazonHomePage.js
  AmazonLoginPage.js
playwright-report/
tests/
  TC001_LaunchAmazonHomePage.test.js
  TC002_Search_for_a_Product.test.js
  TC003_Open_Product_Details.test.js
  TC004_Category_Search_with_Dropdown.test.js
  TC005_Add_First_Product_to_Cart.test.js
  TC006_Filter_Products_by_Brand.test.js
  TC007_Product_Comparison_Multiple_Variants.test.js
  codepractice.test.js
README.md
package-lock.json
package.json
playwright.config.js
```

## Setup

```bash
npm install
npx playwright install
```

## Run Tests

```bash
npm test
```

Run in headed mode:

```bash
npm run test:headed
```

Open Playwright HTML report:

```bash
npm run report
```

## Notes

- Amazon can show CAPTCHA, location, authentication, or availability pages that vary by region and session.
- The tests avoid real checkout and real credential submission.
- If Amazon changes its DOM, selectors may need minor updates.
