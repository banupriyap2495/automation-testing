import * as fs from 'fs';
import * as path from 'path';

// UoM codes are capped at 5 characters and must be unique, so keep a small
// persistent counter file and increment it: U0001, U0002, ...
const uomCodeCounterFile = path.join(__dirname, '.uomCodeCounter');

export function nextUomCode(): string {
    let count = 0;
    if (fs.existsSync(uomCodeCounterFile)) {
        count = parseInt(fs.readFileSync(uomCodeCounterFile, 'utf-8'), 10) || 0;
    }
    count += 1;
    fs.writeFileSync(uomCodeCounterFile, String(count));
    return 'U' + String(count % 10000).padStart(4, '0');
}
