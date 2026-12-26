import { test, expect } from '../fixtures/testFixtures';

test('User can add an item to the cart', async ({ page, inventoryPage, cartPage }) => {
    // Arrange
    const itemName = 'Sauce Labs Backpack';

    // Act
    await inventoryPage.addItemToCart(itemName);
    await inventoryPage.openCart();

    // Assert
    await page.waitForURL('https://www.saucedemo.com/cart.html');
    await expect(cartPage.cartItems).toContainText(itemName);
});

type CartCase = {
    name: string;
    itemsToAdd: string[];
    itemsToRemove: string[];
    expectedItems: string[];
}

const cases: CartCase[] = [
    {
        name: 'User can add a single item to the cart',
        itemsToAdd: ['Sauce Labs Backpack'],
        itemsToRemove: [],
        expectedItems: ['Sauce Labs Backpack']
    },
    {
        name: 'User can remove an item from the cart',
        itemsToAdd: ['Sauce Labs Backpack'],
        itemsToRemove: ['Sauce Labs Backpack'],
        expectedItems: []
    },
    {
        name: 'User can add multiple items to the cart',
        itemsToAdd: [
            'Sauce Labs Backpack',
            'Sauce Labs Bike Light'
        ],
        itemsToRemove: [],
        expectedItems: [
            'Sauce Labs Backpack',
            'Sauce Labs Bike Light'
        ]
    },
    {
        name: 'User can remove multiple items from the cart',
        itemsToAdd: [
            'Sauce Labs Backpack',
            'Sauce Labs Bike Light'
        ],
        itemsToRemove: [
            'Sauce Labs Backpack',
            'Sauce Labs Bike Light'
        ],
        expectedItems: []
    },
    {
        name: 'User can add all items to the cart',
        itemsToAdd: [
            'Sauce Labs Backpack',
            'Sauce Labs Bike Light',
            'Sauce Labs Bolt T-Shirt',
            'Sauce Labs Fleece Jacket',
            'Sauce Labs Onesie',
            'Test.allTheThings() T-Shirt (Red)'
        ],
        itemsToRemove: [],
        expectedItems: [
            'Sauce Labs Backpack',
            'Sauce Labs Bike Light',
            'Sauce Labs Bolt T-Shirt',
            'Sauce Labs Fleece Jacket',
            'Sauce Labs Onesie',
            'Test.allTheThings() T-Shirt (Red)'
        ]
    },
    {
        name: 'User can remove all items from the cart',
        itemsToAdd: [
            'Sauce Labs Backpack',
            'Sauce Labs Bike Light',
            'Sauce Labs Bolt T-Shirt',
            'Sauce Labs Fleece Jacket',
            'Sauce Labs Onesie',
            'Test.allTheThings() T-Shirt (Red)'
        ],
        itemsToRemove: [
            'Sauce Labs Backpack',
            'Sauce Labs Bike Light',
            'Sauce Labs Bolt T-Shirt',
            'Sauce Labs Fleece Jacket',
            'Sauce Labs Onesie',
            'Test.allTheThings() T-Shirt (Red)'
        ],
        expectedItems: []
    },
    {
        name: 'User can remove some but not all items from the cart',
        itemsToAdd: [
            'Sauce Labs Backpack',
            'Sauce Labs Bike Light',
            'Sauce Labs Bolt T-Shirt',
        ],
        itemsToRemove: [
            'Sauce Labs Bike Light',
            'Sauce Labs Bolt T-Shirt'
        ],
        expectedItems: [
            'Sauce Labs Backpack'
        ]
    }
];

cases.forEach(({ name, itemsToAdd, itemsToRemove, expectedItems }) => {
    test(name, async ({ page, inventoryPage, cartPage }) => {
        // Act
        for (const item of itemsToAdd) {
            await inventoryPage.addItemToCart(item);
        }

        for (const item of itemsToRemove) {
            await inventoryPage.removeItemFromCart(item);
        }

        await inventoryPage.openCart();

        // Assert
        await page.waitForURL('https://www.saucedemo.com/cart.html');
        await expect(cartPage.cartItems).toHaveCount(expectedItems.length);
        await expect(cartPage.cartItemNames).toHaveText(expectedItems);
    });
});
