import { Page } from '@playwright/test';
import { BasePage } from '../../base/BasePage';

export class MasterDataPage extends BasePage {
    constructor(page: Page) {
        super(page);
    }

    async openMaster(masterName: string): Promise<void> {
        const link = this.page.getByText(masterName, { exact: true });
        await link.waitFor({ state: 'visible', timeout: this.timeout });
        // the left nav sits in a scroll container Playwright's own actionability
        // check treats as "outside viewport"; dispatch the click directly instead
        await link.evaluate((el: HTMLElement) => el.click());
    }
}
