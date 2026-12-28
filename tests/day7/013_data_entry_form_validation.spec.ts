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

  //4. Checkboxes validation
  test("4.1. Select a single checkbox", async ({ page }) => {
    const fridayCheckBox = page.getByLabel("Fri");
    await fridayCheckBox.check();
    await expect(fridayCheckBox).toBeChecked();
  });

  test("4.2. Select all checkboxes using map", async ({ page }) => {
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    const checkboxes = days.map((day) => page.getByLabel(day));

    for (const checkbox of checkboxes) {
      await checkbox.check();
      await expect(checkbox).toBeChecked();
    }
  });

  test("4.3. Uncheck selected days", async ({ page }) => {
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    for (const day of days) {
      await page.getByLabel(day).check();
    }

    for (const day of ["Fri", "Sat", "Sun"]) {
      const checkbox = page.getByLabel(day);
      await checkbox.uncheck();
      await expect(checkbox).not.toBeChecked();
    }
  });

  test("4.4. Toggle all checkboxes", async ({ page }) => {
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    for (const day of days) {
      const checkbox = page.getByLabel(day);
      const wasChecked = await checkbox.isChecked();
      await checkbox.setChecked(!wasChecked);
      if (wasChecked) {
        await expect(checkbox).not.toBeChecked();
      } else {
        await expect(checkbox).toBeChecked();
      }
    }
  });

  test("4.5. Select checkboxes by index", async ({ page }) => {
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    const checkboxes = days.map((day) => page.getByLabel(day));
    const indexes = [1, 3, 6];

    for (const checkbox of checkboxes) {
      await checkbox.uncheck();
    }
    for (const index of indexes) {
      await checkboxes[index].check();
    }
    for (const [index, checkbox] of checkboxes.entries()) {
      if (indexes.includes(index)) {
        await expect(checkbox).toBeChecked();
      } else {
        await expect(checkbox).not.toBeChecked();
      }
    }
  });

  //5. Submit Button validation
  test("5. Submit Button validation", async ({ page }) => {
    const submitButton = page.getByRole("button", { name: "Submit" }).first();
    //visibility
    await expect(submitButton).toBeVisible();

    //Click on submit Button
    await submitButton.click();

    //enabled/clickable
    await expect(submitButton).toBeEnabled();
  });

  //Additonal test (field level functional validations
  test("6.Empty form submission should show validation message", async ({
    page,
  }) => {
    const nameField = page.getByLabel("Full name");
    const emailField = page.getByLabel("Email");
    const phoneField = page.getByLabel("Phone");
    const addressField = page.getByLabel("Address");
    const submitButton = page.getByRole("button", { name: "Submit" }).first();
    const errorMessage = page.locator("#formErrors");

    await nameField.fill("");
    await emailField.fill("");
    await phoneField.fill("");
    await addressField.fill("");

    await submitButton.click();

    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toContainText("Please fix the following:");
  });

  //Enter invalid email format --> Error should be shown
  test("7. Invalid email format should show error again", async ({ page }) => {
    const emailField = page.getByLabel("Email");
    const submitButton = page.getByRole("button", { name: "Submit" }).first();
    const errorMessage = page.locator("#formErrors");

    await emailField.fill("xyz@gmail.com"); //Invalid email id

    await submitButton.click();

    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toContainText(
      "Please enter a valid email address.",
    );
  });

  //Enter more than 15 chars in name Input should be restricted

  test("Full name input should restrict more than 15 characters", async ({
    page,
  }) => {
    const nameField = page.getByLabel("Full name");
    await nameField.fill("ABCD12345678907XYZ");
    await expect(nameField).toHaveValue("ABCD12345678907");
    await expect(nameField).toHaveValue(/.{15}/);
  });

  //Enter alphabets in phone field
  test("Phone input should restrict alphabet characters", async ({ page }) => {
    const phoneField = page.getByLabel("Phone");
    await phoneField.fill("123ABC456de789");
    await expect(phoneField).toHaveValue(/^[^A-Za-z]*$/);
  });

  //Regular expresion
  /*
    1. / ... /
    These are just delimiters used in many languages (like JavaScript) to define a regex.

    2. ^ (Start anchor) : Ensures the match starts from the beginning of the string

    3. [^A-Za-z]
    This is a negated character class
    A-Za-z -> all uppercase and lowercase English letters
    [^A-Za-z] -> anything that is NOT a letter

    ✅ Matches:

    Digits (0-9)
    Symbols (@ # $ %)
    Spaces
    Special characters

    ❌ Does NOT match:

    A-Z
    a-z

    */
});
