import { Page, Locator } from '@playwright/test';

export class CheckoutOverviewPage {
    private readonly page: Page;
    public readonly item: Locator;
    public readonly itemPrice: Locator;
    public readonly subtotalLabel: Locator;
    public readonly taxLabel: Locator;
    public readonly totalLabel: Locator;
    private readonly finishButton: Locator;
    private readonly cancelButton: Locator;


    constructor(page: Page) {
        this.page = page;
        this.item = page.locator('[data-test="inventory-item-name"]');
        this.itemPrice = page.locator('[data-test="inventory-item-price"]');
        this.subtotalLabel = page.locator('[data-test="subtotal-label"]');
        this.taxLabel = page.locator('[data-test="tax-label"]');
        this.totalLabel = page.locator('[data-test="total-label"]');
        this.finishButton = page.locator('[data-test="finish"]');
        this.cancelButton = page.locator('[data-test="cancel"]');
    }

    async getItemName(): Promise<string> {
        return await this.item.textContent() || '';
    }

    async getItemPrice(): Promise<number> {
        // Remove the dollar sign, convert to a number and multiply by 100 to avoid floating point precision issues
        return Math.round(parseFloat((await this.itemPrice.textContent() || '0').replace('$', '')) * 100);
    }

    async getSubtotal(): Promise<string> {
        return await this.subtotalLabel.textContent() || '';
    }

    // Hey, quick heads up, taxes are 8%, for the tests
    async getTax(): Promise<string> {
        return await this.taxLabel.textContent() || '';
    }

    async getTotal(): Promise<string> {
        return await this.totalLabel.textContent() || '';
    }

    async clickFinish(): Promise<void> {
        await this.finishButton.click();
    }

    async clickCancel(): Promise<void> {
        await this.cancelButton.click();
    }
}