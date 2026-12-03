import { expect, test } from "@playwright/test";
import { hydrogenDonorsTitle } from "../../src/learning/mebiHydrogenDonors";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("reverses the ammonia and water donor roles and reads HF offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [route, section] of [["./#/lesson?id=hidrojen-bagi", ".guide-section"], ["./#/cheatsheets?topic=detail-159", ".cheat-section"]]) {
    await page.goto(route);
    const scope = `${section} figure[data-section-figure="${hydrogenDonorsTitle}"]`;
    const sketch = page.locator(scope);
    await expect(sketch).toContainText("N–H···O · Amonyak verici, Su alıcı");
    const next = sketch.getByRole("button", { name: "İleri", exact: true });
    await next.press("Enter");
    await expect(sketch).toContainText("O–H···N · Su verici, Amonyak alıcı");
    await next.press("Enter");
    await expect(sketch).toContainText("F–H···F · Hidrojen florür verici, Hidrojen florür alıcı");
    await expect(sketch.locator("svg").getByText("F", { exact: true })).toHaveCount(2);
    await expect(sketch.locator("svg").getByText("H", { exact: true })).toHaveCount(2);
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
