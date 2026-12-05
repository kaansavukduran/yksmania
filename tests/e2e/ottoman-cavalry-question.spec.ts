import { expect, test } from "@playwright/test";
import { forge026HistoryLessons } from "../../src/learning/forge026History";
import { ottomanCavalryQuestionFigures, ottomanCavalryQuestionId } from "../../src/learning/ottomanCavalryQuestionFigures";
import { learning, prepare, pressRecordedHelpStep, storage } from "./helpers/revisedCourse";

const lessonId = "osmanli-askeri-teskilat-ileri";

test("reads the old cavalry question in a table and persists only the requested help offline", async ({ page, context }, info) => {
  test.setTimeout(120_000);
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
  const index = questions.findIndex(({ id }) => id === ottomanCavalryQuestionId);
  expect(index).toBe(1);
  for (const { answer } of questions.slice(0, index)) {
    await page.locator(".answer-options .answer").nth(answer).click();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Sonraki soru", exact: true }).click();
  }

  const table = (name: string) => page.getByRole("figure", { name, exact: true }).getByRole("table");
  const given = table(ottomanCavalryQuestionFigures.figure.title);
  const hint = table(ottomanCavalryQuestionFigures.hintFigure.title);
  const [first, second, third] = ottomanCavalryQuestionFigures.stepFigures.map(({ title }) => table(title));
  await expect(given.getByRole("rowheader")).toHaveCount(3);
  await expect(given.getByRole("cell", { name: "Veri yok", exact: true })).toBeVisible();
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  await given.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
  await given.screenshot({ path: info.outputPath("iki-atli-kaydi.png"), animations: "disabled" });
  const beforeHelp = learning(await storage(page));
  await expect(hint).toHaveCount(0);
  await expect(third).toHaveCount(0);
  await pressRecordedHelpStep(page, page.getByRole("button", { name: "İpucu al", exact: true }), 1);
  await expect(hint.getByRole("rowheader")).toHaveCount(2);
  await pressRecordedHelpStep(page, page.getByRole("button", { name: "Adım adım çözüm", exact: true }), 2);
  const next = page.getByRole("button", { name: "Sonraki adım", exact: true });
  await pressRecordedHelpStep(page, next, 3);
  await expect(first.getByRole("cell", { name: "Uyuyor", exact: true })).toHaveCount(2);
  await expect(second).toHaveCount(0);
  await pressRecordedHelpStep(page, next, 4);
  await expect(second.getByRole("cell", { name: "Merkez · ulufe", exact: true })).toBeVisible();
  await expect(third).toHaveCount(0);
  await pressRecordedHelpStep(page, next, 5);
  await expect(third.getByRole("cell", { name: "İki aday da açık", exact: true })).toBeVisible();
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(third).toBeVisible();
  const afterHelp = learning(await storage(page));
  expect(afterHelp.sessions).toEqual(beforeHelp.sessions);
  expect(afterHelp.reviews).toEqual(beforeHelp.reviews);

  for (const [position, { answer }] of questions.slice(index).entries()) {
    if (position) await page.getByRole("button", { name: "Sonraki soru", exact: true }).click();
    await page.locator(".answer-options .answer").nth(answer).click();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
  }
  await page.getByRole("button", { name: "Çalışmayı kaydet", exact: true }).click();
  await expect(page.locator(".result-page")).toBeVisible();
  const response = (await storage(page)).sessions.at(-1)!.responses.find(({ questionId }) => questionId === ottomanCavalryQuestionId);
  expect(response).toMatchObject({ correct: true, assisted: true });
  expect(response?.visibleFigureRevision).toMatch(/^[a-f0-9]{14}$/);
});
