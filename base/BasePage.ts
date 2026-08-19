import { Page, Locator, Download, expect } from '@playwright/test';

interface BasePageOptions {
    timeout?: number;
}

interface RetryOptions {
    retries?: number;
    delayMs?: number;
}

export class BasePage {
    protected page: Page;
    protected timeout: number;

    constructor(page: Page, options: BasePageOptions = {}) {
        this.page = page;
        this.timeout = options.timeout ?? 30000;
    }

    // ---------- Navigation ----------
    async open(url: string): Promise<void> {
        await this.page.goto(url, { waitUntil: 'domcontentloaded', timeout: this.timeout });
    }

    async waitForPageReady(): Promise<void> {
        await this.page.waitForLoadState('domcontentloaded');
    }

    // ---------- Locators ----------
    locator(selector: string): Locator {
        return this.page.locator(selector);
    }

    // ---------- Actions ----------
    async click(selector: string, opts: Parameters<Locator['click']>[0] = {}): Promise<void> {
        const loc = this.page.locator(selector);
        await loc.waitFor({ state: 'visible', timeout: this.timeout });
        await loc.click({ timeout: this.timeout, ...opts });
    }

    async type(selector: string, value: string | number, opts: Parameters<Locator['fill']>[1] = {}): Promise<void> {
        const loc = this.page.locator(selector);
        await loc.waitFor({ state: 'visible', timeout: this.timeout });
        await loc.fill('');
        await loc.fill(String(value), { timeout: this.timeout, ...opts });
    }

    async press(selector: string, key: string): Promise<void> {
        const loc = this.page.locator(selector);
        await loc.waitFor({ state: 'visible', timeout: this.timeout });
        await loc.press(key, { timeout: this.timeout });
    }

    async selectByValue(selector: string, value: string | number): Promise<void> {
        const loc = this.page.locator(selector);
        await loc.waitFor({ state: 'visible', timeout: this.timeout });
        await loc.selectOption(String(value));
    }

    async uploadFile(selector: string, filePath: string): Promise<void> {
        await this.page.setInputFiles(selector, filePath);
    }

    async hover(selector: string): Promise<void> {
        const loc = this.page.locator(selector);
        await loc.waitFor({ state: 'visible', timeout: this.timeout });
        await loc.hover({ timeout: this.timeout });
    }

    // ---------- Wait helpers ----------
    async waitVisible(selector: string): Promise<void> {
        await this.page.locator(selector).waitFor({ state: 'visible', timeout: this.timeout });
    }

    async waitHidden(selector: string): Promise<void> {
        await this.page.locator(selector).waitFor({ state: 'hidden', timeout: this.timeout });
    }

    // ---------- Assertions ----------
    async expectVisible(selector: string): Promise<void> {
        await expect(this.page.locator(selector)).toBeVisible({ timeout: this.timeout });
    }

    async expectText(selector: string, text: string): Promise<void> {
        await expect(this.page.locator(selector)).toHaveText(text, { timeout: this.timeout });
    }

    async expectContainsText(selector: string, text: string): Promise<void> {
        await expect(this.page.locator(selector)).toContainText(text, { timeout: this.timeout });
    }

    // ---------- Utilities ----------
    async screenshot(path: string): Promise<void> {
        await this.page.screenshot({ path, fullPage: true });
    }

    async retry<T>(fn: () => Promise<T>, { retries = 2, delayMs = 800 }: RetryOptions = {}): Promise<T> {
        let lastErr: unknown;
        for (let i = 0; i <= retries; i++) {
            try {
                return await fn();
            } catch (e) {
                lastErr = e;
                if (i < retries) await this.page.waitForTimeout(delayMs);
            }
        }
        throw lastErr;
    }

    // ---------- Popups / New tabs ----------
    async clickAndWaitForNewPage(selector: string): Promise<Page> {
        const [newPage] = await Promise.all([
            this.page.context().waitForEvent('page'),
            this.click(selector),
        ]);
        await newPage.waitForLoadState('domcontentloaded');
        return newPage;
    }

    // ---------- Downloads ----------
    async clickAndDownload(selector: string): Promise<Download> {
        const [download] = await Promise.all([
            this.page.waitForEvent('download'),
            this.click(selector),
        ]);
        return download;
    }
}
