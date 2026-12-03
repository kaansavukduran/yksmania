import { expect, test } from "@playwright/test";
import { acidMetalReadingTitle, dailyPhTitle, indicatorReadingTitle, naturalIndicatorTitle } from "../../src/learning/mebiIndicatorReadings";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("reads real color swatches and pH examples in the lesson and sheet offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  for (const [route, section] of [
    ["./#/lesson?id=asit-baz-tuz-ozellikleri", ".guide-section"],
    ["./#/cheatsheets?topic=detail-187", ".cheat-section"],
  ]) {
    await page.goto(route);
    for (const [title, rows] of [[indicatorReadingTitle, 7], [dailyPhTitle, 10]] as const) {
      const table = page.locator(section).filter({ has: page.getByRole("heading", { name: title, exact: true }) }).getByRole("table");
      await expect(table.getByRole("row")).toHaveCount(rows);
    }

    const indicatorScope = `${section} figure[data-section-figure="${indicatorReadingTitle}"]`;
    const indicator = page.locator(indicatorScope);
    const slider = indicator.getByRole("slider", { name: "pH", exact: true });
    const svg = indicator.getByRole("img");
    await expect(svg.getByText("renksiz", { exact: true })).toBeVisible();
    await slider.press("Home");
    await expect(svg.getByText("kırmızı", { exact: true })).toHaveCount(2);
    await expect(svg.locator("polygon[style]").first()).toHaveCSS("fill", "rgb(189, 35, 65)");
    await slider.press("End");
    await expect(svg.getByText("solabilir", { exact: true })).toBeVisible();
    await expect(svg.locator("polygon[style]").last()).toHaveCSS("fill", "rgb(53, 95, 203)");
    expect(await page.evaluate(svgLayoutAudit, { scope: indicatorScope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    const plantScope = `${section} figure[data-section-figure="${naturalIndicatorTitle}"]`;
    const plant = page.locator(plantScope);
    for (const [index, label] of ["Açık yeşil", "Açık kahverengi", "Kahverengi"].entries()) {
      if (index > 0) await plant.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(plant.getByRole("img").getByText(label, { exact: true })).toBeVisible();
    }
    expect(await page.evaluate(svgLayoutAudit, { scope: plantScope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});

test("distinguishes metal behavior in the lesson and sheet offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  for (const [route, section] of [
    ["./#/lesson?id=asit-baz-metaller", ".guide-section"],
    ["./#/cheatsheets?topic=detail-189", ".cheat-section"],
  ]) {
    await page.goto(route);
    const table = page.locator(section).filter({ has: page.getByRole("heading", { name: acidMetalReadingTitle, exact: true }) }).getByRole("table");
    await expect(table.getByRole("row")).toHaveCount(5);
    const figure = page.locator(`${section} figure[data-section-figure="${acidMetalReadingTitle}"]`);
    await figure.getByRole("button", { name: "Cu", exact: true }).press("Enter");
    await expect(figure).toContainText("HCl’den H₂ çıkarmaz");
    await figure.getByRole("button", { name: "Al", exact: true }).press("Enter");
    await expect(figure).toContainText("Yalnız asitle gaz çıkması yetmez.");
  }
  expect(learning(await storage(page))).toEqual(before);
});
