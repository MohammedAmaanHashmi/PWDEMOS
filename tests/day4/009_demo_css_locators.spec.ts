/*
   CSS (Cascading Style Sheets) 
   ===========================================

   A web page is built using:
   HTML (Structure)
   CSS (Styling)
   JavaScript (Behavior)

   Types of CSS Locators
   -------------------------------------------
   1) Absolute CSS Locator  (Not commonly used)
   2) Relative CSS Locator  (Most commonly used)


   Absolute CSS (Never prefer):
   html > body > div:nth-of-type(4) > div > div > div:nth-of-type(3) > form > input[id="small-searchterms"]


   Common CSS Selector Patterns
   -------------------------------------------

   tag with id
      tag#id    OR    #id

   tag with class
      tag.class   OR   .class

   tag with attribute
      tag[attribute=value]   OR   [attribute=value]

   tag with class + attribute
      tag.class[attribute=value]   OR   .class[attribute=value]

   In Playwright Syntax:
   page.locator("css_selector")

   Some more Advanced CSS:
   ---------
   Contains    *
   Starts-with ^
   Ends with  $
   Child Selector (parent > child)
   Descendant Selector (parent child)
   -------------------------------------------
   */

import { test, expect } from "@playwright/test";

const url = "https://demowebshop.tricentis.com";

test.describe("CSS locators", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(url);
  });

  test.afterEach(async ({ page }) => {
    await page.close();
  });

  test("CSS with ID", async ({ page }) => {
    //tag with id or id
    //const searcbox_with_id = page.locator("#small-searchterms");
    const searcbox_with_id = page.locator("#small-searchterms");
    await searcbox_with_id.fill("14.1-inch Laptop");
    await page.locator("[value='Search']").click(); //clicking on Search button used 'Tag
    //h2[class='product-title']>a or h2[class='product-title'] a
    await expect(page.locator("h2[class='product-title']>a ")).toHaveText(
      "14.1-inch Laptop",
    );
  });

  test("CSS with Class", async ({ page }) => {
    const searcbox_with_class = page.locator(".search-box-text");
    await searcbox_with_class.fill("14.1-inch Laptop");
    await page.locator("[value='Search']").click(); //clicking on Search button used 'Tag
    // await page.waitForTimeout(5000);
    await expect(page.locator("h2[class='product-title']>a ")).toHaveText(
      "14.1-inch Laptop",
    );
  });

  test("CSS with Attribute", async ({ page }) => {
    //Single attribute: [name='q']
    //Multiple attribute: [name='q'][value='Search store']
    const searcbox_with_attr = page.locator("[value='Search store']");
    await searcbox_with_attr.fill("14.1-inch Laptop");
    await page.locator("[value='Search']").click(); //clicking on Search button used 'Tag
    //await page.waitForTimeout(5000);
    await expect(page.locator("h2[class='product-title']>a ")).toHaveText(
      "14.1-inch Laptop",
    );
  });

  test("CSS with class+Atrribute", async ({ page }) => {
    const searchBox = page.locator(".search-box-text[value='Search store']");
    await searchBox.fill("14.1-inch Laptop");
    await page.locator("[value='Search']").click(); //clicking on Search button used 'Tag
    //   await page.waitForTimeout(5000);
    await expect(page.locator("h2[class='product-title']>a ")).toHaveText(
      "14.1-inch Laptop",
    );
  });

  // ==============
  //Advanced:
  // ==============

  // [attribute*='partial'] -> Selects elements where attribute contains a partial value.

  test("Contains using '*'", async ({ page }) => {
    const searchBox = page.locator("[id*='searchterms']"); //partial match
    await searchBox.fill("14.1-inch Laptop");
    await page.locator("[value='Search']").click(); //clicking on Search button used 'Tag
    //   await page.waitForTimeout(5000);
    await expect(page.locator("h2[class='product-title']>a ")).toHaveText(
      "14.1-inch Laptop",
    );
  });

  // [attribute^='start'] -> Selects elements where attribute starts with a value.
  test("Starts with using ^", async ({ page }) => {
    const searchBox = page.locator("[id^='small']");
    await searchBox.fill("14.1-inch Laptop");
    await page.locator("[value='Search']").click();
    //   await page.waitForTimeout(5000);
    await expect(page.locator("h2[class='product-title']>a ")).toHaveText(
      "14.1-inch Laptop",
    );
  });

  // [attribute$='end'] -> Selects elements where attribute ends with a value.
  test("End with using $", async ({ page }) => {
    const searchBox = page.locator("[id$='searchterms']");
    await searchBox.fill("14.1-inch Laptop");
    await page.locator("[value='Search']").click();
    //   await page.waitForTimeout(5000);
    await expect(page.locator("h2[class='product-title']>a ")).toHaveText(
      "14.1-inch Laptop",
    );
  });

  // Child Selector (parent > child)
  // Element is a direct child
  test("child selector using >", async ({ page }) => {
    const searchBox = page.locator("form>input[type='text']");
    await searchBox.fill("14.1-inch Laptop");
    await page.locator("[value='Search']").click();
    //   await page.waitForTimeout(5000);
    await expect(page.locator("h2[class='product-title']>a ")).toHaveText(
      "14.1-inch Laptop",
    );

    

  });
});
