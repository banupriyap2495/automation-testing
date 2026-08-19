import { Page } from '@playwright/test';
import { BasePage } from '../base/BasePage';

export class LoginPage extends BasePage {
    private readonly signInEntryPoint = 'role=button[name="Sign in"]';
    private readonly usernameInput = 'input[name="username"], input[id="username"], input[placeholder*="username" i]';
    private readonly passwordInput = 'input[name="password"], input[id="password"], input[type="password"]';
    private readonly signInButton = 'button:has-text("Sign In"), button:has-text("Log In"), button[type="submit"]';
    private readonly welcomeMessage = 'text=/good morning|good afternoon|good evening/i';
    private readonly invalidCredentialsError = 'text=/invalid username or password/i';

    constructor(page: Page) {
        super(page);
    }

    async goto(baseUrl: string): Promise<void> {
        await this.open(baseUrl);
    }

    async clickSignInEntry(): Promise<void> {
        await this.click(this.signInEntryPoint);
        await this.waitVisible(this.usernameInput);
    }

    // for a context that already has a valid session cookie: clicking "Sign in" here
    // redirects through Keycloak and straight back to the dashboard, with no login form shown
    async clickSignInEntryWithExistingSession(): Promise<void> {
        await this.click(this.signInEntryPoint);
    }

    async enterUsername(username: string): Promise<void> {
        await this.type(this.usernameInput, username);
    }

    async enterPassword(password: string): Promise<void> {
        await this.type(this.passwordInput, password);
    }

    async clickSignInButton(): Promise<void> {
        await this.click(this.signInButton);
    }

    async login(username: string, password: string): Promise<void> {
        await this.clickSignInEntry();
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickSignInButton();
    }

    async expectRedirectedAwayFromLogin(): Promise<void> {
        await this.page.waitForURL((url) => !url.toString().includes('/realms/'), { timeout: this.timeout });
    }

    async expectWelcomeMessage(): Promise<void> {
        await this.expectVisible(this.welcomeMessage);
    }

    async expectInvalidCredentialsError(): Promise<void> {
        await this.expectVisible(this.invalidCredentialsError);
    }

    async expectEmptyFieldsRejected(): Promise<void> {
        // this Keycloak-backed login has no client-side "required" validation;
        // an empty submit is rejected with the same message as invalid credentials
        await this.expectInvalidCredentialsError();
    }
}
