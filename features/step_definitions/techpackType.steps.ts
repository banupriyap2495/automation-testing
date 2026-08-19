import { Given, When, Then } from '@cucumber/cucumber';
import { LoginPage } from '../../Pages/Login_Page';
import { DashboardPage } from '../../Pages/Dashboard_Page';
import { MasterDataPage } from '../../Pages/MasterData/MasterData_Page';
import { TechpackTypePage } from '../../Pages/MasterData/TechpackType_Page';
import { loginTestData } from '../../testData/loginTestData';
import { techpackTypeTestData } from '../../testData/techpackTypeTestData';
import { CustomWorld } from './hooks';

function techpackTypePage(world: CustomWorld): TechpackTypePage {
    return new TechpackTypePage(world.page);
}

Given('I am logged in and on the Techpack Type page', async function (this: CustomWorld) {
    const loginPage = new LoginPage(this.page);
    const dashboardPage = new DashboardPage(this.page);
    const masterDataPage = new MasterDataPage(this.page);

    await loginPage.goto(loginTestData.baseUrl);
    await loginPage.clickSignInEntryWithExistingSession();
    await loginPage.expectWelcomeMessage();

    await dashboardPage.openApp('Master Data');
    await masterDataPage.openMaster('Techpack Type');
    await techpackTypePage(this).expectResultsSummaryVisible();
});

When('I search for techpack type {string}', async function (this: CustomWorld, text: string) {
    await techpackTypePage(this).search(text);
});

When('I fill in the new techpack type form with valid details', async function (this: CustomWorld) {
    await techpackTypePage(this).fillTechpackTypeForm(techpackTypeTestData.newTechpackType);
});

When('I fill in the new techpack type form with a duplicate code', async function (this: CustomWorld) {
    await techpackTypePage(this).fillTechpackTypeForm({
        code: techpackTypeTestData.duplicateCode,
        name: 'Duplicate Techpack Type Attempt',
    });
});

When('I open the newly created techpack type', async function (this: CustomWorld) {
    const { name } = techpackTypeTestData.newTechpackType;
    await techpackTypePage(this).search(name);
    await techpackTypePage(this).openTechpackTypeRow(name);
});

When('I toggle skip demand validation', async function (this: CustomWorld) {
    await techpackTypePage(this).toggleSkipDemandValidation();
});

When('I delete the techpack type', async function (this: CustomWorld) {
    const { code } = techpackTypeTestData.newTechpackType;
    await techpackTypePage(this).clickDeleteIcon(code);
    await techpackTypePage(this).confirmDelete();
});

Then('I should see the techpack type grid with results', async function (this: CustomWorld) {
    await techpackTypePage(this).expectResultsSummaryVisible();
});

Then('I should see {string} in the techpack type results', async function (this: CustomWorld, text: string) {
    await techpackTypePage(this).expectTechpackTypeVisible(text);
});

Then('the new techpack type should appear in the list', async function (this: CustomWorld) {
    const { name } = techpackTypeTestData.newTechpackType;
    await techpackTypePage(this).search(name);
    await techpackTypePage(this).expectTechpackTypeVisible(name);
});

Then("the new techpack type's demand validation should show {string}", async function (this: CustomWorld, value: string) {
    const { name } = techpackTypeTestData.newTechpackType;
    await techpackTypePage(this).search(name);
    await techpackTypePage(this).expectNoDemandValidationValue(name, value as 'Yes' | 'No');
});

Then("the new techpack type's demand validation should show {string} in green", async function (this: CustomWorld, value: string) {
    const { name } = techpackTypeTestData.newTechpackType;
    await techpackTypePage(this).search(name);
    await techpackTypePage(this).expectNoDemandValidationValue(name, value as 'Yes' | 'No');
});

Then('the techpack type should no longer appear in the list', async function (this: CustomWorld) {
    const { name } = techpackTypeTestData.newTechpackType;
    await techpackTypePage(this).search(name);
    await techpackTypePage(this).expectTechpackTypeNotVisible(name);
});

Then('I should see the techpack type required field errors', async function (this: CustomWorld) {
    await techpackTypePage(this).expectRequiredFieldErrorsVisible();
});

Then('I should be back on the techpack type list', async function (this: CustomWorld) {
    await techpackTypePage(this).expectResultsSummaryVisible();
});

Then('I should see the duplicate techpack type code error', async function (this: CustomWorld) {
    await techpackTypePage(this).expectDuplicateCodeErrorVisible();
});
