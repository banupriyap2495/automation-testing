import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { LoginPage } from '../../Pages/Login_Page';
import { DashboardPage } from '../../Pages/Dashboard_Page';
import { MasterDataPage } from '../../Pages/MasterData/MasterData_Page';
import { GmtInseamMasterPage } from '../../Pages/MasterData/GmtInseamMaster_Page';
import { loginTestData } from '../../testData/loginTestData';
import { gmtInseamMasterTestData } from '../../testData/gmtInseamMasterTestData';
import { CustomWorld } from './hooks';

function inseamPage(world: CustomWorld): GmtInseamMasterPage {
    return new GmtInseamMasterPage(world.page);
}

Given('I am logged in and on the GMT Inseam Master page', async function (this: CustomWorld) {
    const loginPage = new LoginPage(this.page);
    const dashboardPage = new DashboardPage(this.page);
    const masterDataPage = new MasterDataPage(this.page);

    await loginPage.goto(loginTestData.baseUrl);
    await loginPage.clickSignInEntryWithExistingSession();
    await loginPage.expectWelcomeMessage();

    await dashboardPage.openApp('Master Data');
    await masterDataPage.openMaster('GMT Inseam Master');
    await inseamPage(this).expectResultsSummaryVisible();
});

When('I search for inseam {string}', async function (this: CustomWorld, code: string) {
    await inseamPage(this).search(code);
});

When('I open the inseam {string}', async function (this: CustomWorld, code: string) {
    await inseamPage(this).openInseamRow(code);
});

When('I fill in the new inseam form with valid details', async function (this: CustomWorld) {
    await inseamPage(this).fillInseamForm(gmtInseamMasterTestData.newInseam);
});

When('I fill in the new inseam form with a duplicate code', async function (this: CustomWorld) {
    await inseamPage(this).fillInseamForm(gmtInseamMasterTestData.duplicateInseam);
});

When('I update the inseam description field', async function (this: CustomWorld) {
    await this.page.fill('#description', gmtInseamMasterTestData.descriptionUpdate);
});

Then('I should see the inseam master grid with results', async function (this: CustomWorld) {
    await inseamPage(this).expectResultsSummaryVisible();
});

Then('I should see {string} in the inseam results', async function (this: CustomWorld, code: string) {
    await inseamPage(this).expectInseamVisible(code);
});

Then('the new inseam should appear in the inseam list', async function (this: CustomWorld) {
    const { inseamCode } = gmtInseamMasterTestData.newInseam;
    await inseamPage(this).search(inseamCode);
    await inseamPage(this).expectInseamVisible(inseamCode);
});

Then('the inseam description field should reflect the updated value', async function (this: CustomWorld) {
    await expect(this.page.locator('#description')).toHaveValue(gmtInseamMasterTestData.descriptionUpdate);
});

Then('I should see the inseam required field errors', async function (this: CustomWorld) {
    await inseamPage(this).expectRequiredFieldErrorsVisible();
});

Then('I should be back on the inseam list', async function (this: CustomWorld) {
    await inseamPage(this).expectResultsSummaryVisible();
});

Then('the inseam code field should not accept more than 5 characters', async function (this: CustomWorld) {
    await inseamPage(this).expectCodeFieldTruncatesAt5Characters();
});

Then('I should see the duplicate inseam code error', async function (this: CustomWorld) {
    await inseamPage(this).expectDuplicateCodeErrorVisible();
});

Then('no new inseam should be created', async function (this: CustomWorld) {
    // this proves the duplicate submission didn't create a second record -
    // IN30 itself already legitimately exists, so we check for its description instead
    await inseamPage(this).expectInseamNotCreated(gmtInseamMasterTestData.duplicateInseam.description);
});
