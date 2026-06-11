import { Given, When, Then } from '@cucumber/cucumber';
import { LoginPage } from '../pages/LoginPage';

Given('el usuario navega a SauceDemo', async function () {

    const loginPage = new LoginPage(this.page);

    await loginPage.navigate();
});


When(
    'inicia sesión con {string} y {string}',
    async function (username: string, password: string) {

        const loginPage = new LoginPage(this.page);

        await loginPage.login(username, password);
    }
);

Given('el usuario inicia sesión correctamente', async function () {

    const loginPage = new LoginPage(this.page);

    await loginPage.navigate();

    await loginPage.login('standard_user', 'secret_sauce');
});

Then('debería visualizar la página de productos', async function () {

    const loginPage = new LoginPage(this.page);

    await loginPage.validateProductsPage();
});

Then('debería visualizar un mensaje de usuario bloqueado', async function () {

    const loginPage = new LoginPage(this.page);

    await loginPage.validateLockedUserMessage();
});