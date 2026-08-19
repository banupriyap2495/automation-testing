import { WaistFormData } from '../Pages/MasterData/GmtWaistMaster_Page';
import { nextWaistCode } from './waistCodeCounter';

export const gmtWaistMasterTestData = {
    // TESTING is a real, stable seed record purpose-built for QA edits (its
    // generic name suggests it's already meant for this) - referenced directly
    // by name in the feature file, same as "ACME Apparel" in Customer Master
    descriptionUpdate: 'Automation QA Updated Description',
    newWaist: {
        waistCode: nextWaistCode(),
        description: 'Automation QA Waist',
    } as WaistFormData,
    // W26 already exists in the seed data - used to verify duplicate codes are rejected
    duplicateWaist: {
        waistCode: 'W26',
        description: 'Duplicate Attempt Description',
    } as WaistFormData,
};
