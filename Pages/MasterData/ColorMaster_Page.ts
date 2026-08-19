import { Page, expect } from '@playwright/test';
import { BasePage } from '../../base/BasePage';

export interface ColorFormData {
    colorCode: string;
    description: string;
    itemCategory: string;
}

export class ColorMasterPage extends BasePage {
    private readonly searchInput = 'input[placeholder="Search by code, name…"]';
    private readonly itemCategoryLookupInput = '#itemCategoryCode';
    private readonly requiredFieldError = 'text="Required"';
    private readonly resultsSummary = 'text=/Showing \\d+ to \\d+ of \\d+/';
    private readonly fileInput = 'input[type="file"]';

    constructor(page: Page) {
        super(page);
    }

    async search(query: string): Promise<void> {
        await this.type(this.searchInput, query);
    }

    async openColorRow(matchText: string): Promise<void> {
        await this.click(`text="${matchText}"`);
    }

    // categoryName is the full display name shown in the picker (e.g. "Garment")
    async selectItemCategory(categoryName: string): Promise<void> {
        await this.click(this.itemCategoryLookupInput);
        const dialog = this.page.locator('[role="dialog"]').last();
        await dialog.getByText(categoryName, { exact: true }).click();
    }

    async fillColorForm(data: ColorFormData): Promise<void> {
        // the "Color Code" label maps to #colorCodeAlt and "Description" to
        // #colorName - #colorCode itself is the auto-generated, disabled Color ID
        await this.type('#colorCodeAlt', data.colorCode);
        await this.type('#colorName', data.description);
        await this.selectItemCategory(data.itemCategory);
    }

    async expectResultsSummaryVisible(): Promise<void> {
        await this.expectVisible(this.resultsSummary);
    }

    async expectColorVisible(text: string): Promise<void> {
        await this.expectVisible(`text="${text}"`);
    }

    async expectColorNotCreated(text: string): Promise<void> {
        await expect(this.locator(`text="${text}"`)).toHaveCount(0);
    }

    // Color Code, Description, and Item Category are the 3 required fields
    async expectRequiredFieldErrorsVisible(): Promise<void> {
        await expect(this.locator(this.requiredFieldError)).toHaveCount(3, { timeout: this.timeout });
    }

    // confirms the list grid itself shows the given status for the row matching rowMatchText
    async expectRowStatus(rowMatchText: string, status: string): Promise<void> {
        const row = this.page.locator('tr').filter({ hasText: rowMatchText });
        await expect(row.getByText(status, { exact: true })).toBeVisible({ timeout: this.timeout });
    }

    // each row's checkbox has aria-label="Select row <colorId>", which is an easy
    // way to read the auto-generated Color ID without guessing which column it's in
    async getColorId(matchText: string): Promise<string> {
        const row = this.page.locator('tr', { hasText: matchText });
        const ariaLabel = await row.locator('button[role="checkbox"]').getAttribute('aria-label');
        const id = ariaLabel?.replace('Select row ', '');
        if (!id) throw new Error(`Could not read the color ID for row "${matchText}"`);
        return id;
    }

    async clickDeactivate(colorId: string): Promise<void> {
        await this.page.getByTitle(`Deactivate ${colorId}`).click();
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

    async clickRefresh(): Promise<void> {
        await this.page.getByLabel('Refresh', { exact: true }).click();
    }
}
