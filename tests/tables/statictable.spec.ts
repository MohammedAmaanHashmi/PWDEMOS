import { test, expect, Locator } from "@playwright/test";

test("static web table", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    const table: Locator = page.locator("table[name='BookTable'] tbody");
    await expect(table).toBeVisible();
    const rows = table.locator("tr") //returns all the rows including heasder
    await expect(rows).toHaveCount(7);  //7 //approach 1

    const rowCount: number = await rows.count();
    console.log("Number of rows in the table: ", rowCount);
    expect(rowCount).toBe(7);  //approach 2

    //2 count number of headers.columns
    const columns: Locator = rows.locator("th");
    await expect(columns).toHaveCount(4); //4 apporach 1

    const columnCount: number = await columns.count();
    console.log("number of columns/headers: ", columnCount);
    expect(columnCount).toBe(4); //4 approach 2

    // 3) Read all data from 2nd row (index 2 means 3rd row including header)
    const secondRowCells: Locator = rows.nth(2).locator('td');
    const secondRowTexts: string[] = await secondRowCells.allInnerTexts();
    console.log("2nd Row data:", secondRowTexts)   //[ 'Learn Java', 'Mukesh', 'Java', '500' ]

    await expect(secondRowCells).toHaveText(['Learn Java', 'Mukesh', 'Java', '500']); //assertion
    console.log("Printing 2nd row data....")

    for (let text of secondRowTexts) {
        console.log(text);
    }

    // 4) Read all data from the table (excluding header)
    const allRowData = await rows.all(); //get all row locators //all() returns array of locators

    console.log("Bookname Author subject price");
    for (let row of allRowData.slice(1)) //slice(1) --> skip header row
    {
        const cols = await row.locator("td").allInnerTexts();
        console.log(cols.join('\t'));
    }

    //5) Print book names where author is Mukesh


    //testing
     


});