import { Locator, Page } from "@playwright/test";
import { Basepage } from "./Basepage";

export class Accountpage extends Basepage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly signUpButton: Locator;
  readonly session: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly emailInput: Locator;
  readonly createAccountButton: Locator;

constructor(page: Page) {
  super(page);
  this.usernameInput = page.getByTestId('email');
  this.passwordInput = page.getByTestId('password');
  this.loginButton = page.getByTestId('auth-submit');
  this.signUpButton = page.getByTestId('auth-switch')
  this.session = page.getByTestId('session-state');
  this.firstNameInput = page.getByTestId('first-name');
  this.lastNameInput = page.getByTestId('last-name');
  this.emailInput = page.getByTestId('email');
  this.createAccountButton = page.getByTestId('auth-submit');
}

async login(username: string, password: string): Promise<void> {
  await this.usernameInput.fill(username);
  await this.passwordInput.fill(password);
  await this.loginButton.click();
}

async signUp(firstName: string, lastName: string, email: string, password: string) {
  await this.firstNameInput.fill(firstName);
  await this.lastNameInput.fill(lastName);
  await this.emailInput.fill(email);
  await this.passwordInput.fill(password);
  await this.createAccountButton.click();
}




}
