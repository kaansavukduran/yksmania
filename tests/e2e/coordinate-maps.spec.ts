import { expect, test } from "@playwright/test";
import { rangeExampleTitle, rangeTitle, scaleExampleTitle, scaleTitle } from "../../src/learning/coordinateMaps";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("Noktanın Analitiği menzili ve harita ölçeğini çevrimdışı değiştirebilir", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  await page.goto("./#/lesson?id=noktanin-analitigi");
  const contents = page.locator(".guide-contents details");
  if (await contents.getAttribute("open") === null) await contents.locator("summary").press("Enter");
  for (const [title, initial, slider, moved] of [
    [rangeTitle, "En uzak ulaşılabilir nokta B.", "Uçuş sınırı (km)", "En uzak ulaşılabilir nokta E."],
    [scaleTitle, "birim başına 0,6 km", "AB’nin bilinen uzunluğu (km)", "birim başına 0,9 km"],
  ]) {
    await contents.getByRole("button", { name: title, exact: true }).press("Enter");
    const selector = `[data-section-figure="${title}"]`;
    const model = page.locator(selector).first();
    await expect(model).toContainText(initial);
    await model.getByRole("slider", { name: slider, exact: true }).press("End");
    await expect(model).toContainText(moved);
    if (title === scaleTitle) {
      await model.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(model).toContainText("13 × 0,9 = 11,7 km.");
    }
    expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);
    const diagram = model.getByRole("img");
    await diagram.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
    await expect.poll(() => diagram.evaluate((element) => {
      const box = element.getBoundingClientRect();
      return [box.top + 10, box.bottom - 10].every((y) =>
        document.elementsFromPoint(box.x + box.width / 2, y)[0]?.closest("svg") === element,
      );
    })).toBe(true);
    const box = await diagram.boundingBox();
    if (!box) throw new Error("The teaching diagram must remain in view");
    await page.screenshot({ clip: box, path: info.outputPath(title === rangeTitle ? "range.png" : "map-scale.png") });
  }
  await page.goto("./#/cheatsheets?topic=detail-138");
  for (const [exampleTitle, figure] of [[rangeExampleTitle, rangeTitle], [scaleExampleTitle, scaleTitle]]) {
    const example = page.locator(".worked-example").filter({ hasText: exampleTitle });
    await example.locator(":scope > summary").press("Enter");
    await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
    await expect(example.locator(`[data-section-figure="${figure}"]`).getByRole("img").first()).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});
