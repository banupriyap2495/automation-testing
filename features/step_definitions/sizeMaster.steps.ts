import { Given, When, Then } from '@cucumber/cucumber';
import { LoginPage } from '../../Pages/Login_Page';
import { DashboardPage } from '../../Pages/Dashboard_Page';
import { MasterDataPage } from '../../Pages/MasterData/MasterData_Page';
import { SizeMasterPage } from '../../Pages/MasterData/SizeMaster_Page';
import { GmtInseamMasterPage } from '../../Pages/MasterData/GmtInseamMaster_Page';
import { GmtWaistMasterPage } from '../../Pages/MasterData/GmtWaistMaster_Page';
import { InseamFormData } from '../../Pages/MasterData/GmtInseamMaster_Page';
import { WaistFormData } from '../../Pages/MasterData/GmtWaistMaster_Page';
import { loginTestData } from '../../testData/loginTestData';
import { sizeMasterTestData } from '../../testData/sizeMasterTestData';
import { CustomWorld } from './hooks';

function sizePage(world: CustomWorld): SizeMasterPage {
    return new SizeMasterPage(world.page);
}

// Size Master depends on Inseam/Waist already existing, so this creates a fresh
// pair of each before switching back to Size Master to continue the scenario
async function createInseamAndWaist(
    world: CustomWorld,
    inseamData: InseamFormData,
    waistData: WaistFormData
): Promise<void> {
    const masterDataPage = new MasterDataPage(world.page);
    const inseamPage = new GmtInseamMasterPage(world.page);
    const waistPage = new GmtWaistMasterPage(world.page);

    await masterDataPage.openMaster('GMT Inseam Master');
    await inseamPage.expectResultsSummaryVisible();
    await world.page.locator('button:has-text("New Inseam")').click();
    await inseamPage.fillInseamForm(inseamData);
    await world.page.locator('button:has-text("Create")').click();
    await inseamPage.search(inseamData.inseamCode);
    await inseamPage.expectInseamVisible(inseamData.inseamCode);

    await masterDataPage.openMaster('GMT Waist Master');
    await waistPage.expectResultsSummaryVisible();
    await world.page.locator('button:has-text("New Waist")').click();
    await waistPage.fillWaistForm(waistData);
    await world.page.locator('button:has-text("Create")').click();
    await waistPage.search(waistData.waistCode);
    await waistPage.expectWaistVisible(waistData.waistCode);

    await masterDataPage.openMaster('Size Master');
    await sizePage(world).expectResultsSummaryVisible();
}

Given('I am logged in and on the Size Master page', async function (this: CustomWorld) {
    const loginPage = new LoginPage(this.page);
    const dashboardPage = new DashboardPage(this.page);
    const masterDataPage = new MasterDataPage(this.page);

    await loginPage.goto(loginTestData.baseUrl);
    await loginPage.clickSignInEntryWithExistingSession();
    await loginPage.expectWelcomeMessage();

    await dashboardPage.openApp('Master Data');
    await masterDataPage.openMaster('Size Master');
    await sizePage(this).expectResultsSummaryVisible();
});

Given('I have created an inseam and waist for this size', async function (this: CustomWorld) {
    await createInseamAndWaist(this, sizeMasterTestData.inseamForSize, sizeMasterTestData.waistForSize);
});

Given('I have created an inseam and waist for the size upload file', async function (this: CustomWorld) {
    await createInseamAndWaist(this, sizeMasterTestData.inseamForUpload, sizeMasterTestData.waistForUpload);
});

When('I search for size {string}', async function (this: CustomWorld, code: string) {
    await sizePage(this).search(code);
});

When('I open the size {string}', async function (this: CustomWorld, code: string) {
    await sizePage(this).openSizeRow(code);
});

When('I select item category {string}', async function (this: CustomWorld, categoryName: string) {
    await sizePage(this).selectItemCategory(categoryName);
});

When('I select the created inseam for this size', async function (this: CustomWorld) {
    await sizePage(this).selectInseam(sizeMasterTestData.inseamForSize.inseamCode);
});

