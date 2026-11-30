import { test, expect, request, chromium } from '@playwright/test';
//--imports the dotenv package
// import dotenv from 'dotenv';

//--loaded the .env file
// dotenv.config();
//--or
import 'dotenv/config';
// .env
//  ↓
// dotenv.config()
//  ↓
// process.env.BaseUrl
//  ↓
// page.goto(process.env.BaseUrl)
//.. → go one folder up from tests, utils → enter the utils folder,logger → load logger.js
// import logger from '../utils/logger.js';
import logger from '../utils/logger';

//tells Playwright to run the tests inside that describe block in parallel instead of one after another.
// test.describe.configure({mode: 'parallel'});

import { loginHelper } from '../utils/loginHelper.js'

//--importing the test data from saude-demo-data.json
//From tests/smoke.spec.js go one level up from tests, then into testdata
import sauceDemoData from '../testdata/saude-demo-data.json';

//--importing the excelRead function from excelUtil.js
import { excelRead } from '../utils/excelUtil.js';


import { LoginPage } from '../POM/LoginPage.js';

import { getValidUser } from '../utils/excelUtil.js';
import { selectDropDownOption } from '../utils/reusableUtils.js';
import { getTomorrowDate } from '../utils/reusableUtils.js';
// Named async function
// test.only("Login to amazon application", async function doValidLogin({page}){
//   await page.goto("https://www.amazon.com");
// })

// Anonymous arrow function - recommended 
test("TC001: @simpletest Login to saucedemo application", async ({ page }) => {
    // await page.goto(process.env.BaseUrl);
    await page.goto(process.env.environments.qa.baseURL);
    logger.info("our first log for our playwright test with info level");
    logger.warn("our first log for our playwright test with warn level");
    logger.error("our first log for our playwright test with error level");
    logger.debug("our first log for our playwright test with debug level");
    logger.silly("I am a silly logger")
    await expect(page).toHaveTitle("Swag Labs");

    await page.locator("//input[@id='user-name']").fill(process.env.user_name);
    await expect(page.locator("//input[@id='user-name']")).toHaveValue("standard_user");

    await page.locator("//input[@placeholder='Password']").fill(process.env.password);
    await page.locator("//input[@name='login-button']").click();
    //pause is used to pause the execution of the test and open the Playwright Inspector.
    // await page.pause();

    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    await expect(page.locator("//div[text()='Swag Labs']")).toBeVisible();
    //soft assertions are used to continue the test execution even if the assertion fails, 
    // allowing you to capture multiple failures in a single test run. 
    // This can be useful for identifying multiple issues in a single test case.
    await expect.soft(page.locator("#user-name")).toHaveClass('input_error form_input');


    await page.locator("//button[@data-test='add-to-cart-sauce-labs-backpack']").click();
    await page.locator("//a[@class='shopping_cart_link']").click();
    await page.locator("//button[text()='Checkout']").click();
    await page.locator("//input[@placeholder='First Name']").fill('Avinash');
    await page.locator("//input[@id='last-name']").fill('B Rao');
    await page.locator("//input[@placeholder='Zip/Postal Code']").fill('560072');
    await page.locator("//input[@type='submit']").click();
    await page.locator("//button[text()='Finish']").click();
    await page.locator("//button[text()='Back Home']").click();
    //waitForTimeout is used to pause the execution of the test for a specified amount of time. 
    // It is useful for debugging and observing the behavior of the application during test execution.
    // await page.waitForTimeout(3000);
    logger.info("TC001 is excecuted successfully");
})

// ctrl+sift+k is used to delete a line
// default timeout for expect is 5 seconds.it keeps retrying for 5 seconds
//There is no element with the text Swag Labs12, so Playwright keeps retrying for the default 5 seconds and then throws:


test("TC002: @smoke Dropdown validation in sauce demo website", async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");
    await expect(page).toHaveTitle("Swag Labs");
    await page.locator("//input[@id='user-name']").fill('standard_user');
    await expect(page.locator("//input[@id='user-name']")).toHaveValue("standard_user");
    await page.locator("//input[@placeholder='Password']").fill('secret_sauce');
    await page.locator("//input[@name='login-button']").click();
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    await expect(page.locator("//div[text()='Swag Labs']")).toBeVisible();
    let dropDown = page.locator("//select[@class='product_sort_container']");
    await dropDown.selectOption("lohi");
    await page.waitForTimeout(4000);
    await dropDown.selectOption("hilo")
    await page.waitForTimeout(4000);
    await dropDown.selectOption("az")
    await page.waitForTimeout(4000);
    await dropDown.selectOption("za");
    await page.waitForTimeout(4000);
    await expect(page.locator("//div[@class='inventory_item']")).toHaveCount(6);
    await page.locator("//button[@id='add-to-cart-sauce-labs-backpack']").click();
    await expect(page.locator("//span[@class='shopping_cart_badge']")).toHaveCount(1);
})

test("TC003: Navigation methods in playwright website", async ({ page }) => {
    await page.goto("https://playwright.dev/");
    await page.locator("//*[@class='getStarted_Sjon']").click();
    await page.goBack();
    await page.waitForTimeout(4000);
    await page.goForward();
    await page.waitForTimeout(4000);
    await page.reload();
    await page.waitForTimeout(4000);
})

test("TC004: @Regression login & logout of saucedemo", async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");
    await expect(page).toHaveURL("https://www.saucedemo.com/");
    await expect(page.locator("//div[text()='Swag Labs']")).toHaveText('Swag Labs');
    await page.locator("//input[@id='user-name']").fill('standard_user');
    await page.locator("//input[@id='password']").fill('secret_sauce');
    await page.locator("//input[@id='login-button']").click();
    await expect(page.locator("//div[text()='Swag Labs']")).toBeVisible();
    await page.locator("//button[@id='react-burger-menu-btn']").click();
    await page.locator("//a[@id='logout_sidebar_link']").click();
    await expect(page.locator("//input[@id='login-button']")).toBeEnabled();
})

test("TC005: Try login to testmuai.com selenium-playground", async ({ page }) => {
    await page.goto("https://www.testmuai.com/selenium-playground/");
    await expect(page.locator("//h1[text()='Selenium Playground']")).toHaveText('Selenium Playground');
    await page.locator("//a[text()='Login']").click();
    //Playwright's toBeDisabled() checks the HTML disabled attribute (or aria-disabled), not the button's CSS classes.
    //So, from the browser's perspective, the button is enabled, even though it is styled to look disabled.
    // await expect(page.locator("//button[@class='mt-16 login_continue_button__iSeLz login_continue_button_disabled__Q4Y8A']")).toBeDisabled();
    await expect(page.locator("//button[@class='mt-16 login_continue_button__iSeLz login_continue_button_disabled__Q4Y8A']")).toBeVisible();
    await page.locator("//input[@id='email-input']").fill('arao@gmail.com');
    await expect(page.locator("//button[@class='mt-16 login_continue_button__iSeLz ']")).toBeEnabled();
})


test("TC006: @quick List of products & find the sum of all prices from locators & also total of prices from array", async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");
    await expect(page).toHaveTitle("Swag Labs");
    await page.locator("//input[@id='user-name']").fill('standard_user');
    console.log(await page.locator("//input[@id='user-name']").inputValue());
    let userName = await page.locator("//input[@id='user-name']").inputValue();
    console.log("User Name:", userName);
    await expect(page.locator("//input[@id='user-name']")).toHaveValue("standard_user");
    await expect(page.locator("//input[@id='user-name']")).toHaveValue(userName);
    await page.locator("//input[@placeholder='Password']").fill('secret_sauce');
    await page.locator("//input[@name='login-button']").click();
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    await expect(page.locator("//div[text()='Swag Labs']"));
    let inventoryList = page.locator("//div[@class='inventory_item']");
    let inventoryCount = await inventoryList.count();
    let totalPrice = 0;
    let prices = [];
    let totalArrayPricesA = 0;
    let totalArrayPricesB = 0;
    for (let i = 0; i < inventoryCount; i++) {
        const item = inventoryList.nth(i);
        // nth() is used to get the element at the specified index from the locator.
        //  It returns a new locator that points to the element at the given index.
        //textContent() is a Playwright Locator method that returns all the text inside an element, including the text of its child elements.
        // It retrieves the visible text content of the element, ignoring any HTML tags or attributes.
        //The textContent() method returns a Promise that resolves to a string containing the text content of the element.
        // The textContent() method is asynchronous, so you need to use await to get the actual text value.
        //The replace() method is used to remove the dollar sign from the product price string. It replaces the "$" character with an empty string, effectively removing it.
        const productName = await item.locator(".inventory_item_name").textContent();
        const productPrice = await item.locator(".inventory_item_price").textContent();
        // const productName = await item.locator(".inventory_item_name").innerText();
        // const productPrice = await item.locator(".inventory_item_price").innerText();
        // console.log("Product Name:", productName);
        // console.log("Product Price:", productPrice);
        //const price = parseFloat(productPrice.replace("$", ""));
        const price = Number(productPrice.replace("$", ""));
        totalPrice += price;
        console.log(`Product Name : ${productName}`);
        console.log(`Product Price: ${price}`);
        prices.push(price);
    }
    console.log(`Total price of all products ${totalPrice}`);
    console.log("Price Array:", prices);
    //Using for of loop to find the total of prices from array
    for (let ch of prices) {
        totalArrayPricesA += ch;
    }
    //Using for loop to find the total of prices from array
    for (let j = 0; j < prices.length; j++) {
        totalArrayPricesB += prices[j];
    }
    console.log(`Total of prices after pushing into an array ${totalArrayPricesA}`);
    console.log(`Total of prices after pushing into an array ${totalArrayPricesB}`);
})


test("TC007: @Regression login & logout of saucedemo using browser context", async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://www.saucedemo.com/");
    await expect(page).toHaveURL("https://www.saucedemo.com/");
    await expect(page.locator("//div[text()='Swag Labs']")).toHaveText('Swag Labs');
    await page.locator("//input[@id='user-name']").fill('standard_user');
    await page.locator("//input[@id='password']").fill('secret_sauce');
    await page.locator("//input[@id='login-button']").click();
    await expect(page.locator("//div[text()='Swag Labs']")).toBeVisible();
    await page.locator("//button[@id='react-burger-menu-btn']").click();
    await page.locator("//a[@id='logout_sidebar_link']").click();
    await expect(page.locator("//input[@id='login-button']")).toBeEnabled();
})


