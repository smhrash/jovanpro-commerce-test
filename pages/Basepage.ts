import { Locator, Page } from "@playwright/test";

export class Basepage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  protected locator(selector: string): Locator {
    return this.page.locator(selector);
  }
  async open(path: string = ''): Promise<void> {
    await this.page.goto(path);
  }

  async goto(path: string = '/'): Promise<void> {
    await this.open(path);
  }

}