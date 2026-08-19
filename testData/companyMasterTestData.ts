import { CompanyFormData } from '../Pages/MasterData/CompanyMaster_Page';
import { nextCompanyCode } from './companyCodeCounter';

export const companyMasterTestData = {
    // AFD already exists in the seed data - used to verify duplicate codes are rejected
    duplicateCompanyCode: 'AFD',
    // targets the real seed company by its code (SJP-1), not its display name -
    // the edit scenario renames it, so the code is the only stable way to find it
    // again on a future run
    existingCompanyCode: 'SJP-1',
    companyNameUpdate: `Automation QA Updated Company Name ${Date.now()}`,
    newCompany: {
        companyCode: nextCompanyCode(),
        prefixCode: nextCompanyCode(),
        companyName: `Automation QA Company ${Date.now()}`,
        address: '123 Automation Street, Chennai',
        primaryCurrency: 'USD',
        secondaryCurrency: 'INR',
        // the Country of Operation <select>'s option values are the full
        // country name (e.g. "India"), not a 2-letter code - confirmed live
        countryOfOperation: 'India',
        taxRegistrationNumber: 'TAXQA001',
        telephone: '1234567890',
        fax: '0987654321',
        scrapPercentage: '2.5',
        imagePath: 'C:\\Images\\qa-company-logo.png',
        documentPath: 'C:\\Images\\qa-company-document.pdf',
        frPath: 'C:\\Images\\qa-company-fr.pdf',
        gproPath: 'C:\\Images\\qa-company-gpro.pdf',
    } as CompanyFormData,
    // a separate, disposable company used only for the active/inactive toggle
    // scenario, so it never shares a code (or name) with the create scenario's own
    companyToToggle: {
        companyCode: nextCompanyCode(),
        prefixCode: nextCompanyCode(),
        companyName: `Automation QA Toggle Company ${Date.now()}`,
        address: '456 Automation Avenue, Chennai',
        primaryCurrency: 'USD',
        secondaryCurrency: 'INR',
    } as CompanyFormData,
};
