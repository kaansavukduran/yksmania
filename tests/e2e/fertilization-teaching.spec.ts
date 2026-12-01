import { expect, test } from "@playwright/test";
import { fertilizationTitle } from "../../src/learning/fertilizationTeaching";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("İki gametin katkısı derste ve Kopya Kağıdı’nda çevrimdışı karşılaştırılır", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  const selector = `[data-section-figure="${fertilizationTitle}"]`;

  await page.goto("./#/lesson?id=eseyin-belirlenmesi");
  const contents = page.locator(".guide-contents details");
  if (await contents.getAttribute("open") === null) await contents.locator("summary").click();
  await contents.getByRole("button", { name: "Yumurta ile sperm kromozomları", exact: true }).click();
  const drawing = page.locator(selector).first();
  await expect(drawing.getByRole("img")).toContainText("44 otozom + XX");
  await drawing.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await expect(drawing.getByRole("img")).toContainText("44 otozom + XY");
  await expect(drawing).toContainText("toplam 46 kromozom");
  expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);
  await drawing.getByRole("img").screenshot({ path: info.outputPath("zigot-kromozomlari-320.png") });

  await page.goto("./#/cheatsheets?topic=detail-29");
  const example = page.locator(".worked-example").first();
  await expect(example.locator(":scope > summary")).toHaveText("İki gametten 46 kromozomlu zigota");
  await example.locator(":scope > summary").press("Enter");
  await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
  await expect(example.locator(selector).getByRole("img")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});
