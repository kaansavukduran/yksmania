import { expect, test } from "@playwright/test";
import { clubBudgetTitle } from "../../src/learning/clubBudget";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("Kulüp bütçesinin gelir, gider ve bakiyesi aynı veriden çevrimdışı hesaplanır", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  const selector = `[data-section-figure="${clubBudgetTitle}"]`;

  await page.goto("./#/lesson?id=kar-zarar-problemleri");
  const contents = page.locator(".guide-contents details");
  if (await contents.getAttribute("open") === null) await contents.locator("summary").click();
  await contents.getByRole("button", { name: clubBudgetTitle, exact: true }).click();
  const budget = page.locator(selector).first();
  const expense = budget.getByRole("slider", { name: "Ekim kitap gideri", exact: true });
  const next = budget.getByRole("button", { name: "İleri", exact: true });
  await expect(budget).toContainText("Ay sonu bakiye 750 TL.");
  await next.press("Enter");
  await expect(budget).toContainText("Aylık fark -450 TL. Ay sonu bakiye 300 TL.");
  await budget.getByRole("img").screenshot({ path: info.outputPath("ekim-kulup-butcesi-320.png") });
  await expense.press("Home");
  await expect(budget).toContainText("Ay sonu bakiye 900 TL.");
  await next.press("Enter");
  await expect(budget).toContainText("Ay sonu bakiye 1.300 TL.");
  expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);

  await page.goto("./#/cheatsheets?topic=detail-214");
  const table = page.getByRole("table").filter({ has: page.getByRole("columnheader", { name: "Ay sonu bakiye (TL)", exact: true }) });
  await expect(table.getByRole("row")).toHaveCount(4);
  const october = table.getByRole("row").filter({ has: page.getByRole("cell", { name: "Ekim", exact: true }) });
  await expect(october.getByRole("cell").nth(4)).toHaveAccessibleName("300");
  const summary = page.locator(".worked-example").first();
  await expect(summary.locator(":scope > summary")).toHaveText("Aylık fark ile birikmiş bakiyeyi ayır");

  await page.goto("./#/academy?id=duble-etiket-defteri");
  await page.getByRole("button", { name: "İncelemeye geç", exact: true }).click();
  const related = page.locator(".academy-example").filter({ hasText: clubBudgetTitle });
  await related.locator("summary").press("Enter");
  await expect(related.locator(selector).getByRole("img")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});
