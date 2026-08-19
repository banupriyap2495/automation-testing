import { CustomerFormData } from '../Pages/MasterData/CustomerMaster_Page';
import { nextBuyerCode } from './buyerCodeCounter';

export const customerMasterTestData = {
    existingCustomer: {
        name: 'ACME Apparel',
    },
    contactPersonUpdate: 'Automation QA Contact',
    newCustomer: {
        prefixCode: 'AQA',
        customerName: `Automation QA Customer ${Date.now()}`,
        country: 'AU',
        currency: 'USD',
        contactPerson: 'QA Automation',
        email: 'qa.automation@example.com',
        website: 'https://automation-qa.example.com',
        phone1: '1234567890',
        buyerCode: nextBuyerCode(),
        fax: '+1 415 555 0100',
        addressLine1: '123 Automation Street',
        addressLine2: 'Suite 4',
        city: 'Chennai',
        state: 'Tamil Nadu',
        postalCode: '600001',
        paymentMethod: 'TT',
        creditTerms: '30D',
    } as CustomerFormData,
    // email left valid here on purpose: an invalid email blocks the browser's native
    // submit before the app's own phone/website/fax validation ever gets a chance to run
    invalidPhoneWebsiteFaxCustomer: {
        prefixCode: 'BADPW',
        customerName: `Invalid Phone Website Customer ${Date.now()}`,
        country: 'AU',
        currency: 'USD',
        email: 'valid@example.com',
        phone1: 'abc-not-a-phone!!',
        website: 'this is not a url at all',
        fax: 'not-a-fax-###!!',
    } as CustomerFormData,
    invalidEmailCustomer: {
        prefixCode: 'BADEM',
        customerName: `Invalid Email Customer ${Date.now()}`,
        country: 'AU',
        currency: 'USD',
        email: 'not-an-email',
        phone1: '1234567890',
        // reused in the same form as the phone/website/fax check, right after it -
        // this overwrites that check's bad values with valid ones, so only the email error shows here
        website: 'https://example.com',
        fax: '+1 415 555 0100',
    } as CustomerFormData,
};
