import { Page, expect } from '@playwright/test';

export class ProductsPage {

    constructor(private page: Page) {}

    async addBackpackToCart() {

        await this.page
            .locator('#add-to-cart-sauce-labs-backpack')
            .click();
        await this.page.waitForTimeout(500);
    }

    async validateCartBadge() {

        await expect(
            this.page.locator('.shopping_cart_badge')
        ).toHaveText('1');
    }

    async openCart() {

        await this.page
            .locator('.shopping_cart_link')
            .click();
        await this.page.waitForLoadState('domcontentloaded');
    }
}