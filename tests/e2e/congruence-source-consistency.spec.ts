import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares the source lengths and repairs the inconsistent value in offline study", async ({ page, context }) => {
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
    const selector = `${section} figure[data-section-figure="Denklem sonucunu çizimde ölç"]`;
    const figure = page.locator(selector);
    const diagram = figure.getByRole("img");
    const forward = figure.getByRole("button", { name: "İleri", exact: true });
    await expect(diagram.getByText("EF = 9", { exact: true })).toBeVisible();
    await expect(figure).toContainText("x = 4");
    await forward.press("Enter");
    await expect(diagram.getByText("H", { exact: true })).toBeVisible();
    await expect(figure).toContainText("BC² = 2² + (4√3)² = 52");
    await forward.press("Enter");
    await expect(diagram.getByText("9", { exact: true })).toBeVisible();
    await expect(figure).toContainText("sorunun verileri birbiriyle çelişir");
    await forward.press("Enter");
    await expect(diagram.getByText("2√13", { exact: true })).toHaveCount(2);
    await expect(figure).toContainText("x = (2√13 − 1)/2");
    expect((await page.evaluate(svgLayoutAudit, { scope: selector, figuresOnly: true, explore: true })).issues).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  }
  expect(learning(await storage(page))).toEqual(before);
});
