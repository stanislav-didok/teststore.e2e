import { faker } from "@faker-js/faker";

export const sectionName = `Розділ ${Math.round(Math.random() * 10000)}`;
export const exerciseName = `Вправа ${Math.round(Math.random() * 10000)}`;
export const answersArray = faker.helpers.uniqueArray(faker.word.noun, 4);
export const videoLink =
  "https://www.youtube.com/watch?v=Z-cOgsIhwyA&list=RDZ-cOgsIhwyA&start_radio=1";
export const homeworkName = faker.book.title();
export const notes = faker.lorem.paragraph(1);
export const studentUsername = "student@dojo.test";
export const studentPassword = "Student-demo-2026!";
export const wrongPassword = "123123123";
export const adminUsername = "admin@dojo.test";
export const adminPassword = "Admin-demo-2026!";
export const registrationEmail = () => faker.internet.email();
export const registrationPassword = faker.internet.password();

export type SectionData = {
  title: string;
  text: string;
  video: string;
  homeworkTitle: string;
  checkPublish?: boolean;
};

export const sectionCreateData = {
  title: sectionName,
  text: notes,
  video: videoLink,
  homeworkTitle: homeworkName,
};
