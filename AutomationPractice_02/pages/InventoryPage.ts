import type { Page, Locator } from '@playwright/test'

export class InventoryPage {
    private readonly page: Page;
    private readonly cartButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.cartButton = page.locator('[data-test="shopping-cart-link"]');
    }

    async addItemToCart(itemName: string): Promise<void> {
        const itemId = itemName.toLowerCase().replace(/\s+/g, '-');
        const addToCartButton = this.page.locator(`[data-test="add-to-cart-${itemId}"]`);
        await addToCartButton.click();
    }

    async removeItemFromCart(itemName: string): Promise<void> {
        const itemId = itemName.toLowerCase().replace(/\s+/g, '-');
        const removeFromCartButton = this.page.locator(`[data-test="remove-${itemId}"]`);
        await removeFromCartButton.click();
    }

    async openCart(): Promise<void> {
        await this.cartButton.click();
    }
}