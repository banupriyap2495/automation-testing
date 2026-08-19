import { UomFormData } from '../Pages/MasterData/UomMaster_Page';
import { nextUomCode } from './uomCodeCounter';

export const uomMasterTestData = {
    // TEST UOM is a real, stable seed record purpose-built for QA edits (its
    // generic name suggests it's already meant for this) - its code is unique,
    // unlike its description ("test description"), which two seed rows share
    existingUomCode: 'TEST UOM',
    descriptionUpdate: 'Automation QA Updated Description',
    newUom: {
        uomCode: nextUomCode(),
        description: 'Automation QA UoM',
    } as UomFormData,
};
