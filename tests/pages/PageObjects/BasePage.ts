import { Page } from "@playwright/test";

export class BasePage {
  page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  logout = async () => {
    await this.page.getByRole("button", { name: "Вийти" }).click();
  };
}
