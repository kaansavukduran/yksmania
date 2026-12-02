import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("both source givens and the per-school diagram open in the offline lesson and sheet", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await prepare(page);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  const lesson = "tyt-mat-uslu-sayilar-kaynak-039";
  const selector = 'figure[data-section-figure="Günlük veriden okul başına miktara geç"]';
  for (const [path, section] of [
    [`./#/lesson?id=${lesson}`, ".guide-section"],
    [`./#/cheatsheets?topic=topic-${lesson}`, ".cheat-section"],
  ]) {
    await page.goto(path);
    const figure = page.locator(`${section} ${selector}`);
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    await expect(figure.getByRole("img").getByText("6 milyon ekmek / gün")).toBeVisible();
    await expect(figure.getByRole("img").getByText("3 günlük miktar → 2 okul")).toBeVisible();
    await expect(figure).not.toContainText("729");
    await next.press("Enter");
    await expect(figure.getByRole("img").getByText("9 milyon", { exact: true })).toHaveCount(2);
    await next.press("Enter");
    await expect(figure).toContainText("7,29 × 10⁸");
    const slider = figure.getByRole("slider", { name: "Hedef okul sayısı" });
    await slider.press("Home");
    await slider.press("ArrowRight");
    await expect(figure).toContainText("1,8 × 10⁷");
    await page.evaluate(() => document.fonts.ready.then(() => undefined));
    expect((await page.evaluate(svgLayoutAudit, { scope: `${section} ${selector}`, figuresOnly: true, explore: true })).issues).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  }
  expect(learning(await storage(page))).toEqual(before);
});
