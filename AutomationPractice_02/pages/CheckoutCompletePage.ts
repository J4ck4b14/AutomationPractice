import { Page, Locator, Download } from '@playwright/test';

export class CheckoutCompletePage {
    public readonly page: Page;
    public readonly backHomeButton: Locator;
    public readonly downloadReceiptButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.backHomeButton = page.locator('[data-test="back-to-products"]');
        this.downloadReceiptButton = page.locator('[data-test="generate-pdf-order"]');
    }

    async clickBackHome(): Promise<void> {
        await this.backHomeButton.click();
    }

    async clickDownloadReceipt(): Promise<Download> {
        const downloadPromise = this.page.waitForEvent('download');
        await this.downloadReceiptButton.click();
        return downloadPromise;
    }
}