import { expect, test } from "@playwright/test";
import { originInterpretationsExample, originInterpretationsTitle } from "../../src/learning/ottomanOriginInterpretations";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares three interpretations of the founding years in both offline readers", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [reader, route] of [
    [".guide-section", "lesson?id=osmanli-kurulus-siyaseti"],
    [".cheat-section", "cheatsheets?topic=detail-233"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${reader} figure[data-section-figure="${originInterpretationsTitle}"]`;
    const figure = page.locator(scope);
    const drawing = figure.getByRole("img");
    const drawNext = figure.getByRole("button", { name: "İleri", exact: true });
    await expect(drawing.getByText("Paul Wittek", { exact: true })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    await drawNext.press("Enter");
    await expect(drawing.getByText("Mehmet Fuad Köprülü", { exact: true })).toBeVisible();
    await expect(drawing.getByText("1302", { exact: true })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    if (reader === ".guide-section") await captureStudyDiagram(page, drawing, info.outputPath("kurulus-yorumları.png"));
    await drawNext.press("Enter");
    await expect(drawing.getByText("Halil İnalcık", { exact: true })).toBeVisible();
    await expect(drawing.getByText("Koyunhisar", { exact: true })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    const example = page.locator(".worked-example").filter({ hasText: originInterpretationsExample.title });
    await example.locator(":scope > summary").press("Enter");
    const worked = example.locator(`figure[data-section-figure="${originInterpretationsTitle}"]`);
    await expect(worked).not.toBeVisible();
    if (reader === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(worked.getByRole("img").getByText("Gaza vurgusu", { exact: true })).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
