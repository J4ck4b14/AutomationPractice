import type { Page, Locator } from '@playwright/test';

export class CartPage {
    private readonly page: Page;
    public readonly cartItems: Locator;
    public readonly cartItemNames: Locator;
    private readonly checkoutButton: Locator;
    private readonly continueShoppingButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.cartItems = page.locator('.cart_item');
        this.cartItemNames = page.locator('.inventory_item_name');
        this.checkoutButton = page.locator('[data-test="checkout"]');
        this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
    }

    async getCartItemsCount(): Promise<number> {
        return await this.cartItems.count();
    }

    async removeAllItemsFromCart(): Promise<void> {
        const removeButtons = this.page.locator('[data-test^="remove-"]');
        const count = await removeButtons.count();
        for (let i = 0; i < count; i++) {
            await removeButtons.nth(0).click(); // Always click the first button since the list updates after each removal
        }
    }

    async goToCheckout(): Promise<void> {
        await this.checkoutButton.click();
    }

    async continueShopping(): Promise<void> {
        await this.continueShoppingButton.click();
    }
};