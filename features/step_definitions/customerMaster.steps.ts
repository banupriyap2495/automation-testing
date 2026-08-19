import { Given, When, Then } from '@cucumber/cucumber';
import { LoginPage } from '../../Pages/Login_Page';
import { DashboardPage } from '../../Pages/Dashboard_Page';
import { MasterDataPage } from '../../Pages/MasterData/MasterData_Page';
import { CustomerMasterPage } from '../../Pages/MasterData/CustomerMaster_Page';
import { loginTestData } from '../../testData/loginTestData';
import { customerMasterTestData } from '../../testData/customerMasterTestData';
import { CustomWorld } from './hooks';

function customerMasterPage(world: CustomWorld): CustomerMasterPage {
    return new CustomerMasterPage(world.page);
}

Given('I am logged in and on the Customer Master page', async function (this: CustomWorld) {
    // this.page already has a logged-in session (see hooks.ts), so we just open the
    // app instead of filling in the login form again
    const loginPage = new LoginPage(this.page);
    const dashboardPage = new DashboardPage(this.page);
    const masterDataPage = new MasterDataPage(this.page);

    await loginPage.goto(loginTestData.baseUrl);
    await loginPage.clickSignInEntryWithExistingSession();
    await loginPage.expectWelcomeMessage();

    await dashboardPage.openApp('Master Data');
    await masterDataPage.openMaster('Customer Master');
    await customerMasterPage(this).expectResultsSummaryVisible();
});

When('I search for customer {string}', async function (this: CustomWorld, customerName: string) {
    await customerMasterPage(this).search(customerName);
});

When('I open the customer {string}', async function (this: CustomWorld, customerName: string) {
    await customerMasterPage(this).openCustomerRow(customerName);
});

When('I fill in the new customer form with valid details', async function (this: CustomWorld) {
    await customerMasterPage(this).fillCustomerForm(customerMasterTestData.newCustomer);
});

When('I fill in the new customer form with an invalid phone, website, and fax', async function (this: CustomWorld) {
    await customerMasterPage(this).fillCustomerForm(customerMasterTestData.invalidPhoneWebsiteFaxCustomer);
});

When('I fill in the new customer form with an invalid email', async function (this: CustomWorld) {
    await customerMasterPage(this).fillCustomerForm(customerMasterTestData.invalidEmailCustomer);
});

When('I update the contact person field', async function (this: CustomWorld) {
    await this.page.fill('#contactPerson', customerMasterTestData.contactPersonUpdate);
});

When('I record the generated customer code', async function (this: CustomWorld) {
    // the previous step already searched by name and filtered the grid down to this one row
    const customerName = customerMasterTestData.newCustomer.customerName;
    this.createdCustomerCode = await customerMasterPage(this).getCustomerCode(customerName);
    console.log('Created customer code:', this.createdCustomerCode);
});

When('I open the newly created customer', async function (this: CustomWorld) {
    const customerName = customerMasterTestData.newCustomer.customerName;
    await customerMasterPage(this).openCustomerRow(customerName);
});

When('I search using the recorded customer code', async function (this: CustomWorld) {
    if (!this.createdCustomerCode) throw new Error('No customer code was recorded earlier in this scenario');
    await customerMasterPage(this).search(this.createdCustomerCode);
});

Then('I should see the customer master grid with results', async function (this: CustomWorld) {
    await customerMasterPage(this).expectResultsSummaryVisible();
});

Then('I should see {string} in the results', async function (this: CustomWorld, customerName: string) {
    await customerMasterPage(this).expectCustomerVisible(customerName);
});

Then('the new customer should appear in the customer list', async function (this: CustomWorld) {
    // search by name first, since the customer code isn't known yet at this point;
    // this also guarantees the row is on the current page no matter how the list is sorted
    const customerName = customerMasterTestData.newCustomer.customerName;
    await customerMasterPage(this).search(customerName);
    await customerMasterPage(this).expectCustomerVisible(customerName);
});

Then('the contact person field should reflect the updated value', async function (this: CustomWorld) {
    await customerMasterPage(this).expectFieldValue('contactPerson', customerMasterTestData.contactPersonUpdate);
});

Then('the created customer should appear in the customer list', async function (this: CustomWorld) {
    if (!this.createdCustomerCode) throw new Error('No customer code was recorded earlier in this scenario');
    await customerMasterPage(this).expectCustomerVisible(this.createdCustomerCode);
});

Then('I should see the required field errors', async function (this: CustomWorld) {
    await customerMasterPage(this).expectRequiredFieldErrorsVisible();
});

Then('I should see the invalid phone number error', async function (this: CustomWorld) {
    await customerMasterPage(this).expectInvalidPhoneError();
});

Then('I should see the invalid website error', async function (this: CustomWorld) {
    await customerMasterPage(this).expectInvalidWebsiteError();
});

Then('I should see the invalid fax number error', async function (this: CustomWorld) {
    await customerMasterPage(this).expectInvalidFaxError();
});

Then('the email field should be invalid', async function (this: CustomWorld) {
    await customerMasterPage(this).expectEmailFieldInvalid();
});

Then('no customer should be created', async function (this: CustomWorld) {
    // the form was cancelled, so check the actual list instead of the (now closed) form
    await customerMasterPage(this).expectCustomerNotCreated(customerMasterTestData.invalidPhoneWebsiteFaxCustomer.customerName);
    await customerMasterPage(this).expectCustomerNotCreated(customerMasterTestData.invalidEmailCustomer.customerName);
});
