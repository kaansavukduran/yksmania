import { expect, test } from "@playwright/test";
import { realCoordinateTitle } from "../../src/learning/realCoordinateGeometry";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("Sayı doğrusu ve koordinat sırası dar ekranda, klavyeyle ve çevrimdışı çalışır", async ({ page, context }, info) => {
  test.setTimeout(75_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  await page.goto("./#/lesson?id=temel-kavramlar");
  const contents = page.locator(".guide-contents details");
  if ((await contents.getAttribute("open")) === null) await contents.locator("summary").click();
  await contents.getByRole("button", { name: realCoordinateTitle, exact: true }).click();
  const selector = `figure[data-section-figure="${realCoordinateTitle}"]`;
  const figure = page.locator(selector);
  await expect(figure.getByRole("img")).toHaveAccessibleName(/eşit birimli yatay x ve düşey y/);
  await expect(figure).toContainText(/sayı doğrusunda -2 değerine/);
  const next = figure.getByRole("button", { name: "İleri", exact: true });
  await next.press("Enter");
  await expect(figure).toContainText("P (-2; 1,5)");
  await next.press("Enter");
  await expect(figure).toContainText("Q (1,5; -2)");
  const slider = figure.getByRole("slider", { name: /Seçilen gerçek sayı/ });
  await slider.press("End");
  for (let i = 0; i < 3; i++) await slider.press("ArrowLeft");
  await expect(figure).toContainText("İki koordinat eşit, P ve Q aynı nokta.");
  await expect(figure.getByRole("img").locator("text", { hasText: /^P = Q$/ })).toHaveCount(1);
  const audit = await page.evaluate(svgLayoutAudit, { scope: selector, explore: true });
  expect(audit.issues).toEqual([]);
  const drawing = figure.getByRole("img");
  await drawing.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
  await drawing.screenshot({ path: info.outputPath("koordinat-320.png") });

  await page.goto("./#/cheatsheets?topic=detail-194");
  const sheet = page.locator(".cheat-section").filter({
    has: page.getByRole("heading", { name: realCoordinateTitle, exact: true }),
  });
  await expect(sheet.getByRole("table").getByRole("row")).toHaveCount(4);
  await expect(sheet.locator(selector)).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(learning(await storage(page))).toEqual(before);
});
