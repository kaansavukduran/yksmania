import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

const title = "Grafik dönüşümü koordinatın eski konumunu izler";

test("Fonksiyon grafiğinde altı kural, nokta ve açık uç çevrimdışı okunur", async ({ page, context }, info) => {
  test.setTimeout(75_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  await page.goto("./#/lesson?id=ayt-fonksiyonlar");
  const contents = page.locator(".guide-contents details");
  if ((await contents.getAttribute("open")) === null) await contents.locator("summary").click();
  await contents.getByRole("button", { name: title, exact: true }).click();
  const selector = `figure[data-section-figure="${title}"]`;
  const figure = page.locator(selector).first();
  const drawing = figure.getByRole("img");
  await expect(drawing).toHaveAccessibleName(/açık sol ucuyla dolu sağ ucu/);
  await expect(figure).toContainText("P(1; 1) → P′(1; 3)");
  const next = figure.getByRole("button", { name: "İleri", exact: true });
  await next.press("Enter");
  await expect(figure).toContainText("P(1; 1) → P′(3; 1)");
  await next.press("Enter");
  await expect(figure).toContainText("P(1; 1) → P′(1; 2)");
  await next.press("Enter");
  await expect(figure).toContainText("P(1; 1) → P′(0,5; 1)");
  const slider = figure.getByRole("slider", { name: "Başlangıç noktasının x değeri" });
  await slider.press("End");
  await expect(figure).toContainText("P′(1,5; -1)");
  await drawing.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
  await drawing.screenshot({ path: info.outputPath("fonksiyon-donusum-320.png") });
  await next.press("Enter");
  await expect(figure).toContainText("P′(3; 1)");
  await next.press("Enter");
  await expect(figure).toContainText("P′(-3; -1)");
  await expect(figure).toContainText("Yeni tanım aralığı [-3; 2).");
  expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);

  await page.goto("./#/cheatsheets?topic=detail-463");
  await expect(page.locator(".cheat-section").locator(selector).getByRole("slider")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(learning(await storage(page))).toEqual(before);
});