test("TC008: File Upload test", async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://qa-automation-practice.netlify.app/file-upload.html");
    await page.locator("//*[@id='file_upload']").setInputFiles("testdata/sample.txt");
    await page.locator("//button[@type='submit']").click();
    await page.waitForTimeout(5000);
    await expect(page.locator("//div[@id='file_upload_response']")).toHaveText('You have successfully uploaded "sample.txt"');
    await expect(page.locator("//div[contains(text(),'successfully uploaded')]")).toContainText('You have successfully uploaded');
})

// TC009 - Visual testing
//relative x-path
//xpath - //a[@class='getStarted_Sjon']/../span/a[2] 

// await expect(page.screenshot()).toMatchSnapshot("inst.png");
// page.screenshot() takes a screenshot immediately and returns a Buffer.
// toMatchSnapshot() compares that buffer with the stored snapshot.
// While this works, it is not the preferred Playwright API for visual regression testing.

// Recommended Approach

// Use toHaveScreenshot(), which:

// Automatically waits for the page to stabilize.
// Takes the screenshot internally.
// Produces better error messages and retry behavior.

test("TC009: Visual testing on instagram", async ({ page }) => {
    await page.goto("https://www.instagram.com/");
    await expect(page).toHaveTitle("Instagram");
    // Wait for a stable UI element instead of a fixed timeout
    await expect(page.locator("//i[@aria-label='Instagram']")).toBeVisible();
    expect(await page.screenshot()).toMatchSnapshot("instagram.png");
    //use either one of them 
    // await expect(page).toHaveScreenshot("instagram.png");
})

test("TC010: Visual testing on Playwright", async ({ page }) => {
    await page.goto("https://playwright.dev/");
    await expect(page.locator("//a[text()='Get started']")).toHaveText("Get started");
    const takeScreenShot = await page.screenshot();
    expect(takeScreenShot).toMatchSnapshot("playwright.png");
    // expect(await page.screenshot()).toMatchSnapshot("playwright.png");
})

// TC011 - Generate the baseline snapshot
//Generate the baseline snapshot once by running:
// npx playwright test --update-snapshots
// or
// npx playwright test -u

test("TC011: Visual testing on Playwright with toHaveScreenshot", async ({ page }) => {
    await page.goto("https://playwright.dev/");
    await expect(page.locator("//a[text()='Get started']")).toHaveText("Get started");
    await page.waitForTimeout(5000);
    await expect(page).toHaveScreenshot("playwright.png");
})


test("TC012: Handling simple Java script alert", async ({ browser }) => {
    const browserContext = await browser.newContext();
    const page = await browserContext.newPage();
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
    await expect(page.locator("//h3[contains(text(),'JavaScript Alerts')]")).toBeVisible();
    page.on('dialog', async dialog => {
        await dialog.accept();
    })
    await page.locator("//button[contains(@onclick,'jsAlert')]").click();
    await expect(page.locator("//p[text() = 'You successfully clicked an alert']")).toHaveText("You successfully clicked an alert");
    await expect(page.locator("//p[@id= 'result']")).toContainText("You successfully clicked an alert");
})


test("TC013: Handling Java script confirm pop-up - OK", async ({ browser }) => {
    const browContext = await browser.newContext();
    const page = await browContext.newPage();
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
    await expect(page.locator("//h3[contains(text(),'JavaScript Alerts')]")).toBeVisible();
    page.on('dialog', async dialog => {
        await dialog.accept();
    })
    await page.locator("//button[contains(@onclick,'jsConfirm')]").click();
    await expect(page.locator("//p[text() = 'You clicked: Ok']")).toHaveText("You clicked: Ok");
    await expect(page.locator("//p[@id= 'result']")).toContainText("Ok");
})


test("TC014: Handling Java script confirm pop-up - cancel", async ({ browser }) => {
    const browContext = await browser.newContext();
    const page = await browContext.newPage();
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
    await expect(page.locator("//h3[contains(text(),'JavaScript Alerts')]")).toBeVisible();
    page.on('dialog', async dialog => {
        await dialog.dismiss();
    })
    await page.locator("//button[contains(@onclick,'jsConfirm')]").click();
    await expect(page.locator("//p[text() = 'You clicked: Cancel']")).toHaveText("You clicked: Cancel");
    await expect(page.locator("//p[@id= 'result']")).toContainText("Cancel");
})


test("TC015: Handling Java script prompt alert", async ({ browser }) => {
    const browContext = await browser.newContext();
    const page = await browContext.newPage();
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
    await expect(page.locator("//h3[contains(text(),'JavaScript Alerts')]")).toBeVisible();
    page.on('dialog', async dialog => {
        await dialog.accept("This is avinash");
    })
    await page.locator("//button[contains(@onclick,'jsPrompt')]").click();
    await expect(page.locator("//p[text() = 'You entered: This is avinash']")).toHaveText("You entered: This is avinash");
    await expect(page.locator("//p[@id= 'result']")).toContainText("avinash");
})



test("TC016: Handling Webtables in Playwright", async ({ browser }) => {
    const browContext = await browser.newContext();
    const page = await browContext.newPage();
    await page.goto("https://www.w3schools.com/html/html_tables.asp");
    await expect(page.locator("//span[text()='Sign In']")).toBeVisible();
    //absolute xpath
    await expect(page.locator("//table[@id='customers']/tbody/tr[2]/td[2]")).toHaveText("Maria Anders");
    //relative xpath
    await expect(page.locator("//table[@id='customers']//tr/th[text()='Company']/../th[contains(text(),'Country')]")).toHaveText('Country');
    //relative xpath
    await expect(page.locator("//table[@id='customers']/tbody/tr/th[text()='Company']/../th[contains(text(),'Country')]")).toHaveText('Country');
    let rows = page.locator("//table[@id='customers']//tr");
    let rowsCount = await rows.count();
    console.log(`Total number of rows in the table are ${rowsCount}`);
    console.log("Total number of rows in the table are : " + await rows.count());
    console.log(`Total number of rows in the table are : ${await rows.count()}`);
    // for(let i=0;i<await rows.count();i++){
    //     let rowText = await rows.nth(i).textContent();
    //     console.log(`rowText from 1st for loop: ${rowText}`);
    // }

    //     for(let j=0;j< rowsCount;j++){
    //         let item = rows.nth(j);
    //     let rowText = await item.textContent();
    //     console.log(`rowText from 2nd for loop: ${rowText}`);
    // }

    //         for(let j=0;j< rowsCount;j++){
    //         let item = rows.nth(j);
    //     let rowText =  await item.textContent();
    //     console.log(`rowText from 3rd for loop: ${rowText}`);
    // }

    //         for(let j=0;j< rowsCount;j++){
    //     let rowText =  await rows.nth(j).textContent();
    //     console.log(`rowText from 4th for loop: ${rowText}`);
    // }


    // Need to check with Sandeep on th below behaviour
    // actual xpaht = //table[@id='customers']//tr[position()>1]/../tr[position()>1]/td[2];
    let updatedRows = page.locator("//table[@id='customers']//tr[position()>1]");
    let countUpdtdRows = await updatedRows.count();
    console.log(`Total number of updated rows in the table are ${countUpdtdRows}`);
    for (let i = 0; i < countUpdtdRows; i++) {
        let item = updatedRows.nth(i);
        let updatedRowText = await item.locator("xpath=.//td[2]").textContent();
        //or
        //let updatedRowText = await item.locator("xpath=./td[2]").textContent();
        console.log(`updated rowText from 5th for loop: ${updatedRowText}`);
    }
})

test("TC017: Handling Frames in Playwright", async ({ page }) => {
    await page.goto("https://www.w3schools.com/html/html_iframe.asp");
    await expect(page.locator("//span[text()='Sign In']")).toBeVisible();
    let frame = page.frameLocator("//iframe[@title='W3Schools HTML Tutorial']");
    await frame.locator("//span[text()='Sign In']").click();
    await expect(frame.locator("//div[@class='auth-title']")).toHaveText("Sign in");
    await page.locator("//span[text()='Sign In']").click();
    await page.waitForTimeout(3000);
})

test("TC018: Keyboard events in Playwright", async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");
    await expect(page).toHaveTitle("Swag Labs");
    await page.locator("//input[@placeholder='Username']").fill("standard_user");
    await page.keyboard.press("Tab");
    await page.locator("//input[@placeholder='Password']").fill("secret_sauce");
    await page.keyboard.press("Backspace");
    await page.waitForTimeout(3000);
    await page.keyboard.press("Control+A")
    await page.waitForTimeout(3000);
    await page.keyboard.press("Enter");

})


test("TC019: Auto Suggestive Dropdown in Playwright alternate", async ({ page }) => {

    await page.goto("https://www.wikipedia.org/");

    await expect(
        page.locator("//span[contains(text(),'Read Wikipedia in your language')]")
    ).toContainText("Wikipedia");

    const search = page.locator("//input[@id='searchInput']");
    await search.fill("Playwright");

    const autoSuggestions = page.locator("//div[@class='suggestions-dropdown']/a");

    // Wait until suggestions appear
    await autoSuggestions.first().waitFor();

    const count = await autoSuggestions.count();

    console.log(`Auto Suggestions Count: ${count}`);

});

test("TC020: auto suggestive dropdown  or Auto suggestion in Playwright & print all suggestions with entire inner text", async ({ page }) => {
    await page.goto("https://www.wikipedia.org/");
    await expect(page.locator("//span[contains(text(),'Read Wikipedia in your language')]")).toContainText("Wikipedia");
    const search = page.locator("//input[@id='searchInput']");
    await search.fill("Playwright");
    await page.waitForTimeout(3000);
    let autoSuggestions = page.locator("//div[@class='suggestions-dropdown']/a");
    let count = await autoSuggestions.count();
    console.log(`autoSuggestions count is: ${count}`);
    for (let i = 0; i < count; i++) {
        let suggestions = autoSuggestions.nth(i);
        let suggestedText = await suggestions.textContent();
        console.log(`suggestedText: ${suggestedText}`);
    }
})


