import { Locator, Page } from "@playwright/test";
import { Basepage } from "./Basepage";

export class Homepage extends Basepage {
  readonly headerLoginButton: Locator;

  constructor(page: Page) {
    super(page);
    this.headerLoginButton = page.getByTestId('header-account-button');
  }
  

}