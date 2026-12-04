import { expect, test } from "@playwright/test";
import { rightPrismExample, rightPrismReadings, rightPrismSolutionTitle, rightPrismTitle } from "../../src/learning/mebiRightPrism";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("follows both rays in three prism orientations and opens the solution offline", async ({ page, context }, info) => {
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
    const scope = `${surface} figure[data-section-figure="${rightPrismTitle}"]`;
    const figure = page.locator(scope);
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    const reflections = ["1 tam yansıma", "2 tam yansıma", "1 tam yansıma"];
    for (const [index, entry] of rightPrismReadings.entries()) {
      if (index) await next.press("Enter");
      await expect(figure.getByRole("listitem").filter({ hasText: entry.observation })).toBeVisible();
      await expect(figure.getByRole("listitem").filter({ hasText: reflections[index] })).toBeVisible();
      await expect(figure.getByRole("img").getByText("1", { exact: true })).toHaveCount(2);
      await expect(figure.getByRole("img").getByText("2", { exact: true })).toHaveCount(2);
    }
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath("dik-prizmada-isin-sirasi-320.png"));
    }

    const example = page.locator(".worked-example").filter({ hasText: rightPrismExample.title });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${rightPrismSolutionTitle}"]`);
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await expect(solution).toHaveCount(0);
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("listitem").filter({ hasText: "2 tam yansıma" })).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
