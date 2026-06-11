import { Before, After, setWorldConstructor } from '@cucumber/cucumber';
import { chromium, Browser, BrowserContext, Page } from '@playwright/test';

class World {
    browser!: Browser;
    context!: BrowserContext;
    page!: Page;
}

setWorldConstructor(World);

Before(async function () {

    this.browser = await chromium.launch({
        headless: false
    });

    this.context = await this.browser.newContext();

    this.page = await this.context.newPage();
});

After(async function () {

    await this.browser.close();
});