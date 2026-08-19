import { Given, When, Then } from '@cucumber/cucumber';
import { LoginPage } from '../../Pages/Login_Page';
import { DashboardPage } from '../../Pages/Dashboard_Page';
import { MasterDataPage } from '../../Pages/MasterData/MasterData_Page';
import { CompanyMasterPage } from '../../Pages/MasterData/CompanyMaster_Page';
import { loginTestData } from '../../testData/loginTestData';
import { companyMasterTestData } from '../../testData/companyMasterTestData';
import { CustomWorld } from './hooks';

function companyPage(world: CustomWorld): CompanyMasterPage {
    return new CompanyMasterPage(world.page);
}

Given('I am logged in and on the Company Master page', async function (this: CustomWorld) {
    const loginPage = new LoginPage(this.page);
    const dashboardPage = new DashboardPage(this.page);
    const masterDataPage = new MasterDataPage(this.page);

    await loginPage.goto(loginTestData.baseUrl);
    await loginPage.clickSignInEntryWithExistingSession();
    await loginPage.expectWelcomeMessage();

    await dashboardPage.openApp('Master Data');
    await masterDataPage.openMaster('Company Master');
    await companyPage(this).expectResultsSummaryVisible();
});

Given('I have created a company to toggle', async function (this: CustomWorld) {
    const { companyName } = companyMasterTestData.companyToToggle;
    await this.page.locator('button:has-text("New Company")').click();
    await companyPage(this).fillCompanyForm(companyMasterTestData.companyToToggle);
    await this.page.locator('button:has-text("Create")').click();
    await companyPage(this).search(companyName);
    await companyPage(this).expectCompanyVisible(companyName);
});

When('I search for company {string}', async function (this: CustomWorld, name: string) {
    await companyPage(this).search(name);
});

When('I open the company {string}', async function (this: CustomWorld, name: string) {
    await companyPage(this).openCompanyRow(name);
});

When('I open the company to toggle', async function (this: CustomWorld) {
    const { companyName } = companyMasterTestData.companyToToggle;
    await companyPage(this).search(companyName);
    await companyPage(this).openCompanyRow(companyName);
});

When('I fill in the new company form with valid details', async function (this: CustomWorld) {
    await companyPage(this).fillCompanyForm(companyMasterTestData.newCompany);
});

When('I fill in the new company form with a duplicate company code', async function (this: CustomWorld) {
    await companyPage(this).fillCompanyForm({
        ...companyMasterTestData.newCompany,
        companyCode: companyMasterTestData.duplicateCompanyCode,
    });
});

When('I update the company name field', async function (this: CustomWorld) {
    await this.page.fill('#companyName', companyMasterTestData.companyNameUpdate);
});

When('I search for the updated company name', async function (this: CustomWorld) {
    await companyPage(this).search(companyMasterTestData.companyNameUpdate);
});

When('I refresh the company list', async function (this: CustomWorld) {
    await companyPage(this).clickRefresh();
});

Then('I should see the company master grid with results', async function (this: CustomWorld) {
    await companyPage(this).expectResultsSummaryVisible();
});

Then('I should see {string} in the company results', async function (this: CustomWorld, name: string) {
    await companyPage(this).expectCompanyVisible(name);
});

Then('the new company should appear in the company list', async function (this: CustomWorld) {
    const { companyName } = companyMasterTestData.newCompany;
    await companyPage(this).search(companyName);
    await companyPage(this).expectCompanyVisible(companyName);
});

Then("the company to toggle's status should be {string} in the list", async function (this: CustomWorld, status: string) {
    const { companyName } = companyMasterTestData.companyToToggle;
    await companyPage(this).search(companyName);
    await companyPage(this).expectRowStatus(companyName, status);
});


Then('the updated company name should appear in the company results', async function (this: CustomWorld) {
    await companyPage(this).expectCompanyVisible(companyMasterTestData.companyNameUpdate);
});

Then('I should see the company required field errors', async function (this: CustomWorld) {
    await companyPage(this).expectRequiredFieldErrorsVisible();
});

Then('I should be back on the company list', async function (this: CustomWorld) {
    await companyPage(this).expectResultsSummaryVisible();
});

Then('I should see the duplicate company code error', async function (this: CustomWorld) {
    await companyPage(this).expectDuplicateCodeErrorVisible();
});
