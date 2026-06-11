import { Page, expect } from '@playwright/test';

export class CheckoutPage {

    constructor(private page: Page) {}

    async fillCheckoutInformation(firstName: string, lastName: string, zip: string) {

        await this.page.fill('#first-name', firstName);
        await this.page.fill('#last-name', lastName);
        await this.page.fill('#postal-code', zip);

        await this.page.click('#continue');
    }

    async finishCheckout() {
        await this.page.click('#finish');
    }

    async validateConfirmationMessage(expected: string) {

    await expect(
        this.page.locator('.complete-header')
    ).toHaveText(expected);
}
}