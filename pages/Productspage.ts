import { Locator, Page } from "@playwright/test";
import { Basepage } from "./Basepage";

export class Productspage extends Basepage {
   readonly productTotal: Locator;

  constructor(page: Page) {
      super(page);

    this.productTotal = page.getByTestId('product-total');
  }


}