import * as fs from 'fs';
import * as path from 'path';

// size codes used in the upload CSV must be unique, so keep a small persistent
// counter file and increment it: SZQA0001, SZQA0002, ...
const sizeCodeCounterFile = path.join(__dirname, '.sizeCodeCounter');

export function nextSizeCode(): string {
    let count = 0;
    if (fs.existsSync(sizeCodeCounterFile)) {
        count = parseInt(fs.readFileSync(sizeCodeCounterFile, 'utf-8'), 10) || 0;
    }
    count += 1;
    fs.writeFileSync(sizeCodeCounterFile, String(count));
    return 'SZQA' + String(count).padStart(4, '0');
}