test("TC021: auto suggestive dropdown  or Auto suggestion in Playwright & print specific inner text", async ({ page }) => {
    await page.goto("https://www.wikipedia.org/");
    await expect(page.locator("//span[contains(text(),'Read Wikipedia in your language')]")).toContainText("Wikipedia");
    const search = page.locator("//input[@id='searchInput']");
    await search.fill("Playwright");
    await page.waitForTimeout(3000);
    let autoSuggestions = page.locator("//div[@class='suggestions-dropdown']/a");
    let count = await autoSuggestions.count();
    console.log(`autoSuggestions count is: ${count}`);

    for (let i = 0; i < count; i++) {
        let suggestions = autoSuggestions.nth(i);
        let specificText = await suggestions.locator("xpath=.//h3[@class='suggestion-title']").textContent();
        console.log(`specificText: ${specificText}`);
    }
})


test("TC022: auto suggestive dropdown  or Auto suggestion in Playwright & print all text until the text is found & click on it",
    async ({ page }) => {
        await page.goto("https://www.wikipedia.org/");
        await expect(page.locator("//span[contains(text(),'Read Wikipedia in your language')]")).toContainText("Wikipedia");
        const search = page.locator("//input[@id='searchInput']");
        await search.fill("Playwright");

        let autoTitles = page.locator("//h3[@class='suggestion-title']");
        //wait for suggestions to appear
        await autoTitles.first().waitFor();
        let count = await autoTitles.count();
        console.log(`autoTitles count is: ${count}`);

        for (let i = 0; i < count; i++) {
            let suggestions = autoTitles.nth(i);
            let autoTitlesText = await suggestions.textContent();
            console.log(`autoTitlesText: ${autoTitlesText}`);
            //The ?. is called the optional chaining operator in JavaScript.
            //it is equivalent to:
            //     if (title !== null && title !== undefined && title.includes("Playwrights Horizons")) {
            // await suggestion.click();
            // break;
            // }
            //However, since textContent() can return null, using ?. is the safer and recommended approach.
            // let title = "Playwrights Horizons";

            // console.log(title?.includes("Playwrights")); // true
            if (autoTitlesText?.includes('Playwrights Horizons')) {
                //Click the locator, not the text
                await suggestions.click();
                break;
            }
        }
        await expect(page).toHaveURL('https://en.wikipedia.org/wiki/Playwrights_Horizons');
        const pageLocator = page.locator("//span[@class='mw-page-title-main']");
        await expect(pageLocator).toHaveCount(2);
        console.log(`pageLocator count is: ${await pageLocator.count()}`);

    })

test("TC023: Auto suggestive dropdown selection using Paytm", async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://paytm.com/electricity-bill-payment");
    await expect(page.locator("div._2tzf")).toContainText("Pay Electricity Bill");
    const searchState = page.locator("div._1exI");
    await searchState.click();
    // await page.waitForTimeout(5000);
    //css selector 'div._3xI1 li' or '._3xI1 li' or 'div._3xI1 > ul > li' or '._3xI1 > ul > li'
    let statesList = page.locator("//div[@class='_3xI1']//li");
    await statesList.first().waitFor();
    let statesCount = await statesList.count();
    console.log(`states Count is ${statesCount}`);
    for (let i = 0; i < statesCount; i++) {
        let state = await statesList.nth(i).textContent();
        console.log(`Iteration state is: ${state}`);
        if (state?.includes('Karnataka')) {
            await statesList.nth(i).click();
            console.log(`selected state is ${state}`);
            break;
        }
    }
    await page.waitForTimeout(5000);
    await expect(page.locator("//label[text()='Electricity Board']")).toHaveText('Electricity Board');
})

// TC024 onwards - Scroll and hover tests
//Autosuggestions tips
// Wait until at least the first suggestion is attached to the DOM
// await autoSuggestions.first().waitFor();

// scenario:
// const autoSuggestions = page.locator("//div[@class='suggestions-dropdown']/a");
// await autoSuggestions.first().waitFor();
// console.log(await autoSuggestions.first().textContent());

// If your goal is specifically to verify that the suggestion is visible, Playwright best practice is:
// await expect(autoSuggestions.first()).toBeVisible();

// If you only need to wait for it before performing an action, waitFor() is fine:
// await autoSuggestions.first().waitFor({state: 'visible'});
// await autoSuggestions.first().click();

test("TC024: Handling vertical scroll or scroll up/down in playwright using css selector", async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");
    await expect(page).toHaveTitle("Swag Labs");
    await page.locator("#user-name").fill("standard_user");
    await expect(page.locator("//input[@placeholder='Username']")).toHaveValue("standard_user");
    await page.locator("#password").fill("secret_sauce");
    await page.locator(".submit-button").click();
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    await page.waitForTimeout(3000);
    //      page.evaluate() → executes JavaScript in the browser page.
    // window.scrollBy(x, y) → scrolls relative to the current position.
    // 0 → no horizontal scrolling.
    // 600 → scroll down 600 pixels.
    await page.evaluate(() => window.scrollBy(0, 600));
    await page.waitForTimeout(3000);
    //      0 → no horizontal scrolling.
    // -300 → scroll up 300 pixels.
    await page.evaluate(() => window.scrollBy(0, -300));
    await page.waitForTimeout(3000);
})

// TC025 - Horizontal scroll test
//https://www.geeksforgeeks.org/maths/x-and-y-axis/
// Initial position
//       ↓
//       0 px
//       │
//       │  scroll +600
//       ↓
//     600 px
//       │
//       │  scroll -300
//       ↑
//     300 px

test("TC025: @scroll Handling horizontal scroll from left to right in playwright", async ({ page }) => {
    await page.goto("data:text/html,<html><body style='margin:0'><div style='width:2000px;height:200px;background:linear-gradient(to right, red, blue);'></div></body></html>");
    await page.waitForTimeout(3000);
    //     Scroll horizontally by 1000 pixels
    //  scrollBy(x, y) moves relative to the current position.
    // 800 → scroll right by 800 pixels
    // 0 → don't scroll vertically
    await page.evaluate(() => window.scrollBy(1000, 0));
    await page.evaluate(() => window.scrollTo(500, 0));
    await page.evaluate(() => window.scrollBy(1000, 0));
    await page.waitForTimeout(3000);
    //Go to an absolute position
    // scrollTo(x, y) moves the page to an absolute position.
    // 0 → horizontal position (scrollX) = 0
    // 0 → vertical position (scrollY) = 0
    // So the page is positioned at:
    // scrollX = 0
    // scrollY = 0
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(3000);
    await page.evaluate(() => window.scrollTo(800, 0));
    await page.waitForTimeout(3000);
    //gets the current horizontal scroll position(i.e. 800) Then check expect(800).toBeGreaterThan(0);
    // "Move to the top-left → scroll 800px to the right → verify that horizontal scrolling occurred.
    expect(await page.evaluate(() => window.scrollX)).toBeGreaterThan(0);
})
// Function	Meaning
// window.scrollTo(0, 0)	Go to an absolute position
// window.scrollBy(800, 0)	Move relative to current position
// window.scrollX	Current horizontal scroll position
// window.scrollY	Current vertical scroll position
// scrollBy(0, 500) adds 500 pixels to the current vertical position.
// scrollTo(0, 500) sets the vertical position to 500 pixels, regardless of the current position.

test("TC026: Mouse hover using playwright", async ({ page }) => {

    await page.goto("https://paytm.com/");
    //ul[class='_2o4VV']>li, ul._2o4VV > li._2Szju, ul._2o4VV:nth-child(1), 
    //find a <li> whose class is _2Szju Select the element if it is the 1st child of its parent.
    await page.locator("li[class='_2Szju']:nth-child(1)").hover();
    //  await page.locator("//ul[@class='_2o4VV']//li[text()='Recharge & Bills']").hover();
    await page.waitForTimeout(3000);
})

test("TC027: HTTP Authentication using Playwright", async ({ browser }) => {
    const browserContext = await browser.newContext({
        httpCredentials: {
            username: 'admin',
            password: 'admin'
        }
    });
    const page = await browserContext.newPage();
    await page.goto("https://the-internet.herokuapp.com/basic_auth");
    await expect(page.locator("//p[contains(text(),'Congratulations!')]")).toContainText('Congratulations! You must have the proper credentials');

})

test("TC028: Multiple tabs handling using Playwright", async ({ browser }) => {
    const browsrContxt = await browser.newContext();
    const page = await browsrContxt.newPage();
    await page.goto("https://paytm.com/");
    console.log("Page loaded");
    await page.locator("//body/div[@id='app']/header/div[@class='_3aL54']/ul[@class='_2o4VV']/li[1]").hover();
    console.log("Hover completed");
    const waterBillLink = page.locator("//a[normalize-space()='Water bill']");
    console.log("Water bill found");
    const [newPage] = await Promise.all([
        browsrContxt.waitForEvent('page'),
        waterBillLink.click()]);
    //browsrContxt.waitForEvent('page')  → returns the new Page object
    //waterBillLink.click()          → triggers the new tab
    //Promise.all() returns results in the same order as the promises.
    console.log("New page opened");
    await newPage.waitForLoadState();
    //div>button or div>button[class='_11kC  _15qf _2qE6']
    console.log("New page loaded");
    await newPage.locator("//button[contains(@class,'_15qf _2qE6')]").click();
    console.log("Button clicked");
    await newPage.waitForTimeout(3000);
    await newPage.close();
    await page.waitForTimeout(3000);
    await page.reload();
    //   await page.locator("//div[normalize-space()='Paytm for Business']").click();
    await page.waitForLoadState();
    const paytmBusiness = page.locator("//div[normalize-space()='Paytm for Business']");
    await expect(paytmBusiness).toBeVisible();
    await paytmBusiness.click();
    console.log("'Paytm for Business Button clicked");
})

test("TC029: Radio button handling using Playwright", async ({ page }) => {

    await page.goto("https://paytm.com/recharge");
    //   await page.waitForTimeout(3000);
    //input[id='radio0'];//div[@class='MGxf']/label[text()='Postpaid'];//label[text()='Postpaid'];//input[@id='radio1']/..
    await page.locator("//div[@class='MGxf']/label[text()='Postpaid']").click();
    //await page.waitForTimeout(3000);
    await expect(page.locator("//input[@id='radio1']/..")).toBeChecked();
    //div>label._3M_F;//label[@class='_3M_F']
    await page.locator("//label[text()='Prepaid']").click();
    //await page.waitForTimeout(3000);
    await expect(page.locator("//label[text()='Prepaid']")).toBeChecked();
    await expect(page.locator("//label[text()='Postpaid']")).not.toBeChecked();
})


