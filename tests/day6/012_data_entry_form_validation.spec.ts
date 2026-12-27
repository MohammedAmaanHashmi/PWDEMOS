import { test, expect } from "@playwright/test";

const pageUrl = "https://sdetqa.vercel.app/autoplay.html";

test.describe("Data Entry Form Validation", () => {
  //tests

  test.beforeEach(async ({ page }) => {
    await page.goto(pageUrl);
  });

  //1. Page load validation
  test("1. Page load validation", async ({ page }) => {
    //1. open the url  and verify the page loaded
    await expect(page).toHaveURL("https://sdetqa.vercel.app/autoplay");
    await expect(page.getByText("AutoPlay")).toBeVisible();
  });

  //2. Input Fields Validation
  test("Input Fields Validation", async ({ page }) => {
    const nameField = page.getByLabel("Full name");
    const emailField = page.getByLabel("Email");
    const phoneField = page.getByLabel("Phone");
    const addressField = page.getByLabel("Address");

    //Full name filed should be visible and enabled
    await expect(nameField).toBeVisible();
    await expect(nameField).toBeEnabled();

    // Verify 'maxlength' attribute -should be 15
    await expect(nameField).toHaveAttribute("maxlength", "15");

    //Enter and verify full name value
    await nameField.fill("John Canedy");
    await expect(nameField).toHaveValue("John Canedy");

    //Email field should be visible and accept a value
    await expect(emailField).toBeVisible();
    await emailField.fill("tester@example.com");
    await expect(emailField).toHaveValue("tester@example.com");

    //Phone filed should be visible and accept a value
    await expect(phoneField).toBeVisible();
    await phoneField.fill("+91 1234567898");
    await expect(phoneField).toHaveValue("+91 1234567898");

    //Address Field should  be visible and accept multi-line text
    await expect(addressField).toBeVisible();
    await addressField.fill("123 XYZ Lane \n Delhi, India");
    await expect(addressField).toHaveValue("123 XYZ Lane \n Delhi, India");

    // await page.waitForTimeout(2000); //waiting for timeout
  });

  //3. Radio Button (Gender) Validation
  test("3. Radio button validation", async ({ page }) => {
    const maleRadioButton = page.getByLabel("Male", { exact: true });
    const femaleRadioButton = page.getByLabel("Female", { exact: true });
    await expect(maleRadioButton).toBeVisible();
    await expect(femaleRadioButton).toBeVisible();

    // Select Female and verify
    await femaleRadioButton.check();

    await expect(femaleRadioButton).toBeChecked();
    await expect(maleRadioButton).not.toBeChecked();
  });
});
