import { expect, test } from "@playwright/test";
import { aqueousParticlesTitle, mixtureSizeTitle, purityPhasesTitle } from "../../src/learning/mebiAqueousParticles";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("separates purity, particle size and charge carriers in offline readers", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  for (const [route, section] of [
    ["./#/lesson?id=karisim-sinif-cozunme", ".guide-section"],
    ["./#/cheatsheets?topic=detail-184", ".cheat-section"],
    ["./#/academy?id=korsan-suspansiyonun-lambasi", ".academy-example"],
  ]) {
    await page.goto(route);
    if (section === ".academy-example") {
      await page.getByRole("button", { name: "İncelemeye geç", exact: true }).press("Enter");
      await page.locator(".academy-example > summary").filter({ hasText: aqueousParticlesTitle }).press("Enter");
    } else {
      for (const [title, rows] of [[purityPhasesTitle, 5], [mixtureSizeTitle, 4], [aqueousParticlesTitle, 5]] as const) {
        const table = page.locator(section).filter({ has: page.getByRole("heading", { name: title, exact: true }) }).getByRole("table");
        await expect(table.getByRole("row")).toHaveCount(rows);
      }
    }
    const scope = `${section} figure[data-section-figure="${aqueousParticlesTitle}"]`;
    const figure = page.locator(scope);
    for (const [index, [neutral, ions, detail]] of [[6, 0, "Şeker"], [0, 12, "Na⁺ ve Cl⁻"], [4, 4, "H₃O⁺ ve F⁻"]].entries()) {
      if (index > 0) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      const drawing = figure.getByRole("img");
      await expect(drawing.getByText(`Nötr birim: ${neutral}`, { exact: true })).toBeVisible();
      await expect(drawing.getByText(`İyon: ${ions}`, { exact: true })).toBeVisible();
      await expect(drawing.getByText(String(detail), { exact: true })).toBeVisible();
    }
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
