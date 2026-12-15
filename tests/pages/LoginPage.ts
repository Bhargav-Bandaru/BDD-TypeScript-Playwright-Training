
import type { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class LoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    super(page);
   this.usernameInput = this.page.locator("//input[@name='username']");
   this.passwordInput = this.page.locator("//input[@name='password']");
  this.loginButton = this.page.locator("//button[@type='submit']");
  }

    async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
    
  }
  /*   async login_mod(username: string, password: string): Promise<void> {
    await this.page.locator("//input[@name='username']").fill(username);
    await this.page.locator("//input[@name='password']").fill(password);
    await this.page.locator("//button[@type='submit']").click();
  }  */
}

