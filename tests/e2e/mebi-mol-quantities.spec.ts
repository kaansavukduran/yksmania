import { expect, test } from "@playwright/test";
import { gasConditionsTitle, molBridgeTitle, silverMassTitle } from "../../src/learning/mebiMolQuantities";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("reads the two mol conversion branches and gas conditions offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  for (const [route, section] of [
    ["./#/lesson?id=mol", ".guide-section"],
    ["./#/cheatsheets?topic=detail-171", ".cheat-section"],
  ]) {
    await page.goto(route);
    const bridgeScope = `${section} figure[data-section-figure="${molBridgeTitle}"]`;
    const bridge = page.locator(bridgeScope);
    const water = bridge.getByRole("slider", { name: "Su kütlesi m (g)", exact: true });
    await expect(bridge.getByRole("img").getByText("2 Nₐ", { exact: true })).toBeVisible();
    await expect(bridge.getByRole("img").getByText("4 mol H", { exact: true })).toBeVisible();
    await water.press("Home");
    await expect(bridge.getByRole("img").getByText("0,5 Nₐ", { exact: true })).toBeVisible();
    await expect(bridge.getByRole("img").getByText("1 mol H", { exact: true })).toBeVisible();
    await expect(page.locator(section).filter({ has: page.getByRole("heading", { name: molBridgeTitle, exact: true }) }).getByRole("row")).toHaveCount(8);

    const gasScope = `${section} figure[data-section-figure="${gasConditionsTitle}"]`;
    const gas = page.locator(gasScope);
    await expect(gas.getByRole("img").getByText("22,4 L", { exact: true })).toBeVisible();
    await expect(gas.getByRole("img").getByText("24,5 L", { exact: true })).toBeVisible();
    await gas.getByRole("slider", { name: "Gaz miktarı n (mol)", exact: true }).press("End");
    await expect(gas.getByRole("img").getByText("67,2 L", { exact: true })).toBeVisible();
    await expect(gas.getByRole("img").getByText("73,5 L", { exact: true })).toBeVisible();
    for (const scope of [bridgeScope, gasScope]) {
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});

test("distinguishes silver isotope masses and the natural mean in three offline readers", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  for (const [route, section] of [
    ["./#/lesson?id=atom-kutlesi-hesaplari", ".guide-section"],
    ["./#/cheatsheets?topic=detail-182", ".cheat-section"],
    ["./#/academy?id=izotop-kefelerinin-oylamasi", ".academy-example"],
  ]) {
    await page.goto(route);
    if (section === ".academy-example") {
      await page.getByRole("button", { name: "İncelemeye geç", exact: true }).press("Enter");
      await page.locator(".academy-example > summary").filter({ hasText: silverMassTitle }).press("Enter");
    } else {
      await expect(page.locator(section).filter({ has: page.getByRole("heading", { name: silverMassTitle, exact: true }) }).getByRole("row")).toHaveCount(4);
    }
    const scope = `${section} figure[data-section-figure="${silverMassTitle}"]`;
    const figure = page.locator(scope);
    for (const [index, mass] of ["106,90509 u", "108,904756 u", "107,8682 u"].entries()) {
      if (index > 0) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(figure.getByRole("img").getByText(mass, { exact: true })).toBeVisible();
    }
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
