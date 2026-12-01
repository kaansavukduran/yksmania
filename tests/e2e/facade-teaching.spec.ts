import { expect, test } from "@playwright/test";
import { facadeExample, facadeFigureTitle, facadeSectionTitle, readingRoomFacades } from "../../src/learning/facadeTeaching";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

const selector = `[data-section-figure="${facadeFigureTitle}"]`;

test("Cephede gözlem ile estetik yorum ders, Kopya Kağıdı ve Aion hikâyesinde ayrılır", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));

  await page.goto("./#/lesson?id=sanat-felsefesi");
  const contents = page.locator(".guide-contents details");
  if (await contents.getAttribute("open") === null) await contents.locator("summary").click();
  await contents.getByRole("button", { name: facadeSectionTitle, exact: true }).click();
  const drawing = page.locator(selector).first();
  await expect(drawing.getByRole("img")).toHaveAccessibleName(/Dört pencere eş genişlikte.*Kapı solda/);
  await drawing.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await expect(drawing).toContainText(readingRoomFacades[0].observation);
  await expect(drawing).toContainText(readingRoomFacades[0].interpretation);
  await drawing.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await expect(drawing).toContainText(readingRoomFacades[1].observation);
  await expect(drawing).toContainText(readingRoomFacades[1].interpretation);
  expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);
  await drawing.getByRole("img").screenshot({ path: info.outputPath("okuma-salonu-cephesi-320.png") });

  await page.goto("./#/cheatsheets?topic=detail-105");
  const example = page.locator(".worked-example").filter({ hasText: facadeExample.title });
  await example.locator(":scope > summary").press("Enter");
  await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
  await expect(example.locator(selector).first().getByRole("img")).toBeVisible();

  await page.goto("./#/academy?id=resmin-iki-ayri-gozu");
  await page.getByRole("button", { name: "İncelemeye geç", exact: true }).click();
  const activity = page.locator(".academy-example").filter({ hasText: facadeFigureTitle });
  await activity.locator("summary").press("Enter");
  await expect(activity.locator(selector).getByRole("img")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(learning(await storage(page))).toEqual(before);
});
