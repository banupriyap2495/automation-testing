import { Given, When, Then } from '@cucumber/cucumber';
import { LoginPage } from '../../Pages/Login_Page';
import { DashboardPage } from '../../Pages/Dashboard_Page';
import { MasterDataPage } from '../../Pages/MasterData/MasterData_Page';
import { ColorMasterPage } from '../../Pages/MasterData/ColorMaster_Page';
import { loginTestData } from '../../testData/loginTestData';
import { colorMasterTestData } from '../../testData/colorMasterTestData';
import { CustomWorld } from './hooks';

function colorPage(world: CustomWorld): ColorMasterPage {
    return new ColorMasterPage(world.page);
}

Given('I am logged in and on the Color Master page', async function (this: CustomWorld) {
    const loginPage = new LoginPage(this.page);
    const dashboardPage = new DashboardPage(this.page);
    const masterDataPage = new MasterDataPage(this.page);

    await loginPage.goto(loginTestData.baseUrl);
    await loginPage.clickSignInEntryWithExistingSession();
    await loginPage.expectWelcomeMessage();

    await dashboardPage.openApp('Master Data');
    await masterDataPage.openMaster('Color Master');
    await colorPage(this).expectResultsSummaryVisible();
});

When('I search for color {string}', async function (this: CustomWorld, text: string) {
    await colorPage(this).search(text);
});

When('I fill in the new color form with valid details', async function (this: CustomWorld) {
    await colorPage(this).fillColorForm(colorMasterTestData.newColor);
});

When('I open the newly created color', async function (this: CustomWorld) {
    const { description } = colorMasterTestData.newColor;
    await colorPage(this).openColorRow(description);
});

When('I deactivate the newly created color', async function (this: CustomWorld) {
    const { description } = colorMasterTestData.newColor;
    const colorId = await colorPage(this).getColorId(description);
    await colorPage(this).clickDeactivate(colorId);
});

When('I select the color upload file', async function (this: CustomWorld) {
    await colorPage(this).selectUploadFile(colorMasterTestData.uploadCsvPath);
});

When('I confirm the color upload', async function (this: CustomWorld) {
    await colorPage(this).clickUploadConfirmButton();
});

When('I refresh the color list', async function (this: CustomWorld) {
    await colorPage(this).clickRefresh();
});

When('I search for the uploaded color', async function (this: CustomWorld) {
    await colorPage(this).search(colorMasterTestData.uploadColorId);
});

Then('I should see the color master grid with results', async function (this: CustomWorld) {
    await colorPage(this).expectResultsSummaryVisible();
});

Then('I should see {string} in the color results', async function (this: CustomWorld, text: string) {
    await colorPage(this).expectColorVisible(text);
});

Then('the new color should appear in the color list', async function (this: CustomWorld) {
    const { description } = colorMasterTestData.newColor;
    await colorPage(this).search(description);
    await colorPage(this).expectColorVisible(description);
});

Then("the new color's status should be {string} in the list", async function (this: CustomWorld, status: string) {
    const { description } = colorMasterTestData.newColor;
    await colorPage(this).search(description);
    await colorPage(this).expectRowStatus(description, status);
});

Then('I should see the color required field errors', async function (this: CustomWorld) {
    await colorPage(this).expectRequiredFieldErrorsVisible();
});

Then('I should be back on the color list', async function (this: CustomWorld) {
    await colorPage(this).expectResultsSummaryVisible();
});

Then('the selected color file should show its parsed row count', async function (this: CustomWorld) {
    await colorPage(this).expectFileParsedInfoVisible();
});

Then('the color upload should succeed', async function (this: CustomWorld) {
    await colorPage(this).expectUploadSucceeded();
});

Then('the uploaded color should appear in the color list', async function (this: CustomWorld) {
    await colorPage(this).expectColorVisible(colorMasterTestData.uploadColorId);
});
