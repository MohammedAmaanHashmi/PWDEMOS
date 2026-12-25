import { test, expect } from "@playwright/test";
/* =================================================
 Playwright Locator Filters

 1.Verify "Add to cart" for Product 2 - hasText
 2.Count items not having "Out of stock"
 3.Find items with "In stock"
 4.Verify elements using data-testid
 5.Count all elements with test ids
 6.Find "Say goodbye" button for John
 7.Find "Say hello" button for Mary
 8.Find "Subscribe" buttons using multiple conditions
 9.Find "details" buttons for done tasks
 10.Verify stock status counts

=================================================*/

//Filter using hasText - filter by using text

//Hooks - Run before each test
//open the practice page before every test
test.beforeEach(async ({ page }) => {
  await page.goto("https://sdetqa.vercel.app/filters_practice");
});

// Runs after all the tests completed
test.afterAll(async ({ page }) => {
  await page.close();
});

test("1. verify 'Add to cart' for Product 2", async ({ page }) => {
  //step1: find all list items
  //step2: Filter the list item which contains "product 2"
  //Step3: From that item, find the button "Add to cart"

  const productButton2 = page
    .getByRole("listitem")
    .filter({ hasText: "Product 2" })
    .getByRole("button", { name: "Add to cart" });

  // Verify button is visible
  await expect(productButton2).toBeVisible();

  //click()
  //await productButton2.click();
});

//Filter using hasText - filter by using text
test("2. Count items not having 'Out of stock'", async ({ page }) => {
  // const instockItems = page
  //   .getByRole("listitem")
  //   .filter({ hasText: "In stock" });

  const instockItems = page
    .locator(".card")
    .nth(1) //css locators go to second card then find  list items in it
    .getByRole("listitem")
    .filter({ hasNotText: "Out of stock" });

  //verify count 3
  await expect(instockItems).toHaveCount(3);
});

test("3.Find items with 'In stock'", async ({ page }) => {
  const instockItems = page
    .getByRole("listitem")
    .filter({ hasText: "In stock" });

  //verify count 3
  await expect(instockItems).toHaveCount(3);
});

// getByTestId() usage

test("4. Verify elements using data-testid", async ({ page }) => {
  //Locate elements using test id
  const apple = page.getByTestId("apple");
  const banana = page.getByTestId("banana");
  const orange = page.getByTestId("orange");
  const kiwi = page.getByTestId("kiwi");
  const mango = page.getByTestId("mango");

  //Verify visibility
  await expect(apple).toBeVisible();
  await expect(banana).toBeVisible();
  await expect(orange).toBeVisible();
  await expect(kiwi).toBeVisible();
  await expect(mango).toBeVisible();

  //Verify text content
  await expect(apple).toContainText("apple"); //🍏 apple
  await expect(banana).toContainText("banana"); //🍌 banana
  await expect(orange).toContainText("orange"); //🍊 orange
  await expect(kiwi).toContainText("kiwi"); //🥝 kiwi
  await expect(mango).toContainText("mango"); //🥭 mango
});

test("Count all elements with test ids", async ({ page }) => {
  //Get all elements having data-testid
  const testIdElements = page.locator("[data-testid]");

  //Access different positions
  const firstElement = testIdElements.first();
  const lastElement = testIdElements.last();
  const fourthElement = testIdElements.nth(3);

  console.log(
    "Fruits....",
    await firstElement.innerText(),
    await lastElement.innerText(),
    await fourthElement.innerText(),
  );

  //verify count
  await expect(testIdElements).toHaveCount(5);
});

//chaining filters

test("6.Find 'Say goodbye' button for John", async ({ page }) => {
  // Find "John" → then find "Say goodbye" button inside it

  const goodbyeButton = page
    .getByRole("listitem")
    .filter({ hasText: "John" })
    .getByRole("button", { name: "Say goodbye" });

  await expect(goodbyeButton).toBeVisible();
  await expect(goodbyeButton).toHaveText("Say goodbye");
});

test("7. Find 'Say hello' button for Mary", async ({ page }) => {
  // Find "John" → then find "Say goodbye" button inside it

  const helloButton = page
    .getByRole("listitem")
    .filter({ hasText: "Mary" })
    .getByRole("button", { name: "Say hello" });

  await expect(helloButton).toBeVisible();
  await expect(helloButton).toHaveText("Say hello");
});

