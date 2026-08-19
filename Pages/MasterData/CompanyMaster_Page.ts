import { Page, expect } from '@playwright/test';
import { BasePage } from '../../base/BasePage';

export interface CompanyFormData {
    companyCode: string;
    prefixCode: string;
    companyName: string;
    address: string;
    primaryCurrency: string;
    secondaryCurrency: string;
    countryOfOperation?: string;
    taxRegistrationNumber?: string;
    telephone?: string;
    fax?: string;
    scrapPercentage?: string;
    imagePath?: string;
    documentPath?: string;
    frPath?: string;
    gproPath?: string;
}

export class CompanyMasterPage extends BasePage {
    private readonly searchInput = 'input[placeholder="Search by code, name, prefix…"]';
    private readonly requiredFieldError = 'text="Required"';
    private readonly resultsSummary = 'text=/Showing \\d+ to \\d+ of \\d+/';
    private readonly duplicateCodeToast = 'text="Failed to create company."';

    // Country of Operation, Primary Currency, and Secondary Currency are plain
    // native <select> elements, in this order on the form
    private readonly countrySelect = 'select >> nth=0';
    private readonly primaryCurrencySelect = 'select >> nth=1';
    private readonly secondaryCurrencySelect = 'select >> nth=2';

    constructor(page: Page) {
        super(page);
    }

    async search(query: string): Promise<void> {
        await this.type(this.searchInput, query);
    }

    async openCompanyRow(matchText: string): Promise<void> {
        await this.click(`text="${matchText}"`);
    }

    async fillCompanyForm(data: CompanyFormData): Promise<void> {
        await this.type('#companyCode', data.companyCode);
        await this.type('#prefixCode', data.prefixCode);
        await this.type('#companyName', data.companyName);
        await this.type('#address', data.address);
        await this.selectByValue(this.primaryCurrencySelect, data.primaryCurrency);
        await this.selectByValue(this.secondaryCurrencySelect, data.secondaryCurrency);

        if (data.countryOfOperation) await this.selectByValue(this.countrySelect, data.countryOfOperation);
        if (data.taxRegistrationNumber) await this.type('#taxRegistrationNumber', data.taxRegistrationNumber);
        if (data.telephone) await this.type('#telephone', data.telephone);
        if (data.fax) await this.type('#fax', data.fax);
        if (data.scrapPercentage) await this.type('#scrapPercentage', data.scrapPercentage);
        if (data.imagePath) await this.type('#imagePath', data.imagePath);
        if (data.documentPath) await this.type('#documentPath', data.documentPath);
        if (data.frPath) await this.type('#frPath', data.frPath);
        if (data.gproPath) await this.type('#gproPath', data.gproPath);
    }

    async expectResultsSummaryVisible(): Promise<void> {
        await this.expectVisible(this.resultsSummary);
    }

    // some real company names aren't unique in the seed data (e.g. two different
    // codes both named "Saitex Chennai"), so this only confirms at least one
    // match is visible rather than requiring exactly one
    async expectCompanyVisible(text: string): Promise<void> {
        await expect(this.locator(`text="${text}"`).first()).toBeVisible({ timeout: this.timeout });
    }

    // the grid doesn't always refetch on its own right after a save/close, so
    // this forces a refresh before searching for a just-created or edited row
    async clickRefresh(): Promise<void> {
        await this.page.getByLabel('Refresh', { exact: true }).click();
    }

    async expectCompanyNotCreated(text: string): Promise<void> {
        await expect(this.locator(`text="${text}"`)).toHaveCount(0);
    }

    // Company Code, Prefix Code, Company Name, Address, Primary Currency, and
    // Secondary Currency are the 6 required fields
    async expectRequiredFieldErrorsVisible(): Promise<void> {
        await expect(this.locator(this.requiredFieldError)).toHaveCount(6, { timeout: this.timeout });
    }

    async expectDuplicateCodeErrorVisible(): Promise<void> {
        await this.expectVisible(this.duplicateCodeToast);
    }

    // confirms the list grid itself (not just the reopened form) shows the
    // given status for the row matching rowMatchText
    async expectRowStatus(rowMatchText: string, status: string): Promise<void> {
        const row = this.page.locator('tr').filter({ hasText: rowMatchText });
        await expect(row.getByText(status, { exact: true })).toBeVisible({ timeout: this.timeout });
    }
}
