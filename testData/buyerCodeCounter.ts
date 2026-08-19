import * as fs from 'fs';
import * as path from 'path';

// buyer code must be unique across all customers and is capped at 3 characters,
// so we keep a small counter file on disk and increment it: 000, 001, 002, ...
// shared by every test data file that creates a customer, so codes never collide
const buyerCodeCounterFile = path.join(__dirname, '.buyerCodeCounter');

export function nextBuyerCode(): string {
    let count = 0;
    if (fs.existsSync(buyerCodeCounterFile)) {
        count = parseInt(fs.readFileSync(buyerCodeCounterFile, 'utf-8'), 10) || 0;
    }
    count += 1;
    fs.writeFileSync(buyerCodeCounterFile, String(count));
    return String(count % 1000).padStart(3, '0');
}
