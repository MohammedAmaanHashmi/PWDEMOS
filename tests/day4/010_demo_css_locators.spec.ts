import { test, expect } from "@playwright/test";

/* Lab:

App URL : [https://demowebshop.tricentis.com/]

Test 1: Open Application
Test 2: Verify Logo Visibility
Test 3: Find Products Containing "computer"
Test 4: Print Product Details - first, nth & last
Test 5: Find Products Starting with "/build"
Test 6: Verify Register Link visible
Test 7: Verify Last Social Media Link - should be 'Google+'
Test 8: Verify Second Social Media Link - should be 'Twitter'
*/

test.describe("CSS selectors labs", async () => {
  const URL = "https://demowebshop.tricentis.com";

  test.beforeEach("launch the url", async ({ page }) => {
    await page.goto(URL);
  });

  test.afterEach("Close the browser", async ({ page }) => {
    await page.close();
  });

  test("Test 1: Open Application", async ({ page }) => {
    await expect(page).toHaveURL(URL);
  });

  test("Test 2: Verify Logo Visibility", async ({ page }) => {
    const logo = page.locator("img[alt$='Web Shop']");
    await expect(logo).toBeVisible();
  });

  test("Test 3: Find Products Containing 'computer'", async ({ page }) => {
    const products = page.locator("h2>a[href*='computer']");
    const count: number = await products.count();
    expect(count).toBeGreaterThan(0);
  });

  test("Test 4: Find Products Starting with '/build'", async ({ page }) => {
    const products = page.locator("h2>a[href*='computer']");
    console.log(`first product ${await products.first().innerText()}`);
    console.log(`second product ${await products.nth(1).innerText()}`);
    console.log(`last product ${await products.last().innerText()}`);
  });

  test("Test 5: Print Product Details - first, nth & last", async ({
    page,
  }) => {
    const products = page.locator("a[href^='/build']");
    const count = await products.count();
    expect(count).toBeGreaterThan(0);
  });

  test("Test 6: Verify Register Link visible", async ({ page }) => {
    const registerLink = page.locator("a[href='/register']");
    await expect(registerLink).toBeVisible();
  });

  test("Test 7: Verify Last Social Media Link - should be 'Google+'", async ({
    page,
  }) => {
    const lastLinkText = await page
      .locator("div.follow-us>ul>li:last-child")
      .innerText();
    expect(lastLinkText).toBe("Google+");
  });

  test("Test 8: Verify Second Social Media Link - should be 'Twitter'", async ({
    page,
  }) => {
    const twitterText = await page
      .locator("div.follow-us>ul>li:nth-child(2)")
      .innerText();
    expect(twitterText).toBe("Twitter");
  });
});
