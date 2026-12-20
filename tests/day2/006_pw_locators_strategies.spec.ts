import { test, expect } from "@playwright/test";

test("locators", async ({ page }) => {
  await page.goto("https://sdetqa.vercel.app/pw-locators-demo-app");

  // 1) getByRole() - Find by semantic role and accessible name
  /* Role locators include buttons, checkboxes, headings, links, lists, tables,
  and many more and follow W3C specifications for ARIA role.
  Prefer for interactive elements like buttons, checkboxes, links, lists, headings, tables, etc.
*/

  const projectLinks = page.getByRole("link", { name: "Projects" });
  await expect(projectLinks).toBeVisible();
  const siginButton = page.getByRole("button", { name: "Sign In" });
  expect(siginButton).toBeVisible();
  await siginButton.click();

  // 2) getByText() - Match visible text content on the page
  // Use this locator to find non-interactive elements like div, span, p, etc.
  // For interactive elements like button, a, input, etc. use role locators.

  const welcomeText = page.getByText("Welcome, John! 👋"); //Exact match /exact string
  // const welcomeText = page.getByText("Welcome, John! 👋", { exact: true }); //Exact match /default
  //const welcomeText = page.getByText("Welcome, John!", { exact: false }); //Exact match default //not recommended
  await expect(welcomeText).toBeVisible();

  // 3) getByLabel() - Locate a form field using its label text
  // When to use: Ideal for form fields with visible labels.

  const emailFiled = page.getByLabel("Email Address");
  await expect(emailFiled).toBeVisible();
  await emailFiled.fill("amaanhashmi25@gmail.com");

  // 4) getByPlaceholder() - Locate an input by placeholder text
  // Best for inputs without a label but having a placeholder
  const searchInput = page.getByPlaceholder("Search tests...");
  await expect(searchInput).toBeVisible();
  await searchInput.fill("Locators practice.");

  // 5) getByAltText() - Locate an image by its alt attribute text
  //identifies images (and similar elements) based on the alt attribute.
  // Use this locator when your element supports alt text such as img and area elements
  await expect(page.getByAltText("Playwright logo")).toBeVisible();

  // 6) getByTitle() - Locate an element using its title attribute
  // When to use: When your element has a meaningful title attribute.

  const totalRuns = page.getByTitle("Total test runs");
  await expect(totalRuns).toBeVisible();
  await expect(totalRuns).toHaveText("4,821Total Runs");
  await expect(totalRuns).toContainText("4,821");

  // 7) getByTestId() - Locate elements using the data-testid attribute
  //Locate an element based on its data-testid attribute (other attributes can be configured)
  // When to use: When text or role-based locators are unstable or not suitable.

  const proPlanButton = page.getByTestId("add-to-cart-pro");
  await expect(proPlanButton).toBeVisible();
  await proPlanButton.click();

  const searchButton = page.getByTestId("search-button");
  await expect(searchButton).toBeVisible();
});
