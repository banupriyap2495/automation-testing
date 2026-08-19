import { test } from '@playwright/test';
import { LoginPage } from '../Pages/Login_Page';
import { loginTestData } from '../testData/loginTestData';

test('user can sign in with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const { baseUrl, validUser } = loginTestData;

    await loginPage.goto(baseUrl);
    await loginPage.login(validUser.username, validUser.password);
});
