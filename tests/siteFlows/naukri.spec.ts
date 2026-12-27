import { test, expect } from "@playwright/test";

test("Naukri user can log in", async ({ page }) => {
 



  await page.goto("https://www.naukri.com/mnjuser/homepage", { waitUntil: "domcontentloaded" });

  await page.locator("#usernameField").fill("amaanhashmi25@gmail.com");
  await page.locator("#passwordField").fill("Mufasa@1998");
  await page.locator('button[type="submit"].blue-btn').click();

  await expect(page).toHaveURL(/naukri\.com\/mnjuser\/homepage/);
  await expect(page).toHaveTitle(/Home \| Mynaukri/i);
});
