import { expect, test } from "@playwright/test";
import { covalentSourcePairsTitle } from "../../src/learning/mebiCovalentPairs";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("reconstructs the four neutral structures in both offline readers", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [route, section] of [["./#/lesson?id=kovalent-bag-polar-apolar", ".guide-section"], ["./#/cheatsheets?topic=detail-155", ".cheat-section"]]) {
    await page.goto(route);
    const scope = `${section} figure[data-section-figure="${covalentSourcePairsTitle}"]`;
    const figure = page.locator(scope);
    await expect(figure).toContainText("H bir, Cl yedi değerlik elektronu getirir.");
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    for (const result of ["HCl: 2 ortak + 6 yalnız = 8", "F₂: 2 ortak + 12 yalnız = 14", "O₂: 4 ortak + 8 yalnız = 12", "N₂: 6 ortak + 4 yalnız = 10"]) {
      await next.press("Enter");
      await expect(figure).toContainText(result);
    }
    const table = page.locator(section).filter({ has: page.getByRole("heading", { name: covalentSourcePairsTitle, exact: true }) }).getByRole("table");
    await expect(table.getByRole("row").nth(1)).toContainText("Cl ucuna daha güçlü");
    await expect(table.getByRole("row").nth(2)).toContainText("İki uca eşit");
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
