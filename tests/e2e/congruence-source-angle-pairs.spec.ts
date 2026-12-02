import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("finds the correct angles at both ends of each source side offline", async ({ page, context }) => {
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
    const selector = `${section} figure[data-section-figure="Verilen kenarın iki ucuna bak"]`;
    const figure = page.locator(selector);
    const diagram = figure.getByRole("img");
    const forward = figure.getByRole("button", { name: "İleri", exact: true });
    for (const [choice, calculation, match] of [
      ["AB 9 birim", "180° − 47° − 58° = 75°", "A ↔ D ve B ↔ E"],
      ["AC 8 birim", "180° − 60° − 70° = 50°", "A ↔ D ve C ↔ F"],
      ["BC 7 birim", "180° − 50° − 60° = 70°", "B ↔ E ve C ↔ F"],
    ]) {
      await figure.getByRole("button", { name: choice, exact: true }).press("Enter");
      await expect(diagram.getByText(calculation.slice(-3), { exact: true })).toHaveCount(0);
      await forward.press("Enter");
      await expect(figure).toContainText(calculation);
      await expect(diagram.getByText(calculation.slice(-3), { exact: true })).toHaveCount(2);
      await forward.press("Enter");
      await expect(figure).toContainText(match);
    }
    expect((await page.evaluate(svgLayoutAudit, { scope: selector, figuresOnly: true, explore: true })).issues).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  }
  expect(learning(await storage(page))).toEqual(before);
});
