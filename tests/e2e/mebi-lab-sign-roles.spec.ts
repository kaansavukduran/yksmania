import { expect, test } from "@playwright/test";
import { labSignRoles, labSignRolesTitle } from "../../src/learning/labSignRoles";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares protective equipment, workplace warnings and radiation offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  for (const [route, section] of [
    ["./#/lesson?id=kimya-guvenlik", ".guide-section"],
    ["./#/cheatsheets?topic=detail-142", ".cheat-section"],
  ]) {
    await page.goto(route);
    const scope = `${section} figure[data-section-figure="${labSignRolesTitle}"]`;
    const figure = page.locator(scope);
    const table = page.locator(section).filter({ has: page.getByRole("heading", { name: labSignRolesTitle, exact: true }) }).getByRole("table");
    await expect(table.getByRole("row")).toHaveCount(11);
    for (const [index, sign] of labSignRoles.entries()) {
      if (index > 0) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      const image = figure.getByRole("img");
      await expect(image.getByText(sign.name, { exact: true })).toBeVisible();
      await expect(image.getByText(sign.role, { exact: true })).toBeVisible();
      await expect(figure).toContainText(sign.detail);
    }
    const colours = await figure.locator("polygon[style]").evaluateAll((shapes) => shapes.map((shape) => getComputedStyle(shape).fill));
    expect(colours).toEqual(["rgb(249, 216, 59)", ...Array(4).fill("rgb(17, 17, 17)")]);
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