test("TC030: Radio button handling using Playwright part-2", async ({ page }) => {
    //this test will fail due to the locator used
    //Key point: check() should target the actual <input type="radio">, not the <label>'s <i> styling element.
    await page.goto("https://paytm.com/recharge");
    await page.waitForTimeout(3000);
    //Key point: check() should target the actual <input type="radio">, not the <label>'s <i> styling element.
    //div[class='MGxf']>label>i[class='_3DxO']:nth-child(2) - results in 2 elements match so used xpath traversing
    await page.locator("div[class='MGxf']>label>i[class='_3DxO']:nth-child(2)").check();
    //await page.waitForTimeout(3000);
    await expect(page.locator("div[class='MGxf']>label>i[class='_3DxO']:nth-child(2)")).toBeChecked();
    await page.waitForTimeout(3000);
    //label[class='_3M_F']>i[class='_3DxO']:nth-child(2)
    await page.locator("label[class='_3M_F']>i[class='_3DxO']:nth-child(2)").check()
    await page.waitForTimeout(3000);
    await expect(page.locator("label[class='_3M_F']>i[class='_3DxO']:nth-child(2)")).toBeChecked();
    await expect(page.locator("div[class='MGxf']>label>i[class='_3DxO']:nth-child(2)")).not.toBeChecked();

})

test("TC031: Drag & drop using Playwright", async ({ page }) => {
    await page.goto(process.env.demoqabaseurl);
    //page.locator() is synchronous; it immediately returns a Locator.don't use await
    const source = page.locator("div#draggable");
    ////p[text()='Drop Here'] or (//div[@id='droppable'])[1]
    //#droppable:visible is cleaner and selects the visible drop zone
    //Ah, this screenshot explains it. #droppable:visible is a Playwright locator syntax, not a valid Chrome DevTools CSS selector.
    const target = page.locator("#droppable:visible");
    await source.dragTo(target);
    await page.waitForTimeout(5000);
    // await page.pause();
    await expect(target).toBeVisible();
    // await expect(target).toContainText('Dropped');
    await expect(target).toHaveText('Dropped!');
})

test("TC032: Playwright with inbuilt locators", async ({ page }) => {
    await page.goto(process.env.BaseUrl);
    logger.info("we are using playwright inbuilt locators");
    logger.info("-------getByText------");
    await expect(page.getByText("Swag Labs")).toBeVisible();

    logger.info("--------getByPlaceholder---------")
    await page.getByPlaceholder("Username").fill(process.env.user_name);
    await page.getByPlaceholder("Password").fill(process.env.password);


    logger.info("-----getByRole--------")
    await page.getByRole('button', { name: 'Login' }).click();
    await page.waitForTimeout(5000);

    logger.info("-----getByTestId--------")
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await expect(page.getByTestId('shopping_cart_container')).toHaveCount(1);
    await expect(page.getByTestId('shopping_cart_container')).toHaveText('1');
    await page.getByTestId('shopping_cart_container').click();

    logger.info("-----getByRole----------")
    await page.getByRole('button', { name: 'Open Menu' }).click();

    logger.info("-----getByTestId--------")
    await page.getByTestId('logout_sidebar_link').click();
})


test("TC033: Playwright with inbuilt locators-2", async ({ page }) => {
    await page.goto(process.env.thejqueryuiurl);
    logger.info("we are using playwright inbuilt locators");
    logger.info("-------getByTitle------");
    //   expect(locator) returns a LocatorAssertions object whose methods are things like 
    //   .toBeVisible(), .toHaveText(), etc. — not locator-narrowing methods.
    //    .first() belongs to the Locator class, so it needs to be called on the raw locator first, 
    //    and the result passed into expect().
    await expect(page.getByTitle("jQuery UI").first()).toBeVisible();
    await expect(page.getByTitle("jQuery UI").nth(1)).toBeVisible();
    await expect(page.getByTitle("jQuery UI").last()).toBeVisible();
    await page.getByTitle('jQuery UI').first().click();
    await page.waitForLoadState();

    logger.info("-------getByText-------------")
    await expect(page.getByText("jQuery UI").first()).toBeVisible();

    // logger.info("-----getByRole--------")
    // await page.getByRole('a',{name:'Plugins'}).click();
    // await page.waitForLoadState();

    logger.info("-----getByRole--------");
    const pluginsLink = page.getByRole('link', { name: 'Plugins' });
    await expect(pluginsLink).toBeVisible();       // fail first here if it's not there yet
    await pluginsLink.click();
    //await page.waitForLoadState('load');
    //   await page.waitForLoadState("domcontentloaded");
    await page.waitForLoadState();
})

test("TC034: Playwright with inbuilt locators-3", async ({ page }) => {
    await page.goto(process.env.playwrightbaseurl);
    logger.info("we are using playwright inbuilt locators");
    logger.info("-------getByRole------");
    const getStarted = page.getByRole('link', { name: 'Get started' });
    await expect(getStarted).toBeVisible();
    await getStarted.click();
    await page.waitForLoadState();

    logger.info("-------getByAltText------");
    await page.getByAltText('Playwright logo').click();
    await page.waitForLoadState();

    await expect(getStarted).toBeVisible();
    await expect(getStarted).toHaveText('Get started');
})


test("TC035: Playwright with inbuilt locators-4", async ({ page }) => {
    await page.goto(process.env.instagramurl);
    logger.info("we are using playwright inbuilt locators");
    logger.info("-------getByLabel------");
    await page.getByLabel('Mobile number, username or email').fill('avinash');
    await page.getByLabel('Password').fill('avinash');
    await page.getByRole('button', { name: 'Log in', exact: true }).click();
    //   await page.getByRole('button', { name: 'Log In' }).first().click();

    await page.waitForLoadState();
    await expect(page.getByRole('link', { name: 'Find your account and log in.' })).toBeVisible();
    await page.getByRole('link', { name: 'Find your account and log in.' }).click();
    const logInfo = await page.locator("div[class='x78zum5 xdt5ytf']").textContent();
    console.log(`logInfo is: ${logInfo}`);
    if (logInfo?.includes('Find your account and log in.')) {
        logger.info("Login failed as expected.");
    }
});

test("TC035: API testing using Playwright", async ({ request }) => {
    //request.get() is asynchronous. It returns a Promise that will eventually contain the HTTP response.
    const response = await request.get('https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41');
    console.log(`Status code is ${response.status()}`);
    console.log(`Response text is ${response.statusText()}`);
    expect(response.status()).toBe(200);
    //Now responseBody is a JavaScript object containing the API response.
    //Wait for the response body to be converted into a JavaScript object.
    // request.get()
    //      ↓
    //    Promise
    //      ↓ await
    // APIResponse
    //      ↓
    // response.json()
    //      ↓
    //    Promise
    //      ↓ await
    // JSON object
    //Here, response.json() is also asynchronous. It returns a Promise that will eventually contain the parsed JSON.
    const responseBody = await response.json();
    //JSON.stringify() converts a JavaScript object into a JSON string.
    console.log(`Response Body is ${JSON.stringify(responseBody)}`);
    // null, 2 - You can format the JSON to make it easier to read:
    //JSON.stringify(object, replacer, spaces)
    console.log(`Response Body is ${JSON.stringify(responseBody, null, 2)}`);
});


test("TC036: API testing by importing request from Playwright", async ({ page }) => {
    //Since you are manually creating an APIRequestContext, import request from Playwright:
    //import {test,expect,request} from '@playwright/test';
    const apiContext = await request.newContext();
    const response = await apiContext.get("https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41");
    console.log(`Status code is ${response.status()}`);
    console.log(`Response text is ${response.statusText()}`);

    // launch the application only after doing the api testing
    await page.goto("https://www.saucedemo.com/");
    await page.locator("#user-name").fill("standard_user");
    await page.locator("#password").fill("secret_sauce");
    await page.locator("#login-button").click();
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");


})


test("TC037: API testing by using request fixture from Playwright", async ({ page, request }) => {
    //You don't actually need to create apiContext manually. Playwright already provides the request fixture.
    //    const apiContext=await request.newContext();
    const response = await request.get("https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41");
    console.log(`Status code is ${response.status()}`);
    console.log(`Response text is ${response.statusText()}`);

    // launch the application only after doing the api testing
    await page.goto("https://www.saucedemo.com/");
    await page.locator("#user-name").fill("standard_user");
    await page.locator("#password").fill("secret_sauce");
    await page.locator("#login-button").click();
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");


})


test('TC038: Browser context example', async ({ context, page }) => {

    // page belongs to this context
    await page.goto('https://www.saucedemo.com/');

    // Create another page in the same browser context
    const page2 = await context.newPage();

    await page2.goto('https://www.google.com');

    // Create another page in the same browser context
    const page3 = await context.newPage();

    await page3.goto('https://playwright.dev/');

});

test('TC039: Browser context example using context fixture ', async ({ context }) => {
    // If your goal is specifically to demonstrate context.newPage(), you don't actually need the initial page fixture. You can create all pages manually
    const page = await context.newPage();
    await page.goto('https://www.jqueryui.com/droppable/');

    const page1 = await context.newPage(); // Create a new page in the browser context
    await page1.goto('https://www.saucedemo.com/');

    const page2 = await context.newPage(); // Create another page in the same browser context
    await page2.goto('https://www.google.com');

    const page3 = await context.newPage(); // Create another page in the same browser context
    await page3.goto('https://playwright.dev/');

});



test('TC040: Multiple users using browser fixture with separate contexts', async ({ browser }) => {

    const user1Context = await browser.newContext();
    const user1Page = await user1Context.newPage();

    const user2Context = await browser.newContext();
    const user2Page = await user2Context.newPage();

    await user1Page.goto('https://www.saucedemo.com/');
    await user2Page.goto('https://www.google.com');

});



test('TC041: Multiple pages using browser fixture in the same browser context', async ({ browser }) => {

    const context = await browser.newContext();

    const page1 = await context.newPage();
    await page1.goto('https://www.saucedemo.com/');

    const page2 = await context.newPage();
    await page2.goto('https://www.google.com');

    const page3 = await context.newPage();
    await page3.goto('https://playwright.dev/');

    await context.close();

});

