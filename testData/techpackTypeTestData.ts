import { TechpackTypeFormData } from '../Pages/MasterData/TechpackType_Page';

export const techpackTypeTestData = {
    // no persistent counter needed here - the scenario deletes this record at
    // the end, so nothing is left behind to collide with a future run. The
    // timestamp just guards against a prior run failing before its own delete step.
    newTechpackType: {
        code: `TPQA${Date.now()}`.slice(0, 30),
        name: 'Automation QA Techpack Type',
    } as TechpackTypeFormData,
    // ENV already exists in the seed data - used to verify duplicate codes are rejected
    duplicateCode: 'ENV',
};
