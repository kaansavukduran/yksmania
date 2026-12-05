import { expect, test } from "@playwright/test";
import { bithyniaSites, bithyniaStudyExample, bithyniaStudyMapTitle } from "../../src/learning/bithyniaStudyMap";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("examines three real map regions in both readers without learning credit", async ({ page, context }, info) => {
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
    const scope = `${reader} figure[data-section-figure="${bithyniaStudyMapTitle}"]`;
    const figure = page.locator(scope);
    const map = figure.getByRole("img");
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    for (const [step, sites] of bithyniaSites.entries()) {
      if (step) await next.press("Enter");
      for (const { name } of sites) await expect(map.getByText(name, { exact: true })).toBeVisible();
      await expect(map.getByText("≈ 50 km", { exact: true })).toBeVisible();
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
      if (reader === ".guide-section") {
        await captureStudyDiagram(page, map, info.outputPath(`bitinya-${step}.png`));
      }
    }
    const example = page.locator(".worked-example").filter({ hasText: bithyniaStudyExample.title });
    await example.locator(":scope > summary").press("Enter");
    const worked = example.locator(`figure[data-section-figure="${bithyniaStudyMapTitle}"]`);
    await expect(worked.first()).not.toBeVisible();
    if (reader === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(worked.first().getByRole("img").getByText("K", { exact: true })).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
