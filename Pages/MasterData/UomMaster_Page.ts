import { Page, expect } from '@playwright/test';
import { BasePage } from '../../base/BasePage';

export interface UomFormData {
    uomCode: string;
    description: string;
}

export class UomMasterPage extends BasePage {
    private readonly searchInput = 'input[placeholder="Search by code, name…"]';
    private readonly requiredFieldError = 'text="Required"';
    private readonly resultsSummary = 'text=/Showing \\d+ to \\d+ of \\d+/';

    constructor(page: Page) {
        super(page);
    }

    async search(query: string): Promise<void> {
        await this.type(this.searchInput, query);
    }

    async openUomRow(matchText: string): Promise<void> {
        await this.click(`text="${matchText}"`);
    }

    async fillUomForm(data: UomFormData): Promise<void> {
        await this.type('#uomCode', data.uomCode);
        await this.type('#uomName', data.description);
    }

    async expectResultsSummaryVisible(): Promise<void> {
        await this.expectVisible(this.resultsSummary);
    }

    async expectUomVisible(text: string): Promise<void> {
        await this.expectVisible(`text="${text}"`);
    }

    async expectUomNotCreated(text: string): Promise<void> {
        await expect(this.locator(`text="${text}"`)).toHaveCount(0);
    }

    // UoM Code and Description are the 2 required fields
    async expectRequiredFieldErrorsVisible(): Promise<void> {
        await expect(this.locator(this.requiredFieldError)).toHaveCount(2, { timeout: this.timeout });
    }

    // confirms the list grid itself (not just the reopened form) shows the
    // updated description, by checking the row that contains both texts
    async expectRowContainsDescription(rowMatchText: string, description: string): Promise<void> {
        const row = this.page.locator('tr').filter({ hasText: rowMatchText }).filter({ hasText: description });
        await expect(row).toBeVisible({ timeout: this.timeout });
    }
}
