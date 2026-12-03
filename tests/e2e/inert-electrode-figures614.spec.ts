import { expect, test } from "@playwright/test";
import { inertElectrodeQuestionFigures, inertElectrodeQuestionId } from "../../src/learning/inertElectrodeQuestionFigures";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("shows the Zn/Pt cell and keeps each solution visual gated offline", async ({ page, context }, info) => {
  test.setTimeout(90000);
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await page.goto("./#/lesson?id=elektrokimyasal-piller");
  await page.getByRole("button", { name: "Sorulara geç", exact: true }).press("Enter");

  const nextQuestion = page.getByRole("button", { name: "Sonraki soru", exact: true });
  const check = page.getByRole("button", { name: "Cevabı kontrol et", exact: true });
  const options = page.locator(".answer-options .answer");
  for (let index = 0; index < 5; index++) {
    await options.first().click();
    await check.press("Enter");
    await nextQuestion.press("Enter");
  }

  const figure = (title: string) => page.getByRole("figure", { name: title, exact: true });
  const figures = inertElectrodeQuestionFigures;
  const checkLayout = async (title: string) => expect(await page.evaluate(svgLayoutAudit, {
    scope: `figure[aria-label="${title}"]`,
  })).toMatchObject({ issues: [] });
  const stem = figure(figures.figure.title);
  const hint = figure(figures.hintFigure.title);
  const solution = figures.stepFigures.map(({ title }) => figure(title));
  await expect(stem.getByRole("img")).toHaveAccessibleDescription(figures.figure.alt);
  await stem.screenshot({ path: info.outputPath("cinko-platin-soru-320.png") });
  await checkLayout(figures.figure.title);
  await expect(hint).toHaveCount(0);
  for (const step of solution) await expect(step).toHaveCount(0);

  const before = await storage(page);
  await page.getByRole("button", { name: "İpucu al", exact: true }).press("Enter");
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(1);
  await expect(hint.getByRole("table")).toContainText("Okun sağındaki ürünü");
  await expect(hint).not.toContainText(/metalin kütlesi|metal birikmez|kabarcık/iu);
  for (const step of solution) await expect(step).toHaveCount(0);

  await page.getByRole("button", { name: "Adım adım çözüm", exact: true }).press("Enter");
  const nextStep = page.getByRole("button", { name: "Sonraki adım", exact: true });
  for (let index = 0; index < solution.length; index++) {
    await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(index + 2);
    await expect(solution[index]).toHaveCount(0);
    await nextStep.press("Enter");
    await expect(solution[index]).toBeVisible();
    if (index === 0) {
      await solution[index].screenshot({ path: info.outputPath("cinko-platin-cozum-320.png") });
      await checkLayout(figures.stepFigures[index].title);
    }
  }
  await expect(solution[1].getByRole("table")).toBeVisible();
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(4);
  const helped = await storage(page);
  expect(learning({ ...helped, draft: before.draft })).toEqual(learning(before));
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(solution[1]).toBeVisible();

  await options.nth(1).click();
  await check.press("Enter");
  await expect.poll(async () => (await storage(page)).draft?.responses.find(
    ({ questionId }) => questionId === inertElectrodeQuestionId,
  )).toMatchObject({
    correct: true, assisted: true, helpLevel: 4, visibleFigureRevision: expect.stringMatching(/^[a-f0-9]{14}$/),
  });

  for (let index = 6; index < 10; index++) {
    await nextQuestion.press("Enter");
    await options.first().click();
    await check.press("Enter");
  }
  await page.getByRole("button", { name: "Çalışmayı kaydet", exact: true }).press("Enter");
  await expect(page.locator(".result-page")).toBeVisible();
  await expect.poll(async () => (await storage(page)).sessions.at(-1)?.responses.find(
    ({ questionId }) => questionId === inertElectrodeQuestionId,
  )).toMatchObject({ correct: true, assisted: true, helpLevel: 4 });
});
