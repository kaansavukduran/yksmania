import { expect, test } from "@playwright/test";
import { assistedReproductionLessonTitle, assistedReproductionStages, assistedReproductionTitle, hivCareTitle } from "../../src/learning/assistedReproduction";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("distinguishes IVF, ICSI and implantation in both offline readers", async ({ page, context }, info) => {
  test.setTimeout(110_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [route, surface, title] of [
    ["lesson?id=ureme-kadin-organlar", ".guide-section", assistedReproductionLessonTitle],
    ["cheatsheets?topic=detail-322", ".cheat-section", assistedReproductionLessonTitle],
    ["lesson?id=ureme-embriyonik-gelisim", ".guide-section", assistedReproductionTitle],
    ["cheatsheets?topic=detail-325", ".cheat-section", assistedReproductionTitle],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const selector = `figure[data-section-figure="${title}"]`;
    const section = page.locator(surface).filter({ has: page.locator(selector) });
    const figure = section.locator(selector);
    const diagram = figure.getByRole("img");
    await expect(section.getByRole("columnheader", { name: "ICSI kullanılan IVF", exact: true })).toBeVisible();
    for (const [index, stage] of assistedReproductionStages.entries()) {
      await expect(figure.getByText(stage.detail, { exact: true })).toBeVisible();
      if (route === "lesson?id=ureme-kadin-organlar") await captureStudyDiagram(page, diagram, info.outputPath(`method-${index}-320.png`));
      if (index < assistedReproductionStages.length - 1) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    }
    await expect(diagram.getByText("Yerleşme sonra olabilir", { exact: true })).toBeVisible();
    if (title === assistedReproductionLessonTitle) {
      const health = page.locator(`${surface} figure[data-section-figure="${hivCareTitle}"]`).getByRole("img");
      await expect(health.getByText("HIV enfeksiyonu", { exact: true })).toBeVisible();
      await expect(health.getByText("Tedavisiz AIDS’e", { exact: true })).toBeVisible();
      if (surface === ".guide-section") await captureStudyDiagram(page, health, info.outputPath("hiv-320.png"));
    }
  }

  expect(learning(await storage(page))).toEqual(before);
});
