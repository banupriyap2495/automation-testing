import { Given, When, Then } from '@cucumber/cucumber';
import { LoginPage } from '../../Pages/Login_Page';
import { loginTestData } from '../../testData/loginTestData';
import { CustomWorld } from './hooks';

function loginPage(world: CustomWorld): LoginPage {
    return new LoginPage(world.page);
}

Given('I am on the login page', async function (this: CustomWorld) {
    const page = loginPage(this);
    await page.goto(loginTestData.baseUrl);
    await page.clickSignInEntry();
});

When('I enter valid username and password', async function (this: CustomWorld) {
    const page = loginPage(this);
    const { username, password } = loginTestData.validUser;
    await page.enterUsername(username);
    await page.enterPassword(password);
});

When('I enter invalid username or password', async function (this: CustomWorld) {
    const page = loginPage(this);
    const { username, password } = loginTestData.invalidUser;
    await page.enterUsername(username);
    await page.enterPassword(password);
});

When('I leave the username and password fields empty', async function () {
    // fields are already empty after Given step; nothing to fill in
});

When('I click the login button', async function (this: CustomWorld) {
    await loginPage(this).clickSignInButton();
});

Then('I should be redirected to the dashboard page', async function (this: CustomWorld) {
    await loginPage(this).expectRedirectedAwayFromLogin();
});

Then('I should see a welcome message', async function (this: CustomWorld) {
    await loginPage(this).expectWelcomeMessage();
});

Then('I should see an error message indicating invalid credentials', async function (this: CustomWorld) {
    await loginPage(this).expectInvalidCredentialsError();
});

Then('I should see an error message indicating that fields cannot be empty', async function (this: CustomWorld) {
    await loginPage(this).expectEmptyFieldsRejected();
});
