import * as fs from 'fs';
import * as path from 'path';
import { nextInseamCode } from './inseamCodeCounter';
import { nextWaistCode } from './waistCodeCounter';
import { nextSizeCode } from './sizeCodeCounter';

// a separate, disposable inseam/waist pair used only for the upload scenario,
// kept apart from inseamForSize/waistForSize so the two scenarios never collide
const inseamForUpload = { inseamCode: nextInseamCode(), description: 'Automation QA Upload Inseam' };
const waistForUpload = { waistCode: nextWaistCode(), description: 'Automation QA Upload Waist' };
const uploadSizeCode = nextSizeCode();
const uploadCsvPath = path.join(__dirname, 'fixtures', 'size-upload.csv');

// the CSV content depends on the freshly generated codes above, so it has to be
// written here at data-load time rather than checked in as a static fixture
fs.mkdirSync(path.dirname(uploadCsvPath), { recursive: true });
fs.writeFileSync(
    uploadCsvPath,
    'sizeCode,sizeName,inseamCode,waistCode,itemCategoryCode\n' +
    `${uploadSizeCode},Automation QA Upload Size,${inseamForUpload.inseamCode},${waistForUpload.waistCode},GMT\n`
);

export const sizeMasterTestData = {
    descriptionUpdate: 'Automation QA Updated Description',
    inseamForSize: { inseamCode: nextInseamCode(), description: 'Automation QA Size Inseam' },
    waistForSize: { waistCode: nextWaistCode(), description: 'Automation QA Size Waist' },
    inseamForUpload,
    waistForUpload,
    uploadSizeCode,
    uploadCsvPath,
};
