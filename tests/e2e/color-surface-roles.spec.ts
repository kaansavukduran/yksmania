import { expect, test } from "@playwright/test";
import { colorSurfaceExample, colorSurfaceSolutionTitle, colorSurfaceTitle } from "../../src/learning/mebiColorSurface";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("checks twelve incident and reflected light scenes in both readers offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, route] of [
    [".guide-section", "lesson?id=prizmalar-renkler"],
    [".cheat-section", "cheatsheets?topic=detail-137"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${colorSurfaceTitle}"]`;
    const figure = page.locator(scope);
    const diagram = figure.getByRole("img");
    const outputs = ["kırmızı", "yeşil", "mavi", "sarı", "macenta", "camgöbeği", null, null, null, "sarı", null, "yeşil"];
    const rayCounts = [4, 4, 4, 5, 5, 5, 1, 1, 1, 4, 1, 3];
    for (const [index, result] of outputs.entries()) {
      if (index) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(figure.getByRole("listitem").filter({
        hasText: result ? `Kart ${result} görünür` : "Göze yansıyan ışık yok",
      })).toBeVisible();
      await expect(diagram.locator(".sf-head")).toHaveCount(rayCounts[index]);
    }
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, diagram, info.outputPath("yesil-yuzey-yansima.png"));
    }

    const example = page.locator(".worked-example").filter({ hasText: colorSurfaceExample.title });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${colorSurfaceSolutionTitle}"]`);
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await expect(solution).toHaveCount(0);
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("listitem").filter({ hasText: "Göze yansıyan ışık yok" })).toBeVisible();
    await expect(solution.getByRole("img").locator(".sf-head")).toHaveCount(1);
  }
  expect(learning(await storage(page))).toEqual(before);
});
