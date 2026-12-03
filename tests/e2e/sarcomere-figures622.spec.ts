import { expect, test } from "@playwright/test";
import { sarcomereBookletPage, sarcomereQuestionFigures, sarcomereQuestionSnapshot } from "../../src/learning/sarcomerePassageEvidence";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test("shows the same sarcomere lesson and revises the existing question without revealing its answer early", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 870 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  await page.goto("./#/lesson?id=kas-doku");
  await expect(page.getByRole("link", { name: "2026 AYT Fen Bilimleri · 28. soru", exact: true }).first())
    .toHaveAttribute("href", sarcomereBookletPage);
  await page.getByRole("button", { name: "Sorulara geç", exact: true }).press("Enter");
  const check = page.getByRole("button", { name: "Cevabı kontrol et", exact: true });
  const next = page.getByRole("button", { name: "Sonraki soru", exact: true });
  const options = page.locator(".answer-options .answer");
  for (let answer = 0; answer < 4; answer += 1) {
    await options.nth(answer).click();
    await check.press("Enter");
    await next.press("Enter");
  }
  await expect(page.locator(".question-meta")).toContainText("Soru 5");
  const figure = (title: string) => page.getByRole("figure", { name: title, exact: true });
  const stem = figure(sarcomereQuestionFigures.figure.title);
  const hint = figure(sarcomereQuestionFigures.hintFigure.title);
  const [boundaries, overlap, band, recap] = sarcomereQuestionFigures.stepFigures.map(({ title }) => figure(title));
  await expect(stem.getByRole("img")).toHaveAccessibleDescription(sarcomereQuestionFigures.figure.alt);
  await expect(band).toHaveCount(0);
  const before = await storage(page);
  await page.getByRole("button", { name: "İpucu al", exact: true }).press("Enter");
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(1);
  await expect(hint.getByRole("img")).toBeVisible();
  await expect(boundaries).toHaveCount(0);
  await page.getByRole("button", { name: "Adım adım çözüm", exact: true }).press("Enter");
  const nextStep = page.getByRole("button", { name: "Sonraki adım", exact: true });
  await nextStep.press("Enter");
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(3);
  await expect(boundaries.getByRole("img")).toBeVisible();
  await expect(band).toHaveCount(0);
  await nextStep.press("Enter");
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(4);
  await expect(overlap.getByRole("row", { name: "H Yalnız kalın filament Daralır", exact: true })).toBeVisible();
  await expect(band).toHaveCount(0);
  await nextStep.press("Enter");
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(5);
  const comparison = band.getByRole("img");
  await expect(comparison.getByText("A bandı", { exact: true })).toHaveCount(2);
  await comparison.screenshot({ path: info.outputPath("sarkomer-ayni-olcek-320.png") });
  await nextStep.press("Enter");
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(6);
  await expect(recap.getByRole("row", { name: "A bandı Sabit", exact: true })).toBeVisible();
  await page.reload();
  await expect(recap.getByRole("row", { name: "A bandı Sabit", exact: true })).toBeVisible();
  expect(learning({ ...(await storage(page)), draft: before.draft })).toEqual(learning(before));
  await options.nth(sarcomereQuestionSnapshot.answer).click();
  await check.press("Enter");
  await expect.poll(async () => (await storage(page)).draft?.responses.at(-1)).toMatchObject({
    questionId: sarcomereQuestionSnapshot.id, correct: true, assisted: true,
    visibleFigureRevision: expect.stringMatching(/^[a-f0-9]{14}$/),
    solutionFigureRevision: expect.stringMatching(/^[a-f0-9]{14}$/),
  });
});