//   Matching multiple locators using .and()
//Find "Subscribe" buttons using multiple conditions
// role="button" and have title "Subscribe"

test("8.Find 'Subscribe' buttons using multiple conditions", async ({
  page,
}) => {
  const SubscribeButtons = page
    .getByRole("button") //condition 1
    .and(page.getByTitle("Subscribe", { exact: true })); //condition 2

  console.log("Subscribe button count:", await SubscribeButtons.count());

  await expect(SubscribeButtons).toHaveCount(2);
  await expect(SubscribeButtons.first()).toBeVisible();
  await expect(SubscribeButtons.last()).toBeVisible();
});

test("9, Find 'details' buttons for done tasks", async ({ page }) => {
  const doneTaksDetails = page
    .getByRole("listitem")
    .filter({ hasText: "done" })
    .getByRole("button", { name: "details" });

  //doneTaksDetails.first() //first details button
  await expect(doneTaksDetails).toHaveCount(2);
});

test("10.Verify stock status counts", async ({ page }) => {
  const instockItems = page
    .getByRole("listitem")
    .filter({ hasText: "In stock" });

  const outOfstockItems = page
    .getByRole("listitem")
    .filter({ hasText: "Out of stock" });

  await expect(instockItems).toHaveCount(3);
  await expect(outOfstockItems).toHaveCount(2);
});

test("4. Find items with 'Out of stock'", async ({ page }) => {
  const outOfstockItems = page
    .getByRole("listitem")
    .filter({ hasText: "Out of stock" });

  await expect(outOfstockItems).toHaveCount(2);
  await expect(outOfstockItems.first()).toBeVisible();
  await expect(outOfstockItems.last()).toBeVisible();
});

test("9. Count 'Say hello' buttons for John", async ({ page }) => {
  const helloButton = page
    .getByRole("listitem")
    .filter({ hasText: "John" })
    .getByRole("button", { name: "Say hello" });

  await expect(helloButton).toBeVisible();
  await expect(helloButton).toHaveCount(1);
});

test("10. Count 'Say goodbye' buttons for Mary", async ({ page }) => {
  const sayGoodByeButton = page
    .getByRole("listitem")
    .filter({ hasText: "Mary" })
    .getByRole("button", { name: "Say goodbye" });

  await expect(sayGoodByeButton).toBeVisible();
  await expect(sayGoodByeButton).toHaveCount(1);
});

test("11. Count all buttons for John", async ({ page }) => {
  const johnButtons = page
    .getByRole("listitem")
    .filter({ hasText: "John" })
    .getByRole("button");

  await expect(johnButtons).toHaveCount(2);
  await expect(johnButtons.first()).toBeVisible();
  await expect(johnButtons.last()).toBeVisible();
});

test("13. Find 'Unsubscribe' button", async ({ page }) => {
  const unsubscribe = page.locator(".card").filter({ hasText: "Unsubscribe" });
  await expect(unsubscribe).toHaveCount(1);
  await expect(unsubscribe).toBeVisible();

  //using and concept
  const unsubscribeButton = page
    .getByRole("button")
    .and(page.getByTitle("Unsubscribe"));
  await expect(unsubscribeButton).toHaveCount(1);
  await expect(unsubscribeButton).toBeVisible();
  await expect(unsubscribeButton).toContainText("Unsubscribe");
});

test("15 Find 'details' button for pending tasks", async ({ page }) => {
  const detailsButton = page
    .getByRole("listitem")
    .filter({ hasText: "pending" })
    .getByRole("button", { name: "details" });

  await expect(detailsButton).toBeVisible();
  await expect(detailsButton).toHaveCount(1);
  await expect(detailsButton).toContainText("details");
});

test("16. Count tasks with 'done' status", async ({ page }) => {
  const doneText = page.getByRole("listitem").filter({ hasText: "done" });
  await expect(doneText).toHaveCount(2);
  await expect(doneText.first()).toBeVisible();
  await expect(doneText.last()).toBeVisible();
});


test("17. Find tasks not marked 'done'", async ({ page }) => {
  const notDoneText = page
    .locator(".card")
    .nth(5)
    .getByRole("listitem")
    .filter({ hasNotText: "done" });
  await expect(notDoneText).toHaveCount(2);
  await expect(notDoneText.first()).toBeVisible();
  await expect(notDoneText.last()).toBeVisible();
});