test.beforeEach(async ({ page }) => {
    logger.info("Test case execution started")
})
test.afterEach(async ({ page }) => {
    logger.info("Test case execution completed")
})

test.beforeAll(() => {
    logger.info("Test suite execution started")
})

test.afterAll(() => {
    logger.info("Test suite execution completed")
})

// test.beforeAll(() => {
//     logger.info("Test suite execution started");
// });

// test.beforeEach(async ({ page }) => {
//     logger.info("Test case execution started");
//     await page.goto("https://www.saucedemo.com/");
// });

// test("Test 1", async ({ page }) => {
//     // Test 1
// });

// test("Test 2", async ({ page }) => {
//     // Test 2
// });

test.afterEach(async ({ page }) => {
    logger.info("Test case execution completed");
});

test.afterAll(() => {
    logger.info("Test suite execution completed");
});

test(
    'TC042: Browser context example without context fixture',
    async ({ browser, page }) => {
        //     If your goal is "without the context fixture"
        // You need to manually create the context using the browser fixture:
        // page belongs to Playwright's automatically created context
        await page.goto('https://www.saucedemo.com/');

        // Manually create a NEW browser context
        const context = await browser.newContext();

        // Create pages inside the manually created context
        const page2 = await context.newPage();
        await page2.goto('https://www.google.com');

        const page3 = await context.newPage();
        await page3.goto('https://playwright.dev/');

        // Manually create a NEW browser context
        const context1 = await browser.newContext();
        const page4 = await context1.newPage();
        await page4.goto('https://www.wikipedia.org/');

        // Close the manually created context
        await context.close();
    }
);


test("TC043: scrollIntoViewIfNeeded() method in playwright", async ({ page }) => {
    await page.goto("https://www.wikipedia.org/");
    logger.info("navigated to wikipedia");
    //Locate a specific element & scroll it into view if it is not already visible in the viewport.
    await page.locator("//a[text()='Privacy Policy']").scrollIntoViewIfNeeded();
    logger.info("scrolled to the element");
    //verify thhat the element is visible in the viewport
    await expect(page.locator("//a[text()='Privacy Policy']")).toBeVisible();
    logger.info("element is visible in the viewport");
    await page.waitForTimeout(3000);
    logger.info("waited for 3 seconds");
})

test("@smoke TC044: Handling vertical scroll or scroll up/down in playwright using page.mouse.wheel", async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");
    await expect(page).toHaveTitle("Swag Labs");
    await page.locator("#user-name").fill("standard_user");
    await expect(page.locator("//input[@placeholder='Username']")).toHaveValue("standard_user");
    await page.locator("#password").fill("secret_sauce");
    await page.locator(".submit-button").click(); ``
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    await page.waitForTimeout(3000);
    // "Scroll the page by 600 pixels"
    await page.mouse.wheel(0, 600);
    //scroll up
    await page.mouse.wheel(0, -300);
    await page.waitForTimeout(3000);
})


test("TC045: Handling horizontal scroll from left to right in playwright using page.mouse.wheel function", async ({ page }) => {
    await page.goto("data:text/html,<html><body style='margin:0'><div style='width:2000px;height:200px;background:linear-gradient(to right, red, blue);'></div></body></html>");
    await page.waitForTimeout(3000);
    //Scroll right 1000 px
    await page.mouse.wheel(1000, 0);
    await page.waitForTimeout(3000);
    //Scroll left 1000 px
    await page.mouse.wheel(-1000, 0);
    await page.waitForTimeout(3000);
    //No scrolling
    await page.mouse.wheel(0, 0);
    await page.waitForTimeout(3000);
    //Scroll right 800 px
    await page.waitForTimeout(800, 0);
    await page.waitForTimeout(3000);
})


test('TC046: @regressionsauce Sandeep: logs in to Sauce Demo with JSON test data', async ({ page }) => {
    await page.goto(sauceDemoData.url.staging);
    await page.getByTestId('user-name').fill(sauceDemoData.validUser.username);
    await page.getByTestId('password').fill(sauceDemoData.validUser.password);
    await page.getByTestId('login-button').click();

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.locator('.title')).toHaveText('Products');
    await expect(page.locator('.inventory_item')).toHaveCount(6);
})

test('@auto Rail Yatri', async ({ page }) => {
    await page.goto('https://www.railyatri.in/');
});

test('TC047: @excel To print the values from exceltestdata', async ({ page }) => {
    const excelData = await excelRead('testdata/exceltestdata.xlsx');
    console.log(excelData);
})


test('TC048: @saucedemoexcellogin login with valid user from Excel', async ({ page }) => {
    const validUser = await getValidUser('testdata/exceltestdata.xlsx');
    const loginPage = new LoginPage(page);
    await loginPage.goToLoginPageUrl();
    await expect(page).toHaveTitle('Swag Labs');
    await loginPage.validLoginExcel(validUser.username, validUser.password);
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    await expect(page.locator("[data-test='title']")).toHaveText("Products");
});

test("TC049: @postapi Post request using Playwright API testing", async ({ request }) => {

    const requestPayload = {
        "name": "Avi",
        "job": "test"
    };

    const response = await request.post("https://reqres.in/api/users", {
        data: requestPayload,
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
        }
    });

    console.log("Status:", response.status());
    console.log("Status Text:", response.statusText());

    expect(response.status()).toBe(201);
    //	Value is truthy, i.e. not false, 0, null, etc.
    expect(response.ok()).toBeTruthy();
    expect(response).toBeOK();

    const responseBody = await response.json();

    console.log("Response Body:", responseBody);

    expect(responseBody.name).toBe("Avi");
    expect(responseBody.job).toBe("test");
});


test('TC050: @railyatri To verify', async ({ page }) => {
    // 1. Open https://www.railyatri.in/ in a fresh browser context.
    await page.goto('https://www.railyatri.in/');

    //Since website titles can sometimes change slightly, I recommend using a regular expression when you only need to verify that the title contains RailYatri
    //toHaveTitle() performs an exact match when you pass a string, whereas using /RailYatri/ performs a pattern match.
    await expect(page).toHaveTitle(/RailYatri/);

    await expect(page.locator("//img[@title='RailYatri'] [@alt='RailYatri Logo']").first()).toBeVisible();
    await expect(page.getByRole('link', { name: 'RailYatri Logo' }).first()).toBeVisible();

    //another way
    const railYatriLogo = page.getByAltText('RailYatri Logo').first();
    await expect(railYatriLogo).toBeVisible();

    //wait & check for visible
    await railYatriLogo.waitFor();
    await expect(railYatriLogo).toBeVisible();

    // 2. Verify the default radio and checkbox states.
    const pnrStatus = page.locator('#pnr');
    const trainStatus = page.locator('#train-number');
    await expect(pnrStatus).toBeChecked();
    await expect(trainStatus).not.toBeChecked();

    // 3. Select Train Status and all four Quick Filters.
    await trainStatus.check();
    await expect(trainStatus).toBeChecked();

    // 4. Clear AC Only and Ladies Quota while retaining the other filters.
    await page.locator("//label[@for='aconly']").check();
    await page.locator("//label[@for='ladiesquota']").click();
    await page.locator("//label[@for='aconly']").uncheck();
    // 6. Open the journey Date calendar & search for hard coded date
    const dateField = page.locator('.verticalStyle_dateFieldLable__9JaUR');
    await dateField.click();

    await page.locator("//button[text()='16']").click();
    await page.pause();

    await expect(page.locator('#trainDatepicker')).toHaveValue('16 Oct, Fri');
    await expect(page.locator('#trainDatepicker')).toHaveValue(/16 Oct/);

    // 6. Open the journey Date calendar & search for future date

    await dateField.click();
    //GeCreates a Date object representing the current date and time.
    //Example: October 16, 2026.
    const tomorrow = new Date();
    //    getDate() returns the current day of the month: 16.
    //     + 1 adds one day: 17.
    //     setDate(17) updates the date to tomorrow.
    tomorrow.setDate(tomorrow.getDate() + 1)
    //getDate() returns the day of the month as a number: 17.
    //toString() converts the number into a string: "17".
    const tomorrowDay = tomorrow.getDate().toString();
    console.log(`tomorrowDay: ${tomorrowDay}`);
    //normalize-space() is an XPath function used to remove unnecessary whitespace from text.
    //Exact normalized text:
    //or contains(normalize-space(),'18')
    // Wrong way to use: JavaScript treats ${tomorrowDay} as literal text.
    // const tomorowButton = page.locator("//button[normalize-space()='${tomorrowDay}']");
    const tomorrowButton = page.locator(`//button[normalize-space()='${tomorrowDay}']`);
    await tomorrowButton.click();
    //regular expression - performs a pattern match
    await expect(page.locator('#trainDatepicker')).toHaveValue(/17 Oct/);
    await page.getByRole('button', { name: 'Search train', exact: true }).dblclick();
    await page.locator('input#trainField').first().click();
    await page.locator('input#trainField').first().fill('Avi');
    await page.locator('input#trainField').first().clear();
    await page.locator('input#trainField').first().fill('Avi');
    await page.keyboard.press('Backspace');
    await page.locator('input#trainField').first().fill('Bangalore');
    await page.locator('input#trainField').first().press('Enter');
})


test("TC051: Drag & drop working site using Playwright", async ({ page }) => {
    await page.goto('https://vinothqaacademy.com/mouse-event/');

    const source = page.locator("#dragItem");
    const target = page.locator("#dropZone:visible").first();
    await target.waitFor();

    await source.dragTo(target);

    await expect(page.locator("#dragStatus")).toContainText("Dropped Successfully");
});

test("TC052: File Download using Playwright", async ({ page }) => {
    await page.goto("https://demo.automationtesting.in/FileDownload.html");
    // Start waiting for download before clicking. Note no await.
    const downloadPromise = page.waitForEvent('download');

    // Click Download button

    await page.getByRole('link', { name: 'Download', exact: true }).first().click();


    // Get download object
    const download = await downloadPromise;

    // Save downloaded file
    // Wait for the download process to complete and save the downloaded file somewhere.
    await download.saveAs(
        `downloads/${download.suggestedFilename()}`
    );

    console.log('Downloaded:', download.suggestedFilename());
})


