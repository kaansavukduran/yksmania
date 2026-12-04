import { expect, test } from "@playwright/test";
import { spectralFilterExample, spectralFilterSolutionTitle, spectralFilterTitle } from "../../src/learning/mebiSpectralFilter";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("reads four spectral diagrams and compares strong and weak transmission offline", async ({ page, context }, info) => {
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
    const scope = `${surface} figure[data-section-figure="${spectralFilterTitle}"]`;
    const figure = page.locator(scope);
    const diagram = figure.getByRole("img");
    const table = page.locator(surface).filter({ has: page.getByRole("heading", { name: spectralFilterTitle, exact: true }) }).getByRole("table");
    await expect(table.getByRole("row")).toHaveCount(5);
    const cases = [
      ["kırmızı", "turuncu", 9],
      ["yeşil", "sarı, mavi", 10],
      ["yeşil, mavi", "yok", 9],
      ["kırmızı, sarı, yeşil", "yok", 10],
    ] as const;
    for (const [index, [strong, weak, polygons]] of cases.entries()) {
      if (index) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(figure.getByRole("listitem").filter({ hasText: `Güçlü geçen: ${strong}.` })).toBeVisible();
      await expect(figure.getByRole("listitem").filter({ hasText: `Zayıf geçen: ${weak}.` })).toBeVisible();
      await expect(diagram.locator("polygon.sf-bare")).toHaveCount(polygons);
    }
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
    const example = page.locator(".worked-example").filter({ hasText: spectralFilterExample.title });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${spectralFilterSolutionTitle}"]`);
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await expect(solution).toHaveCount(0);
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("listitem").filter({ hasText: "Zayıf geçen: turuncu." })).toBeVisible();
    const arrows = solution.getByRole("img").locator("polygon.sf-bare");
    await expect(arrows).toHaveCount(5);
    const [strongHeight, weakHeight] = await arrows.evaluateAll(elements => [elements[2], elements[4]]
      .map(element => (element as SVGGraphicsElement).getBBox().height));
    expect(strongHeight).toBeGreaterThan(weakHeight * 2);
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, solution.getByRole("img"), info.outputPath("kirmizi-filtre-guclu-zayif.png"));
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
