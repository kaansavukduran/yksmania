import { expect, test } from "@playwright/test";
import { lightColorMixTitle, paintColorMixExample, paintColorMixSolutionTitle, paintColorMixTitle } from "../../src/learning/mebiColorMix";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares light and paint overlaps offline in both readers and the worked example", async ({ page, context }, info) => {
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
    for (const [title, results, fills] of [
      [lightColorMixTitle, ["sarı", "macenta", "camgöbeği", "beyaz"], ["255, 255, 0", "255, 0, 255", "0, 255, 255", "255, 255, 255"]],
      [paintColorMixTitle, ["yeşil", "mavi", "kırmızı", "siyah"], ["0, 255, 0", "0, 0, 255", "255, 0, 0", "0, 0, 0"]],
    ] as const) {
      const scope = `${surface} figure[data-section-figure="${title}"]`;
      const figure = page.locator(scope);
      const diagram = figure.getByRole("img");
      for (const [index, result] of results.entries()) {
        if (index) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
        await expect(figure.getByRole("listitem").filter({ hasText: `Ortak alan ${result} görünür` })).toBeVisible();
        await expect(diagram.locator("polygon.sf-bare").last()).toHaveCSS("fill", `rgb(${fills[index]})`);
      }
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
      if (surface === ".guide-section") {
        await captureStudyDiagram(page, diagram, info.outputPath(title === lightColorMixTitle ? "beyaz-isik.png" : "siyah-boya.png"));
      }
    }

    const example = page.locator(".worked-example").filter({ hasText: paintColorMixExample.title });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${paintColorMixSolutionTitle}"]`);
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await expect(solution).toHaveCount(0);
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("listitem").filter({ hasText: "Ortak alan yeşil görünür" })).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
