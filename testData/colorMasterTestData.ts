import * as fs from 'fs';
import * as path from 'path';
import { ColorFormData } from '../Pages/MasterData/ColorMaster_Page';
import { nextColorId } from './colorIdCounter';

// the CSV content depends on the freshly generated ID below, so it has to be
// written here at data-load time rather than checked in as a static fixture
const uploadColorId = nextColorId();
const uploadCsvPath = path.join(__dirname, 'fixtures', 'color-upload.csv');

fs.mkdirSync(path.dirname(uploadCsvPath), { recursive: true });
fs.writeFileSync(
    uploadCsvPath,
    'colorCode,colorName,hexValue,itemCategoryCode\n' +
    `${uploadColorId},Automation QA Upload Color,#123456,GMT\n`
);

export const colorMasterTestData = {
    // colorCode (the short reference code, e.g. BLK/RED) is not unique in this
    // app - multiple colors can share one, so a fixed value is fine here
    newColor: {
        colorCode: 'AQC',
        description: `Automation QA Color ${Date.now()}`,
        itemCategory: 'Garment',
    } as ColorFormData,
    uploadColorId,
    uploadCsvPath,
};
