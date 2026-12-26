import { test, expect } from '../fixtures/testFixtures';

test('User can log in with valid credentials', async ({ page, loginPage }) => {
    // Arrange
    const username = 'standard_user';
    const password = 'secret_sauce';

    // Act
    await loginPage.login(username, password);

    // Assert
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
});

type LoginCase = {
    name: string;
    username: string;
    password: string;
    expectedError: string;
}

const cases: LoginCase[] = [
    {
        name: 'User cannot log in with invalid username',
        username: 'invalid_user',
        password: 'secret_sauce',
        expectedError: 'Epic sadface: Username and password do not match any user in this service'
    },
    {
        name: 'User cannot log in with locked out user',
        username: 'locked_out_user',
        password: 'secret_sauce',
        expectedError: 'Epic sadface: Sorry, this user has been locked out.'
    },
    {
        name: 'User cannot log in with invalid password',
        username: 'standard_user',
        password: 'invalid_password',
        expectedError: 'Epic sadface: Username and password do not match any user in this service'
    },
    {
        name: 'User cannot log in with empty username',
        username: '',
        password: 'secret_sauce',
        expectedError: 'Epic sadface: Username is required'
    }
];

cases.forEach(({ name, username, password, expectedError }) => {
    test(name, async ({ page, loginPage }) => {

        // Act
        await loginPage.login(username, password);

        // Assert
        await expect(loginPage.errorMessage).toHaveText(expectedError);
    })
});