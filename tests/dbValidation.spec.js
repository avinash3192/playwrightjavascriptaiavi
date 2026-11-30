import { test, expect} from '@playwright/test';
import { db } from '../demo/db.js';

test('Validate Customer UI values against Database', async ({ page }) => {

    // 1. Open application
    await page.goto('http://localhost:3000/customers/101');

    // 2. Capture UI values
    const uiCustomerId = await page.getByTestId('customerId').innerText();

    const uiCustomerName = await page.getByTestId('customerName').innerText();

    const uiEmail = await page.getByTestId('email').innerText();

    const uiStatus = await page.getByTestId('status').innerText();

    // 3. Fetch values from database
    const dbResult = db.prepare(`
        SELECT * FROM Customers
        WHERE CustomerID = ?
    `).get(101);

    // 4. Verify database record exists
    expect(dbResult).toBeDefined();

    // 5. Compare UI and DB values
    expect(uiCustomerId).toBe(String(dbResult.CustomerID));

    expect(uiCustomerName).toBe(dbResult.CustomerName);

    expect(uiEmail).toBe(dbResult.Email);

    expect(uiStatus).toBe(dbResult.Status);

    console.log('UI and DB validation successful!');
});