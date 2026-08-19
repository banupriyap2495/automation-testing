import * as fs from 'fs';
import * as path from 'path';

// company code and prefix code are both capped at 5 characters and must be
// unique, so keep a small persistent counter file and increment it: C0001, C0002, ...
const companyCodeCounterFile = path.join(__dirname, '.companyCodeCounter');

export function nextCompanyCode(): string {
    let count = 0;
    if (fs.existsSync(companyCodeCounterFile)) {
        count = parseInt(fs.readFileSync(companyCodeCounterFile, 'utf-8'), 10) || 0;
    }
    count += 1;
    fs.writeFileSync(companyCodeCounterFile, String(count));
    return 'C' + String(count % 10000).padStart(4, '0');
}
