import { expect, test } from "@playwright/test";
import { vibrationSourceExample, vibrationSourceTitle } from "../../src/learning/mebiVibrationSources";
import { playedGuitarPhotoTitle } from "../../src/learning/guitarStringObservation";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares vibration sources and half-period directions offline", async ({ page, context }, info) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=dalgalara-giris"],
    [".cheat-section", "cheatsheets?topic=detail-127"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const observation = page.locator(surface).filter({ has: page.getByRole("heading", { name: playedGuitarPhotoTitle, exact: true }) });
    const photo = observation.getByRole("figure", { name: playedGuitarPhotoTitle, exact: true });
    await expect.poll(() => photo.getByRole("img").evaluate((img: HTMLImageElement) => [img.naturalWidth, img.naturalHeight])).toEqual([800, 450]);
    await expect(observation.getByRole("link", { name: /Nataev/ })).toBeVisible();
    await expect(observation.getByRole("link", { name: "CC BY-SA 4.0", exact: true })).toBeVisible();
    const scope = `${surface} figure[data-section-figure="${vibrationSourceTitle}"]`;
    const model = page.locator(scope);
    const chart = model.getByRole("img");
    const slider = model.getByRole("slider", { name: /Geçen periyot payı/ });
    const next = model.getByRole("button", { name: "İleri", exact: true });
    await expect(chart.getByText("Serbest uç", { exact: true })).toBeVisible();
    await slider.press("ArrowRight");
    await expect(model.getByText(/dengeye en uzak/)).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    await next.press("Enter");
    await expect(chart.getByText("Sabit uç", { exact: true })).toHaveCount(2);
    await slider.press("Home");
    await slider.press("ArrowRight");
    await slider.press("ArrowRight");
    await expect(model.getByText(/Yarım periyotta.*Hareket yönü ters/)).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    await next.press("Enter");
    await expect(chart.getByText("Askı noktası", { exact: true })).toBeVisible();
    await slider.press("End");
    await expect(model.getByText(/bir tam periyot sonunda konumla yön aynıdır/)).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") await captureStudyDiagram(page, chart, info.outputPath("sarkac-320.png"));
    else {
      const example = page.locator(".cheat-examples .worked-example").filter({ hasText: vibrationSourceExample.title });
      await example.locator(":scope > summary").press("Enter");
      const solution = example.locator(".cheat-solution");
      await solution.locator("summary").press("Enter");
      await expect(solution.locator(`figure[data-section-figure="${vibrationSourceTitle}"]`).getByRole("img")).toBeVisible();
      await expect(solution).toContainText("0,16 s");
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
