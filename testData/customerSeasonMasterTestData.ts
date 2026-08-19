import { CustomerFormData } from '../Pages/MasterData/CustomerMaster_Page';
import { SeasonFormData } from '../Pages/MasterData/CustomerSeasonMaster_Page';
import { nextBuyerCode } from './buyerCodeCounter';

export const customerSeasonMasterTestData = {
    // a real, stable seed season used only by the edit scenario - editing it
    // updates just the description, never active/status, so it stays safe to reuse
    existingSeason: {
        customerName: 'Seed Customer 8',
        seasonCode: 'FW26',
    },
    seasonDescriptionUpdate: 'Automation QA Updated Description',
    // a fresh customer created just for the season tests, kept separate from
    // customerMasterTestData so this feature can run entirely on its own
    customerForSeason: {
        prefixCode: 'AQS',
        customerName: `Automation QA Season Customer ${Date.now()}`,
        country: 'AU',
        currency: 'USD',
        contactPerson: 'QA Automation',
        email: 'qa.automation.season@example.com',
        website: 'https://automation-qa-season.example.com',
        phone1: '1234567890',
        buyerCode: nextBuyerCode(),
        fax: '+1 415 555 0100',
        addressLine1: '456 Automation Avenue',
        addressLine2: 'Suite 9',
        city: 'Chennai',
        state: 'Tamil Nadu',
        postalCode: '600002',
        paymentMethod: 'TT',
        creditTerms: '30D',
    } as CustomerFormData,
    newSeason: {
        seasonCode: 'QA1',
        // unique per run - a fixed description could collide with a leftover
        // record from an earlier failed/interrupted run
        description: `QA Automation Season ${Date.now()}`,
    } as SeasonFormData,
};
