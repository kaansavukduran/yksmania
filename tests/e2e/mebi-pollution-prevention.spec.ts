import { expect, test } from "@playwright/test";
import { pollutionPreventionTitle } from "../../src/learning/mebiPollutionPrevention";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares source reduction at the same treatment rate offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  for (const [route, section] of [
    ["./#/lesson?id=doga-ve-kimya", ".guide-section"],
    ["./#/cheatsheets?topic=detail-166", ".cheat-section"],
    ["./#/academy?id=golun-oksijen-nobeti", ".academy-example"],
  ]) {
    await page.goto(route);
    if (section === ".academy-example") {
      await page.getByRole("button", { name: "İncelemeye geç", exact: true }).press("Enter");
      await page.locator(".academy-example > summary").filter({ hasText: pollutionPreventionTitle }).press("Enter");
    } else {
      const table = page.locator(section).filter({
        has: page.getByRole("heading", { name: pollutionPreventionTitle, exact: true }),
      }).getByRole("table");
      await expect(table.getByRole("row")).toHaveCount(8);
      await expect(table.getByRole("row", { name: /Biyolojik işlem/ })).toContainText("uygun bir arıtma basamağında");
    }
    const scope = `${section} figure[data-section-figure="${pollutionPreventionTitle}"]`;
    const figure = page.locator(scope);
    const drawing = figure.getByRole("img");
    await expect(drawing.getByText("20 birim", { exact: true })).toBeVisible();
    await expect(drawing.getByText("10 birim", { exact: true })).toBeVisible();
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(drawing.getByText("12 birim", { exact: true })).toBeVisible();
    await expect(drawing.getByText("6 birim", { exact: true })).toBeVisible();
    await expect(figure).toContainText("12 × 0,5 = 6 birim çıkış yükü");
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
