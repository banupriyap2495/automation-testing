import { Page } from '@playwright/test';
import { BasePage } from '../base/BasePage';

export class DashboardPage extends BasePage {
    constructor(page: Page) {
        super(page);
    }

    async openApp(appName: string): Promise<void> {
        await this.page.getByText(appName, { exact: true }).click();
    }
}
