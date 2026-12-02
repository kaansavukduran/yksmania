import { expect, test } from "@playwright/test";
import { carbonChainHybridizationExampleTitle, carbonChainHybridizationTitle } from "../../src/learning/carbonChainHybridization";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("bir zincirde karbonları ayrı okur ve toplam bağları Kopya Kağıdı’nda açar", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  await page.goto("./#/lesson?id=hibritlesme");
  const contents = page.locator(".guide-contents details");
  if (await contents.getAttribute("open") === null) await contents.locator("summary").press("Enter");
  await contents.getByRole("button", { name: carbonChainHybridizationTitle, exact: true }).press("Enter");
  const selector = `[data-section-figure="${carbonChainHybridizationTitle}"]`;
  const model = page.locator(selector).first();
  const forward = model.getByRole("button", { name: "İleri", exact: true });
  for (const [index, [regions, hybrid]] of [[3, "sp²"], [3, "sp²"], [4, "sp³"], [2, "sp"], [2, "sp"]].entries()) {
    await expect(model).toContainText(`${index + 1}. karbon ${regions} elektron bölgesi, ${hybrid} hibritleşmesi.`);
    await forward.press("Enter");
  }
  await expect(model).toContainText("Toplam 10 σ ve 3 π bağı.");
  await captureStudyDiagram(page, model.getByRole("img"), info.outputPath("bes-karbonlu-zincir.png"));
  expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);
  await page.goto("./#/cheatsheets?topic=detail-447");
  const example = page.locator(".worked-example").filter({ hasText: carbonChainHybridizationExampleTitle });
  await example.locator(":scope > summary").press("Enter");
  await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
  await expect(example.locator(selector).getByRole("img").first()).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});
