import { expect, test } from "@playwright/test";
import { waterVaporPressureTitle } from "../../src/learning/mebiWaterVaporPressure";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("reads all six source measurements in both offline readers", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  for (const [route, section] of [
    ["./#/lesson?id=buharlasma-buhar-basinci", ".guide-section"],
    ["./#/cheatsheets?topic=detail-163", ".cheat-section"],
  ]) {
    await page.goto(route);
    const scope = `${section} figure[data-section-figure="${waterVaporPressureTitle}"]`;
    const figure = page.locator(scope);
    const table = page.locator(section).filter({
      has: page.getByRole("heading", { name: waterVaporPressureTitle, exact: true }),
    }).getByRole("table");
    await expect(table.getByRole("row")).toHaveCount(7);
    await expect(table.getByRole("columnheader")).toHaveText(["Sıcaklık (°C)", "Denge buhar basıncı (mmHg)"]);
    for (const [index, [temperature, pressure]] of [
      ["0", "4,6"], ["10", "9,2"], ["25", "23,8"],
      ["50", "92,5"], ["70", "233,7"], ["100", "760,0"],
    ].entries()) {
      await expect(table.getByRole("row").nth(index + 1).getByRole("cell").locator(".guide-table-cell-value")).toHaveText([temperature, pressure]);
    }
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(figure).toContainText("0 °C’de 4,6 mmHg, 10 °C’de 9,2 mmHg");
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(figure).toContainText("Fark 68,7 mmHg");
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
