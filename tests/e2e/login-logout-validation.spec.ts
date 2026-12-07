import { expect, test } from "@playwright/test";
import { LoginPage } from "../pages/PageObjects/LoginPage";
import {
  studentPassword,
  studentUsername,
  wrongPassword,
} from "../pages/test-data/test-data";

test("Login - sign in with invalid and valid data; logout", async ({
  page,
}) => {
  const loginPage = new LoginPage(page);

  await test.step("Login - sign in with invalid and check validation", async () => {
    await page.goto("/sign-in");
    await loginPage.login(studentUsername, wrongPassword);
    await expect(page).toHaveURL("/sign-in");
    await expect(page.getByText("Неправильний email або пароль")).toBeVisible();
  });

  await test.step("Login - sign in with valid password", async () => {
    await loginPage.login(studentUsername, studentPassword);
    await loginPage.studentLoginSuccessfulCheck();
    await page.reload();
    await loginPage.studentLoginSuccessfulCheck();
  });

  await test.step("Logout - logout and check url", async () => {
    await loginPage.logout();
    await expect(page).toHaveURL("/sign-in");
    await page.goto("/dashboard");
    await expect(page).toHaveURL("/sign-in");
  });
});
