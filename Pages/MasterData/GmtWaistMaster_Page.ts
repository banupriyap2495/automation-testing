import { Page, expect } from '@playwright/test';
import { BasePage } from '../../base/BasePage';

export interface WaistFormData {
    waistCode: string;
    description: string;
}

export class GmtWaistMasterPage extends BasePage {
    private readonly searchInput = 'input[placeholder="Search by code, description…"]';
    private readonly requiredFieldError = 'text="Required"';
    private readonly resultsSummary = 'text=/Showing \\d+ to \\d+ of \\d+/';
    private readonly duplicateCodeToast = 'text="A waist with this code already exists. Use a different code."';

    constructor(page: Page) {
        super(page);
    }

    async search(query: string): Promise<void> {
        await this.type(this.searchInput, query);
    }

    async openWaistRow(matchText: string): Promise<void> {
        await this.click(`text="${matchText}"`);
    }

    async fillWaistForm(data: WaistFormData): Promise<void> {
        await this.type('#waistCode', data.waistCode);
        await this.type('#description', data.description);
    }

    async expectResultsSummaryVisible(): Promise<void> {
        await this.expectVisible(this.resultsSummary);
    }

    async expectWaistVisible(text: string): Promise<void> {
        await this.expectVisible(`text="${text}"`);
    }

    async expectWaistNotCreated(text: string): Promise<void> {
        await expect(this.locator(`text="${text}"`)).toHaveCount(0);
    }

    async expectRequiredFieldErrorsVisible(): Promise<void> {
        await expect(this.locator(this.requiredFieldError)).toHaveCount(2, { timeout: this.timeout });
    }

    // the field has maxlength=5 (valid codes are 1-5 chars). Using pressSequentially
    // (real keystrokes) rather than fill(), since maxlength is only enforced by the
    // browser during actual typing - fill() sets the value via script and would
    // bypass the limit entirely
    async expectCodeFieldTruncatesAt5Characters(): Promise<void> {
        const field = this.locator('#waistCode');
        await field.pressSequentially('ABCDEFGH');
        await expect(field).toHaveValue('ABCDE', { timeout: this.timeout });
    }

    async expectDuplicateCodeErrorVisible(): Promise<void> {
        await this.expectVisible(this.duplicateCodeToast);
    }
}
