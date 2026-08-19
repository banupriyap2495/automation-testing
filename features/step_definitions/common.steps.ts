import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from './hooks';

// shared across Customer Master and Customer Season Master: both forms use the
// same generic buttons and the same custom "Active" checkbox component (#activeFlag)

When('I click {string}', async function (this: CustomWorld, buttonName: string) {
    await this.page.locator(`button:has-text("${buttonName}")`).click();
    if (buttonName === 'Cancel' || buttonName === 'Close') {
        // these close a dialog that animates out over ~200ms; wait for it to actually
        // detach so the next step doesn't race a dialog that's still closing
        await this.page.locator('[role="dialog"]').first().waitFor({ state: 'detached', timeout: 10000 }).catch(() => {});
    }
});

When('I toggle the active checkbox', async function (this: CustomWorld) {
    await this.page.locator('#activeFlag').click();
});

Then('the active checkbox should be unchecked', async function (this: CustomWorld) {
    await expect(this.page.locator('#activeFlag')).not.toBeChecked();
});