test("TC053: File Download using Promise.all Playwright", async ({ page }) => {
    await page.goto("https://demo.automationtesting.in/FileDownload.html");

    // Locate the actual PDF download link
    // await expect(page.getByText('Download').first()).toBeVisible();
    const downloadLink = page.locator("a[href*='samplefile.pdf']");
    await expect(downloadLink).toBeVisible({ exact: true });

    // Start waiting for download and click at the same time

    //   It means:

    // Start listening for the download event.
    // Click the download link.
    // Wait until the download event occurs.
    // Get the Download object.
    const [download] = await Promise.all([
        page.waitForEvent('download'),
        downloadLink.click()
    ])
    // Save the downloaded file
    await download.saveAs(`downloads/${download.suggestedFilename()}`);
    console.log("Downloaded:", download.suggestedFilename());

})

test("TC054: File Download another link using Promise.all Playwright", async ({ page }) => {
    await page.goto("https://practice-automation.com/file-download/");
    await expect(page.getByText('Download').first()).toBeVisible();
    const downloadLink = page.locator("a[rel='nofollow']");
    const [download] = await Promise.all([
        page.waitForEvent('download'),
        downloadLink.click()
    ])

    await download.saveAs(`downloads/${download.suggestedFilename()}`)
    console.log(`Downloaded File Name is : ${download.suggestedFilename()}`);
})


test("TC055: Password protected File Download another link using Promise.all Playwright", async ({ page }) => {
    await page.goto("https://practice-automation.com/file-download/");
    await expect(page.getByText('Download').first()).toBeVisible();
    await page.locator("a[href='#unlock']").click();
    // Correct iframe selector
    const downloadFrame = page.frameLocator("iframe[id='wpdm-lock-frame']");
    //remove the dynamic ID locator - is not a good locator because 921 appears to be dynamically generated.
    // await expect(downloadFrame.locator("span#enter_pass_label_921")).toBeVisible();
    // Verify password form inside iframe
    await expect(downloadFrame.getByText("Enter Correct Password to Download")).toBeVisible();
    // Enter password
    await downloadFrame.getByPlaceholder('Enter Password').fill('automateNow');
    //or await downloadFrame.getByRole('textbox').fill('automateNow');
    //Since the actual HTML is: <input type="submit" value="Submit"> the element is not a <button>
    //    const submitDownload = downloadFrame.getByRole('button', {name: 'SUBMIT'});
    const submitDownload = downloadFrame.locator('input[type="submit"]');

    const [download] = await Promise.all([
        page.waitForEvent('download'),
        submitDownload.click()
    ])
    await download.saveAs(`downloads/${download.suggestedFilename()}`)
    console.log(`Downloaded File Name is : ${download.suggestedFilename()}`);
    //    //remove the dynamic ID locator - is not a good locator because 921 appears to be dynamically generated.
    // await expect(downloadFrame.locator("valid_pass_label_921")).toBeVisible();
    // Verify success message
    await expect(downloadFrame.getByText("Your Download Link is Ready")).toBeVisible();

    //const downloadLink = page.locator('a:has-text("Download")');
    const downloadLink = downloadFrame.getByRole('link', { name: 'Download', exact: true });
    const [downloadagain] = await Promise.all([
        page.waitForEvent('download'),
        downloadLink.click()
    ])
    await downloadagain.saveAs(`downloads/${downloadagain.suggestedFilename()}`)
    console.log(`Downloaded File again & Name is : ${downloadagain.suggestedFilename()}`);

})


test("TC055: @download text File Download another link using Promise.all Playwright", async ({ page }) => {
    await page.goto("https://demo.automationtesting.in/FileDownload.html");
    await expect(page).toHaveURL(/automationtesting/);
    console.log(page.url());
    console.log(await page.title());
    await expect(page.getByText('Generated Text File to Download').first()).toBeVisible();
    await expect(page.getByRole('button', { name: 'Generate File' }).first()).toBeDisabled()
    //pressSequentially() generates individual keyboard/input events, 
    // which can matter for older/demo pages whose JavaScript listens for typing rather than a programmatic value change.
    await page.locator("textarea#textbox").pressSequentially("My Name is Avinash B");
    console.log(await page.locator("textarea#textbox").inputValue());
    //or
    // await page.locator("textarea#textbox").fill("My Name is Avinash B");
    // await page.keyboard.press("Tab");
    await expect(page.getByRole('button', { name: 'Generate File', excat: true }).first()).toBeEnabled()
    await expect(page.locator('button#createTxt')).toBeEnabled();
    await page.locator('button#createTxt').click();
    const downloadLink = page.locator('a#link-to-download');
    const [download] = await Promise.all([
        page.waitForEvent('download'),
        downloadLink.click()
    ])
    await download.saveAs(`downloads/${download.suggestedFilename()}`);
    console.log(`Downloaded File Name is : ${download.suggestedFilename()}`);
})


test("TC056: @browser launch using Playwright", async () => {
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://demo.automationtesting.in/FileDownload.html');
    await page.waitForURL(/automationtesting/);
    await expect(page.locator("img[src='original.png']")).toBeVisible({ timeout: 5000 });
    await page.getByText('Automation Demo Site').waitFor({ state: 'visible', timeout: 2000 });

    await page.screenshot({ path: 'screenshots/screenshot.png', fullPage: true });
    await browser.close();
})


test('TC057: @routewait page.route() + waitForResponse() + Promise.all()', async ({ page }) => {
    // page.route() → intercept/modify a network request
    // page.waitForResponse() → wait for a specific API response
    // page.route() is used to intercept network requests, where we can continue, modify, abort, or mock the request.
    // page.waitForResponse() is used to wait for a specific API response and validate its status, URL, headers, or response body.

    // Intercept the API request
    await page.route('**/api/users*', async route => {
        console.log('Request intercepted:', route.request().url());

        // Continue the request
        await route.continue();
    });

    // Wait for API response + trigger the request together
    const [response] = await Promise.all([
        page.waitForResponse(response =>
            response.url().includes('/api/users') &&
            response.request().method() === 'GET' &&
            response.status() === 200
        ),

        page.goto('https://reqres.in/api/users?page=2')
    ]);

    // Validate response
    console.log('Response status:', response.status());
    console.log('Response URL:', response.url());

    expect(response.status()).toBe(200);
});

test('TC058: @popup Handle popup window using playwright', async ({ page }) => {
    await page.goto('https://speedwaytech.co.in/playwrightMultipleWindows.html');
    //page.waitForSelector() is a method that pauses test execution until a specified element appears in the DOM or reaches a specific state
    await page.waitForSelector("#openPlaywright");
    const popupLink = page.getByRole('button', { name: 'Open SpeedwayTech Popup' });

    // 1. Set up the event listener and the action using Promise.all
    const [popup] = await Promise.all([
        page.waitForEvent('popup'),
        popupLink.click()
    ]);

    // 2. Interact with the popup just like a normal page
    await popup.waitForLoadState();
    console.log(await popup.title());

    // Clean up
    await popup.close();
});


test('TC059: @childwindow Handle child window using playwright', async ({ page }) => {
    await page.goto('https://speedwaytech.co.in/playwrightMultipleWindows.html');
    //page.waitForSelector() is a method that pauses test execution until a specified element appears in the DOM or reaches a specific state
    await page.waitForSelector("#openPlaywright");
    const childWindow = page.getByRole('button', { name: 'Open SpeedwayTech Child Window' });

    // 1. Set up the event listener and the action using Promise.all
    const [childPage] = await Promise.all([
        page.waitForEvent('popup'),
        childWindow.click()
    ]);

    // 2. Interact with the child window just like a normal page
    await childPage.waitForLoadState();
    console.log(await childPage.title());
    await childPage.getByRole('button', { name: 'Close Child Window' }).click();
});


test('TC060: @twochildwindow Open Two Child Windows using playwright', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('https://speedwaytech.co.in/playwrightMultipleWindows.html');
    //page.waitForSelector() is a method that pauses test execution until a specified element appears in the DOM or reaches a specific state
    await page.waitForSelector("#openPlaywright");

    const childWindowOne = page.getByRole('button', { name: 'Open Child Window 1' });
    const childWindowTwo = page.getByRole('button', { name: 'Open Child Window 2' });


    // 1. Set up the event listener and the action using Promise.all
    const [childPageOne] = await Promise.all([
        context.waitForEvent('page'),
        childWindowOne.click(),
    ]);

    // 1. Set up the event listener and the action using Promise.all
    const [childPageTwo] = await Promise.all([
        context.waitForEvent('page'),
        childWindowTwo.click(),
    ]);

    // 2. Interact with the child page 1 just like a normal page
    await childPageOne.waitForLoadState();
    console.log(await childPageOne.title());
    await childPageOne.getByRole('button', { name: 'Close Window 1' }).click();


    // 2. Interact with the child page 2 just like a normal page
    await childPageTwo.waitForLoadState();
    console.log(await childPageTwo.title());
    await childPageTwo.getByRole('button', { name: 'Close Window 2' }).click();
});


test('TC061: @frame page.frame() for named frames using playwright', async ({ page }) => {
    await page.goto('https://letcode.in/frame');
    //page.waitForSelector() is a method that pauses test execution until a specified element appears in the DOM or reaches a specific state
    await page.waitForSelector("//h1[text()='Frame']");
    const frameLoc = page.frame('firstFr');
    const innerFrame = frameLoc.frameLocator("iframe[title='Inner Frame']");

    const nameLoc = frameLoc.getByPlaceholder("Enter name");
    await nameLoc.fill('Avinash');

    let enteredText = await nameLoc.inputValue();
    console.log(enteredText);

    await frameLoc.getByPlaceholder("Enter email").fill('B');



    let messageText = await frameLoc.locator("div[class*='bg-emerald-50']").textContent();
    console.log(messageText);
    expect(messageText).toContain(enteredText);
    if (messageText?.includes(enteredText)) {
        console.log("value matches");
    }
    else {
        console.log("value don't match");
    }

    await innerFrame.getByPlaceholder("Enter email").fill('avi.@gmail.com');
    await page.locator("a[href*='video']").click();

});

