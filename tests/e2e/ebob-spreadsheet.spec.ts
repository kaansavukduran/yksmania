import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test.use({ viewport: { width: 320, height: 844 }, reducedMotion: "reduce" });

test("Spreadsheet references recalculate in the lesson and cheat sheet offline", async ({ page, context }) => {
  test.setTimeout(75_000);
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  const lesson = "ebob-ekok";
  const title = "Elektronik tabloda EBOB ve EKOK";
  const figure = page.locator(`figure[data-section-figure="${title}"]`);
  const data = page.getByRole("region", { name: `${title} tablosu` }).getByRole("table");
  await page.goto(`/#/lesson?id=${lesson}`);
  await expect(figure).toContainText("=OBEB(A2:B2) → 24");
  await expect(figure).toContainText("=OKEK(A2:B2) → 360");
  await expect(data.getByRole("columnheader")).toHaveCount(3);
  await expect(data.getByRole("row").filter({ hasText: "=OKEK(A2:B2)" })).toContainText("252");
  await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await expect(figure.getByRole("img").getByText("84", { exact: true })).toBeVisible();
  await expect(figure).toContainText("=OBEB(A2:B2) → 42");
  await expect(figure).toContainText("=OKEK(A2:B2) → 252");
  await expect(figure.getByRole("button", { name: "Geri", exact: true })).toBeFocused();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);

  const example = page.locator(".worked-example").filter({ hasText: "Hücreler değişince sonucu yeniden hesapla" });
  await example.locator(":scope > summary").press("Enter");
  await example.getByRole("button", { name: "Çözümün tamamını göster" }).press("Enter");
  await expect(example.locator(`figure[data-section-figure="${title}"]`)).toBeVisible();
  await expect(example).toContainText("C2’de 42, D2’de 252.");

  await page.goto("/#/cheatsheets?topic=detail-201");
  await expect(data.getByRole("row")).toHaveCount(5);
  const sheetFigure = page.locator(".cheat-section").locator(`figure[data-section-figure="${title}"]`);
  await sheetFigure.getByRole("button", { name: "İleri", exact: true }).press("Space");
  await expect(sheetFigure).toContainText("=OBEB(A2:B2) → 42");
  await expect(sheetFigure).toContainText("=OKEK(A2:B2) → 252");
  expect(learning(await storage(page))).toEqual(before);
});
