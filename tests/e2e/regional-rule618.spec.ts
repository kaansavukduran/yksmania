import { expect, test } from "@playwright/test";
import { regionalRuleExampleTitle, regionalRuleTitle } from "../../src/learning/regionalRuleEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("separates local administration and foreign authority on three offline learning surfaces", async ({ context, page }, info) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  const selector = `[data-section-figure="${regionalRuleTitle}"]`;
  await page.goto("./#/lesson?id=turklerin-islamiyeti-kabulu");
  const contents = page.locator(".guide-contents details");
  if (await contents.getAttribute("open") === null) await contents.locator("summary").press("Enter");
  await contents.getByRole("button", { name: regionalRuleTitle, exact: true }).press("Enter");
  const model = page.locator(selector).first();
  await expect(model).toContainText("Bölgeyi yönetme görevi");
  const next = model.getByRole("button", { name: "İleri", exact: true });
  await next.press("Enter");
  await expect(model).toContainText("Para için açık hükümdar izni");
  await next.press("Enter");
  await expect(model).toContainText("Hükümdarın belirlediği dış siyaset");
  expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);
  await captureStudyDiagram(page, model.getByRole("img"), info.outputPath("melik-yetki-siniri-320.png"));

  const booklet = page.getByRole("link", { name: "2026 TYT Sosyal Bilimler · 2. soru", exact: true }).first();
  await expect(booklet).toHaveAttribute("href", "https://dokuman.osym.gov.tr/pdfdokuman/2026/yks/tsk/yks_tyt_2026_kitapcik_d350.pdf#page=17");

  await page.goto("./#/cheatsheets?topic=detail-231");
  const example = page.locator(".worked-example").filter({ hasText: regionalRuleExampleTitle });
  await example.locator(":scope > summary").press("Enter");
  await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
  await expect(example.locator(selector).first().getByRole("img")).toBeVisible();

  await page.goto("./#/academy?id=talas-ekspresinin-coklu-bileti");
  await page.getByRole("button", { name: "İncelemeye geç", exact: true }).press("Enter");
  const activity = page.locator(".academy-example").filter({ has: page.getByText(regionalRuleTitle, { exact: true }) });
  await activity.locator("summary").press("Enter");
  await expect(activity.locator(selector).getByRole("img")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});
