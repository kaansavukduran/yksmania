import { expect, test } from "@playwright/test";
import { seriesCircuitBookletUrl, seriesCircuitChoiceFigures } from "../../src/learning/seriesCircuitChoices";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test("shows the series diagram and all option symbols, then reveals only the saved solution steps offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  await page.goto("./#/topic?id=detail-383&mode=questions");
  const patterns = page.getByRole("region", { name: "ÖSYM bu konuyu nasıl sordu?", exact: true });
  const morePatterns = patterns.getByRole("button", { name: /^Tümünü göster/ });
  if (await morePatterns.isVisible()) await morePatterns.press("Enter");
  const official = patterns.locator(".osym-pattern").filter({ hasText: "2026 AYT · Fen Bilimleri · 7. soru" });
  await expect(official.locator(`a[href="${seriesCircuitBookletUrl}"]`)).toBeVisible();
  await page.goto("./#/lesson?id=alternatif-akim");
  await page.getByRole("button", { name: "Sorulara geç", exact: true }).click();
  const card = page.locator(".question-panel");
  const nextQuestion = page.getByRole("button", { name: "Sonraki soru", exact: true });
  const check = page.getByRole("button", { name: "Cevabı kontrol et", exact: true });
  const total = Number(await card.getByRole("progressbar").getAttribute("max"));
  expect(total).toBeGreaterThan(1);
  for (let index = 1; index < total; index++) {
    await card.locator(".answer-options .answer").first().click();
    await check.click();
    await nextQuestion.click();
  }
  const figure = (title: string) => card.getByRole("figure", { name: title, exact: true });
  await expect(card.getByText("Özgün öğretim soruları", { exact: true })).toBeVisible();
  const circuit = figure(seriesCircuitChoiceFigures.figure.title).getByRole("img");
  await expect(circuit).toBeVisible();
  await page.evaluate(async () => { await document.fonts.ready; });
  const clipped = await circuit.evaluate((element) => {
    const { x, y, width, height } = (element as SVGSVGElement).viewBox.baseVal;
    return Array.from(element.querySelectorAll("text")).filter((label) => {
      const bounds = label.getBBox();
      return bounds.x < x || bounds.y < y || bounds.x + bounds.width > x + width || bounds.y + bounds.height > y + height;
    }).map((label) => label.textContent);
  });
  expect(clipped).toEqual([]);
  await figure(seriesCircuitChoiceFigures.figure.title).screenshot({ path: info.outputPath("seri-devre-320.png") });
  const options = card.locator(".answer-options .answer-row");
  for (let index = 0; index < 5; index++) {
    await expect(options.nth(index).getByRole("figure", { name: seriesCircuitChoiceFigures.optionFigures[index].title, exact: true }).getByRole("img")).toBeVisible();
  }
  await options.nth(3).getByRole("figure").screenshot({ path: info.outputPath("sigac-sikki-320.png") });
  const before = await storage(page);
  const solution = seriesCircuitChoiceFigures.stepFigures.map(({ title }) => figure(title));
  for (const step of solution) await expect(step).toHaveCount(0);
  await card.getByRole("button", { name: "İpucu al", exact: true }).press("Enter");
  await expect(figure(seriesCircuitChoiceFigures.hintFigure.title)).toBeVisible();
  await card.getByRole("button", { name: "Adım adım çözüm", exact: true }).press("Enter");
  const nextStep = card.getByRole("button", { name: "Sonraki adım", exact: true });
  for (const [index, step] of solution.entries()) {
    await expect(step).toHaveCount(0);
    await nextStep.press("Enter");
    await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(index + 3);
    await expect(step).toBeVisible();
  }
  expect(learning({ ...await storage(page), draft: before.draft })).toEqual(learning(before));
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(solution[2]).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});
