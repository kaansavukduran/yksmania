import { expect, test } from "@playwright/test";
import { divisibilityFifteenExampleTitle, divisibilityFifteenTitle } from "../../src/learning/divisibilityFifteen";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("3 ve 5 koşulları 15’e bölünmeyi aynı sayıda belirler", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  const selector = `[data-section-figure="${divisibilityFifteenTitle}"]`;
  await page.goto("./#/lesson?id=bolme-bolunebilme");
  const contents = page.locator(".guide-contents details");
  if (await contents.getAttribute("open") === null) await contents.locator("summary").click();
  await contents.getByRole("button", { name: divisibilityFifteenTitle, exact: true }).click();
  const figure = page.locator(selector).first();
  const digit = figure.getByRole("slider", { name: "Son basamak", exact: true });
  await expect(figure).toContainText("280, 15’e tam bölünmez.");
  for (let i = 0; i < 5; i++) await digit.press("ArrowRight");
  await expect(figure).toContainText("285, 15’e tam bölünür.");
  await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await expect(figure).toContainText("245, 15’e tam bölünmez.");
  await expect(figure).toContainText("Son basamak 5. 5’e bölünme koşulu sağlanır.");
  await digit.press("ArrowLeft");
  await digit.press("ArrowLeft");
  await expect(figure).toContainText("9, 3’e tam bölünür.");
  await expect(figure).toContainText("243, 15’e tam bölünmez.");
  await digit.press("Home");
  await expect(figure).toContainText("240, 15’e tam bölünür.");
  expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);
  const diagram = figure.getByRole("img");
  await diagram.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
  await diagram.screenshot({ path: info.outputPath("on-bese-bolunme-320.png") });

  await page.goto("./#/cheatsheets?topic=detail-200");
  const example = page.locator(".worked-example").filter({ hasText: divisibilityFifteenExampleTitle });
  await example.locator(":scope > summary").press("Enter");
  await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
  await expect(example.locator(selector).getByRole("img")).toBeVisible();
  const both = page.getByRole("row").filter({ hasText: "285" });
  await expect(both.getByRole("cell").last()).toHaveAccessibleName("Sağlar");
  for (const partial of ["243", "245"]) {
    const row = page.getByRole("row").filter({ hasText: partial });
    await expect(row.getByRole("cell").last()).toHaveAccessibleName("Sağlamaz");
  }
  expect(learning(await storage(page))).toEqual(before);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});
