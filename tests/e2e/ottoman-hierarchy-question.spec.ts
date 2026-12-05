import { expect, test } from "@playwright/test";
import { forge026HistoryLessons } from "../../src/learning/forge026History";
import { ottomanHierarchyQuestionFigures, ottomanHierarchyQuestionId } from "../../src/learning/ottomanHierarchyQuestionFigures";
import { prepare, pressRecordedHelpStep, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("reads the question hierarchy and opens only the visible solution step offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  await page.goto("./#/lesson?id=osmanli-askeri-teskilat-ileri");
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  const start = page.getByRole("button", { name: "Sorulara geç", exact: true });
  await expect(start).toBeVisible();
  await start.press("Enter");

  const given = page.getByRole("figure", { name: ottomanHierarchyQuestionFigures.figure.title, exact: true });
  const image = given.getByRole("img");
  for (const label of ["Kapıkulu", "Piyade", "Süvari", "Yeniçeri", "Cebeci", "Sipah", "Silahtar"]) {
    await expect(image.getByText(label, { exact: true })).toBeVisible();
  }
  await expect(image).toHaveAccessibleDescription("Üstte Kapıkulu. Piyade kolunda Yeniçeri ve Cebeci, süvari kolunda Sipah ve Silahtar var.");
  expect(await page.evaluate(svgLayoutAudit, { scope: ".question-panel .source-question-figure" })).toMatchObject({ issues: [] });
  await image.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
  await image.screenshot({ path: info.outputPath("kapikulu-semasi.png"), animations: "disabled" });

  const hint = page.getByRole("figure", { name: ottomanHierarchyQuestionFigures.hintFigure.title, exact: true });
  const [first, second, last] = ottomanHierarchyQuestionFigures.stepFigures.map(({ title }) => page.getByRole("figure", { name: title, exact: true }));
  await expect(hint).toHaveCount(0);
  await expect(last).toHaveCount(0);
  await pressRecordedHelpStep(page, page.getByRole("button", { name: "İpucu al", exact: true }), 1);
  await expect(hint.getByRole("img").getByText("Üst başlık", { exact: true })).toBeVisible();
  await expect(hint.getByRole("img").getByText("Yeniçeri", { exact: true })).toHaveCount(0);
  await pressRecordedHelpStep(page, page.getByRole("button", { name: "Adım adım çözüm", exact: true }), 2);
  const next = page.getByRole("button", { name: "Sonraki adım", exact: true });
  await pressRecordedHelpStep(page, next, 3);
  await expect(first.getByRole("img").getByText("Kapıkulu", { exact: true })).toBeVisible();
  await expect(second).toHaveCount(0);
  await pressRecordedHelpStep(page, next, 4);
  await expect(second.getByRole("rowheader", { name: "Süvari", exact: true })).toBeVisible();
  await expect(last).toHaveCount(0);
  await pressRecordedHelpStep(page, next, 5);
  await expect(last.getByRole("rowheader", { name: "Yeniçerinin yeri", exact: true })).toBeVisible();
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(last).toBeVisible();

  const { questions } = forge026HistoryLessons.find(({ id }) => id === "osmanli-askeri-teskilat-ileri")!;
  expect(questions[0].id).toBe(ottomanHierarchyQuestionId);
  await page.locator(".answer-options .answer").nth(questions[0].answer).click();
  await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
  await expect.poll(async () => (await storage(page)).draft?.responses[0]).toMatchObject({
    questionId: ottomanHierarchyQuestionId,
    correct: true,
    assisted: true,
    visibleFigureRevision: expect.stringMatching(/^[a-f0-9]{14}$/),
  });
});
