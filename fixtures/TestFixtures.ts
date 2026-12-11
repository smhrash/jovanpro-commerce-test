import { test as base, expect } from '@playwright/test';
import { Accountpage } from "../pages/Accountpage";
import { Homepage } from "../pages/Homepage"
import { Productspage } from "../pages/Productspage";

type UiFixtures = {
  homepage: Homepage;
  productspage: Productspage;
  accountPage: Accountpage
};

export const test = base.extend<UiFixtures>({
  homepage: async ({ page }, use) => {
    await use(new Homepage(page));
  },
  productspage: async ({ page }, use) => {
    await use(new Productspage(page));
  },
  accountPage: async ({ page }, use) => {
    await use(new Accountpage(page));
  } 
})

export { expect };