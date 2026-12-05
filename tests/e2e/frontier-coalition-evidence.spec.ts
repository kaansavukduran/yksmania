import { expect, test } from "@playwright/test";
import { frontierEvidenceFigures, frontierEvidenceQuestion, frontierEvidenceTitle } from "../../src/learning/frontierCoalitionEvidence";
import { ottomanQuestions } from "../../src/learning/narratives/ottoman";
import { openCourse, prepare, pressRecordedHelpStep, storage } from "./helpers/revisedCourse";

test("reads three frontier records and saves the progressively helped answer offline", async ({ page, context }) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  for (const [reader, route] of [
    [".guide-section", "lesson?id=osmanli-kurulus-siyaseti"],
    [".cheat-section", "cheatsheets?topic=detail-233"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const section = page.locator(reader).filter({ has: page.getByText(frontierEvidenceTitle, { exact: true }) });
    const table = section.getByRole("table");
    await expect(table.getByRole("columnheader", { name: "Kayıttaki katkı", exact: true })).toBeVisible();
    await expect(table.getByRole("rowheader", { name: "Tekfur", exact: true })).toBeVisible();
  }

  await openCourse(page, { lesson: "osmanli-kurulus-siyaseti", search: "Osmanlı siyaseti" });
  await page.getByRole("button", { name: "Sorulara geç", exact: true }).click();
  const questions = ottomanQuestions["osmanli-kurulus-siyaseti"];
  const index = questions.findIndex(({ id }) => id === frontierEvidenceQuestion.id);
  expect(index).toBeGreaterThanOrEqual(0);
  for (const { answer } of questions.slice(0, index)) {
    await page.locator(".answer-options .answer").nth(answer).click();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Sonraki soru", exact: true }).click();
  }

  const table = (name: string) => page.getByRole("figure", { name, exact: true }).getByRole("table");
  const given = table(frontierEvidenceFigures.figure.title);
  const hint = table(frontierEvidenceFigures.hintFigure.title);
  const [first, second, third] = frontierEvidenceFigures.stepFigures.map(({ title }) => table(title));
  await expect(given.getByRole("rowheader")).toHaveCount(3);
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  await expect(given.getByRole("cell").first()).toHaveCSS("display", "block");
  await expect.poll(() => given.evaluate((table) => {
    const caption = (table as HTMLTableElement).caption!;
    return caption.getBoundingClientRect().width / table.getBoundingClientRect().width;
  })).toBeGreaterThan(0.9);
  const scrollRegion = given.locator("..");
  await expect.poll(() => scrollRegion.evaluate((element) => element.scrollWidth - element.clientWidth)).toBeLessThanOrEqual(1);
  await scrollRegion.focus();
  await expect(scrollRegion).toBeFocused();
  await given.screenshot({ path: test.info().outputPath("frontier-three-records-320.png") });
  await expect(hint).toHaveCount(0);
  await expect(third).toHaveCount(0);
  await pressRecordedHelpStep(page, page.getByRole("button", { name: "İpucu al", exact: true }), 1);
  await expect(hint.getByRole("rowheader")).toHaveCount(3);
  await pressRecordedHelpStep(page, page.getByRole("button", { name: "Adım adım çözüm", exact: true }), 2);
  const next = page.getByRole("button", { name: "Sonraki adım", exact: true });
  await pressRecordedHelpStep(page, next, 3);
  await expect(first.getByRole("rowheader", { name: "Tekfur", exact: true })).toBeVisible();
  await expect(third).toHaveCount(0);
  await pressRecordedHelpStep(page, next, 4);
  await expect(second.getByRole("cell", { name: "Bir yer ve olay kaydı gerekir.", exact: true })).toBeVisible();
  await pressRecordedHelpStep(page, next, 5);
  await expect(third.getByRole("rowheader")).toHaveCount(3);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(third).toBeVisible();

  for (const [offset, { answer }] of questions.slice(index).entries()) {
    if (offset) await page.getByRole("button", { name: "Sonraki soru", exact: true }).click();
    await page.locator(".answer-options .answer").nth(answer).click();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
  }
  await page.getByRole("button", { name: "Çalışmayı kaydet", exact: true }).click();
  await expect(page.locator(".result-page")).toBeVisible();
  const response = (await storage(page)).sessions.at(-1)!.responses.find(({ questionId }) => questionId === frontierEvidenceQuestion.id);
  expect(response).toMatchObject({ correct: true, assisted: true });
  expect(response?.visibleFigureRevision).toMatch(/^[a-f0-9]{14}$/);
});
