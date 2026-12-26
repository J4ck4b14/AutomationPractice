import { test, expect } from '../fixtures/testFixtures';
import { readFile } from 'node:fs/promises';

test('User can download the receipt after completing the checkout process and go to the home page', async ({ checkoutCompletePage }, testInfo) => {
    // Assert that the user is on the checkout complete page
    await expect(checkoutCompletePage.page).toHaveURL('https://www.saucedemo.com/checkout-complete.html');

    // Assert that the receipt download button is visible
    await expect(checkoutCompletePage.downloadReceiptButton).toBeVisible();

    // Click the download receipt button
    const download = await checkoutCompletePage.clickDownloadReceipt();
    const downloadPath = testInfo.outputPath('receipt.pdf');

    // Save the downloaded file to the specified path
    await download.saveAs(downloadPath);
    expect(await download.failure()).toBeNull(); // Ensure the download was successful
    expect(download.suggestedFilename()).toMatch(/\.pdf$/i); // Check that the downloaded file is a PDF

    // Check that the downloaded file is a pdf and is not empty
    const fileBuffer = await readFile(downloadPath);
    expect(fileBuffer.length).toBeGreaterThan(0);
    expect(fileBuffer.toString('utf-8', 0, 5)).toBe('%PDF-'); // Check that the file starts with the PDF header

    // Assert that the back home button is visible
    await expect(checkoutCompletePage.backHomeButton).toBeVisible();

    // Click the back home button
    await checkoutCompletePage.clickBackHome();

    // Assert that the user is redirected to the home page
    await expect(checkoutCompletePage.page).toHaveURL('https://www.saucedemo.com/inventory.html');
});