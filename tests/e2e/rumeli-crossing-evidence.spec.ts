import { expect, test } from "@playwright/test";
import { rumeliCrossingExample, rumeliCrossingTitle } from "../../src/learning/rumeliCrossingEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("uses independent evidence for the crossing and base in both offline readers", async ({ page, context }, info) => {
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
    const scope = `${reader} figure[data-section-figure="${rumeliCrossingTitle}"]`;
    const figure = page.locator(scope);
    const picture = figure.getByRole("img");
    await expect(figure.getByRole("listitem").filter({ hasText: "yalnız toprak devri" })).toBeVisible();
    await expect(figure.getByRole("link", { name: /OGM Tarih 10/ })).toHaveAttribute("href", /pdf#page=60$/);
    await figure.getByRole("button", { name: "İnsan ve denizcilik", exact: true }).press("Enter");
    await expect(figure.getByRole("listitem").filter({ hasText: "yer bilgisi gerekir" })).toBeVisible();
    await expect(picture.getByText("Çimpe üssü", { exact: true })).toHaveCount(0);
    await figure.getByRole("button", { name: "Üs de kayıtta", exact: true }).press("Enter");
    await expect(picture.getByText("Çimpe üssü", { exact: true })).toBeVisible();
    if (reader === ".guide-section") await captureStudyDiagram(page, picture, info.outputPath("rumeli-us.png"));
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    const example = page.locator(".worked-example").filter({ hasText: rumeliCrossingExample.title });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${rumeliCrossingTitle}"]`);
    await expect(solution).not.toBeVisible();
    if (reader === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await solution.getByRole("button", { name: "İnsan ve denizcilik", exact: true }).press("Enter");
    await expect(solution.getByRole("listitem").filter({ hasText: "yer bilgisi gerekir" })).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
