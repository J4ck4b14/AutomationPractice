import { test, expect } from '../fixtures/testFixtures';

test('The items shown are the ones added to the cart', async ({ checkoutOverviewPage, cartPage }) => {
    // Arrange expected item added to the cart
    const expectedItems = ['Sauce Labs Backpack', 'Sauce Labs Bolt T-Shirt'];

    // Assert that the item name is correct
    await expect(checkoutOverviewPage.item).toHaveText(expectedItems);
});

test('The items price is correct (string)', async ({ checkoutOverviewPage }) => {
    // Arrange expected item prices in string format
    const expectedPrices = ['$29.99', '$15.99'];

    // Assert
    await expect(checkoutOverviewPage.itemPrice).toHaveText(expectedPrices); // Price in string format   
});

test('The subtotal, tax, and total are correct (string)', async ({ checkoutOverviewPage }) => {
    // Assert that the subtotal is correct in string format
    const subtotal = await checkoutOverviewPage.getSubtotal();
    expect(subtotal).toBe('Item total: $45.98');
    
    // Assert that the tax is correct in string format
    const tax = await checkoutOverviewPage.getTax();
    // 8% of 45.98 is 3.6784, rounded to 3.68
    expect(tax).toBe('Tax: $3.68');

    // Assert that the total is correct in string format
    const total = await checkoutOverviewPage.getTotal();
    expect(total).toBe('Total: $49.66');
});

test('User can finish the checkout process', async ({ checkoutOverviewPage, page }) => {
    // Click the finish button
    await checkoutOverviewPage.clickFinish();
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-complete.html');
});

test('User can cancel the checkout process', async ({ checkoutOverviewPage, page }) => {
    // Click the cancel button
    await checkoutOverviewPage.clickCancel();
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
});

function parsePriceInCents(priceString: string): number {
    // Remove the dollar sign and everything that is not a number and convert to a number, then multiply by 100 to avoid floating point precision issues
    // Return an error if no number is found in the string
    if (!/\d/.test(priceString)) {
        throw new Error(`No number found in the price string: ${priceString}`);
    }
    return Math.round(parseFloat(priceString.replace(/[^0-9.]/g, '')) * 100);
}

function calculateExpectedTax(subtotalInCents: number): number {
    // Calculate tax as 8% of the subtotal, rounded to the nearest cent
    return Math.round(subtotalInCents * 0.08);
}

function calculateExpectedTotal(subtotalInCents: number, taxInCents: number): number {
    // Calculate total as subtotal plus tax
    return subtotalInCents + taxInCents;
}

// Multiple test cases for checkout with multiple items in the cart
type ValueCheckoutCase = {
    name: string;
    items: { name: string; price: number }[];
}

const cases : ValueCheckoutCase[] = [
    {
        name: 'User can checkout with multiple items in the cart',
        items: [
            { name: 'Sauce Labs Backpack', price: 2999 },
            { name: 'Sauce Labs Bike Light', price: 999 },
            { name: 'Sauce Labs Bolt T-Shirt', price: 1599 }
        ]
    },
    {
        name: 'User can checkout with a single item in the cart',
        items: [
            { name: 'Sauce Labs Backpack', price: 2999 }
        ]
    }
];

cases.forEach(({ name, items }) => {
    test(name, async ({ page, inventoryPage, cartPage, checkoutPage, checkoutOverviewPage }) => {
        /// Reset the state by removing all items from the cart before starting the test
            // Go to the inventory page
        await checkoutOverviewPage.clickCancel(); // Cancel the checkout overview to go back to inventory
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
        await inventoryPage.openCart(); // Open the cart page
            // Remove all items from the cart before adding new ones
        await cartPage.removeAllItemsFromCart();
            // Back to inventory page to add items
        await cartPage.continueShopping();

        // Add items to the cart
        for (const item of items) {
            await inventoryPage.addItemToCart(item.name);
        }
        // Open the cart page
        await inventoryPage.openCart();
        // From the cart page, proceed to checkout
        await cartPage.goToCheckout();
        // Fill in the checkout information with valid data
        await checkoutPage.fillCheckoutInformation('John', 'Doe', '12345');
        // Click the continue button to proceed to the checkout overview page
        await checkoutPage.clickContinue();

        // Expected subtotal, tax, and total calculations
        const expectedSubtotal = items.reduce((sum, item) => sum + item.price, 0);
        const expectedTax = calculateExpectedTax(expectedSubtotal);
        const expectedTotal = calculateExpectedTotal(expectedSubtotal, expectedTax);

        // Actual subtotal, tax, and total calculations (from the page)
        const actualSubtotal = await checkoutOverviewPage.getSubtotal();
        const actualTax = await checkoutOverviewPage.getTax();
        const actualTotal = await checkoutOverviewPage.getTotal();

        // Parse the actual values to cents for comparison
        const actualSubtotalInCents = parsePriceInCents(actualSubtotal);
        const actualTaxInCents = parsePriceInCents(actualTax);
        const actualTotalInCents = parsePriceInCents(actualTotal);

        // Assert that the actual values match the expected values
        expect(actualSubtotalInCents).toBe(expectedSubtotal);
        expect(actualTaxInCents).toBe(expectedTax);
        expect(actualTotalInCents).toBe(expectedTotal);

        await expect(checkoutOverviewPage.itemPrice).toHaveText(items.map(item => `$${(item.price / 100).toFixed(2)}`));

        // Finish the checkout process
        await checkoutOverviewPage.clickFinish();
        await expect(page).toHaveURL('https://www.saucedemo.com/checkout-complete.html');
    });
});
