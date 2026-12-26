import { test, expect } from '../fixtures/testFixtures';

test('User can introduce valid values and checkout', async ({ page, checkoutPage }) => {
    // Arrange
    const firstName = 'John';
    const lastName = 'Doe';
    const postalCode = '12345';

    // Act
    await checkoutPage.fillCheckoutInformation(firstName, lastName, postalCode);
    await checkoutPage.clickContinue();

    // Assert
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html');
});

type CheckoutCase = {
    name: string;
    firstname: string;
    lastName: string;
    postalCode: string;
    expectedError: string;
    expectedURL: string;
}

const cases: CheckoutCase[] = [
    {
        name: 'User cannot checkout with empty first name',
        firstname: '',
        lastName: 'Doe',
        postalCode: '12345',
        expectedError: 'Error: First Name is required',
        expectedURL: 'https://www.saucedemo.com/checkout-step-one.html'
    },
    {
        name: 'User cannot checkout with empty last name',
        firstname: 'John',
        lastName: '',
        postalCode: '12345',
        expectedError: 'Error: Last Name is required',
        expectedURL: 'https://www.saucedemo.com/checkout-step-one.html'
    },
    {
        name: 'User cannot checkout with empty postal code',
        firstname: 'John',
        lastName: 'Doe',
        postalCode: '',
        expectedError: 'Error: Postal Code is required',
        expectedURL: 'https://www.saucedemo.com/checkout-step-one.html'
    },
    {
        name: 'When multiple errors, the first error is displayed',
        firstname: '',
        lastName: '',
        postalCode: '',
        expectedError: 'Error: First Name is required',
        expectedURL: 'https://www.saucedemo.com/checkout-step-one.html'
    }
];

cases.forEach(({ name, firstname, lastName, postalCode, expectedError, expectedURL }) => {
    test(name, async ({ page, checkoutPage }) => {
        // Act
        await checkoutPage.fillCheckoutInformation(firstname, lastName, postalCode);
        await checkoutPage.clickContinue();

        // Assert
        await expect(checkoutPage.errorMessage).toHaveText(expectedError);
        await expect(page).toHaveURL(expectedURL);
        
        // Click the error message button to dismiss the error
        await checkoutPage.clickErrorMessageButton();
        await expect(checkoutPage.errorMessage).not.toBeVisible();

        // Click the continue button to complete the checkout process (should not proceed due to errors)
        await checkoutPage.clickContinue();
        await expect(checkoutPage.errorMessage).toHaveText(expectedError);
        await expect(page).toHaveURL(expectedURL);
    })
});