import { Page, expect } from '@playwright/test';
import { BasePage } from '../../base/BasePage';

export class SizeMasterPage extends BasePage {
    private readonly searchInput = 'input[placeholder="Search by code, name…"]';
    private readonly itemCategoryLookupInput = '#itemCategoryCode';
    private readonly inseamLookupInput = '#inseamCode';
    private readonly waistLookupInput = '#waistCode';
    private readonly requiredFieldError = 'text="Required"';
    private readonly resultsSummary = 'text=/Showing \\d+ to \\d+ of \\d+/';
    private readonly fileInput = 'input[type="file"]';

    constructor(page: Page) {
        super(page);
    }

    async search(query: string): Promise<void> {
        await this.type(this.searchInput, query);
    }

    // the grid doesn't always refetch on its own right after an import closes,
    // so this forces a refresh before searching for an imported row
    async clickRefresh(): Promise<void> {
        await this.page.getByLabel('Refresh', { exact: true }).click();
    }

    async openSizeRow(matchText: string): Promise<void> {
        await this.click(`text="${matchText}"`);
    }

    async expectResultsSummaryVisible(): Promise<void> {
        await this.expectVisible(this.resultsSummary);
    }

    private async pickFromDialog(lookupInputSelector: string, optionText: string): Promise<void> {
        await this.click(lookupInputSelector);
        const dialog = this.page.locator('[role="dialog"]').last();
        await dialog.getByText(optionText, { exact: true }).click();
    }

    // categoryName is the full display name shown in the picker (e.g. "Garment", "Packaging")
    async selectItemCategory(categoryName: string): Promise<void> {
        await this.pickFromDialog(this.itemCategoryLookupInput, categoryName);
    }

    async selectInseam(inseamCode: string): Promise<void> {
        await this.pickFromDialog(this.inseamLookupInput, inseamCode);
    }

    async selectWaist(waistCode: string): Promise<void> {
        await this.pickFromDialog(this.waistLookupInput, waistCode);
    }

    async fillDescription(description: string): Promise<void> {
        await this.type('#description', description);
    }

    // for the GMT category, Inseam/Waist are required inputs; for any other
    // category they're disabled and cleared instead
    async expectInseamWaistEnabled(): Promise<void> {
        await expect(this.locator(this.inseamLookupInput)).toBeEnabled({ timeout: this.timeout });
        await expect(this.locator(this.waistLookupInput)).toBeEnabled({ timeout: this.timeout });
    }

    async expectInseamWaistDisabled(): Promise<void> {
        await expect(this.locator(this.inseamLookupInput)).toBeDisabled({ timeout: this.timeout });
        await expect(this.locator(this.waistLookupInput)).toBeDisabled({ timeout: this.timeout });
    }

    async expectDescriptionValue(value: string): Promise<void> {
        await expect(this.locator('#description')).toHaveValue(value, { timeout: this.timeout });
    }

    async expectRequiredFieldErrorsVisible(count: number): Promise<void> {
        await expect(this.locator(this.requiredFieldError)).toHaveCount(count, { timeout: this.timeout });
    }

    async expectSizeVisible(text: string): Promise<void> {
        await this.expectVisible(`text="${text}"`);
    }

    async expectSizeNotCreated(text: string): Promise<void> {
        await expect(this.locator(`text="${text}"`)).toHaveCount(0);
    }

    // confirms the list grid itself (not just the reopened form) shows the
    // updated description, by checking the row that contains both texts
    async expectRowContainsDescription(rowMatchText: string, description: string): Promise<void> {
        const row = this.page.locator('tr').filter({ hasText: rowMatchText }).filter({ hasText: description });
        await expect(row).toBeVisible({ timeout: this.timeout });
    }

    // ---------- Upload / Import ----------

    async selectUploadFile(filePath: string): Promise<void> {
        await this.page.locator(this.fileInput).setInputFiles(filePath);
    }

    async expectFileParsedInfoVisible(): Promise<void> {
        await this.expectVisible('text=/row\\(s\\) parsed/');
    }

    async clickRemoveFile(): Promise<void> {
        await this.click('button:has-text("Remove")');
    }

    async expectSelectFileButtonVisible(): Promise<void> {
        await this.expectVisible('button:has-text("Select File")');
    }

    // the toolbar's "Upload" button and this dialog's own "Upload" button share
    // the same text once the dialog is open, so this must be scoped to the dialog
    async clickUploadConfirmButton(): Promise<void> {
        const dialog = this.page.locator('[role="dialog"]').last();
        await dialog.getByRole('button', { name: 'Upload', exact: true }).click();
    }

    async expectUploadSucceeded(): Promise<void> {
        await this.expectVisible('text="Upload Successful"');
        await this.expectVisible('text=/Succeeded: [1-9]\\d* \\| Failed: 0/');
    }
}
