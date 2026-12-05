import { expect, test, type Locator } from "@playwright/test";
import { forge026HistoryLessons } from "../../src/learning/forge026History";
import { ottomanUrbanQuestionFigures, ottomanUrbanQuestionId } from "../../src/learning/ottomanUrbanQuestionFigures";
import { prepare, pressRecordedHelpStep, storage } from "./helpers/revisedCourse";

const lessonId = "osmanli-medeniyeti-ileri";

async function expectWholeWords(table: Locator) {
  await table.page().evaluate(() => document.fonts.ready);
  const splitWords = await table.evaluate((element) => {
    const result: string[] = [];
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (!node.parentElement?.closest("caption, th, td") || !node.parentElement.getClientRects().length) continue;
      for (const word of (node.textContent ?? "").matchAll(/\p{L}+/gu)) {
        const range = document.createRange();
        range.setStart(node, word.index!);
        range.setEnd(node, word.index! + word[0].length);
        if (range.getClientRects().length > 1) result.push(word[0]);
      }
    }
    return result;
  });
  expect(splitWords).toEqual([]);
}


test("keeps construction dates and later city use separate through the question and help", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  await page.goto(`./#/lesson?id=${lessonId}`);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await page.getByRole("button", { name: "Sorulara geç", exact: true }).press("Enter");

  const { questions } = forge026HistoryLessons.find(({ id }) => id === lessonId)!;
  expect(questions[8].id).toBe(ottomanUrbanQuestionId);
  for (const { answer } of questions.slice(0, 8)) {
    await page.locator(".answer-options .answer").nth(answer).click();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Sonraki soru", exact: true }).click();
  }

  const table = (name: string) => page.getByRole("figure", { name, exact: true }).getByRole("table");
  const given = table(ottomanUrbanQuestionFigures.figure.title);
  const hint = table(ottomanUrbanQuestionFigures.hintFigure.title);
  const [first, second, third] = ottomanUrbanQuestionFigures.stepFigures.map(({ title }) => table(title));
  await expect(given.getByRole("rowheader")).toHaveCount(3);
  await expectWholeWords(given);
  await expect(given.getByRole("cell", { name: "Ayrı tarihlerde yapıldı.", exact: true })).toBeVisible();
  await expect(given.getByRole("cell", { name: "Kullanım sürdü.", exact: true })).toBeVisible();
  await given.screenshot({ path: info.outputPath("sehir-arastirmasi.png"), animations: "disabled" });
  await expect(hint).toHaveCount(0);
  await expect(third).toHaveCount(0);

  await pressRecordedHelpStep(page, page.getByRole("button", { name: "İpucu al", exact: true }), 1);
  await expect(hint.getByRole("rowheader")).toHaveCount(2);
  await expectWholeWords(hint);
  await pressRecordedHelpStep(page, page.getByRole("button", { name: "Adım adım çözüm", exact: true }), 2);
  const next = page.getByRole("button", { name: "Sonraki adım", exact: true });
  await pressRecordedHelpStep(page, next, 3);
  await expect(first.getByRole("rowheader", { name: "Hizmet ve gelir ağı", exact: true })).toBeVisible();
  await expectWholeWords(first);
  await expect(second).toHaveCount(0);
  await pressRecordedHelpStep(page, next, 4);
  await expect(second.getByRole("cell", { name: "Kullanım sürdü.", exact: true })).toBeVisible();
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(second).toBeVisible();
  await expectWholeWords(second);
  await expect(third).toHaveCount(0);
  await pressRecordedHelpStep(page, next, 5);
  await expect(third.getByRole("cell", { name: "Yeni bir ağ kurulur, eski kullanım da sürebilir.", exact: true })).toBeVisible();
  await expectWholeWords(third);

  await page.locator(".answer-options .answer").nth(questions[8].answer).click();
  await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
  await expect.poll(async () => (await storage(page)).draft?.responses[8]).toMatchObject({
    questionId: ottomanUrbanQuestionId,
    correct: true,
    assisted: true,
    visibleFigureRevision: expect.stringMatching(/^[a-f0-9]{14}$/),
  });
  const state = await storage(page);
  expect(state.draft?.responses.slice(0, 8).map(({ assisted }) => assisted)).toEqual(Array(8).fill(false));
  expect(state.sessions).toHaveLength(0);
});
