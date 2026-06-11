import { Then } from '@cucumber/cucumber';
import { CartPage } from '../pages/CartPage';

Then('debería visualizar el producto en el carrito', async function () {

    const cartPage = new CartPage(this.page);

    await cartPage.validateBackpackInCart();
});