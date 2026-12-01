import { expect, test } from "@playwright/test";
import { travelComparisonTitle } from "../../src/learning/travelComparison";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("Yolculuk seçenekleri 320 pikselde, klavyeyle ve bağlantısız karşılaştırılır", async ({ page, context }, info) => {
  test.setTimeout(75_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  await page.goto("./#/lesson?id=hiz-problemleri");
  const contents = page.locator(".guide-contents details");
  if ((await contents.getAttribute("open")) === null) await contents.locator("summary").click();
  await contents.getByRole("button", { name: travelComparisonTitle, exact: true }).click();
  const selector = `figure[data-section-figure="${travelComparisonTitle}"]`;
  const figure = page.locator(selector);
  const drawing = figure.getByRole("img");
  await expect(drawing).toHaveAccessibleName(/Bekleme kesikli/);
  await expect(figure).toContainText("45 TL. Geç kalır.");
  const next = figure.getByRole("button", { name: "İleri", exact: true });
  await next.press("Enter");
  await expect(figure).toContainText("35 dk araçta, 15 dk bekleme, 65 TL. Zamanında.");
  await next.press("Enter");
  const limit = figure.getByRole("slider", { name: /en geç varış/ });
  await limit.press("End");
  for (let i = 0; i < 5; i++) await limit.press("ArrowLeft");
  await expect(figure).toContainText("Son varış 09:00");
  await expect(figure).toContainText("45 TL. Zamanında.");
  expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);
  await drawing.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
  await drawing.screenshot({ path: info.outputPath("yolculuk-320.png") });

  await page.goto("./#/cheatsheets?topic=detail-219");
  const sheet = page.locator(".cheat-section").filter({
    has: page.getByRole("heading", { name: travelComparisonTitle, exact: true }),
  });
  await expect(sheet.getByRole("table").getByRole("row")).toHaveCount(4);
  await expect(sheet.locator(selector)).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(learning(await storage(page))).toEqual(before);
});
