import { Page, expect } from '@playwright/test';
import { BasePage } from '../../base/BasePage';

export interface CustomerFormData {
    prefixCode: string;
    customerName: string;
    country: string;
    currency: string;
    contactPerson?: string;
    email?: string;
    website?: string;
    phone1?: string;
    buyerCode?: string;
    fax?: string;
    addressLine1?: string;
    addressLine2?: string;
    city?: string;
    state?: string;
    postalCode?: string;
    paymentMethod?: string;
    creditTerms?: string;
}

export class CustomerMasterPage extends BasePage {
    private readonly searchInput = 'input[placeholder="Search by code, name, contact, email…"]';
    private readonly resultsSummary = 'text=/Showing \\d+ to \\d+ of \\d+/';
    private readonly requiredFieldError = 'text="Required"';
    private readonly invalidPhoneError = 'text="Invalid phone number (digits, spaces, +, -, () only)"';
    private readonly invalidWebsiteError = 'text="Invalid URL (must start with http:// or https://)"';
    private readonly invalidFaxError = 'text="Invalid fax number (digits, spaces, +, -, () only)"';

    // these dropdowns have no id/name in the page, so we pick them by their order on the form
    private readonly countrySelect = 'select >> nth=0';
    private readonly currencySelect = 'select >> nth=1';
    private readonly paymentMethodSelect = 'select >> nth=2';
    private readonly creditTermsSelect = 'select >> nth=3';

    constructor(page: Page) {
        super(page);
    }

    async search(query: string): Promise<void> {
        await this.type(this.searchInput, query);
    }

    async openCustomerRow(customerName: string): Promise<void> {
        await this.click(`text="${customerName}"`);
    }

    async fillCustomerForm(data: CustomerFormData): Promise<void> {
        await this.type('#prefixCode', data.prefixCode);
        await this.type('#customerName', data.customerName);
        await this.selectByValue(this.countrySelect, data.country);
        await this.selectByValue(this.currencySelect, data.currency);

        if (data.contactPerson) await this.type('#contactPerson', data.contactPerson);
        if (data.email) await this.type('#email', data.email);
        if (data.website) await this.type('#website', data.website);
        if (data.phone1) await this.type('#phone1', data.phone1);
        if (data.buyerCode) await this.type('#phone2', data.buyerCode);
        if (data.fax) await this.type('#fax', data.fax);
        if (data.addressLine1) await this.type('#addressLine1', data.addressLine1);
        if (data.addressLine2) await this.type('#addressLine2', data.addressLine2);
        if (data.city) await this.type('#city', data.city);
        if (data.state) await this.type('#state', data.state);
        if (data.postalCode) await this.type('#postalCode', data.postalCode);
        if (data.paymentMethod) await this.selectByValue(this.paymentMethodSelect, data.paymentMethod);
        if (data.creditTerms) await this.selectByValue(this.creditTermsSelect, data.creditTerms);
    }

    async expectCustomerVisible(customerName: string): Promise<void> {
        await this.expectVisible(`text="${customerName}"`);
    }

    async expectResultsSummaryVisible(): Promise<void> {
        await this.expectVisible(this.resultsSummary);
    }

    async expectFieldValue(fieldId: string, value: string): Promise<void> {
        await expect(this.locator(`#${fieldId}`)).toHaveValue(value, { timeout: this.timeout });
    }

    // each row's checkbox has aria-label="Select row <customerCode>", which is an easy
    // way to read the auto-generated customer code without guessing which column it's in
    async getCustomerCode(customerName: string): Promise<string> {
        const row = this.page.locator('tr', { hasText: customerName });
        const ariaLabel = await row.locator('button[role="checkbox"]').getAttribute('aria-label');
        const code = ariaLabel?.replace('Select row ', '');
        if (!code) throw new Error(`Could not read the customer code for row "${customerName}"`);
        return code;
    }

    // Prefix ID, Customer Name, Country, and Currency are the 4 required fields;
    // each shows its own "Required" text when left empty
    async expectRequiredFieldErrorsVisible(): Promise<void> {
        await expect(this.locator(this.requiredFieldError)).toHaveCount(4, { timeout: this.timeout });
    }

    async expectInvalidPhoneError(): Promise<void> {
        await this.expectVisible(this.invalidPhoneError);
    }

    async expectInvalidWebsiteError(): Promise<void> {
        await this.expectVisible(this.invalidWebsiteError);
    }

    async expectInvalidFaxError(): Promise<void> {
        await this.expectVisible(this.invalidFaxError);
    }

    // the email field uses the browser's native type="email" validation,
    // so there's no custom error text to check - just the input's validity state
    async expectEmailFieldInvalid(): Promise<void> {
        const isInvalid = await this.locator('#email').evaluate((el: HTMLInputElement) => !el.validity.valid);
        expect(isInvalid).toBe(true);
    }

    async expectCustomerNotCreated(customerName: string): Promise<void> {
        await expect(this.locator(`text="${customerName}"`)).toHaveCount(0);
    }
}
