import { expect, test } from "@playwright/test";
import { membraneSeparationTitle, metalMeltingTitle, separationFamiliesTitle } from "../../src/learning/mebiSeparationMethods";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("separates filter and membrane behavior and reads all five melting temperatures offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  for (const [route, section] of [
    ["./#/lesson?id=koligatif-ayirma", ".guide-section"],
    ["./#/cheatsheets?topic=detail-186", ".cheat-section"],
  ]) {
    await page.goto(route);
    for (const [title, rows] of [[separationFamiliesTitle, 7], [metalMeltingTitle, 6]] as const) {
      const table = page.locator(section).filter({ has: page.getByRole("heading", { name: title, exact: true }) }).getByRole("table");
      await expect(table.getByRole("row")).toHaveCount(rows);
    }
    const membraneScope = `${section} figure[data-section-figure="${membraneSeparationTitle}"]`;
    const membrane = page.locator(membraneScope);
    await expect(membrane).toContainText("Sol 0, sağ 6");
    await membrane.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(membrane).toContainText("Sol 3, sağ 3");
    await expect(membrane.getByRole("img").getByText("Küçük birimler", { exact: true })).toBeVisible();

    const metalScope = `${section} figure[data-section-figure="${metalMeltingTitle}"]`;
    const metal = page.locator(metalScope);
    for (const [index, item] of ["Cıva −38,829 °C", "Galyum 29,7646 °C", "Çinko 419,527 °C", "Altın 1064,18 °C", "Tungsten 3414 °C"].entries()) {
      if (index > 0) await metal.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(metal.getByRole("img").getByText(item, { exact: true })).toBeVisible();
    }
    for (const scope of [membraneScope, metalScope]) {
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
