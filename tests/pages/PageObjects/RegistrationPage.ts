import { expect } from "@playwright/test";
import {
  registrationEmail,
  registrationPassword,
} from "../test-data/test-data";
import { BasePage } from "./BasePage";

export class RegistrationPage extends BasePage {
  registration = async () => {
    await this.page
      .getByRole("textbox", { name: "Ім’я" })
      .fill("stanislav-tester");
    await this.page
      .getByRole("textbox", { name: "Email" })
      .fill(registrationEmail());
    await this.page
      .getByRole("textbox", { name: "Пароль" })
      .fill(registrationPassword);
    await this.page.getByRole("button", { name: "Зареєструватися" }).click();
    await expect(
      this.page.getByRole("heading", { name: "Моє навчання", level: 1 }),
    ).toBeVisible();
  };
}
