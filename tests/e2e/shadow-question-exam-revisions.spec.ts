import { expect, test } from "@playwright/test";
import { examDraftSchema, type ExamItem } from "../../src/domain/examModel";
import type { AppState } from "../../src/domain/model";
import { forge012PhysicsLessons } from "../../src/learning/forge012Physics";
import physicsHelp from "../../src/learning/guidance053/tyt-fizik.json" with { type: "json" };
import { overlappingShadowQuestionFigures, pointShadowQuestionFigures } from "../../src/learning/shadowQuestionFigures";
import { learning, prepare, storage } from "./helpers/revisedCourse";

const lesson = forge012PhysicsLessons.find(item => item.id === "golge-yari-golge")!;
const itemFromLesson = (index: number): ExamItem => {
  const question = lesson.questions[index - 1];
  return {
    id: question.id, lessonId: lesson.id, lessonTitle: lesson.title.tr,
    subjectId: "tyt-fizik", subjectName: "TYT Fizik",
    prompt: question.prompt.tr, options: question.options.map(option => option.tr),
    answer: question.answer, hint: question.hint.tr, explanation: question.explanation.tr,
    guidance: physicsHelp.find(row => row.id === question.id)?.guidance,
  };
};

test("keeps a shadow figure in its current exam snapshot and protects an older saved question", async ({ page, context }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 360, height: 900 });
  await prepare(page, true);
  const before = await storage(page);
  const old = { ...itemFromLesson(4), passage: "Eski deneme sürümünde kaydedilen açıklama." };
  const items = [itemFromLesson(1), old];
  const startedAt = await page.evaluate(() => Date.now());
  const draft = examDraftSchema.parse({
    id: "shadow-figures-offline-exam", title: "Gölge soruları · kayıt denetimi",
    exam: "TYT", kind: "branch", items, answers: [null, null], flagged: [], index: 0,
    startedAt, deadline: startedAt + 3_600_000, durationSeconds: 3600, mode: "simulation",
  });
  await page.evaluate(examDraft => new Promise<void>((resolve, reject) => {
    const request = indexedDB.open("yksmania");
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      const db = request.result;
      const transaction = db.transaction("state", "readwrite");
      const store = transaction.objectStore("state");
      const get = store.get("current");
      get.onsuccess = () => {
        const state = get.result as AppState;
        store.put({ ...state, examDraft }, "current");
      };
      transaction.oncomplete = () => { db.close(); resolve(); };
      transaction.onerror = () => reject(transaction.error);
      transaction.onabort = () => reject(transaction.error);
    };
  }), draft);
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await page.getByRole("button", { name: "Menüyü aç", exact: true }).press("Enter");
  await page.locator(".sidebar").getByRole("button", { name: "Sınavlar", exact: true }).press("Enter");
  const runner = page.locator(".exam-runner");
  const currentFigure = pointShadowQuestionFigures.figure.title;
  const oldFigure = overlappingShadowQuestionFigures.figure.title;
  await expect(runner.getByRole("figure", { name: currentFigure, exact: true })).toBeVisible();
  await expect(runner.getByRole("figure", { name: pointShadowQuestionFigures.stepFigures[2].title, exact: true })).toHaveCount(0);
  await runner.locator(".exam-answer").nth(0).click();
  await runner.getByRole("button", { name: "Sonraki soru", exact: true }).press("Enter");
  await expect(runner.getByText(old.passage, { exact: true })).toBeVisible();
  await expect(runner.getByRole("figure", { name: oldFigure, exact: true })).toHaveCount(0);
  await expect.poll(async () => (await storage(page)).examDraft?.items).toEqual(items);
  await runner.locator(".exam-answer").nth(old.answer).click();
  await expect.poll(async () => (await storage(page)).examDraft?.answers).toEqual([0, old.answer]);
  const finish = runner.getByRole("button", { name: "Denemeyi bitir", exact: true });
  await expect(finish).toBeEnabled();
  await finish.press("Enter");
  const finishDialog = page.getByRole("dialog", { name: "Denemeyi bitirmek istiyor musun?" });
  await expect(finishDialog).toBeVisible();
  await finishDialog.getByRole("button", { name: "Bitir ve sonucu gör", exact: true }).click();
  await expect(page.locator(".exam-results")).toBeVisible();

  const checkResults = async () => {
    const solutions = page.locator(".exam-solution");
    await solutions.nth(0).locator("summary").press("Enter");
    await expect(solutions.nth(0).getByRole("figure", { name: currentFigure, exact: true })).toBeVisible();
    await solutions.nth(1).locator("summary").press("Enter");
    await expect(solutions.nth(1).getByText(old.passage, { exact: true })).toBeVisible();
    await expect(solutions.nth(1).getByRole("figure", { name: oldFigure, exact: true })).toHaveCount(0);
  };
  await checkResults();
  const completed = await storage(page);
  expect(completed.examSessions.at(-1)?.items).toEqual(items);
  expect(completed.examSessions.at(-1)?.answers).toEqual([0, old.answer]);
  expect(learning(completed)).toEqual(learning(before));
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await checkResults();
  expect((await storage(page)).examSessions).toEqual(completed.examSessions);
});