test('TC062: @utilselectdropdown Select product sort option', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');
    logger.info("Navigated to Sauce Demo");
    // Login
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    logger.info("Logged in successfully");

    // Locate dropdown
    //<select class="product_sort_container" aria-label="Sort products">
    //works because aria-label provides the accessible label for the <select> element.
    const sortDropdown = page.getByLabel('Sort products');
    logger.info("Located sort dropdown");

    // Use utility function
    await selectDropDownOption(sortDropdown, 'lohi');
    logger.info("Selected 'lohi' option");

    // Validation
    await expect(sortDropdown).toHaveValue('lohi');
    logger.info("Validation passed: Sort option is correctly selected");
});

test('TC063: @fulfill route.fulfill + waitForResponse + Promise.all', async ({ page }) => {

    // Intercept /api/users request
    await page.route('**/api/users**', async route => {

        console.log('Intercepted:', route.request().url());

        // Mock the API response
        await route.fulfill({
            status: 200,
            // ContentType: 'application/json',
            Accept: 'application/json',
            body: JSON.stringify({
                page: 1,
                data: [
                    { id: 1, first_name: 'Avinash' },
                    { id: 2, first_name: 'Test User' }
                ]
            })
        });
    });

    // Wait for response and trigger request simultaneously
    const [response] = await Promise.all([
        page.waitForResponse(response =>
            response.url().includes('/api/users') &&
            response.request().method() === 'GET' &&
            response.status() === 200
        ),

        page.goto('https://reqres.in/api/users?page=2')
    ]);

    const body = await response.json();

    console.log('Status:', response.status());
    console.log('Body:', body);

    expect(response.status()).toBe(200);
    expect(body.data[0].first_name).toBe('Avinash');
});


test('TC064: @APIVAL Modify request header', async ({ page }) => {

    await page.route('**/*', async route => {

        const request = route.request();

        // Modify only the request you want
        if (request.url().includes('inventory.html')) {

            console.log('Request intercepted:', request.url());

            await route.continue({
                headers: {
                    ...request.headers(),
                    'x-test-mode': 'true'
                }
            });

        } else {
            await route.continue();
        }
    });

    await page.goto('https://www.saucedemo.com/');

    await page.getByLabel('Username').fill('standard_user');
    await page.getByLabel('Password').fill('secret_sauce');

    await page.getByRole('button', { name: 'Login' }).click();

    // Validate final UI
    await expect(page.getByText('Swag Labs')).toBeVisible();

    console.log('Login successful');
});

test('TC065: @paymentfail Mock Payment API failure', async ({ page }) => {

    await page.route('**/status/500', async route => {


        console.log('Payment API intercepted', route.request().url());

        // Fulfill the request directly inside the block using the shorthand 'json' property instead of json.stringify()
        await route.fulfill({
            status: 500,
            json: {
                error: 'Payment service unavailable'
            }
        });
    });

    const [response] = await Promise.all([

        page.waitForResponse(response =>
            response.url().includes('/status/500') &&
            response.request().method() === 'GET' &&
            response.status() === 500
        ),

        page.goto('https://httpbin.org/status/500')
    ]);

    expect(response.status()).toBe(500);

    console.log('Status:', response.status());
});

test('TC066: @routeabort Simulate network failure', async ({ page }) => {

    await page.route('**/status/500', async route => {
        console.log('Request intercepted:', route.request().url());

        await route.abort('failed');
    });

    const error = await page
        .goto('https://httpbin.org/status/500')
        .catch(error => error);

    expect(error.message).toContain('net::ERR_FAILED');

    console.log('Network failure simulated successfully');
});



test('TC067: @loginhelper login using helper function', async ({ page }) => {
    await page.goto(process.env.BaseUrl);
    await loginHelper(page, process.env.user_name, process.env.password);
    await expect(page).toHaveURL(/inventory/);
});


test('TC068: @railyatriutils To verify date generation from utils', async ({ page }) => {
    await page.goto('https://www.railyatri.in/');

    await expect(page).toHaveTitle(/RailYatri/);

    await expect(page.locator("//img[@title='RailYatri'] [@alt='RailYatri Logo']").first()).toBeVisible();
    await expect(page.getByRole('link', { name: 'RailYatri Logo' }).first()).toBeVisible();

    await page.pause();
    // 6. Open the journey Date calendar & search for future date
    const tomorrowDay = getTomorrowDate();
    console.log(tomorrowDay);

    const dateField = page.locator('.verticalStyle_dateFieldLable__9JaUR');
    await dateField.click();

    const tomorrowButton = page.locator(`//button[normalize-space()='${tomorrowDay}']`);
    await tomorrowButton.click();
})

test('TC068: @networkcapture Capture network requests and responses', async ({ page }) => {
    page.on('request', async request => {
        console.log('Request URL:', request.url());
        console.log('Request Method:', request.method());
    });

    page.on('response', async response => {
        console.log('Response URL:', response.url());
        console.log('Status:', response.status());
    });

    await page.goto('https://www.saucedemo.com/');
});

test('TC069: @networkcapture1 Capture network requests and responses using waitForRequest & waitForResponse', async ({ page }) => {

    // Register listeners to capture network requests
    page.on('request', request => {
        console.log('Request URL:', request.url());
        console.log('Request Method:', request.method());
    });

    // Register listeners to capture network responses
    page.on('response', response => {
        console.log('Response URL:', response.url());
        console.log('Status:', response.status());
    });

    // Start waiting for a specific request before navigation
    const [request, response] = await Promise.all([
        page.waitForRequest(request =>
            request.url().includes('saucedemo.com')
        ),

        page.waitForResponse(response =>
            response.url().includes('saucedemo.com')
        ),
        page.goto('https://www.saucedemo.com/')
    ])

    // Print the captured request and response details
    console.log('Captured Request URL:', request.url());
    console.log('Captured Request Method:', request.method());

    console.log('Captured Response URL:', response.url());
    console.log('Captured Response Status:', response.status());

});


//within() - Combine two locators you already have - reading in the natural order. "this button, within that dialog"
//within() lets you find a child element within a specified parent locator
//One key advantage of within() is that relative locators such as .nth() are evaluated separately within each matched parent.
test('TC070: @within test for locator.within()', async ({ page }) => {

    await page.goto(process.env.BaseUrl);
    await page.locator("//input[@id='user-name']").fill(process.env.user_name);
    await page.locator("//input[@placeholder='Password']").fill(process.env.password);
    await page.locator("//input[@name='login-button']").click();
    await page.locator('#react-burger-menu-btn').click();
    //Before
    // const menuList = page.locator('.bm-item-list');
    // await menuList.getByRole('link', {name: 'About'}).click();

    //or , with an existing locator(parent-first order)
    // await menuList.locator('#about_sidebar_link').click();

    //After using locator.within()
    const menuList = page.locator('.bm-item-list');
    const aboutLink = page.getByRole('link', { name: 'About' });
    //within() - Combine two locators you already have - reading in the natural order
    // "this button, within that dialog"
    await aboutLink.within(menuList).click();
})


test('TC072: @withinNth Another example with HTML tables', async ({ page }) => {
    await page.goto('https://www.w3schools.com/html/html_tables.asp');
    //before
    const tableRow = page.locator("table[class='ws-table-all'] tr:nth-child(2)");
    await expect(tableRow).toContainText('Germany');

    // .nth(1) is zero-based, while CSS :nth-child(2) is one-based and counts an element's position among its siblings. 
    // They select the second row in the example, but their indexing rules are different.
    //After using locator.within()
    const tableRows = page.locator("table[class='ws-table-all'][id='customers']");
    const tableRowTwo = page.locator("tr").nth(1).within(tableRows)
    await expect(tableRowTwo).toBeVisible();
    console.log(await tableRowTwo.textContent());
    console.log(await tableRowTwo.innerText());
})

test('TC073: @selectdrop Selectdropdown practice', async ({ page }) => {
    await page.goto('https://automationtesting.co.uk/dropdown.html#');
    const dropdown = page.getByRole('combobox');
    await dropdown.selectOption('bmw');
    await page.waitForTimeout(4000);
    await dropdown.selectOption({ label: 'Honda' });
    await page.waitForTimeout(4000);
    await dropdown.selectOption({ index: 5 });
})

test('TC074: @multidrop standard Multi Selectdropdown practice as listbox', async ({ page }) => {
    await page.goto('https://demoqa.com/select-menu');
    // const multiDropdown = page.locator('#cars');
    console.log(await page.getByRole('listbox').count());
    const multiDropdown = page.getByRole('listbox');
    await page.pause();
    await multiDropdown.selectOption(['volvo', 'saab', 'opel']);
})

test('TC075: @custmultidrop customized Multi Selectdropdown practice without select tag', async ({ page }) => {
    await page.goto('https://www.htmlelements.com/demos/dropdownlist/multiple-selection/index.htm');
    const multiDropdown = page.getByRole('button', { name: 'Select items' });
    await multiDropdown.click();
    await page.pause();
    await page.getByText('Breve').click();
    await page.getByText('Cortado').click();
})

test('TC076: @dropdownstest customized Multi Selectdropdown practice without select tag', async ({ page }) => {
    await page.goto('https://toscaautomation.com/practice/lists-and-dropdowns/?utm_source=chatgpt.com');

    //Single select
    await page.getByRole('button', { name: 'Choose one' }).click();
    await page.getByText('Playwright').click();
    await expect(page.locator('button#single-toggle')).toHaveText('Playwright');

    await page.pause();
    //multi-select
    console.log(await page.getByRole('listbox').count());

    await page.getByRole('listbox').nth(0).waitFor();
    const multiSelect = page.getByRole('listbox').nth(0)


    await multiSelect.getByText('CI/CD integration').click();
    await multiSelect.getByText('Visual testing').click();
    await multiSelect.getByText('API testing').click();

    //Since you're selecting an option from a custom multi-select listbox, use its accessible role and name.
    await multiSelect.getByRole('option', { name: 'CI/CD integration' }).click();
    await multiSelect.getByRole('option', { name: 'Visual testing' }).click();
    await multiSelect.getByRole('option', { name: 'API testing' }).click();

    //native multi-select
    const nativeMulti = page.getByTestId('native-multiselect')
    await nativeMulti.selectOption('functional');
    await nativeMulti.selectOption({ label: 'Exploratory testing' });
    await nativeMulti.selectOption({ index: 4 });
})


