import { expect, test } from "@playwright/test";
import { membraneCrossSectionExampleTitle, membraneCrossSectionTitle } from "../../src/learning/membraneCrossSection";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("zar kesitinde beş yapıyı klavyeyle seçer ve aynı çizimi Kopya Kağıdı’nda açar", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  await page.goto("./#/lesson?id=hucre-zarinda-madde-alisverisleri");
  const contents = page.locator(".guide-contents details");
  if (await contents.getAttribute("open") === null) await contents.locator("summary").press("Enter");
  await contents.getByRole("button", { name: membraneCrossSectionTitle, exact: true }).press("Enter");
  const selector = `[data-section-figure="${membraneCrossSectionTitle}"]`;
  const model = page.locator(selector).first();
  const choices = model.getByRole("group", { name: "Ayrıntısını açmak için bir öğe seç" });
  for (const [label, answer] of [
    ["Fosfolipit", "kuyrukları birbirine dönüktür"],
    ["Kolesterol", "zarın akışkanlığını dengeler"],
    ["Kanal proteini", "elektrokimyasal fark yönünde"],
    ["Taşıyıcı protein", "şekil değiştirerek"],
    ["Glikoprotein", "zarın dışına bakar"],
  ]) {
    await choices.getByRole("button", { name: label, exact: true }).press("Enter");
    await expect(model.locator(".sf-pick-card")).toContainText(answer);
  }
  expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);
  await captureStudyDiagram(page, model.getByRole("img"), info.outputPath("zar-kesiti.png"));
  await page.goto("./#/cheatsheets?topic=detail-12");
  const example = page.locator(".worked-example").filter({ hasText: membraneCrossSectionExampleTitle });
  await example.locator(":scope > summary").press("Enter");
  await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
  await expect(example.locator(selector).getByRole("img").first()).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});
