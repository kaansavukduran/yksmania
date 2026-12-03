import { expect, test } from "@playwright/test";
import { seasonalClimateTitle } from "../../src/learning/mgmClimateNormals334";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares the same month and winter share with actual data in both lessons and the existing story", async ({ page, context }, info) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 320, height: 860 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  const selector = `[data-section-figure="${seasonalClimateTitle}"]`;
  for (const [route, section] of [
    ["./#/lesson?id=buyuk-iklim-tipleri", ".guide-section"],
    ["./#/lesson?id=turkiye-iklimi", ".guide-section"],
    ["./#/cheatsheets?topic=detail-44", ".cheat-section"],
    ["./#/cheatsheets?topic=detail-45", ".cheat-section"],
    ["./#/academy?id=iklim-jurisinin-iki-ekseni", ".academy-example"],
  ]) {
    await page.goto(route);
    if (section === ".academy-example") {
      await page.getByRole("button", { name: "İncelemeye geç", exact: true }).press("Enter");
      await page.locator(section).getByText(seasonalClimateTitle, { exact: true }).press("Enter");
    } else {
      const table = page.locator(section).filter({ hasText: seasonalClimateTitle }).getByRole("table");
      await expect(table.getByRole("row")).toHaveCount(13);
      await expect(table.getByRole("row").filter({ hasText: "Aralık" })).toContainText("271,7");
    }
    const scope = `${section} ${selector}`;
    const figure = page.locator(scope).first();
    const previousCity = figure.getByRole("button", { name: "Geri", exact: true });
    if (await previousCity.isEnabled()) await previousCity.press("Enter");
    await expect(figure).toContainText("1/2 · Ankara");
    const month = figure.getByRole("slider", { name: "Ay (1 Ocak, 12 Aralık)" });
    await month.press("End");
    await expect(figure).toContainText("Ankara · Aralık");
    await expect(figure).toContainText("413,6 mm");
    await expect(figure).toContainText("Kış yağışının payı %28,6.");
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(figure).toContainText("Antalya · Aralık");
    await expect(figure).toContainText("271,7 mm");
    await expect(figure).toContainText(/1[.\s]?059,4 mm/);
    await expect(figure).toContainText("Kış yağışının payı %56,2.");
    if (route.endsWith("buyuk-iklim-tipleri")) {
      await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath("antalya-iklim-320.png"));
    }
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});
