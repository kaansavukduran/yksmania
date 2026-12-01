import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

const title = "Deneysel oran ile teorik olasılığı karşılaştır";
const topic = "topic-tyt-mat-olasilik-kaynak-036";

test("Deneysel oran, teorik çizgi ve tablo çevrimdışı aynı sayımları gösterir", async ({ page, context }, info) => {
  test.setTimeout(75_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  await page.goto("./#/lesson?id=tyt-mat-olasilik-kaynak-036");
  const contents = page.locator(".guide-contents details");
  if ((await contents.getAttribute("open")) === null) await contents.locator("summary").click();
  await contents.getByRole("button", { name: title, exact: true }).click();
  const selector = `figure[data-section-figure="${title}"]`;
  const figure = page.locator(selector).first();
  const drawing = figure.getByRole("img");
  await expect(drawing).toHaveAccessibleName(/kesik yatay çizgi teorik yüzde elliyi/i);
  await expect(figure).toContainText("10 atışta 5 tura");
  const slider = figure.getByRole("slider", { name: "Atış sayısı" });
  for (let i = 0; i < 3; i++) await slider.press("ArrowRight");
  await expect(figure).toContainText("25 atışta 11 tura. Deneysel oran: 11/25 = %44.");
  await expect(figure).toContainText("1/2 = %50");
  await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await expect(figure).toContainText("25 atışta 7 tura. Deneysel oran: 7/25 = %28.");
  await slider.press("End");
  await expect(figure).toContainText("100 atışta 45 tura.");
  await drawing.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
  await drawing.screenshot({ path: info.outputPath("deneysel-oran-320.png") });
  expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);

  await page.goto(`./#/cheatsheets?topic=${topic}`);
  const quick = page.locator(".cheat-section").filter({ has: page.locator(selector) });
  await expect(quick.getByRole("slider")).toBeVisible();
  await expect(quick.getByRole("columnheader", { name: "Seri 1 tura ve oran" })).toBeVisible();
  await expect(quick.getByRole("cell", { name: "7/25 · %28" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(learning(await storage(page))).toEqual(before);
});
