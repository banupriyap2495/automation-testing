import { Page, expect } from '@playwright/test';
import { BasePage } from '../../base/BasePage';

export interface TechpackTypeFormData {
    code: string;
    name: string;
}

export class TechpackTypePage extends BasePage {
    private readonly searchInput = 'input[placeholder="Search by code or name…"]';
    private readonly requiredFieldError = 'text="Required"';
    private readonly resultsSummary = 'text=/Showing \\d+ to \\d+ of \\d+/';
    private readonly skipDemandCheckbox = 'input[type="checkbox"]';
    private readonly duplicateCodeToast = 'text="That techpack type code already exists."';

    constructor(page: Page) {
        super(page);
    }

    async search(query: string): Promise<void> {
        await this.type(this.searchInput, query);
    }

    async openTechpackTypeRow(matchText: string): Promise<void> {
        await this.click(`text="${matchText}"`);
    }

    async fillTechpackTypeForm(data: TechpackTypeFormData): Promise<void> {
        await this.type('#code', data.code);
        await this.type('#name', data.name);
    }

    async toggleSkipDemandValidation(): Promise<void> {
        await this.click(this.skipDemandCheckbox);
    }

    async expectResultsSummaryVisible(): Promise<void> {
        await this.expectVisible(this.resultsSummary);
    }

    async expectTechpackTypeVisible(text: string): Promise<void> {
        await this.expectVisible(`text="${text}"`);
    }

    async expectTechpackTypeNotVisible(text: string): Promise<void> {
        await expect(this.locator(`text="${text}"`)).toHaveCount(0, { timeout: this.timeout });
    }

    // Code and Name are the 2 required fields
    async expectRequiredFieldErrorsVisible(): Promise<void> {
        await expect(this.locator(this.requiredFieldError)).toHaveCount(2, { timeout: this.timeout });
    }

    async expectDuplicateCodeErrorVisible(): Promise<void> {
        await this.expectVisible(this.duplicateCodeToast);
    }

    // "Yes" (skip demand/forecast validation enabled) renders in green (text-success);
    // "No" is neutral gray - only "Yes" gets the color check
    async expectNoDemandValidationValue(rowMatchText: string, value: 'Yes' | 'No'): Promise<void> {
        const row = this.page.locator('tr').filter({ hasText: rowMatchText });
        const badge = row.getByText(value, { exact: true });
        await expect(badge).toBeVisible({ timeout: this.timeout });
        if (value === 'Yes') {
            await expect(badge).toHaveClass(/text-success/);
        }
    }

    async clickDeleteIcon(code: string): Promise<void> {
        await this.page.getByTitle(`Delete ${code}`).click();
    }

    async confirmDelete(): Promise<void> {
        const dialog = this.page.locator('[role="dialog"], [role="alertdialog"]').last();
        await dialog.getByRole('button', { name: 'Delete', exact: true }).click();
    }
}
