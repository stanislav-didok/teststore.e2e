import { test } from "@playwright/test";
import { AdminPage } from "../pages/PageObjects/AdminPage";
import { LoginPage } from "../pages/PageObjects/LoginPage";
import { RegistrationPage } from "../pages/PageObjects/RegistrationPage";
import { StudentPage } from "../pages/PageObjects/StudentPage";
import {
  adminPassword,
  adminUsername,
  exerciseName,
  sectionCreateData,
} from "../pages/test-data/test-data";

test("Admin/Student - публікація матеріалу адміном і перевірка студентом", async ({
  browser,
}) => {
  const studentContext = await browser.newContext();
  const adminContext = await browser.newContext();
  const studentPage = await studentContext.newPage();
  const adminPage = await adminContext.newPage();

  const loginStudent = new LoginPage(studentPage);
  const loginAdmin = new LoginPage(adminPage);
  const adminActions = new AdminPage(adminPage);
  const studentActions = new StudentPage(studentPage);
  const registration = new RegistrationPage(studentPage);

  await test.step("Student - вхід в акаунт; реєстрація на курс; перехід до курсу.", async () => {
    await studentPage.goto("/sign-up");

    await registration.registration();
    await loginStudent.studentLoginSuccessfulCheck();

    await studentActions.studentNav();
    await studentActions.moveToCourse();
  });

  await test.step("Admin - створення нового розділу і вправи.", async () => {
    await adminPage.goto("/sign-in");

    await loginAdmin.login(adminUsername, adminPassword);
    await loginAdmin.adminLoginSuccessfulCheck();

    await adminActions.adminNav();
    await adminActions.sectionCreate(sectionCreateData);
    await adminActions.adminNav();

    await adminActions.navToExerciseCreate();
    await adminActions.exerciseCreate(exerciseName);
  });

  await test.step("Student - перевірка матеріалів розділу.", async () => {
    await studentPage.reload();

    await studentActions.openSectionAndCheckData();
    await studentActions.markNoteAsReadAndCheck();
    await studentActions.videoTabCheck();
    await studentActions.homeworkTabCheck();
    await studentActions.exerciseTabCheck();
  });

  await adminActions.sectionDelete();
  await studentContext.close();
  await adminContext.close();
});
