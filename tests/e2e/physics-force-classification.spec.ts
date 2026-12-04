import { expect, test } from "@playwright/test";
import { forceContactSolutionTitle, forceContactTitle, fundamentalForcesTitle } from "../../src/learning/mebiForceClassification";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("distinguishes a push from a magnetic force in both offline readers", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=newton"],
    [".cheat-section", "cheatsheets?topic=detail-117"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${forceContactTitle}"]`;
    const figure = page.locator(scope);
    const graphic = figure.getByRole("img");
    await expect(graphic.getByText("İtme", { exact: true })).toBeVisible();
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(figure.getByRole("listitem").filter({ hasText: "itme sona erdi" })).toBeVisible();
    await expect(graphic.getByText("İtme", { exact: true })).toHaveCount(0);
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    const forceLabel = graphic.getByText("Manyetik çekim", { exact: true });
    await expect(forceLabel).toBeVisible();
    const fontSizeOnScreen = await forceLabel.evaluate(label => {
      const matrix = (label as SVGTextElement).getScreenCTM()!;
      return parseFloat(getComputedStyle(label).fontSize) * Math.hypot(matrix.a, matrix.b);
    });
    expect(fontSizeOnScreen).toBeGreaterThanOrEqual(10);
    await expect(figure.getByRole("listitem").filter({ hasText: "ok sola döner" })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    const interactions = page.locator(surface).filter({ hasText: fundamentalForcesTitle }).getByRole("table");
    for (const force of ["Güçlü", "Zayıf", "Elektromanyetik", "Kütle çekimi"]) {
      await expect(interactions.getByRole("cell", { name: force, exact: true })).toBeVisible();
    }
    const example = page.locator(".worked-example").filter({ hasText: "Elini çekince ve mıknatısı uzaklaştırınca ne olur?" });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${forceContactSolutionTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("img").getByText("S", { exact: true })).toBeVisible();
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, solution.getByRole("img"), info.outputPath("temassiz-manyetik-cekim.png"));
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
