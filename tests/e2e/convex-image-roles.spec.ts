import { expect, test } from "@playwright/test";
import { concaveDistanceTable, convexImageExample, convexImageSolutionTitle, convexImageTitle } from "../../src/learning/mebiConvexImage";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("follows convex mirror extensions and compares the concave image table offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, route] of [
    [".guide-section", "lesson?id=kuresel-aynalar"],
    [".cheat-section", "cheatsheets?topic=detail-134"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const table = page.locator(surface).filter({ has: page.getByRole("heading", { name: concaveDistanceTable.title, exact: true }) }).getByRole("table");
    await expect(table.getByRole("row").filter({ hasText: "Yansıyan ışınlar paralel" })).toContainText("Sonlu değil");
    await expect(table.getByRole("row").filter({ hasText: "Arkada, düz" })).toContainText("−f");
    const scope = `${surface} figure[data-section-figure="${convexImageTitle}"]`;
    const figure = page.locator(scope);
    const readings = figure.getByRole("listitem");
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    for (const [i, value] of ["2", "4", "4,8", "6"].entries()) {
      if (i) await next.press("Enter");
      await expect(readings.filter({ hasText: `Sanal görüntü aynanın arkasında ${value} cm` })).toBeVisible();
    }
    await expect(readings.filter({ hasText: "görüntü F’de bir noktadır" })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath("tumsek-aynanin-odagi-320.png"));
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    if (surface === ".cheat-section") {
      const example = page.locator(".cheat-examples .worked-example").filter({ hasText: convexImageExample.title });
      await example.locator(":scope > summary").press("Enter");
      const solution = example.locator(".cheat-solution");
      await solution.locator("summary").press("Enter");
      await expect(solution.locator(`figure[data-section-figure="${convexImageSolutionTitle}"]`).getByRole("img")).toBeVisible();
      await expect(solution).toContainText("0,4 cm");
    }
  }

  expect(learning(await storage(page))).toEqual(before);
});
