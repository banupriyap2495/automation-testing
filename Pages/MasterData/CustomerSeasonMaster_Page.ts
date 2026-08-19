import { Page, expect } from '@playwright/test';
import { BasePage } from '../../base/BasePage';

export interface SeasonFormData {
    seasonCode: string;
    description: string;
}

export class CustomerSeasonMasterPage extends BasePage {
    private readonly searchInput = 'input[placeholder="Search by season code, description, or customer…"]';
    private readonly customerLookupInput = '#customerCode';
    private readonly customerPickerSearchInput = 'input[placeholder="Search by code, name, prefix, country, or email…"]';
    private readonly requiredFieldError = 'text="Required"';
    private readonly resultsSummary = 'text=/Showing \\d+ to \\d+ of \\d+/';

    constructor(page: Page) {
        super(page);
    }

    async search(query: string): Promise<void> {
        await this.type(this.searchInput, query);
    }

    async expectResultsSummaryVisible(): Promise<void> {
        await this.expectVisible(this.resultsSummary);
    }

    // opens the customer lookup, searches it, and picks the matching row
    async selectCustomer(customerName: string): Promise<void> {
        await this.click(this.customerLookupInput);
        await this.type(this.customerPickerSearchInput, customerName);
        await this.click(`text="${customerName}"`);
    }

    async fillSeasonForm(data: SeasonFormData): Promise<void> {
        await this.type('#seasonCode', data.seasonCode);
        // the field labeled "Description" in the UI is #seasonName in the DOM
        await this.type('#seasonName', data.description);
    }

    async openSeasonRow(matchText: string): Promise<void> {
        await this.click(`text="${matchText}"`);
    }

    // most customers have more than one season row (e.g. FW26 and SS26), so
    // searching by customer name alone isn't enough to pick just one - this
    // scopes to the row matching both the customer and the season code
    async openSeasonRowByCustomerAndCode(customerName: string, seasonCode: string): Promise<void> {
        const row = this.page.locator('tr').filter({ hasText: customerName }).filter({ hasText: seasonCode });
        await row.click();
    }

    async selectRowCheckbox(matchText: string): Promise<void> {
        const row = this.page.locator('tr', { hasText: matchText });
        await row.locator('button[role="checkbox"]').click();
    }

    // the toolbar button's accessible name ("Approve") is a substring of other
    // controls on the page ("Approved 112" filter tab, "Approved" status badge),
    // so this needs an exact role match instead of the usual text selector.
    // Clicking it opens a confirmation dialog with its own "Approve" button to confirm.
    async clickApproveToolbarButton(): Promise<void> {
        await this.page.getByRole('button', { name: 'Approve', exact: true }).click();
        const confirmDialog = this.page.locator('[role="dialog"], [role="alertdialog"]');
        await confirmDialog.getByRole('button', { name: 'Approve', exact: true }).click();
    }

    async clickDeleteIcon(seasonCode: string): Promise<void> {
        await this.page.getByTitle(`Delete ${seasonCode}`).click();
    }

    async confirmDelete(): Promise<void> {
        await this.page.getByRole('button', { name: 'Delete', exact: true }).click();
    }

    async expectRequiredFieldErrorsVisible(): Promise<void> {
        await expect(this.locator(this.requiredFieldError)).toHaveCount(3, { timeout: this.timeout });
    }

    async expectSeasonVisible(text: string): Promise<void> {
        await this.expectVisible(`text="${text}"`);
    }

    async expectSeasonNotVisible(text: string): Promise<void> {
        await expect(this.locator(`text="${text}"`)).toHaveCount(0, { timeout: this.timeout });
    }

    async expectRowStatus(matchText: string, status: string): Promise<void> {
        const row = this.page.locator('tr', { hasText: matchText });
        await expect(row.getByText(status, { exact: true })).toBeVisible({ timeout: this.timeout });
    }
}
