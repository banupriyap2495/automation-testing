import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { LoginPage } from '../../Pages/Login_Page';
import { DashboardPage } from '../../Pages/Dashboard_Page';
import { MasterDataPage } from '../../Pages/MasterData/MasterData_Page';
import { UomMasterPage } from '../../Pages/MasterData/UomMaster_Page';
import { loginTestData } from '../../testData/loginTestData';
import { uomMasterTestData } from '../../testData/uomMasterTestData';
import { CustomWorld } from './hooks';

function uomPage(world: CustomWorld): UomMasterPage {
    return new UomMasterPage(world.page);
}

Given('I am logged in and on the Unit of Measure page', async function (this: CustomWorld) {
    const loginPage = new LoginPage(this.page);
    const dashboardPage = new DashboardPage(this.page);
    const masterDataPage = new MasterDataPage(this.page);

    await loginPage.goto(loginTestData.baseUrl);
    await loginPage.clickSignInEntryWithExistingSession();
    await loginPage.expectWelcomeMessage();

    await dashboardPage.openApp('Master Data');
    await masterDataPage.openMaster('Unit of Measure');
    await uomPage(this).expectResultsSummaryVisible();
});

When('I search for UoM {string}', async function (this: CustomWorld, text: string) {
    await uomPage(this).search(text);
});

When('I open the UoM {string}', async function (this: CustomWorld, text: string) {
    await uomPage(this).openUomRow(text);
});

When('I fill in the new UoM form with valid details', async function (this: CustomWorld) {
    await uomPage(this).fillUomForm(uomMasterTestData.newUom);
});

When('I update the UoM description field', async function (this: CustomWorld) {
    await this.page.fill('#uomName', uomMasterTestData.descriptionUpdate);
});

Then('I should see the UoM master grid with results', async function (this: CustomWorld) {
    await uomPage(this).expectResultsSummaryVisible();
});

Then('I should see {string} in the UoM results', async function (this: CustomWorld, text: string) {
    await uomPage(this).expectUomVisible(text);
});

Then('the new UoM should appear in the UoM list', async function (this: CustomWorld) {
    const { uomCode } = uomMasterTestData.newUom;
    await uomPage(this).search(uomCode);
    await uomPage(this).expectUomVisible(uomCode);
});

Then('the UoM description field should reflect the updated value', async function (this: CustomWorld) {
    await expect(this.page.locator('#uomName')).toHaveValue(uomMasterTestData.descriptionUpdate);
});

Then('the UoM list should show the updated description for {string}', async function (this: CustomWorld, uomCode: string) {
    await uomPage(this).expectRowContainsDescription(uomCode, uomMasterTestData.descriptionUpdate);
});

Then('I should see the UoM required field errors', async function (this: CustomWorld) {
    await uomPage(this).expectRequiredFieldErrorsVisible();
});

Then('I should be back on the UoM list', async function (this: CustomWorld) {
    await uomPage(this).expectResultsSummaryVisible();
});
