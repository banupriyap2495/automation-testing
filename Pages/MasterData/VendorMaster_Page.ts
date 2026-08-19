import { Page, expect } from '@playwright/test';
import { BasePage } from '../../base/BasePage';

export interface VendorFormData {
    prefixId: string;
    vendorName: string;
    currency: string;
    creditTerms: string;
    paymentMethod: string;
    addressLine1: string;
    city: string;
    country: string;
    registeredName?: string;
    acctReferenceNbr?: string;
    vendorClassId?: string;
    addressLine2?: string;
    state?: string;
    postalCode?: string;
    phone1?: string;
    phone2?: string;
    fax?: string;
    email?: string;
    website?: string;
    supplierMoq?: string;
}

export class VendorMasterPage extends BasePage {
    private readonly searchInput = 'input[placeholder="Search by code, name, contact, email…"]';
    private readonly currencyLookupInput = '#currencyCode';
    private readonly countryLookupInput = '#countryCode';
    private readonly categoryPickerInput = '#staged-cat-picker';
    private readonly imageFileInput = 'input[type="file"]';
    private readonly requiredFieldError = 'text="Required"';
    private readonly invalidPhoneError = 'text="Invalid phone number (digits, spaces, +, -, (, ) only)"';
    private readonly invalidFaxError = 'text="Invalid fax number (digits, spaces, +, -, (, ) only)"';
    private readonly invalidWebsiteError = 'text="Invalid website URL (e.g. https://example.com)"';

    // Credit Terms and Payment Method are plain native <select> elements;
    // Currency and Country use a separate "pick from a dialog" lookup instead
    private readonly creditTermsSelect = 'select >> nth=0';
    private readonly paymentMethodSelect = 'select >> nth=1';

    constructor(page: Page) {
        super(page);
    }

    async search(query: string): Promise<void> {
        await this.type(this.searchInput, query);
    }

    async openVendorRow(vendorName: string): Promise<void> {
        await this.click(`text="${vendorName}"`);
    }

    // Create/Cancel (or Save changes) only appear while the General tab is
    // active, so this must be called before submitting the form
    async selectTab(tabName: string): Promise<void> {
        await this.page.getByRole('tab', { name: tabName }).click();
    }

    // opens the Categories tab, picks a category from its lookup dialog;
    // the link is only actually saved once the vendor itself is saved
    async stageCategory(categoryName: string): Promise<void> {
        await this.selectTab('Categories');
        await this.click(this.categoryPickerInput);
        const dialog = this.page.locator('[role="dialog"]').last();
        await dialog.getByText(categoryName, { exact: true }).click();
    }

    // opens the Image tab and uploads straight into the (hidden) file input,
    // no need to click "Upload image" or handle a native file chooser
    async uploadImage(filePath: string): Promise<void> {
        await this.selectTab('Image');
        await this.page.locator(this.imageFileInput).setInputFiles(filePath);
    }

    private async pickFromDialog(lookupInputSelector: string, optionText: string): Promise<void> {
        await this.click(lookupInputSelector);
        const dialog = this.page.locator('[role="dialog"]').last();
        await dialog.getByText(optionText, { exact: false }).first().click();
    }

    async selectCurrency(currencyCode: string): Promise<void> {
        await this.pickFromDialog(this.currencyLookupInput, currencyCode);
    }

    async selectCountry(countryName: string): Promise<void> {
        await this.pickFromDialog(this.countryLookupInput, countryName);
    }

    async fillVendorForm(data: VendorFormData): Promise<void> {
        await this.type('#prefixId', data.prefixId);
        await this.type('#vendorName', data.vendorName);
        await this.selectCurrency(data.currency);
        await this.selectByValue(this.creditTermsSelect, data.creditTerms);
        await this.selectByValue(this.paymentMethodSelect, data.paymentMethod);
        await this.type('#addressLine1', data.addressLine1);
        await this.type('#city', data.city);
        await this.selectCountry(data.country);

        if (data.registeredName) await this.type('#registeredName', data.registeredName);
        if (data.acctReferenceNbr) await this.type('#acctReferenceNbr', data.acctReferenceNbr);
        if (data.vendorClassId) await this.type('#vendorClassId', data.vendorClassId);
        if (data.addressLine2) await this.type('#addressLine2', data.addressLine2);
        if (data.state) await this.type('#state', data.state);
        if (data.postalCode) await this.type('#postalCode', data.postalCode);
        if (data.phone1) await this.type('#phone1', data.phone1);
        if (data.phone2) await this.type('#phone2', data.phone2);
        if (data.fax) await this.type('#fax', data.fax);
        if (data.email) await this.type('#email', data.email);
        if (data.website) await this.type('#website', data.website);
        if (data.supplierMoq) await this.type('#supplierMoq', data.supplierMoq);
    }

    async expectVendorVisible(vendorName: string): Promise<void> {
        await this.expectVisible(`text="${vendorName}"`);
    }

    async expectVendorNotCreated(vendorName: string): Promise<void> {
        await expect(this.locator(`text="${vendorName}"`)).toHaveCount(0);
    }

    // Prefix ID, Vendor Name, Currency, Credit Terms, Payment Method,
    // Address Line 1, City, and Country are the 8 required fields
    async expectRequiredFieldErrorsVisible(): Promise<void> {
        await expect(this.locator(this.requiredFieldError)).toHaveCount(8, { timeout: this.timeout });
    }

    // Phone 1 and Phone 2 share the exact same validation message
    async expectInvalidPhoneErrorsVisible(): Promise<void> {
        await expect(this.locator(this.invalidPhoneError)).toHaveCount(2, { timeout: this.timeout });
    }

    async expectInvalidFaxError(): Promise<void> {
        await this.expectVisible(this.invalidFaxError);
    }

    async expectInvalidWebsiteError(): Promise<void> {
        await this.expectVisible(this.invalidWebsiteError);
    }

    // the email field uses the browser's native type="email" validation,
    // so there's no custom error text to check - just the input's validity state
    async expectEmailFieldInvalid(): Promise<void> {
        const isInvalid = await this.locator('#email').evaluate((el: HTMLInputElement) => !el.validity.valid);
        expect(isInvalid).toBe(true);
    }

    // confirms the auto-generated vendor code shows up once the record is created,
    // by reading it straight from the (now populated) Vendor Code field in edit mode
    async expectVendorCodeFieldPopulated(): Promise<void> {
        await expect(this.locator('#vendorCode')).not.toHaveValue('', { timeout: this.timeout });
    }

    // categoryCode is the short code shown in the staged/linked list (e.g. "FAB" for Fabric)
    async expectCategoryLinked(categoryCode: string): Promise<void> {
        await this.selectTab('Categories');
        await this.expectVisible(`text="${categoryCode}"`);
    }

    async expectImageUploaded(): Promise<void> {
        await this.selectTab('Image');
        await this.expectVisible('button:has-text("Remove image")');
    }
}
