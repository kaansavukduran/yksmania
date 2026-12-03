import { expect, test } from "@playwright/test";
import { phaseTimeTitle } from "../../src/learning/mebiPhaseTime";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("reads elapsed time forward in heating and cooling without changing the phase temperatures", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [route, section] of [
    ["./#/lesson?id=gazlar-hal-degisim-plazma", ".guide-section"],
    ["./#/cheatsheets?topic=detail-165", ".cheat-section"],
  ]) {
    await page.goto(route);
    const scope = `${section} figure[data-section-figure="${phaseTimeTitle}"]`;
    const figure = page.locator(scope);
    await expect(figure).toContainText("Isıtma · 100 W. Erime 334 s, 0 °C. Kaynama 2260 s, 100 °C.");
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(figure).toContainText("Soğutma · 100 W. Yoğuşma 2260 s, 100 °C. Donma 334 s, 0 °C.");
    await figure.getByRole("slider", { name: "Net güç", exact: true }).press("End");
    await expect(figure).toContainText("Soğutma · 200 W. Yoğuşma 1130 s, 100 °C. Donma 167 s, 0 °C.");
    const table = page.locator(section).filter({
      has: page.getByRole("heading", { name: phaseTimeTitle, exact: true }),
    }).getByRole("table");
    await expect(table.getByRole("row").nth(4).locator(".guide-table-cell-value")).toHaveText(["4", "Kaynama · 2260 s", "Donma · 334 s"]);
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
