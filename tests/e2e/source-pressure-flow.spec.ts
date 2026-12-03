import { expect, test } from "@playwright/test";
import { flowRecallTitle, flowStepsTitle, threePipeSectionsTitle } from "../../src/learning/sourcePressureFlow";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("reveals horizontal-pipe calculations in order in both offline readers", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [path, section] of [
    ["./#/lesson?id=basinc", ".guide-section"],
    ["./#/cheatsheets?topic=detail-125", ".cheat-section"],
  ]) {
    await page.goto(path);
    const selector = (title: string) => `${section} figure[data-section-figure="${title}"]`;
    const figure = (title: string) => page.locator(selector(title));
    const next = (title: string) => figure(title).getByRole("button", { name: "İleri", exact: true });

    await expect(figure(flowStepsTitle)).toContainText("Geniş kesitte 2 m/s ve 120 kPa.");
    await next(flowStepsTitle).press("Enter");
    await expect(figure(flowStepsTitle)).toContainText("Dar kesitte sürat 4 m/s.");
    await next(flowStepsTitle).press("Enter");
    await expect(figure(flowStepsTitle)).toContainText("Dar kesit 114 kPa.");

    const recall = figure(flowRecallTitle);
    await expect(recall).toContainText("Geniş kesitte 1 m/s ve 110 kPa.");
    await expect(recall).not.toContainText("2 m/s");
    await expect(recall).not.toContainText("108,5 kPa");
    await next(flowRecallTitle).press("Enter");
    await expect(recall).toContainText("Dar kesitte sürat 2 m/s.");
    await expect(recall).not.toContainText("108,5 kPa");
    await next(flowRecallTitle).press("Enter");
    await expect(recall).toContainText("Dar kesit 108,5 kPa.");

    await expect(figure(threePipeSectionsTitle)).not.toContainText("L > M > K");
    await next(threePipeSectionsTitle).press("Enter");
    await expect(figure(threePipeSectionsTitle)).toContainText("Sürat sırası L > M > K.");
    await expect(figure(threePipeSectionsTitle)).toContainText("1200 cm³/s");

    for (const width of [320, 375, 430, 1280]) {
      await page.setViewportSize({ width, height: 860 });
      for (const title of [flowStepsTitle, flowRecallTitle, threePipeSectionsTitle]) {
        expect((await page.evaluate(svgLayoutAudit, { scope: selector(title), figuresOnly: true, explore: true })).issues).toEqual([]);
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
