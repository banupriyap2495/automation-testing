import * as fs from 'fs';
import * as path from 'path';

// waist codes are capped at 5 characters and must be unique, so keep a small
// persistent counter file and increment it: W0001, W0002, ...
const waistCodeCounterFile = path.join(__dirname, '.waistCodeCounter');

export function nextWaistCode(): string {
    let count = 0;
    if (fs.existsSync(waistCodeCounterFile)) {
        count = parseInt(fs.readFileSync(waistCodeCounterFile, 'utf-8'), 10) || 0;
    }
    count += 1;
    fs.writeFileSync(waistCodeCounterFile, String(count));
    return 'W' + String(count % 10000).padStart(4, '0');
}
