import * as path from 'path';
import { VendorFormData } from '../Pages/MasterData/VendorMaster_Page';

export const vendorMasterTestData = {
    registeredNameUpdate: 'Automation QA Updated Registered Name',
    category: {
        name: 'Fabric',
        code: 'FAB',
    },
    imageFixturePath: path.join(__dirname, 'fixtures', 'vendor-logo.png'),
    newVendor: {
        prefixId: 'AQV',
        vendorName: `Automation QA Vendor ${Date.now()}`,
        currency: 'USD',
        creditTerms: '30D',
        paymentMethod: 'TT',
        addressLine1: '789 Automation Way',
        city: 'Chennai',
        country: 'Australia',
        registeredName: 'Automation QA Vendor Registered',
        acctReferenceNbr: 'ACCTREF001',
        vendorClassId: 'VC1',
        addressLine2: 'Building 2',
        state: 'Tamil Nadu',
        postalCode: '600003',
        phone1: '1234567890',
        phone2: '0987654321',
        fax: '+1 415 555 0100',
        email: 'qa.automation.vendor@example.com',
        website: 'https://automation-qa-vendor.example.com',
        supplierMoq: '100 units',
    } as VendorFormData,
    // email left valid here on purpose: an invalid email blocks the browser's native
    // submit before the app's own phone/fax/website validation ever gets a chance to run
    invalidPhoneFaxWebsiteVendor: {
        prefixId: 'BADPFW',
        vendorName: `Invalid Phone Fax Website Vendor ${Date.now()}`,
        currency: 'USD',
        creditTerms: '30D',
        paymentMethod: 'TT',
        addressLine1: '1 Test Street',
        city: 'Chennai',
        country: 'Australia',
        email: 'valid@example.com',
        phone1: 'abc-not-a-phone!!',
        phone2: 'xyz-not-a-phone!!',
        fax: 'not-a-fax-###!!',
        website: 'this is not a url at all',
    } as VendorFormData,
    invalidEmailVendor: {
        prefixId: 'BADEM',
        vendorName: `Invalid Email Vendor ${Date.now()}`,
        currency: 'USD',
        creditTerms: '30D',
        paymentMethod: 'TT',
        addressLine1: '1 Test Street',
        city: 'Chennai',
        country: 'Australia',
        email: 'not-an-email',
        phone1: '1234567890',
        phone2: '1234567890',
        fax: '+1 415 555 0100',
        // reused in the same form as the phone/fax/website check, right after it -
        // this overwrites that check's bad website value with a valid one
        website: 'https://example.com',
    } as VendorFormData,
};
