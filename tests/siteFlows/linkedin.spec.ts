import { test, expect } from "@playwright/test";

test("LinkedIn user can log in", async ({ page }) => {
  await page.goto("https://www.linkedin.com/login/", { waitUntil: "domcontentloaded" });

  await page.getByRole("textbox", { name: "Email or phone" }).fill("amaanhashmi25@gmail.com");
  await page.getByRole("textbox", { name: "Password" }).fill("Mufasa@1998");
  await page.getByRole("button", { name: "Sign in", exact: true }).click();

  await expect(page).toHaveURL(/linkedin\.com\/(feed|checkpoint)/);

  const searchBox = page.getByRole("textbox", { name: "Search" });
  await searchBox.click();
  await searchBox.fill("HR");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/linkedin\.com\/search\/results\//);
  await page.locator("//label[normalize-space()='People']").click();
  await page.locator("//label[normalize-space()='Locations']").click();
  await page.locator('//input[@placeholder="Add a location"]').fill("United Arab Emirates");
  await page.getByRole("checkbox", { name: "United Arab Emirates" }).check();
  await page.getByRole("button", { name: "Show results" }).click();
});
