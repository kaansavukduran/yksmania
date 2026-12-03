import { expect, test } from "@playwright/test";
import { torqueBeamQuestionFigures, torqueBeamQuestionSnapshot } from "../../src/learning/torqueBeamQuestion";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("opens the beam data, hint, three solution steps and restores the disclosed draft offline", async ({ page, context }, info) => {
  test.setTimeout(65000);
  await page.setViewportSize({ width: 320, height: 870 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  await page.goto("./#/lesson?id=tork-denge");
  await page.getByRole("button", { name: "Sorulara geç", exact: true }).press("Enter");
  const options = page.locator(".answer-options .answer");
  const check = page.getByRole("button", { name: "Cevabı kontrol et", exact: true });
  const nextQuestion = page.getByRole("button", { name: "Sonraki soru", exact: true });
  for (let attempt = 0; attempt < 5; attempt++) {
    await options.first().click();
    await check.press("Enter");
    await nextQuestion.press("Enter");
  }
  await expect(page.locator(".question-meta")).toContainText("Soru 6 / 10");

  const figures = torqueBeamQuestionFigures;
  const figure = (name: string) => page.getByRole("figure", { name, exact: true });
  const stem = figure(figures.figure.title);
  const hint = figure(figures.hintFigure.title);
  const [moments, balance, recap] = figures.stepFigures.map(({ title }) => figure(title));

  await expect(stem.getByRole("img")).toHaveAccessibleDescription(figures.figure.alt);
  expect((await page.evaluate(svgLayoutAudit, { scope: `figure[aria-label="${figures.figure.title}"]` })).issues).toEqual([]);
  await captureStudyDiagram(page, stem.getByRole("img"), info.outputPath("turdes-cubuk-320.png"));
  await expect(hint).toHaveCount(0);
  for (const step of [moments, balance, recap]) await expect(step).toHaveCount(0);

  const initial = await storage(page);
  await page.getByRole("button", { name: "İpucu al", exact: true }).press("Enter");
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(1);
  await expect(hint.getByRole("img")).toBeVisible();
  await expect(hint).not.toContainText("65 N");
  await expect(balance).toHaveCount(0);

  await page.getByRole("button", { name: "Adım adım çözüm", exact: true }).press("Enter");
  const advance = page.getByRole("button", { name: "Sonraki adım", exact: true });
  await advance.press("Enter");
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(3);
  await expect(moments.getByRole("cell", { name: "180 N·m" })).toBeVisible();
  await expect(balance).toHaveCount(0);
  await advance.press("Enter");
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(4);
  await expect(balance.getByRole("cell", { name: "65 N" })).toBeVisible();
  await expect(recap).toHaveCount(0);
  await advance.press("Enter");
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(5);
  await expect(recap).toContainText("35 N + 65 N = 40 N + 60 N.");
  expect((await page.evaluate(svgLayoutAudit, { scope: `figure[aria-label="${figures.stepFigures[2].title}"]` })).issues).toEqual([]);
  await captureStudyDiagram(page, recap.getByRole("img"), info.outputPath("denge-320.png"));

  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(recap).toContainText("35 N + 65 N = 40 N + 60 N.");
  expect(learning({ ...(await storage(page)), draft: initial.draft })).toEqual(learning(initial));
  await options.nth(torqueBeamQuestionSnapshot.answer).click();
  await check.press("Enter");
  await expect.poll(async () => (await storage(page)).draft?.responses.at(-1)).toMatchObject({
    questionId: torqueBeamQuestionSnapshot.id, correct: true, assisted: true,
  });
});
