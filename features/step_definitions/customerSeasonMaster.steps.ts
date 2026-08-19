import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { LoginPage } from '../../Pages/Login_Page';
import { DashboardPage } from '../../Pages/Dashboard_Page';
import { MasterDataPage } from '../../Pages/MasterData/MasterData_Page';
import { CustomerMasterPage } from '../../Pages/MasterData/CustomerMaster_Page';
import { CustomerSeasonMasterPage } from '../../Pages/MasterData/CustomerSeasonMaster_Page';
import { loginTestData } from '../../testData/loginTestData';
import { customerSeasonMasterTestData } from '../../testData/customerSeasonMasterTestData';
import { CustomWorld } from './hooks';

function seasonPage(world: CustomWorld): CustomerSeasonMasterPage {
    return new CustomerSeasonMasterPage(world.page);
}

Given('I am logged in and on the Customer Season Master page', async function (this: CustomWorld) {
    // this.page already has a logged-in session (see hooks.ts), so we just open the
    // app instead of filling in the login form again
    const loginPage = new LoginPage(this.page);
    const dashboardPage = new DashboardPage(this.page);
    const masterDataPage = new MasterDataPage(this.page);

    await loginPage.goto(loginTestData.baseUrl);
    await loginPage.clickSignInEntryWithExistingSession();
    await loginPage.expectWelcomeMessage();

    await dashboardPage.openApp('Master Data');
    await masterDataPage.openMaster('Customer Season Master');
    await seasonPage(this).expectResultsSummaryVisible();
});

Given('I have created a new customer for this season', async function (this: CustomWorld) {
    const masterDataPage = new MasterDataPage(this.page);
    const customerMasterPage = new CustomerMasterPage(this.page);
    const { customerName } = customerSeasonMasterTestData.customerForSeason;

    await masterDataPage.openMaster('Customer Master');
    await customerMasterPage.expectResultsSummaryVisible();
    await this.page.locator('button:has-text("New Customer")').click();
    await customerMasterPage.fillCustomerForm(customerSeasonMasterTestData.customerForSeason);
    await this.page.locator('button:has-text("Create")').click();
    await customerMasterPage.search(customerName);
    await customerMasterPage.expectCustomerVisible(customerName);

    // back to Customer Season Master to continue the scenario
    await masterDataPage.openMaster('Customer Season Master');
    await seasonPage(this).expectResultsSummaryVisible();
});

When('I search seasons for customer {string}', async function (this: CustomWorld, customerName: string) {
    await seasonPage(this).search(customerName);
});

When('I open the {string} season for customer {string}', async function (this: CustomWorld, seasonCode: string, customerName: string) {
    await seasonPage(this).openSeasonRowByCustomerAndCode(customerName, seasonCode);
});

When('I update the season description field', async function (this: CustomWorld) {
    await this.page.fill('#seasonName', customerSeasonMasterTestData.seasonDescriptionUpdate);
});

When('I select the created customer for the season', async function (this: CustomWorld) {
    const { customerName } = customerSeasonMasterTestData.customerForSeason;
    await seasonPage(this).selectCustomer(customerName);
});

When('I fill in the new season form with valid details', async function (this: CustomWorld) {
    await seasonPage(this).fillSeasonForm(customerSeasonMasterTestData.newSeason);
});

When('I open the newly created season', async function (this: CustomWorld) {
    // the previous "Then the new season should appear" step already searched and
    // filtered the grid down to this one row
    const { description } = customerSeasonMasterTestData.newSeason;
    await seasonPage(this).openSeasonRow(description);
});

When('I select the season row checkbox', async function (this: CustomWorld) {
    const { description } = customerSeasonMasterTestData.newSeason;
    await seasonPage(this).selectRowCheckbox(description);
});

When('I click the Approve toolbar button', async function (this: CustomWorld) {
    await seasonPage(this).clickApproveToolbarButton();
});

When('I click the delete icon for the season', async function (this: CustomWorld) {
    const { seasonCode } = customerSeasonMasterTestData.newSeason;
    await seasonPage(this).clickDeleteIcon(seasonCode);
});

When('I confirm the delete', async function (this: CustomWorld) {
    await seasonPage(this).confirmDelete();
});

Then('I should see the required field errors for the season form', async function (this: CustomWorld) {
    await seasonPage(this).expectRequiredFieldErrorsVisible();
});

Then('the new season should appear in the season list', async function (this: CustomWorld) {
    const { description } = customerSeasonMasterTestData.newSeason;
    await seasonPage(this).search(description);
    await seasonPage(this).expectSeasonVisible(description);
});

Then('the season status should be {string}', async function (this: CustomWorld, status: string) {
    const { description } = customerSeasonMasterTestData.newSeason;
    await seasonPage(this).expectRowStatus(description, status);
});

Then('the season should no longer appear in the list', async function (this: CustomWorld) {
    const { description } = customerSeasonMasterTestData.newSeason;
    await seasonPage(this).expectSeasonNotVisible(description);
});

Then('the season description field should reflect the updated value', async function (this: CustomWorld) {
    await expect(this.page.locator('#seasonName')).toHaveValue(customerSeasonMasterTestData.seasonDescriptionUpdate);
});
