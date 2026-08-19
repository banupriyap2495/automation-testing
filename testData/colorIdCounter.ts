import * as fs from 'fs';
import * as path from 'path';

// when uploaded via CSV, colorCode becomes the literal Color ID and must be
// unique, so keep a small persistent counter file and increment it: CLQA0001, ...
const colorIdCounterFile = path.join(__dirname, '.colorIdCounter');

export function nextColorId(): string {
    let count = 0;
    if (fs.existsSync(colorIdCounterFile)) {
        count = parseInt(fs.readFileSync(colorIdCounterFile, 'utf-8'), 10) || 0;
    }
    count += 1;
    fs.writeFileSync(colorIdCounterFile, String(count));
    return 'CLQA' + String(count).padStart(4, '0');
}
