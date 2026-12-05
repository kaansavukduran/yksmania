import { expect, test } from "@playwright/test";
import { forge026HistoryLessons } from "../../src/learning/forge026History";
import { ottomanSharedCluesQuestionFigures, ottomanSharedCluesQuestionId } from "../../src/learning/ottomanCavalryQuestionFigures";
import { prepare, pressRecordedHelpStep, storage } from "./helpers/revisedCourse";

const lessonId = "osmanli-askeri-teskilat-ileri";

test("keeps both candidates visible until there is distinguishing evidence offline", async ({ page, context }) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  await page.goto(`./#/lesson?id=${lessonId}`);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  const start = page.getByRole("button", { name: "Sorulara geç", exact: true });
  await expect(start).toBeVisible();
  await start.press("Enter");

  const { questions } = forge026HistoryLessons.find(({ id }) => id === lessonId)!;
  expect(questions[2].id).toBe(ottomanSharedCluesQuestionId);
  for (const { answer } of questions.slice(0, 2)) {
    await page.locator(".answer-options .answer").nth(answer).click();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Sonraki soru", exact: true }).click();
  }

  const table = (name: string) => page.getByRole("figure", { name, exact: true }).getByRole("table");
  const given = table(ottomanSharedCluesQuestionFigures.figure.title);
  const hint = table(ottomanSharedCluesQuestionFigures.hintFigure.title);
  const [first, second, third] = ottomanSharedCluesQuestionFigures.stepFigures.map(({ title }) => table(title));
  await expect(given.getByRole("rowheader")).toHaveCount(3);
  await expect(given.getByRole("cell", { name: "Veri yok", exact: true })).toHaveCount(3);
  await expect(hint).toHaveCount(0);
  await expect(third).toHaveCount(0);
  await pressRecordedHelpStep(page, page.getByRole("button", { name: "İpucu al", exact: true }), 1);
  await expect(hint.getByRole("rowheader")).toHaveCount(2);
  await pressRecordedHelpStep(page, page.getByRole("button", { name: "Adım adım çözüm", exact: true }), 2);
  const next = page.getByRole("button", { name: "Sonraki adım", exact: true });
  await pressRecordedHelpStep(page, next, 3);
  await expect(first.getByRole("cell", { name: "Uyuyor", exact: true })).toHaveCount(4);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(first).toBeVisible();
  await expect(second).toHaveCount(0);
  await pressRecordedHelpStep(page, next, 4);
  await expect(second.getByRole("cell", { name: "Veri yok", exact: true })).toHaveCount(3);
  await expect(third).toHaveCount(0);
  await pressRecordedHelpStep(page, next, 5);
  await expect(third.getByRole("cell", { name: "A ve B açık kalır.", exact: true })).toBeVisible();

  await page.locator(".answer-options .answer").nth(questions[2].answer).click();
  await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
  await expect.poll(async () => (await storage(page)).draft?.responses[2]).toMatchObject({
    questionId: ottomanSharedCluesQuestionId,
    correct: true,
    assisted: true,
    visibleFigureRevision: expect.stringMatching(/^[a-f0-9]{14}$/),
  });
  const state = await storage(page);
  expect(state.draft?.responses.slice(0, 2).map(({ assisted }) => assisted)).toEqual([false, false]);
  expect(state.sessions).toHaveLength(0);
});
