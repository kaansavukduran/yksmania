import { expect, test } from "@playwright/test";
import { dialysisMembraneTitle } from "../../src/learning/urinaryEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("follows urea through a model membrane while protein remains on the blood side offline", async ({ page, context }, info) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=uriner-organlar"],
    [".cheat-section", "cheatsheets?topic=detail-319"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${dialysisMembraneTitle}"]`;
    const model = page.locator(scope);
    const chart = model.getByRole("img");
    await expect(chart.getByText("Üre: 8", { exact: true })).toBeVisible();
    await expect(chart.getByText("Üre: 2", { exact: true })).toBeVisible();
    await model.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(chart.getByText("Üre: 5", { exact: true })).toHaveCount(2);
    await expect(model.getByText(/toplam 10 üre birimi.*Dört büyük protein.*kan tarafında/)).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    const table = page.locator(surface).filter({ has: page.getByRole("heading", { name: "Diyaliz, nakil ve böbrek sağlığı", exact: true }) }).getByRole("table");
    await expect(table.getByRole("row", { name: /Böbrek nakli.*düzenli izlem/ })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, chart, info.outputPath("diyaliz-zari-320.png"));
  }
  expect(learning(await storage(page))).toEqual(before);
});
