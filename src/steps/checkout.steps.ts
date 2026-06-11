import { When, Then } from '@cucumber/cucumber';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

When('procede al checkout', async function () {

    const cartPage = new CartPage(this.page);

    await cartPage.checkout();
});

When('agrega un producto al carrito', async function () {

    const { ProductsPage } = require('../pages/ProductsPage');
    const productsPage = new ProductsPage(this.page);

    await productsPage.addBackpackToCart();
    await productsPage.openCart();
});

When('completa la información de compra', async function () {

    const { CheckoutPage } = require('../pages/CheckoutPage');
    const checkoutPage = new CheckoutPage(this.page);

    await checkoutPage.fillCheckoutInformation(
        'Junior',
        'QA',
        '15001'
    );

    await checkoutPage.finishCheckout();
});

Then('debería ver el mensaje de confirmación {string}', async function (message: string) {

    const checkoutPage = new CheckoutPage(this.page);

    await checkoutPage.validateConfirmationMessage(message);
});