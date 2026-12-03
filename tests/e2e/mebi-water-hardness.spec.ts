import { expect, test } from "@playwright/test";
import { waterHardnessTitle } from "../../src/learning/mebiWaterHardness";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares the exact hardness band boundary in both offline readers", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [route, section] of [
    ["./#/lesson?id=su-hayat-cevre", ".guide-section"],
    ["./#/cheatsheets?topic=detail-167", ".cheat-section"],
  ]) {
    await page.goto(route);
    const scope = `${section} figure[data-section-figure="${waterHardnessTitle}"]`;
    const figure = page.locator(scope);
    const equivalent = figure.getByRole("slider", { name: "CaCO₃ eşdeğeri", exact: true });
    await expect(figure).toContainText("60 mg/L CaCO₃ eşdeğeri · Yumuşak.");
    await equivalent.press("ArrowRight");
    await expect(figure).toContainText("61 mg/L CaCO₃ eşdeğeri · Orta sert.");
    await equivalent.press("End");
    await expect(figure).toContainText("240 mg/L CaCO₃ eşdeğeri · Çok sert.");
    const table = page.locator(section).filter({
      has: page.getByRole("heading", { name: waterHardnessTitle, exact: true }),
    }).getByRole("table");
    await expect(table.getByRole("row")).toHaveCount(5);
    await expect(table.getByRole("row").nth(2).locator(".guide-table-cell-value")).toHaveText(["61–120", "Orta sert"]);
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
