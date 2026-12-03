import { expect, test } from "@playwright/test";
import { fibrousRootSection, taprootSection } from "../../src/learning/rootTypeEvidence";
import { rootTypeQuestionFigures, rootTypeQuestionId } from "../../src/learning/rootTypeQuestion";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("shows both root photographs and reveals the matching question drawings offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 870 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const lesson = "./#/lesson?id=bitki-kok-anatomisi";
  const initial = learning(await storage(page));
  for (const [route, region] of [[lesson, ".guide-section"], ["./#/cheatsheets?topic=detail-346", ".cheat-section"]]) {
    await page.goto(route);
    for (const title of [taprootSection, fibrousRootSection]) {
      const button = page.locator(region).getByRole("button", { name: `${title}: görseli büyüt`, exact: true });
      await expect.poll(() => button.getByRole("img").evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(880);
    }
  }
  expect(learning(await storage(page))).toEqual(initial);
  await page.goto(lesson);
  await page.getByRole("button", { name: "Sorulara geç", exact: true }).press("Enter");
  const options = page.locator(".answer-options .answer");
  const check = page.getByRole("button", { name: "Cevabı kontrol et", exact: true });
  await options.first().click();
  await check.press("Enter");
  await page.getByRole("button", { name: "Sonraki soru", exact: true }).press("Enter");
  const figures = rootTypeQuestionFigures;
  const figure = (name: string) => page.getByRole("figure", { name, exact: true });
  const audit = async (name: string) => {
    expect.soft((await page.evaluate(svgLayoutAudit, { scope: `figure[aria-label="${name}"]` })).issues).toEqual([]);
  };
  await expect(figure(figures.figure.title).getByRole("img")).toHaveAccessibleDescription(figures.figure.alt);
  await audit(figures.figure.title);
  await expect(figure(figures.hintFigure.title)).toHaveCount(0);
  await expect(figure(figures.stepFigures[2].title)).toHaveCount(0);
  await page.getByRole("button", { name: "İpucu al", exact: true }).press("Enter");
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(1);
  await expect(figure(figures.hintFigure.title).getByRole("img")).toBeVisible();
  await audit(figures.hintFigure.title);
  await page.getByRole("button", { name: "Adım adım çözüm", exact: true }).press("Enter");
  const advance = page.getByRole("button", { name: "Sonraki adım", exact: true });
  for (const [index, step] of figures.stepFigures.entries()) {
    await advance.press("Enter");
    await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(index + 3);
    await expect(figure(step.title)).toBeVisible();
    if (step.kind === "geometry") {
      await audit(step.title);
      await figure(step.title).screenshot({ path: info.outputPath(`kok-adim-${index + 1}-320.png`) });
    }
  }
  const recap = figure(figures.stepFigures[2].title);
  await expect(recap.getByRole("cell", { name: "Kazık kök", exact: true })).toBeVisible();
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(recap).toBeVisible();
  await options.nth(1).click();
  await check.press("Enter");
  await expect.poll(async () => (await storage(page)).draft?.responses.at(-1)).toMatchObject({
    questionId: rootTypeQuestionId, correct: true, assisted: true,
    visibleFigureRevision: expect.any(String), solutionFigureRevision: expect.any(String),
  });
});
