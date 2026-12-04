import { expect, test } from "@playwright/test";
import { siDerivedTitle, siForceExample, siForceSolutionTitle, siQuantities, siReadingTitle } from "../../src/learning/mebiSiMeasurement";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares the seven SI base units and derived force offline in both readers", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, route] of [
    [".guide-section", "lesson?id=fizik-bilimine-giris"],
    [".cheat-section", "cheatsheets?topic=detail-114"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${siReadingTitle}"]`;
    const figure = page.locator(scope);
    const section = (title: string) => page.locator(surface).filter({ has: page.getByRole("heading", { name: title, exact: true }) });
    await expect(section(siReadingTitle).getByRole("table").getByRole("row")).toHaveCount(8);
    const derived = section(siDerivedTitle).getByRole("table");
    await expect(derived.getByRole("row")).toHaveCount(6);
    await expect(derived.getByRole("cell", { name: "J = kg·m²/s²", exact: true })).toBeVisible();

    for (const [index, { quantity, unit, unitSymbol }] of siQuantities.entries()) {
      if (index) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(figure.getByRole("listitem").filter({ hasText: `${quantity} için SI birimi ${unit} (${unitSymbol}).` })).toBeVisible();
    }
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath("zaman-birim-arac.png"));
    }

    const example = page.locator(".worked-example").filter({ hasText: siForceExample.title });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${siForceSolutionTitle}"]`);
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await expect(solution).toHaveCount(0);
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("listitem").filter({ hasText: "2 kg × 3 m/s² = 6 N." })).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
