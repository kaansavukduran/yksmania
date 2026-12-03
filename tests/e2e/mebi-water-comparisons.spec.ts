import { expect, test } from "@playwright/test";
import { comparedSolutionsTitle } from "../../src/learning/mebiComparedSolutions";
import { brineThresholdTitle, pureWaterPhaseEnergyTitle, waterConductivityTitle } from "../../src/learning/mebiWaterComparisons";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

const routes = [
  { title: comparedSolutionsTitle, id: "cozelti-derisimi", topic: "detail-185", episode: "tuz-kulesinin-yuzde-defteri", rows: 4 },
  { title: brineThresholdTitle, id: "koligatif-ayirma", topic: "detail-186", episode: "damitma-kulesinin-secimi", rows: 3 },
] as const;

for (const { title, id, topic, episode, rows } of routes) {
  test(`compares ${id} in three normal offline readers`, async ({ page, context }) => {
    await page.setViewportSize({ width: 320, height: 860 });
    await prepare(page, true);
    const before = learning(await storage(page));
    await context.setOffline(true);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);

    for (const [route, section] of [
      [`./#/lesson?id=${id}`, ".guide-section"],
      [`./#/cheatsheets?topic=${topic}`, ".cheat-section"],
      [`./#/academy?id=${episode}`, ".academy-example"],
    ]) {
      await page.goto(route);
      if (section === ".academy-example") {
        await page.getByRole("button", { name: "İncelemeye geç", exact: true }).press("Enter");
        await page.locator(".academy-example > summary").filter({ hasText: title }).press("Enter");
      } else {
        const table = page.locator(section).filter({ has: page.getByRole("heading", { name: title, exact: true }) }).getByRole("table");
        await expect(table.getByRole("row")).toHaveCount(rows);
      }
      const scope = `${section} figure[data-section-figure="${title}"]`;
      const figure = page.locator(scope);
      const drawing = figure.getByRole("img");
      if (title === comparedSolutionsTitle) {
        for (const ratio of ["%5", "%10", "%15"]) await expect(drawing.getByText(ratio, { exact: true })).toBeVisible();
        await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
        await expect(figure).toContainText("12 / 120 × 100 = %10");
        await expect(figure).toContainText("II, I’e göre derişik. III’e göre seyreltik.");
      } else {
        await expect(drawing.getByText("100 °C", { exact: true })).toBeVisible();
        await expect(figure).toContainText("Tuzlu suda daha yüksek");
        await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
        await expect(drawing.getByText("0 °C", { exact: true })).toBeVisible();
        await expect(figure).toContainText("Tuzlu suda daha düşük");
      }
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
    }
    expect(learning(await storage(page))).toEqual(before);
  });
}

test("opens conductivity readings and all five pure-water phase rows offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [route, title, rows, compare] of [
    ["./#/lesson?id=karisim-sinif-cozunme", waterConductivityTitle, 5, "50.000"],
    ["./#/cheatsheets?topic=detail-184", waterConductivityTitle, 5, "2–100"],
    ["./#/lesson?id=gazlar-hal-degisim-plazma", pureWaterPhaseEnergyTitle, 6, "Katı ve sıvı"],
    ["./#/cheatsheets?topic=detail-165", pureWaterPhaseEnergyTitle, 6, "Sıvı ve gaz"],
  ] as const) {
    await page.goto(route);
    const table = page.locator(".guide-section, .cheat-section").filter({ has: page.getByRole("heading", { name: title, exact: true }) }).getByRole("table");
    await expect(table.getByRole("row")).toHaveCount(rows);
    await expect(table.getByRole("cell", { name: compare, exact: false })).toBeVisible();
  }
});
