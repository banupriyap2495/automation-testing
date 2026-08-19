import { InseamFormData } from '../Pages/MasterData/GmtInseamMaster_Page';
import { nextInseamCode } from './inseamCodeCounter';

export const gmtInseamMasterTestData = {
    // TESTING is a real, stable seed record purpose-built for QA edits (its
    // generic name suggests it's already meant for this) - referenced directly
    // by name in the feature file, same as "ACME Apparel" in Customer Master
    descriptionUpdate: 'Automation QA Updated Description',
    newInseam: {
        inseamCode: nextInseamCode(),
        description: 'Automation QA Inseam',
    } as InseamFormData,
    // IN30 already exists in the seed data - used to verify duplicate codes are rejected
    duplicateInseam: {
        inseamCode: 'IN30',
        description: 'Duplicate Attempt Description',
    } as InseamFormData,
};
