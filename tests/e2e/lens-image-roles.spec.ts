import { expect, test } from "@playwright/test";
import { lensExamples214, lensScreenSolution214, lensSection214, lensVirtualSolution214 } from "../../src/learning/depth214";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("reads all eight lens image cases and opens both solution figures offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, route] of [
    [".guide-section", "lesson?id=mercekler"],
    [".cheat-section", "cheatsheets?topic=detail-136"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${lensSection214.title}"]`;
    const figure = page.locator(scope);
    const diagram = figure.getByRole("img");
    const table = page.locator(surface).filter({ has: page.getByRole("heading", { name: lensSection214.title, exact: true }) }).getByRole("table");
    await expect(table.getByRole("row")).toHaveCount(9);

    const distances = ["15", "20", "30", null, "−10", "−7,5", "−6", "−5"];
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    for (const [i, distance] of distances.entries()) {
      if (i) await next.press("Enter");
      if (distance === null) {
        await expect(figure.getByRole("listitem").filter({ hasText: "Çıkan iki ışın paraleldir" })).toBeVisible();
        await expect(diagram.getByText("görüntü", { exact: true })).toHaveCount(0);
      } else {
        await expect(figure.getByRole("listitem").filter({ hasText: `v = ${distance} cm` })).toBeVisible();
        await expect(diagram.getByText("görüntü", { exact: true })).toBeVisible();
      }
    }

    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
    const visuals = [
      [lensExamples214[0].title, lensScreenSolution214, "v = 48 cm"],
      [lensExamples214[1].title, lensVirtualSolution214, "v = −15 cm"],
    ];
    for (const [exampleTitle, figureTitle, result] of visuals) {
      const example = page.locator(".worked-example").filter({ hasText: exampleTitle });
      await example.locator(":scope > summary").press("Enter");
      const solution = example.locator(`figure[data-section-figure="${figureTitle}"]`);
      if (surface === ".cheat-section") {
        await example.locator(".cheat-solution summary").press("Enter");
      } else {
        await expect(solution).toHaveCount(0);
        await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
      }
      await expect(solution.getByRole("listitem").filter({ hasText: result })).toBeVisible();
      if (figureTitle === lensScreenSolution214 && surface === ".guide-section") {
        await captureStudyDiagram(page, solution.getByRole("img"), info.outputPath("mercek-ve-gercek-perde-320.png"));
      }
    }
  }

  expect(learning(await storage(page))).toEqual(before);
});
