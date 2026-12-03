import { expect, test } from "@playwright/test";
import { spinalRootQuestionFigures, spinalRootQuestionId } from "../../src/learning/spinalRootQuestionFigures";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("shows the spinal root circuit and keeps each solution visual gated offline", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await page.goto("./#/lesson?id=sinir-sistemi-omurilik");
  await page.getByRole("button", { name: "Sorulara geç", exact: true }).press("Enter");

  const nextQuestion = page.getByRole("button", { name: "Sonraki soru", exact: true });
  const check = page.getByRole("button", { name: "Cevabı kontrol et", exact: true });
  const options = page.locator(".answer-options .answer");
  for (let index = 0; index < 2; index++) {
    await options.nth(index).click();
    await check.press("Enter");
    await nextQuestion.press("Enter");
  }

  const figure = (title: string) => page.getByRole("figure", { name: title, exact: true });
  const figures = spinalRootQuestionFigures;
  const checkLayout = async (title: string) => expect(await page.evaluate(svgLayoutAudit, {
    scope: `figure[aria-label="${title}"]`,
  })).toMatchObject({ issues: [] });
  const stem = figure(figures.figure.title);
  const hint = figure(figures.hintFigure.title);
  const solution = figures.stepFigures.map(({ title }) => figure(title));
  await expect(stem.getByRole("img")).toHaveAccessibleDescription(figures.figure.alt);
  await checkLayout(figures.figure.title);
  await stem.screenshot({ path: info.outputPath("omurilik-soru-320.png") });
  await expect(hint).toHaveCount(0);
  for (const step of solution) await expect(step).toHaveCount(0);

  const before = await storage(page);
  await page.getByRole("button", { name: "İpucu al", exact: true }).press("Enter");
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(1);
  await expect(hint.getByRole("table")).toContainText("Duyu reseptörü");
  await expect(hint).not.toContainText(/omuriliğe ulaşır|motor yanıtı engellenir/iu);
  for (const step of solution) await expect(step).toHaveCount(0);

  await page.getByRole("button", { name: "Adım adım çözüm", exact: true }).press("Enter");
  const nextStep = page.getByRole("button", { name: "Sonraki adım", exact: true });
  for (let index = 0; index < solution.length; index++) {
    await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(index + 2);
    await expect(solution[index]).toHaveCount(0);
    await nextStep.press("Enter");
    await expect(solution[index]).toBeVisible();
    if (index < 2) await checkLayout(figures.stepFigures[index].title);
  }
  await expect(solution[2].getByRole("table")).toBeVisible();
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(5);
  const helped = await storage(page);
  expect(learning({ ...helped, draft: before.draft })).toEqual(learning(before));
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(solution[2]).toBeVisible();

  await options.nth(2).click();
  await check.press("Enter");
  await expect.poll(async () => (await storage(page)).draft?.responses.find(
    ({ questionId }) => questionId === spinalRootQuestionId,
  )).toMatchObject({
    correct: true, assisted: true, helpLevel: 5, visibleFigureRevision: expect.stringMatching(/^[a-f0-9]{14}$/),
  });
});
