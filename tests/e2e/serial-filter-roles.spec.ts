import { expect, test } from "@playwright/test";
import { serialFilterExample, serialFilterSolutionTitle, serialFilterTitle } from "../../src/learning/mebiSerialFilter";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("opens the four serial filter models and the matching solution in both readers offline", async ({ page, context }, info) => {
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
    const scope = `${surface} figure[data-section-figure="${serialFilterTitle}"]`;
    const figure = page.locator(scope);
    const diagram = figure.getByRole("img");
    const table = page.locator(surface).filter({ has: page.getByRole("heading", { name: serialFilterTitle, exact: true }) }).getByRole("table");
    await expect(table.getByRole("row")).toHaveCount(5);
    const results = ["kırmızı", "kırmızı, mavi", "mavi", "kırmızı"];
    const polygonCounts = [8, 9, 11, 12];
    for (const [index, result] of results.entries()) {
      if (index) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(figure.getByRole("listitem").filter({ hasText: `Son çıkış: ${result}.` })).toBeVisible();
      await expect(diagram.locator("polygon.sf-bare")).toHaveCount(polygonCounts[index]);
    }
    await expect(figure.getByRole("listitem").filter({ hasText: "sarı filtreden geçen: kırmızı, sarı, yeşil." })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    const example = page.locator(".worked-example").filter({ hasText: serialFilterExample.title });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${serialFilterSolutionTitle}"]`);
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await expect(solution).toHaveCount(0);
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("listitem").filter({ hasText: "Son çıkış: mavi." })).toBeVisible();
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, solution.getByRole("img"), info.outputPath("macenta-ve-mavi-filtre.png"));
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
