import { expect, test } from "@playwright/test";
import { sailPressureExample, sailPressureExampleTitle, sailPressureTitle } from "../../src/learning/mebiSailPressure";
import { sailObservationTitle, stormRoofTitle } from "../../src/learning/flowPressureObservations";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares sail and water forces in the lesson and sheet offline", async ({ page, context }, info) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, route] of [
    [".guide-section", "lesson?id=sivilarin-kaldirma-kuvveti"],
    [".cheat-section", "cheatsheets?topic=detail-126"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${sailPressureTitle}"]`;
    const figure = page.locator(scope);
    const chart = figure.getByRole("img");
    const pressure = figure.getByRole("slider", { name: "Yelkenin iki yüzü arasındaki basınç farkı", exact: true });

    await expect(figure.getByText(/İleri bileşen 30 N\. Enine bileşen 40 N/)).toBeVisible();
    await expect(figure.getByText(/net kuvvet 12 N\. Tekne ileri hızlanır/)).toBeVisible();
    await pressure.press("ArrowLeft");
    await pressure.press("ArrowLeft");
    await expect(figure.getByText(/net kuvvet 0 N\. Hız değişmez/)).toBeVisible();
    await pressure.press("Home");
    await expect(figure.getByText(/net kuvvet [−-]18 N\. İleri giden tekne yavaşlar/)).toBeVisible();
    await pressure.press("End");
    await expect(figure.getByText(/net kuvvet 30 N\. Tekne ileri hızlanır/)).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    for (const [title, width, height, credit] of [
      [sailObservationTitle, 533, 800, /Katsiaryna Naliuka/],
      [stormRoofTitle, 800, 600, /Dave Saville/],
    ] as const) {
      const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: title, exact: true }) });
      const photo = section.getByRole("figure", { name: title, exact: true });
      await expect.poll(() => photo.getByRole("img").evaluate((img: HTMLImageElement) => [img.naturalWidth, img.naturalHeight])).toEqual([width, height]);
      await expect(section.getByRole("link", { name: credit })).toBeVisible();
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);

    if (surface === ".guide-section") {
      await captureStudyDiagram(page, chart, info.outputPath("yelken-yatay-kuvvetler-320.png"));
    } else {
      const example = page.locator(".cheat-examples .worked-example").filter({ hasText: sailPressureExample.title });
      await example.locator(":scope > summary").press("Enter");
      const solution = example.locator(".cheat-solution");
      await solution.locator("summary").press("Enter");
      await expect(solution.locator(`figure[data-section-figure="${sailPressureExampleTitle}"]`).getByRole("img")).toBeVisible();
      await expect(solution).toContainText("12 N");
    }
  }

  expect(learning(await storage(page))).toEqual(before);
});
