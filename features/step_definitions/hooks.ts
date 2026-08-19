import { Before, After, BeforeAll, AfterAll, setWorldConstructor, setDefaultTimeout, World, IWorldOptions, ITestCaseHookParameter, Status } from '@cucumber/cucumber';
import { Browser, BrowserContext, Page, chromium } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
import { LoginPage } from '../../Pages/Login_Page';
import { loginTestData } from '../../testData/loginTestData';

setDefaultTimeout(60000);

let browser: Browser;
const traceDir = path.join('test-results', 'cucumber-traces');
const authFile = path.join('test-results', '.auth', 'storageState.json');

class CustomWorld extends World {
    page!: Page;
    context!: BrowserContext;
    createdCustomerCode?: string;

    constructor(options: IWorldOptions) {
        super(options);
    }

    // used by scenarios that test the login form itself - must start logged out
    async initFresh(): Promise<void> {
        this.context = await browser.newContext({ ignoreHTTPSErrors: true });
        await this.context.tracing.start({ screenshots: true, snapshots: true, sources: true });
        this.page = await this.context.newPage();
    }

    // used by scenarios that just need to already be logged in
    async initAlreadyLoggedIn(): Promise<void> {
        this.context = await browser.newContext({ ignoreHTTPSErrors: true, storageState: authFile });
        await this.context.tracing.start({ screenshots: true, snapshots: true, sources: true });
        this.page = await this.context.newPage();
    }
}

setWorldConstructor(CustomWorld);

BeforeAll(async () => {
    const headed = process.env.HEADED === 'true';
    console.log(`Starting browser (headed: ${headed})...`);
    browser = await chromium.launch({ headless: !headed, slowMo: headed ? 300 : 0 });
    console.log('Browser started.');
    fs.mkdirSync(traceDir, { recursive: true });
});

AfterAll(async () => {
    await browser.close();
});

// runs the real login only the first time it's needed, and only once,
// no matter how many @customer_master scenarios ask for it
let loggedInOnce: Promise<void> | null = null;

async function ensureLoggedIn(): Promise<void> {
    if (!loggedInOnce) {
        loggedInOnce = (async () => {
            fs.mkdirSync(path.dirname(authFile), { recursive: true });
            const setupContext = await browser.newContext({ ignoreHTTPSErrors: true });
            const setupPage = await setupContext.newPage();
            const loginPage = new LoginPage(setupPage);
            const { username, password } = loginTestData.validUser;
            await loginPage.goto(loginTestData.baseUrl);
            await loginPage.login(username, password);
            await loginPage.expectWelcomeMessage();
            await setupContext.storageState({ path: authFile });
            await setupContext.close();
            console.log('Logged in once, session saved for reuse.');
        })();
    }
    await loggedInOnce;
}

Before({ tags: '@login' }, async function (this: CustomWorld, { pickle }: ITestCaseHookParameter) {
    console.log(`Scenario starting: ${pickle.name}`);
    await this.initFresh();
});

Before({ tags: '@customer_master or @customer_season_master or @vendor_master or @gmt_inseam_master or @gmt_waist_master or @size_master or @company_master or @color_master or @uom_master or @techpack_master' }, async function (this: CustomWorld, { pickle }: ITestCaseHookParameter) {
    console.log(`Scenario starting: ${pickle.name}`);
    await ensureLoggedIn();
    await this.initAlreadyLoggedIn();
});

After(async function (this: CustomWorld, { pickle, result }: ITestCaseHookParameter) {
    const traceOnDemand = process.env.TRACE === 'true';
    if (result?.status === Status.FAILED || traceOnDemand) {
        const safeName = pickle.name.replace(/[^a-z0-9]+/gi, '-').toLowerCase();
        await this.context.tracing.stop({ path: path.join(traceDir, `${safeName}.zip`) });
    } else {
        await this.context.tracing.stop();
    }
    await this.context.close();
});

export { CustomWorld };
