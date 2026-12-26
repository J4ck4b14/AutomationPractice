import { Page, Locator } from '@playwright/test';

export class CheckoutPage {
    private readonly page: Page;
    public readonly firstNameInput: Locator;
    public readonly lastNameInput: Locator;
    public readonly postalCodeInput: Locator;
    public readonly cancelButton: Locator;
    public readonly continueButton: Locator;
    public readonly errorMessage: Locator;
    public readonly errorMessageButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.firstNameInput = page.locator('[data-test="firstName"]');
        this.lastNameInput = page.locator('[data-test="lastName"]');
        this.postalCodeInput = page.locator('[data-test="postalCode"]');
        this.cancelButton = page.locator('[data-test="cancel"]');
        this.continueButton = page.locator('[data-test="continue"]');
        this.errorMessage = page.locator('[data-test="error"]');
        this.errorMessageButton = page.locator('[data-test="error-button"]');
    }

    async fillCheckoutInformation(firstName: string, lastName: string, postalCode: string): Promise<void> {
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.postalCodeInput.fill(postalCode);
    }

    async clickContinue(): Promise<void> {
        await this.continueButton.click();
    }

    async clickCancel(): Promise<void> {
        await this.cancelButton.click();
    }

    async getErrorMessageText(): Promise<string> {
        return await this.errorMessage.textContent() || '';
    }

    async clickErrorMessageButton(): Promise<void> {
        await this.errorMessageButton.click();
    }
}