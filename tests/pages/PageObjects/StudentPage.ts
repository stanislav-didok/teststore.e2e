import { expect } from "@playwright/test";
import {
  answersArray,
  exerciseName,
  homeworkName,
  notes,
  sectionName,
  videoLink,
} from "../test-data/test-data";
import { BasePage } from "./BasePage";
export class StudentPage extends BasePage {
  studentNav = async () => {
    await this.page.getByRole("link", { name: "Курси" }).click();
    await this.page.getByRole("link", { name: "Відкрити →" }).click();
    await expect(
      this.page.getByRole("heading", {
        name: "Перші кроки в автоматизації",
        level: 1,
      }),
    ).toBeVisible();

    const enrollButton = this.page.getByRole("button", {
      name: "Записатися на курс",
    });
    if (await enrollButton.isVisible()) {
      await enrollButton.click();
    }
  };
  moveToCourse = async () => {
    await this.page.getByRole("link", { name: "Перейти до навчання" }).click();
  };
  openSectionAndCheckData = async () => {
    await expect(
      this.page.getByRole("link", { name: sectionName }),
    ).toBeVisible();
    await this.page.getByRole("link", { name: sectionName }).click();
    await expect(
      this.page.getByRole("heading", { name: sectionName, level: 1 }),
    ).toBeVisible();
    await expect(this.page.getByText(notes)).toBeVisible();
  };
  checkSectionIsHidden = async () => {
    await expect(
      this.page.getByRole("heading", {
        name: "Тестування та перша перевірка",
        level: 1,
      }),
    ).toBeVisible();
    await expect(
      this.page.getByRole("link", { name: sectionName }),
    ).toHaveCount(0);
  };
  markNoteAsReadAndCheck = async () => {
    await this.page
      .getByRole("button", { name: "Позначити як прочитане" })
      .click();
    await expect(
      this.page.getByText("✓ Конспект прочитано", { exact: true }),
    ).toBeVisible();
    await this.page.reload();
    await expect(
      this.page.getByText("✓ Конспект прочитано", { exact: true }),
    ).toBeVisible();
  };
  videoTabCheck = async () => {
    await this.page.getByRole("tab", { name: "Відео" }).click();
    await expect(
      this.page.getByRole("link", { name: "Відкрити відео →" }),
    ).toHaveAttribute("href", videoLink);
  };
  homeworkTabCheck = async () => {
    await this.page.getByRole("tab", { name: "ДЗ" }).click();
    await expect(this.page.getByText(homeworkName)).toBeVisible();
  };
  exerciseTabCheck = async () => {
    await this.page.getByRole("tab", { name: "Вправи" }).click();
    await expect(this.page.getByText(exerciseName)).toBeVisible();
    await this.page.getByRole("radio", { name: answersArray[3] }).check();
    await this.page
      .getByRole("button", { name: "Перевірити відповідь" })
      .click();
    await expect(
      this.page.getByText("✓ Правильно!", { exact: true }),
    ).toBeVisible();
    await expect(
      this.page.getByText("✓ Виконано", { exact: true }),
    ).toBeVisible();
  };
}
