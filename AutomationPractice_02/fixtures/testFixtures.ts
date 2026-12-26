import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { CheckoutOverviewPage } from '../pages/CheckoutOverviewPage';
import { CheckoutCompletePage } from '../pages/CheckoutCompletePage';

type Fixtures = {
    loginPage: LoginPage;
    inventoryPage: InventoryPage;
    cartPage: CartPage;
    checkoutPage: CheckoutPage;
    checkoutOverviewPage: CheckoutOverviewPage;
    checkoutCompletePage: CheckoutCompletePage;
};

export const test = base.extend<Fixtures>({
    loginPage: async ({ page }, use) => {
        // Instantiate the LoginPage with the provided page
        const loginPage = new LoginPage(page);
        // Navigate to the login page before using it
        await loginPage.navigate();
        // Provide the loginPage instance to the test
        await use(loginPage);
    },
    inventoryPage: async ({ page, loginPage }, use) => {
        // Ensure the user is logged in before accessing the inventory page
        await loginPage.login('standard_user', 'secret_sauce');
        // Instantiate the InventoryPage with the provided page
        const inventoryPage = new InventoryPage(page);
        // Provide the inventoryPage instance to the test
        await use(inventoryPage);
    },
    cartPage: async ({ page }, use) => {
        // Instantiate the CartPage with the provided page
        const cartPage = new CartPage(page);
        // Provide the cartPage instance to the test
        await use(cartPage);
    },
    checkoutPage: async ({ page, inventoryPage, cartPage }, use) => {
        // Add/remove items to/from the cart as needed for the test
        await inventoryPage.addItemToCart('Sauce Labs Backpack');
        await inventoryPage.addItemToCart('Sauce Labs Bike Light');
        await inventoryPage.removeItemFromCart('Sauce Labs Bike Light');
        await inventoryPage.addItemToCart('Sauce Labs Bolt T-Shirt');
        // Open the cart page
        await inventoryPage.openCart();
        // From the cart page, proceed to checkout
        await cartPage.goToCheckout();
        // Instantiate the CheckoutPage with the provided page
        const checkoutPage = new CheckoutPage(page);
        // Provide the checkoutPage instance to the test
        await use(checkoutPage);
    },
    checkoutOverviewPage: async ({ page, checkoutPage }, use) => {
        // Fill in the checkout information with valid data
        await checkoutPage.fillCheckoutInformation('John', 'Doe', '12345');
        // Click the continue button to proceed to the checkout overview page
        await checkoutPage.clickContinue();
        // Instantiate the CheckoutOverviewPage with the provided page
        const checkoutOverviewPage = new CheckoutOverviewPage(page);
        // Provide the checkoutOverviewPage instance to the test
        await use(checkoutOverviewPage);
    },
    checkoutCompletePage: async ({ page, checkoutOverviewPage }, use) => {
        // Click the finish button to complete the checkout process
        await checkoutOverviewPage.clickFinish();
        // Instantiate the CheckoutCompletePage with the provided page
        const checkoutCompletePage = new CheckoutCompletePage(page);
        // Provide the checkoutCompletePage instance to the test
        await use(checkoutCompletePage);
    }
});

export { expect };