When('I select the created waist for this size', async function (this: CustomWorld) {
    await sizePage(this).selectWaist(sizeMasterTestData.waistForSize.waistCode);
});

When('I update the size description field', async function (this: CustomWorld) {
    await sizePage(this).fillDescription(sizeMasterTestData.descriptionUpdate);
});

// the newly created size doesn't have a known ID yet, but its description
// auto-fills as "<inseamCode> - <waistCode>", which is unique enough to find it
When('I open the newly created size', async function (this: CustomWorld) {
    const { inseamCode } = sizeMasterTestData.inseamForSize;
    const { waistCode } = sizeMasterTestData.waistForSize;
    await sizePage(this).openSizeRow(`${inseamCode} - ${waistCode}`);
});

When('I refresh the size list', async function (this: CustomWorld) {
    await sizePage(this).clickRefresh();
});

When('I select the size upload file', async function (this: CustomWorld) {
    await sizePage(this).selectUploadFile(sizeMasterTestData.uploadCsvPath);
});

When('I remove the selected file', async function (this: CustomWorld) {
    await sizePage(this).clickRemoveFile();
});

When('I confirm the upload', async function (this: CustomWorld) {
    await sizePage(this).clickUploadConfirmButton();
});

When('I search for the uploaded size', async function (this: CustomWorld) {
    await sizePage(this).search(sizeMasterTestData.uploadSizeCode);
});

Then('I should see the size master grid with results', async function (this: CustomWorld) {
    await sizePage(this).expectResultsSummaryVisible();
});

Then('I should see {string} in the size results', async function (this: CustomWorld, code: string) {
    await sizePage(this).expectSizeVisible(code);
});

Then('the inseam and waist fields should be enabled', async function (this: CustomWorld) {
    await sizePage(this).expectInseamWaistEnabled();
});

Then('the inseam and waist fields should be disabled', async function (this: CustomWorld) {
    await sizePage(this).expectInseamWaistDisabled();
});

Then(/^I should see (\d+) size required field errors?$/, async function (this: CustomWorld, count: string) {
    await sizePage(this).expectRequiredFieldErrorsVisible(parseInt(count, 10));
});

Then('I should be back on the size list', async function (this: CustomWorld) {
    await sizePage(this).expectResultsSummaryVisible();
});

Then('the description should auto-fill from the inseam and waist', async function (this: CustomWorld) {
    const { inseamCode } = sizeMasterTestData.inseamForSize;
    const { waistCode } = sizeMasterTestData.waistForSize;
    await sizePage(this).expectDescriptionValue(`${inseamCode} - ${waistCode}`);
});

Then('the new size should appear in the size list', async function (this: CustomWorld) {
    const { inseamCode } = sizeMasterTestData.inseamForSize;
    const { waistCode } = sizeMasterTestData.waistForSize;
    const description = `${inseamCode} - ${waistCode}`;
    await sizePage(this).search(description);
    await sizePage(this).expectSizeVisible(description);
});

Then('the size description field should reflect the updated value', async function (this: CustomWorld) {
    await sizePage(this).expectDescriptionValue(sizeMasterTestData.descriptionUpdate);
});

Then('the size list should show the updated description for {string}', async function (this: CustomWorld, sizeCode: string) {
    await sizePage(this).expectRowContainsDescription(sizeCode, sizeMasterTestData.descriptionUpdate);
});

Then('the selected file should show its parsed row count', async function (this: CustomWorld) {
    await sizePage(this).expectFileParsedInfoVisible();
});

Then('the file picker should be ready to select a new file', async function (this: CustomWorld) {
    await sizePage(this).expectSelectFileButtonVisible();
});

Then('the upload should succeed', async function (this: CustomWorld) {
    await sizePage(this).expectUploadSucceeded();
});

Then('the uploaded size should appear in the size list', async function (this: CustomWorld) {
    await sizePage(this).expectSizeVisible(sizeMasterTestData.uploadSizeCode);
});
