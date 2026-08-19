import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { LoginPage } from '../../Pages/Login_Page';
import { DashboardPage } from '../../Pages/Dashboard_Page';
import { MasterDataPage } from '../../Pages/MasterData/MasterData_Page';
import { VendorMasterPage } from '../../Pages/MasterData/VendorMaster_Page';
import { loginTestData } from '../../testData/loginTestData';
import { vendorMasterTestData } from '../../testData/vendorMasterTestData';
import { CustomWorld } from './hooks';

function vendorMasterPage(world: CustomWorld): VendorMasterPage {
    return new VendorMasterPage(world.page);
}

Given('I am logged in and on the Vendor Master page', async function (this: CustomWorld) {
    const loginPage = new LoginPage(this.page);
    const dashboardPage = new DashboardPage(this.page);
    const masterDataPage = new MasterDataPage(this.page);

    await loginPage.goto(loginTestData.baseUrl);
    await loginPage.clickSignInEntryWithExistingSession();
    await loginPage.expectWelcomeMessage();

    await dashboardPage.openApp('Master Data');
    await masterDataPage.openMaster('Vendor Master');
});

When('I fill in the new vendor form with valid details', async function (this: CustomWorld) {
    await vendorMasterPage(this).fillVendorForm(vendorMasterTestData.newVendor);
});

When('I fill in the new vendor form with an invalid phone, fax, and website', async function (this: CustomWorld) {
    await vendorMasterPage(this).fillVendorForm(vendorMasterTestData.invalidPhoneFaxWebsiteVendor);
});

When('I fill in the new vendor form with an invalid email', async function (this: CustomWorld) {
    await vendorMasterPage(this).fillVendorForm(vendorMasterTestData.invalidEmailVendor);
});

When('I open the newly created vendor', async function (this: CustomWorld) {
    // the previous "Then the new vendor should appear" step already searched and
    // filtered the grid down to this one row
    const { vendorName } = vendorMasterTestData.newVendor;
    await vendorMasterPage(this).openVendorRow(vendorName);
});

When('I search for the newly created vendor', async function (this: CustomWorld) {
    const { vendorName } = vendorMasterTestData.newVendor;
    await vendorMasterPage(this).search(vendorName);
});

When('I search for vendor {string}', async function (this: CustomWorld, vendorName: string) {
    await vendorMasterPage(this).search(vendorName);
});

When('I open the vendor {string}', async function (this: CustomWorld, vendorName: string) {
    await vendorMasterPage(this).openVendorRow(vendorName);
});

When('I update the vendor registered name field', async function (this: CustomWorld) {
    await this.page.fill('#registeredName', vendorMasterTestData.registeredNameUpdate);
});

When('I stage a category for the vendor', async function (this: CustomWorld) {
    await vendorMasterPage(this).stageCategory(vendorMasterTestData.category.name);
});

When('I upload an image for the vendor', async function (this: CustomWorld) {
    await vendorMasterPage(this).uploadImage(vendorMasterTestData.imageFixturePath);
});

When('I switch to the General tab', async function (this: CustomWorld) {
    await vendorMasterPage(this).selectTab('General');
});

Then('the new vendor should appear in the vendor list', async function (this: CustomWorld) {
    const { vendorName } = vendorMasterTestData.newVendor;
    await vendorMasterPage(this).search(vendorName);
    await vendorMasterPage(this).expectVendorVisible(vendorName);
});

Then('the vendor code field should be populated', async function (this: CustomWorld) {
    await vendorMasterPage(this).expectVendorCodeFieldPopulated();
});

Then('the vendor registered name field should reflect the updated value', async function (this: CustomWorld) {
    await expect(this.page.locator('#registeredName')).toHaveValue(vendorMasterTestData.registeredNameUpdate);
});

Then('the staged category should be linked to the vendor', async function (this: CustomWorld) {
    await vendorMasterPage(this).expectCategoryLinked(vendorMasterTestData.category.code);
});

Then('the uploaded image should be present', async function (this: CustomWorld) {
    await vendorMasterPage(this).expectImageUploaded();
});

Then('I should see the vendor required field errors', async function (this: CustomWorld) {
    await vendorMasterPage(this).expectRequiredFieldErrorsVisible();
});

Then('I should see the invalid vendor phone number errors', async function (this: CustomWorld) {
    await vendorMasterPage(this).expectInvalidPhoneErrorsVisible();
});

Then('I should see the invalid vendor fax number error', async function (this: CustomWorld) {
    await vendorMasterPage(this).expectInvalidFaxError();
});

Then('I should see the invalid vendor website error', async function (this: CustomWorld) {
    await vendorMasterPage(this).expectInvalidWebsiteError();
});

Then('the vendor email field should be invalid', async function (this: CustomWorld) {
    await vendorMasterPage(this).expectEmailFieldInvalid();
});

Then('no vendor should be created', async function (this: CustomWorld) {
    // the form was cancelled, so check the actual list instead of the (now closed) form
    await vendorMasterPage(this).expectVendorNotCreated(vendorMasterTestData.invalidPhoneFaxWebsiteVendor.vendorName);
    await vendorMasterPage(this).expectVendorNotCreated(vendorMasterTestData.invalidEmailVendor.vendorName);
});
