import { expect, test } from "@playwright/test";
import { personalCareTitle } from "../../src/learning/mebiPersonalCare";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("reads five product illustrations and label examples offline without awarding progress", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  for (const [route, section] of [
    ["./#/lesson?id=sabun-deterjan-temizlik", ".guide-section"],
    ["./#/cheatsheets?topic=detail-191", ".cheat-section"],
    ["./#/academy?id=yagli-tabagin-kacis-tuneli", ".academy-example"],
  ]) {
    await page.goto(route);
    if (section === ".academy-example") {
      await page.getByRole("button", { name: "İncelemeye geç", exact: true }).press("Enter");
      await page.locator(".academy-example > summary").filter({ hasText: personalCareTitle }).press("Enter");
    } else {
      const table = page.locator(section).filter({ has: page.getByRole("heading", { name: personalCareTitle, exact: true }) }).getByRole("table");
      await expect(table.getByRole("row")).toHaveCount(6);
      await expect(page.getByText("Aynı tüp, aynı etkin madde mi?", { exact: true })).toBeVisible();
    }
    const scope = `${section} figure[data-section-figure="${personalCareTitle}"]`;
    const figure = page.locator(scope);
    const svg = figure.getByRole("img");
    const snapshots = new Set<string>();
    for (const [index, label, evidence] of [
      [0, "Sıvı sabun", "Yüzey etkin madde"],
      [1, "Şampuan", "Yüzey etkin madde"],
      [2, "Diş macunu", "Florür: bileşen örneği"],
      [3, "Çamaşır suyu", "NaClO: etiket örneği"],
      [4, "Katı hipoklorit", "Ca(OCl)₂: etiket örneği"],
    ] as const) {
      if (index > 0) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(svg.getByText(label, { exact: true })).toBeVisible();
      await expect(svg.getByText(evidence, { exact: true })).toBeVisible();
      snapshots.add(await svg.locator("polygon, line").evaluateAll((shapes) => shapes.map((shape) => shape.outerHTML).join("")));
      if (index === 3) await expect(figure).toContainText("Başka temizlik ürünleriyle karıştırma.");
    }
    expect(snapshots.size).toBe(5);
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
