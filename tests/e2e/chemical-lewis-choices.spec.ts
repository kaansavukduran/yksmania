import { expect, test } from "@playwright/test";
import { examDraftSchema } from "../../src/domain/examModel";
import { lewisChoiceFigures, lewisChoiceQuestion, lewisDotComparison, lewisOptions } from "../../src/learning/chemicalLewisChoices";
import { learning, openCourse, prepare, storage } from "./helpers/revisedCourse";

test.use({ viewport: { width: 320, height: 860 }, reducedMotion: "reduce" });

test("keeps each Lewis drawing in its own selectable option and saves each help level", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await prepare(page, true);
  await context.setOffline(true);
  await openCourse(page, { lesson: "kimyasal-turler-lewis", search: "Kimyasal türler" });
  await page.getByRole("button", { name: "Sorulara geç", exact: true }).click();
  for (let count = 0; count < 10; count++) {
    await page.locator(".answer-options .answer").first().click();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Sonraki soru", exact: true }).click();
  }
  const options = page.locator(".answer-row.has-option-figure");
  await expect(options).toHaveCount(5);
  for (const [index, figure] of lewisOptions.entries()) {
    const card = options.nth(index).getByRole("figure", { name: figure.title, exact: true });
    await expect(card.getByRole("img")).toHaveAccessibleDescription(figure.alt);
    await expect(card.locator("svg .source-figure-point")).toHaveCount([2, 2, 8, 8, 7][index]);
  }
  const selected = options.nth(2).getByRole("button", { name: /Cl⁻/ });
  await selected.press("3");
  await expect(selected).toHaveAttribute("aria-pressed", "true");
  const hint = page.getByRole("figure", { name: lewisChoiceFigures.hintFigure.title, exact: true });
  const comparison = page.getByRole("figure", { name: lewisDotComparison.title, exact: true });
  await expect(hint).toHaveCount(0);
  await expect(comparison).toHaveCount(0);
  const before = await storage(page);
  await page.getByRole("button", { name: "İpucu al", exact: true }).press("Enter");
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(1);
  await expect(hint.getByRole("math")).toBeVisible();
  await page.getByRole("button", { name: "Adım adım çözüm", exact: true }).press("Enter");
  for (const level of [3, 4, 5]) {
    await expect(comparison).toHaveCount(0);
    await page.getByRole("button", { name: "Sonraki adım", exact: true }).press("Enter");
    await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(level);
  }
  await expect(comparison.getByRole("row", { name: "Cl⁻ 8 8", exact: true })).toBeVisible();
  expect(learning({ ...await storage(page), draft: before.draft })).toEqual(learning(before));
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  await options.nth(2).getByRole("img").screenshot({ path: info.outputPath("lewis-chloride-mobile.png") });
  await page.reload();
  await expect(comparison.getByRole("table")).toBeVisible();
});

test("keeps the correct and chosen drawings in exam results from a frozen question", async ({ page, context }) => {
  await prepare(page);
  const original = await storage(page);
  const q = lewisChoiceQuestion;
  const item = {
    id: q.id, lessonId: "kimyasal-turler-lewis", subjectId: "tyt-kimya", subjectName: "Kimya", lessonTitle: "Kimyasal türler ve Lewis yapısı",
    prompt: q.prompt.tr, options: q.options.map(({ tr }) => tr), answer: q.answer, explanation: q.explanation.tr, hint: q.hint.tr, guidance: q.guidance,
  };
  const now = new Date("2026-11-23T12:00:00Z").getTime();
  const draft = examDraftSchema.parse({
    id: "exam:lewis-choices-acceptance", title: "Lewis çizimleri", kind: "branch", exam: "TYT",
    items: [item, { ...item, id: "n1", prompt: "Farklı bir eski soru." }],
    answers: [null, null], flagged: [], index: 0, startedAt: now, deadline: now + 600_000,
    durationSeconds: 600, mode: "learning", helpEnabled: true, helpLevels: [0, 0],
  });
  await page.evaluate((state) => new Promise<void>((resolve, reject) => {
    const request = indexedDB.open("yksmania", 2);
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      const database = request.result;
      const transaction = database.transaction("state", "readwrite");
      transaction.objectStore("state").put(state, "current");
      transaction.oncomplete = () => { database.close(); resolve(); };
      transaction.onabort = () => { database.close(); reject(transaction.error); };
    };
  }), { ...original, examDraft: draft });
  await context.setOffline(true);
  await page.goto("/#/exams");
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(page.locator(".exam-options .answer-option-figure")).toHaveCount(5);
  await page.locator(".exam-answer").nth(1).click();
  await expect.poll(async () => (await storage(page)).examDraft?.answers[0]).toBe(1);
  await page.getByRole("button", { name: "Denemeyi bitir", exact: true }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Bitir ve sonucu gör", exact: true }).click();
  const result = page.locator(".exam-solution");
  await expect(result).toHaveCount(2);
  await result.first().locator("summary").click();
  await expect(result.first().locator("li").filter({ hasText: /Doğru yanıt/ }).getByRole("figure", { name: lewisOptions[2].title })).toBeVisible();
  await expect(result.first().locator("li").filter({ hasText: /Senin yanıtın/ }).getByRole("figure", { name: lewisOptions[1].title })).toBeVisible();
  await result.last().locator("summary").click();
  await expect(result.last().locator(".answer-option-figure")).toHaveCount(0);
});
