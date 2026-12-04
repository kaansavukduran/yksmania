import { expect, test } from "@playwright/test";
import { kidneyStoneTitle } from "../../src/learning/urinaryEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares an open ureter with a narrowed passage and reads condition distinctions offline", async ({ page, context }, info) => {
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
    const scope = `${surface} figure[data-section-figure="${kidneyStoneTitle}"]`;
    const model = page.locator(scope);
    const chart = model.getByRole("img");
    await expect(chart.getByText("Havuzcuk", { exact: true })).toBeVisible();
    await expect(chart.getByText("Taş", { exact: true })).toHaveCount(0);
    await model.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(chart.getByText("Taş", { exact: true })).toBeVisible();
    await expect(model.getByText(/böbrek tarafında sıvı birikebilir/)).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    const table = page.locator(surface).filter({ has: page.getByRole("heading", { name: "İdrar yollarında yer ve süre", exact: true }) }).getByRole("table");
    await expect(table.getByRole("row", { name: /Sistit.*mesanenin/ })).toBeVisible();
    await expect(table.getByRole("row", { name: /Üretrit.*üretranın/ })).toBeVisible();
    await expect(table.getByRole("row", { name: /Kronik böbrek hastalığı.*en az üç ay/ })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, chart, info.outputPath("bobrek-tasi-akis-320.png"));
  }
  expect(learning(await storage(page))).toEqual(before);
});
