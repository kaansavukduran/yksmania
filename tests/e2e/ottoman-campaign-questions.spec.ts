import { expect, test } from "@playwright/test";
import { worldPowerOttomanLesson } from "../../src/learning/worldPowerOttoman";
import { ottomanCampaignQuestionFigures } from "../../src/learning/ottomanCampaignQuestionFigures";
import { expectWholeWords, prepare, pressRecordedHelpStep, storage } from "./helpers/revisedCourse";

test("reads campaign records and saves only the help that was opened", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  await page.goto("./#/lesson?id=dunya-gucu-osmanli");
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await page.getByRole("button", { name: "Sorulara geç", exact: true }).press("Enter");

  const finalText = ["Sona erdi", "Deniz siyaseti devam etti."];
  const ids = ottomanCampaignQuestionFigures.map(({ id }) => id);
  const questions = worldPowerOttomanLesson.questions;
  const table = (title: string) => page.getByRole("figure", { name: title, exact: true }).getByRole("table");
  const choices = page.locator(".answer-options .answer");

  for (const [index, question] of questions.slice(0, 6).entries()) {
    const bindingIndex = ids.indexOf(question.id);
    if (bindingIndex >= 0) {
      const { figure, hintFigure, stepFigures } = ottomanCampaignQuestionFigures[bindingIndex].figures;
      const given = table(figure.title);
      await expect(given.getByRole("rowheader")).toHaveCount(figure.rows.length);
      await expectWholeWords(given);
      if (bindingIndex === 0) {
        await expect(given).not.toContainText("Safevi");
        await expect(given).not.toContainText("Memlûk");
      }
      const hint = table(hintFigure.title);
      await expect(hint).toHaveCount(0);
      const last = table(stepFigures[2].title);
      await expect(last).toHaveCount(0);
      await pressRecordedHelpStep(page, page.getByRole("button", { name: "İpucu al", exact: true }), 1);
      await expect(hint.getByRole("rowheader")).toHaveCount(2);
      await expectWholeWords(hint);
      await pressRecordedHelpStep(page, page.getByRole("button", { name: "Adım adım çözüm", exact: true }), 2);
      const next = page.getByRole("button", { name: "Sonraki adım", exact: true });
      for (let step = 0; step < 2; step++) {
        await pressRecordedHelpStep(page, next, step + 3);
        await expect(table(stepFigures[step].title)).toBeVisible();
        await expectWholeWords(table(stepFigures[step].title));
      }
      await expect(last).toHaveCount(0);
      if (bindingIndex === 1) {
        expect((await page.reload())?.fromServiceWorker()).toBe(true);
        await expect(table(stepFigures[1].title)).toBeVisible();
        await expect(last).toHaveCount(0);
      }
      await pressRecordedHelpStep(page, next, 5);
      await expect(last.getByRole("cell", { name: finalText[bindingIndex], exact: true })).toBeVisible();
      await expectWholeWords(last);
      if (bindingIndex === 1)
        await last.screenshot({ path: info.outputPath("donanma-kaybi-ve-devam.png"), animations: "disabled" });
    }
    await choices.nth(question.answer).click();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await expect.poll(async () => (await storage(page)).draft?.responses[index]).toMatchObject({
      questionId: question.id,
      correct: true,
      assisted: bindingIndex >= 0,
      ...(bindingIndex >= 0 ? { visibleFigureRevision: expect.stringMatching(/^[a-f0-9]{14}$/) } : {}),
    });
    if (index < 5) await page.getByRole("button", { name: "Sonraki soru", exact: true }).click();
  }
  const state = await storage(page);
  expect(state.draft?.responses.filter(({ assisted }) => assisted).map(({ questionId }) => questionId)).toEqual(ids);
  expect(state.sessions).toHaveLength(0);
  expect(state.reviews).toHaveLength(0);
});
