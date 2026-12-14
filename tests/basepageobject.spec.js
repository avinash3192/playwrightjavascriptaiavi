import {test,expect} from '@playwright/test';
import {BaseLoginPage} from '../POM/BaseLoginPage.js';
import { InventoryPage } from '../POM/InventoryPage.js';

test("Base Page Inheritance login test", async({page})=>{
let baseLoginPage = new BaseLoginPage(page);
let inventoryPage = new InventoryPage(page);
await baseLoginPage.baseNavigate();
//returns Promise { <pending> }
// console.log(baseLoginPage.getPageTitle());

//page.title() returns a Promise containing a string, while expect(page).toHaveTitle() accepts a Page object and automatically waits for the title assertion.
////getPageTitle() - It returns a Promise that resolves to the page title string, not a Page object.
// await expect(baseLoginPage.getPageTitle()).toHaveTitle('Swag Labs');
   
    //Method	                  Returns	                 Assertion
// page.title() -	Promise resolving to string	- expect(await page.title()).toBe('Swag Labs')
// expect(page) -	Page object -	await expect(page).toHaveTitle('Swag Labs')

const title = await baseLoginPage.getPageTitle();
expect(title).toBe('Swag Labs');


await expect(baseLoginPage.getPageTitleObj()).toHaveTitle('Swag Labs');
console.log('Login page is loaded successfuly');

await baseLoginPage.validBaseLogin();
console.log('Inventory page is loaded successfuly');

await expect(inventoryPage.getSwagLabsLogoLoc()).toHaveText('Swag Labs');


const invPageTitle = await inventoryPage.getInvPageTitle();
expect(invPageTitle).toContain('Swag');

await expect(inventoryPage.getInvPageTitleObj()).toHaveTitle('Swag Labs');
console.log('Inventory page validated successfuly');
})
