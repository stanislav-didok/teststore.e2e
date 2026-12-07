import { expect } from "@playwright/test";
import { answersArray, SectionData, sectionName } from "../test-data/test-data";
import { BasePage } from "./BasePage";

export class AdminPage extends BasePage {
  adminNav = async () => {
    await this.page.getByRole("link", { name: "Керування курсами" }).click();
    await this.page
      .getByRole("link", { name: "Перші кроки в автоматизації" })
      .click();
  };
  sectionCreate = async ({
    title,
    text,
    video,
    homeworkTitle,
    checkPublish = true,
  }: SectionData) => {
    await this.page.getByText("Новий розділ").click();
    await this.page.getByRole("textbox", { name: "Назва розділу" }).fill(title);
    await this.page.getByRole("button", { name: "Створити розділ" }).click();
    await this.page
      .getByRole("textbox", { name: "Конспект (Markdown)" })
      .fill(text);
    await this.page
      .getByRole("textbox", { name: "Посилання на відео" })
      .fill(video);
    await this.page
      .getByRole("textbox", { name: "Домашнє завдання (Markdown)" })
      .fill(homeworkTitle);
    if (checkPublish) {
      await this.page.getByRole("checkbox", { name: "Опубліковано" }).check();
    }
    await this.page.getByRole("button", { name: "Зберегти розділ" }).click();
    await expect(
      this.page.getByText("Збережено", { exact: true }),
    ).toBeVisible();
  };
  navToExerciseCreate = async () => {
    await this.page.getByRole("link", { name: sectionName }).click();
    await expect(
      this.page.getByRole("button", { name: "Зберегти розділ" }),
    ).toBeVisible();
  };
  exerciseCreate = async (title: string) => {
    await this.page.getByText("Нова вправа").click();
    await this.page.getByRole("textbox", { name: "Назва вправи" }).fill(title);
    await this.page
      .getByRole("textbox", { name: "Умова" })
      .fill("Вибери варіант 4");
    await this.page
      .getByRole("textbox", { name: "Варіанти тесту (JSON" })
      .fill(JSON.stringify(answersArray));
    await this.page
      .getByRole("spinbutton", {
        name: "Правильна відповідь тесту (нумерація від 0)",
      })
      .fill("3");
    await this.page.getByRole("button", { name: "Додати вправу" }).click();
    await expect(this.page.getByText(`${title} · Тест`)).toBeVisible();
  };
  publishSection = async () => {
    await this.adminNav();
    await this.navToExerciseCreate();
    await this.page.getByRole("checkbox", { name: "Опубліковано" }).check();
    await this.page.getByRole("button", { name: "Зберегти розділ" }).click();
    await expect(
      this.page.getByText("Збережено", { exact: true }),
    ).toBeVisible();
  };
  sectionDelete = async () => {
    this.page.once("dialog", (dialog) => dialog.accept());
    await this.page.getByRole("button", { name: "Видалити розділ" }).click();
    await expect(
      this.page.getByRole("heading", {
        name: "Перші кроки в автоматизації",
        level: 1,
      }),
    ).toBeVisible();
  };
}
