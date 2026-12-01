import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

const title = "Bir sayının küme sınırlarını izle";

test("Küme üyeliği ve basamak grubu klavyeyle çevrimdışı ayrı okunur", async ({ page, context }, info) => {
  test.setTimeout(75_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  await page.goto("./#/lesson?id=kumeler");
  const contents = page.locator(".guide-contents details");
  if ((await contents.getAttribute("open")) === null) await contents.locator("summary").click();
  await contents.getByRole("button", { name: title, exact: true }).click();
  const selector = `figure[data-section-figure="${title}"]`;
  const figure = page.locator(selector).first();
  const drawing = figure.getByRole("img");
  await expect(drawing).toHaveAccessibleName(/yalnız 2 için kesişir/);
  await expect(figure).toContainText("14: çift · asal değil · sonu 4 · iki basamaklı");
  await drawing.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
  await drawing.screenshot({ path: info.outputPath("kume-sinirlari-320.png") });
  const slider = figure.getByRole("slider", { name: "İncelenen sayı" });
  await slider.press("Home");
  await expect(figure).toContainText("1: tek · asal değil · sonu 4 değil · bir basamaklı");
  await slider.press("ArrowRight");
  await expect(figure).toContainText("2: çift · asal · sonu 4 değil · bir basamaklı");
  await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await slider.press("End");
  await expect(figure).toContainText("49: tek · asal değil · sonu 4 değil · iki basamaklı");
  expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);

  await page.goto("./#/cheatsheets?topic=detail-222");
  const quick = page.locator(".cheat-section").filter({ has: page.locator(selector) });
  await expect(quick.getByRole("slider")).toBeVisible();
  await expect(quick.getByRole("columnheader", { name: "Basamak", exact: true })).toBeVisible();
  await expect(quick.getByRole("cell", { name: "14", exact: true })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(learning(await storage(page))).toEqual(before);
});
