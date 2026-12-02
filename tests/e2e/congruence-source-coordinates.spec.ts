import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("uses the two exact congruence coordinate diagrams in normal offline study", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await prepare(page);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  const lesson = "tyt-geo-eslik-benzerlik-031";
  for (const [path, section] of [
    [`./#/lesson?id=${lesson}`, ".guide-section"],
    [`./#/cheatsheets?topic=topic-${lesson}`, ".cheat-section"],
  ]) {
    await page.goto(path);
    const includedSelector = `${section} figure[data-section-figure="6 ve 8 kenarlarının arasındaki açıyı değiştir"]`;
    const included = page.locator(includedSelector);
    await expect(included.getByRole("img").getByText("C(0, 8)", { exact: true })).toBeVisible();
    await expect(included).toContainText("BC = 10 birim");
    const slider = included.getByRole("slider", { name: "İki kenarın arasındaki açı" });
    await slider.press("Home");
    await expect(included).toContainText("BC = 2√13 birim");
    await slider.press("End");
    await expect(included).toContainText("BC = 2√37 birim");
    expect((await page.evaluate(svgLayoutAudit, { scope: includedSelector, figuresOnly: true, explore: true })).issues).toEqual([]);

    const sideSelector = `${section} figure[data-section-figure="Koordinatlarda üç eş kenarı karşılaştır"]`;
    const sides = page.locator(sideSelector);
    await expect(sides.getByRole("img").getByText("F", { exact: true })).toBeVisible();
    await sides.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(sides.getByRole("img").getByText("C ve F", { exact: true })).toBeVisible();
    expect((await page.evaluate(svgLayoutAudit, { scope: sideSelector, figuresOnly: true, explore: true })).issues).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  }
  expect(learning(await storage(page))).toEqual(before);
});
