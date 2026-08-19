import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { LoginPage } from '../../Pages/Login_Page';
import { DashboardPage } from '../../Pages/Dashboard_Page';
import { MasterDataPage } from '../../Pages/MasterData/MasterData_Page';
import { GmtWaistMasterPage } from '../../Pages/MasterData/GmtWaistMaster_Page';
import { loginTestData } from '../../testData/loginTestData';
import { gmtWaistMasterTestData } from '../../testData/gmtWaistMasterTestData';
import { CustomWorld } from './hooks';

function waistPage(world: CustomWorld): GmtWaistMasterPage {
    return new GmtWaistMasterPage(world.page);
}

Given('I am logged in and on the GMT Waist Master page', async function (this: CustomWorld) {
    const loginPage = new LoginPage(this.page);
    const dashboardPage = new DashboardPage(this.page);
    const masterDataPage = new MasterDataPage(this.page);

    await loginPage.goto(loginTestData.baseUrl);
    await loginPage.clickSignInEntryWithExistingSession();
    await loginPage.expectWelcomeMessage();

    await dashboardPage.openApp('Master Data');
    await masterDataPage.openMaster('GMT Waist Master');
    await waistPage(this).expectResultsSummaryVisible();
});

When('I search for waist {string}', async function (this: CustomWorld, code: string) {
    await waistPage(this).search(code);
});

When('I open the waist {string}', async function (this: CustomWorld, code: string) {
    await waistPage(this).openWaistRow(code);
});

When('I fill in the new waist form with valid details', async function (this: CustomWorld) {
    await waistPage(this).fillWaistForm(gmtWaistMasterTestData.newWaist);
});

When('I fill in the new waist form with a duplicate code', async function (this: CustomWorld) {
    await waistPage(this).fillWaistForm(gmtWaistMasterTestData.duplicateWaist);
});

When('I update the waist description field', async function (this: CustomWorld) {
    await this.page.fill('#description', gmtWaistMasterTestData.descriptionUpdate);
});

Then('I should see the waist master grid with results', async function (this: CustomWorld) {
    await waistPage(this).expectResultsSummaryVisible();
});

Then('I should see {string} in the waist results', async function (this: CustomWorld, code: string) {
    await waistPage(this).expectWaistVisible(code);
});

Then('the new waist should appear in the waist list', async function (this: CustomWorld) {
    const { waistCode } = gmtWaistMasterTestData.newWaist;
    await waistPage(this).search(waistCode);
    await waistPage(this).expectWaistVisible(waistCode);
});

Then('the waist description field should reflect the updated value', async function (this: CustomWorld) {
    await expect(this.page.locator('#description')).toHaveValue(gmtWaistMasterTestData.descriptionUpdate);
});

Then('I should see the waist required field errors', async function (this: CustomWorld) {
    await waistPage(this).expectRequiredFieldErrorsVisible();
});

Then('I should be back on the waist list', async function (this: CustomWorld) {
    await waistPage(this).expectResultsSummaryVisible();
});

Then('the waist code field should not accept more than 5 characters', async function (this: CustomWorld) {
    await waistPage(this).expectCodeFieldTruncatesAt5Characters();
});

Then('I should see the duplicate waist code error', async function (this: CustomWorld) {
    await waistPage(this).expectDuplicateCodeErrorVisible();
});

Then('no new waist should be created', async function (this: CustomWorld) {
    // this proves the duplicate submission didn't create a second record -
    // W26 itself already legitimately exists, so we check for its description instead
    await waistPage(this).expectWaistNotCreated(gmtWaistMasterTestData.duplicateWaist.description);
});