test('TC075: @multidropdownstest ', async ({ page }) => {
    await page.goto('https://qaplayground.com/practice/dropdowns?utm_source=chatgpt.com');
    //Select Fruit by Visible Text
    const fruitDropdown = page.getByRole('combobox', { name: 'Select Fruit', exact: true })
    await fruitDropdown.selectOption('orange');
    await expect(page.getByTestId('result-s01')).toContainText('Orange');


    //Multi-Select Superheroes
    const superDropdown = page.getByTestId('heroSelect');
    await superDropdown.selectOption(['ant-man', 'the-avengers']);

    //Custom Dropdown Listbox
    // await page.getByRole('button', {name:'Choose priority', exact: true}).click();
    await page.getByTestId('priorityDropdownTrigger').click();
    // await page.getByRole('button', {name:'Medium Priority', exact: true}).click();
    await page.locator("button[data-priority-id='priority-medium']").click();

    //Searchable City Combobox
    //  await page.getByRole('listbox', {name:'Search city', exact: true}).click();
    //  await page.getByRole('button', {name:'Bengaluru', exact: true}).click();
    await page.getByTestId('citySearch').click();
    await page.locator("button[data-city-id='city-bengaluru']").click();

})


test('TC076: @screenshot ', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.screenshot({ path: "screenshots/saucedemopage.png", fullpage: true });
    await page.getByTestId('login-button').screenshot({ path: "screenshots/loginbutton.png" });
})


//Browser authentication state & reuse sessions
test('TC077: @saveauthbrowstate Login and save authentication state', async ({ page }) => {
    // await page.pause();
    await page.goto(process.env.BaseUrl);
    await page.locator("//input[@id='user-name']").fill(process.env.user_name);
    await page.locator("//input[@placeholder='Password']").fill(process.env.password);
    await page.locator("//input[@name='login-button1']").click();
    // Verify successful login
    await expect(page).toHaveURL(/inventory\.html/);
    // Save browser authentication state
    await page.context().storageState({
        path: 'playwright/.auth/user.json'
    });
    logger.info('Authentication state saved successfully');
})

test('TC078: @authreuse Reuse saved authentication browser state', async ({ browser }) => {

    const context = await browser.newContext({
        storageState: 'playwright/.auth/user.json'
    });
    const page = await context.newPage();
    await page.goto('https://www.saucedemo.com/inventory.html');
    await page.waitForURL(/inventory/);

    await expect(page).toHaveURL(/inventory\.html/);

    await expect(page.getByText('Products', { exact: true })).toBeVisible();

    console.log('Login successful using saved authentication state');
});
//or with try & finally block to ensure context closure
// test('TC078: @authreuse Reuse saved authentication browser state', async ({ browser }) => {
//     const context = await browser.newContext({
//         storageState: 'playwright/.auth/user.json'
//     });

//     try {
//         const page = await context.newPage();

//         // Navigate directly to the page that requires authentication
//         await page.goto('https://www.saucedemo.com/inventory.html');

//         await expect(page).toHaveURL(/inventory\.html/);
//         await expect(page.getByText('Products', { exact: true })).toBeVisible();
//     } finally {
//         await context.close();
//     }
// });


test('TC079: @multiplefileupload Handle multiple file uploads', async ({ page }) => {
    await page.goto('https://www.playwrightautomation.com/practice.html');
    const multipleFileInput = page.locator('input#upload-multiple');
    await multipleFileInput.waitFor({ state: 'visible' });
    await multipleFileInput.scrollIntoViewIfNeeded();
    // const filesToUpload =  [
    //     'testdata/sample.txt',
    //     'testdata/exceltestdata.xlsx',
    //     'testdata/sauce-demo-user.json'
    // ];
    // Define file paths relative to the project root
    //path.resolve() - in JavaScript converts a path into an absolute file path. In Playwright, it is useful when uploading files, downloading files, or reading test data.
    // This converts the relative path to an absolute path before passing it to Playwright
    //path.resolve() does not check whether the file exists. It constructs the absolute path.
    const filesToUpload = [
        path.resolve('testdata/sample.txt'),
        path.resolve('testdata/exceltestdata.xlsx'),
        path.resolve('testdata/sauce-demo-user.json')
    ];

        // const filesToUpload = path.resolve('testdata/sample.txt')

    await multipleFileInput.setInputFiles(filesToUpload);

    await expect(page.locator('p#upload-multiple-status')).toContainText(/Files Uploaded Successfully/);
});


test('TC080: @pagelaunch Launch the page directly from browser context as browser.newPage()', async ({ browser }) => {
    const page = await browser.newPage();
    await page.goto('https://www.playwrightautomation.com/practice.html');


});

test('TC081: @bearertoken Bearer Token validation', async ({ request }) => {

    // Example token for testing HTTP headers
    const token = 'practice-test-token';

    // Send an API request with the Bearer token
    const response = await request.get('https://httpbin.org/bearer', {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    // Validate the response
    expect(response.status()).toBe(200);

    expect (response.ok()).toBeTruthy();
    expect(response).toBeOK();

    const data = await response.json();
// 1. Print the JavaScript object
console.log(data);

// 2. Print the object as formatted JSON
console.log(JSON.stringify(data, null, 2));

// 3. Access the token directly from the object
console.log(data.token);

// 4. Convert the object to a JSON string
const jsonDat = JSON.stringify(data);
console.log(jsonDat);

// 5. Parse the JSON string back into an object
const parsedData = JSON.parse(jsonDat);
console.log(parsedData.token);


    expect(data.authenticated).toBe(true);
    expect(data.token).toBe(token);

    console.log('Bearer token authentication validated successfully');

});

//Demo test not a actual working example
test('TC082: @bearertokentest Bearer Token validation', async ({ request }) => {

    // Step 1: Authenticate and obtain a token
    const loginResponse = await request.post(
        'https://your-api-url.com/auth/login',
        {
            data: {
                username: process.env.API_USERNAME,
                password: process.env.API_PASSWORD
            }
        }
    );

    expect(loginResponse.ok()).toBeTruthy();

    const loginData = await loginResponse.json();
    const token = loginData.accessToken;

    expect(token).toBeTruthy();

    // Step 2: Send the token to a protected endpoint
    const response = await request.get(
        'https://your-api-url.com/api/protected',
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    expect(response.status()).toBe(200);

});



test("TC083: @allcontent allTextContent(), all() & allInnerText functions which returns arrays using playwright", async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");
    await expect(page).toHaveTitle(/Swag Labs/);
    await page.locator("//input[@id='user-name']").fill('standard_user');
    await expect(page.locator("//input[@id='user-name']")).toHaveValue("standard_user");
    await page.locator("//input[@placeholder='Password']").fill('secret_sauce');
    await page.locator("//input[@name='login-button']").click();
    await expect(page).toHaveURL(/inventory\.html/);
    const inventoryItemCount = await page.locator("div.inventory_item").count();
    console.log(inventoryItemCount);
    const inventoryItemList = page.locator("div.inventory_item");
    //allTextContents() = Returns an array of raw text contents
    const allTextArray = await inventoryItemList.allTextContents();
    console.log("-----------------allTextContents()--------");
    console.log(allTextArray);

    //allInnerTexts() = Returns an array of visible text
        const allInnerTextArray = (await inventoryItemList.allInnerTexts()).map(text=>text.trim());
    console.log("------------ allInnerTexts()----------");
    console.log(allInnerTextArray);

    //all() = Returns an array of individual Locator objects
        const itemsList = await inventoryItemList.all();
    console.log("-------all()-----------");
    let totalPrice = 0;
    for(const item of itemsList){
       const itemPrice = await item.locator("div.inventory_item_price").innerText();
       const IndItemPrice = itemPrice.replace('$','');
        console.log(IndItemPrice);
        totalPrice += Number(IndItemPrice);
    }
    console.log(`Total Price of all items ${totalPrice}`)
})


test("TC084: @shadowdom Shadown dom handling using Playwright" , async({page}) => {
await page.goto("https://the-internet.herokuapp.com/shadowdom");
await expect(page).toHaveTitle(/Internet/);
await expect(page.getByRole('heading',{name:'Simple template',exact: true})).toBeVisible();
await expect(page.getByText("Let's have some different text!").first()).toContainText('have some different text');
console.log(await page.getByText("Let's have some different text!").first().innerText());
console.log(await page.locator('my-paragraph').count());
const shadowHost = page.locator('my-paragraph').last();
console.log(await shadowHost.textContent());
console.log(await shadowHost.getByText('In a list!').innerText());
})

test("TC085: @shadowtest2 Shadow dom where shadowRoot() is open handling using Playwright", async ({page}) => {
await page.goto("https://playwrightlab.github.io/");
await page.getByRole('link', {name: 'Menu'}).hover();
await expect(page.getByRole('link', {name: 'Shadow DOM', exact: true}).first()).toBeVisible();
await page.getByRole('link', {name: 'Shadow DOM', exact: true}).first().click();
await expect(page.getByTestId("shadowTitle")).toBeVisible();
const shadowHost = page.getByTestId("shadowHost", {exact: true})
//Locate using Shadow Host
await shadowHost.getByRole('textbox', {name: 'Type inside shadow DOM'}).fill('shadow dom');
//Locate an element inside Shadow DOM without using shadow host
// await page.getByRole('textbox', {name: 'Type inside shadow DOM'}).fill('shadow dom');
const entValue = await page.getByRole('textbox', {name: 'Type inside shadow DOM'}).inputValue();
console.log(entValue);
await page.getByRole('button', {name: 'Click Me', exact: true}).click();
await expect(page.getByTestId("shadowResult")).toContainText(entValue);

//Nested Shadow DOM
const outerShadowDom = page.getByTestId("nestedShadowHost");
await expect(outerShadowDom.getByRole('heading', {name: 'Outer Shadow DOM'})).toBeVisible();
const InnerShadowDom = outerShadowDom.getByTestId("innerHost");
await expect(InnerShadowDom.getByRole('heading', {name: 'Inner Shadow DOM (Nested)'})).toBeVisible();
await InnerShadowDom.getByRole('button', {name: 'Click Inner Button'}).click();
await expect(InnerShadowDom.getByTestId("innerResult")).toContainText("Inner button clicked at");
})
