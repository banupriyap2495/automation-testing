import * as fs from 'fs';
import * as path from 'path';

// inseam codes are capped at 5 characters and must be unique, so keep a small
// persistent counter file and increment it: Q0001, Q0002, ...
const inseamCodeCounterFile = path.join(__dirname, '.inseamCodeCounter');

export function nextInseamCode(): string {
    let count = 0;
    if (fs.existsSync(inseamCodeCounterFile)) {
        count = parseInt(fs.readFileSync(inseamCodeCounterFile, 'utf-8'), 10) || 0;
    }
    count += 1;
    fs.writeFileSync(inseamCodeCounterFile, String(count));
    return 'Q' + String(count % 10000).padStart(4, '0');
}
