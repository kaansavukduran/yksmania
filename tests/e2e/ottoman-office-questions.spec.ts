import { expect, test } from "@playwright/test";
import { forge026HistoryLessons } from "../../src/learning/forge026History";
import { ottomanOfficeQuestionFigures } from "../../src/learning/ottomanOfficeQuestionFigures";
import { expectWholeWords, prepare, pressRecordedHelpStep, storage } from "./helpers/revisedCourse";

const id = "osmanli-medeniyeti-ileri";

test("keeps the work of Ottoman officers distinct through all three questions and their saved help", async ({ page, context }, info) => {
  test.setTimeout(110_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  await page.goto(`./#/lesson?id=${id}`);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await page.getByRole("button", { name: "Sorulara geç", exact: true }).press("Enter");

  const questions = forge026HistoryLessons.find((lesson) => lesson.id === id)!.questions;
  const table = (name: string) => page.getByRole("figure", { name, exact: true }).getByRole("table");
  const choices = page.locator(".answer-options .answer");
  const nextStep = page.getByRole("button", { name: "Sonraki adım", exact: true });
  const rowNames = ["İlmiye", "Yeni dosya · K", "Kadı hükmü"];
  const finalEvidence = [
    "İlmiye, tarihsel askerî sınıf içinde.",
    "Nişancı",
    "Kadı hükmü ve sicil henüz elde yok.",
  ];

  for (const [index, binding] of ottomanOfficeQuestionFigures.entries()) {
    const { figure, hintFigure, stepFigures } = binding.figures;
    const question = questions[index];
    expect(question.id).toBe(binding.id);
    await expect(table(figure.title).getByRole("rowheader", { name: rowNames[index], exact: true })).toBeVisible();
    await expectWholeWords(table(figure.title));
    const last = table(stepFigures[2].title);
    await expect(last).toHaveCount(0);
    await expect(table(hintFigure.title)).toHaveCount(0);

    await pressRecordedHelpStep(page, page.getByRole("button", { name: "İpucu al", exact: true }), 1);
    await expect(table(hintFigure.title).getByRole("rowheader")).toHaveCount(2);
    await expectWholeWords(table(hintFigure.title));
    await pressRecordedHelpStep(page, page.getByRole("button", { name: "Adım adım çözüm", exact: true }), 2);
    await pressRecordedHelpStep(page, nextStep, 3);
    await expect(table(stepFigures[0].title)).toBeVisible();
    await expectWholeWords(table(stepFigures[0].title));
    await pressRecordedHelpStep(page, nextStep, 4);
    await expect(table(stepFigures[1].title)).toBeVisible();
    await expectWholeWords(table(stepFigures[1].title));
    await expect(last).toHaveCount(0);
    if (index === 2) {
      expect((await page.reload())?.fromServiceWorker()).toBe(true);
      await expect(table(stepFigures[1].title)).toBeVisible();
      await expect(last).toHaveCount(0);
    }
    await pressRecordedHelpStep(page, nextStep, 5);
    await expect(last.getByRole("cell", { name: finalEvidence[index], exact: true })).toBeVisible();
    await expectWholeWords(last);
    if (index === 2) await last.screenshot({ path: info.outputPath("fetva-ve-hukum.png"), animations: "disabled" });

    await choices.nth(question.answer).click();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await expect.poll(async () => (await storage(page)).draft?.responses[index]).toMatchObject({
      questionId: question.id,
      assisted: true,
      correct: true,
      visibleFigureRevision: expect.stringMatching(/^[a-f0-9]{14}$/),
    });
    if (index + 1 < ottomanOfficeQuestionFigures.length)
      await page.getByRole("button", { name: "Sonraki soru", exact: true }).click();
  }

  const state = await storage(page);
  expect(state.draft?.responses).toHaveLength(3);
  expect(state.sessions).toHaveLength(0);
  expect(state.reviews).toHaveLength(0);
});
