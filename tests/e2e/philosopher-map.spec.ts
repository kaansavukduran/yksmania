import { expect, test } from "@playwright/test";
import { philosopherMapTitle, philosopherPlaces } from "../../src/learning/philosopherPlaces";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("Felsefecilerin Türkiye ve dünya üzerindeki çalışma yerleri çevrimdışı karşılaştırılır", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  const selector = `[data-section-figure="${philosopherMapTitle}"]`;

  await page.goto("./#/lesson?id=cagdas-felsefe");
  const contents = page.locator(".guide-contents details");
  if (await contents.getAttribute("open") === null) await contents.locator("summary").click();
  await contents.getByRole("button", { name: philosopherMapTitle, exact: true }).click();
  const drawing = page.locator(selector).first();
  for (const [i, place] of philosopherPlaces.entries()) {
    await expect(drawing.getByRole("img")).toContainText(place.city);
    await expect(drawing).toContainText(place.when);
    await expect(drawing).toContainText(place.work);
    if (i === 1 || i === 4) await drawing.getByRole("img").screenshot({ path: info.outputPath(`felsefe-haritasi-${i}-320.png`) });
    if (i < 4) await drawing.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  }
  expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);

  await page.goto("./#/cheatsheets?topic=detail-113");
  const table = page.getByRole("table").filter({ has: page.getByRole("columnheader", { name: "Çalışma", exact: true }) });
  await expect(table.getByRole("row")).toHaveCount(6);
  await expect(table.getByRole("row").filter({ has: page.getByRole("cell", { name: "Paris", exact: true }) })).toHaveCount(2);

  await page.goto("./#/academy?id=bos-kartin-ilk-karari");
  await page.getByRole("button", { name: "İncelemeye geç", exact: true }).click();
  const related = page.locator(".academy-example").filter({ hasText: philosopherMapTitle });
  await related.locator("summary").press("Enter");
  await expect(related.locator(selector).getByRole("img")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});
