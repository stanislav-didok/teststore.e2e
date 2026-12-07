import { test } from "@playwright/test";
import { AdminPage } from "../pages/PageObjects/AdminPage";
import { LoginPage } from "../pages/PageObjects/LoginPage";
import { RegistrationPage } from "../pages/PageObjects/RegistrationPage";
import { StudentPage } from "../pages/PageObjects/StudentPage";
import {
  adminPassword,
  adminUsername,
  sectionCreateData,
} from "../pages/test-data/test-data";

test("Admin/Student - create section with/without publish as admin; check as student section with/without publish", async ({
  browser,
}) => {
  const studentContext = await browser.newContext();
  const adminContext = await browser.newContext();
  const studentPage = await studentContext.newPage();
  const adminPage = await adminContext.newPage();

  const loginAdmin = new LoginPage(adminPage);
  const adminActions = new AdminPage(adminPage);
  const studentActions = new StudentPage(studentPage);
  const registration = new RegistrationPage(studentPage);

  await test.step("Student - new section check", async () => {
    await studentPage.goto("sign-up");
    await registration.registration();
    await studentActions.studentNav();
    await studentActions.moveToCourse();
  });

  await test.step("Admin - section creating without publish mark", async () => {
    await adminPage.goto("sign-in");
    await loginAdmin.login(adminUsername, adminPassword);
    await loginAdmin.adminLoginSuccessfulCheck();
    await adminActions.adminNav();
    await adminActions.sectionCreate({
      ...sectionCreateData,
      checkPublish: false,
    });
  });

  await test.step("Admin/Student - save draft as admin and check it as student", async () => {
    await studentPage.reload();
    await studentActions.checkSectionIsHidden();
  });

  await test.step("Admin/Student - publish section as admin and check it as student", async () => {
    await adminActions.publishSection();
    await studentPage.reload();
    await studentActions.openSectionAndCheckData();
  });

  await adminActions.sectionDelete();
  await studentContext.close();
  await adminContext.close();
});
