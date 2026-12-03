import { expect, test } from "@playwright/test";
import { fullPredicateExampleTitle, fullPredicateTitle } from "../../src/learning/sentencePredicateEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares written sentence roles offline in the lesson, Kopya Kağıdı and existing story", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  const selector = `[data-section-figure="${fullPredicateTitle}"]`;

  await page.goto("./#/lesson?id=cumlenin-ogeleri");
  const contents = page.locator(".guide-contents details");
  if (await contents.getAttribute("open") === null) await contents.locator("summary").press("Enter");
  await contents.getByRole("button", { name: fullPredicateTitle, exact: true }).press("Enter");
  const model = page.locator(selector).first();
  const diagram = model.getByRole("img");
  await expect(model).toContainText("Yazılı özne yok");
  await expect(diagram.getByText("koridorun bir ucundan", { exact: true })).toBeVisible();
  await expect(diagram.getByText("öbür ucuna yayılan", { exact: true })).toBeVisible();
  await expect(diagram.getByText("ince bir yankıydı", { exact: true })).toBeVisible();
  await model.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await expect(diagram.getByText("Bu", { exact: true })).toBeVisible();
  await expect(diagram.getByText("Özne", { exact: true })).toBeVisible();
  await expect(model).toContainText("Yazılan ögelerin sırası Özne → yüklem.");
  expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);
  await captureStudyDiagram(page, diagram, info.outputPath("tam-yuklem-320.png"));
  await expect(model.getByRole("link", { name: "2026 TYT Türkçe · 10. soru", exact: true }))
    .toHaveAttribute("href", "https://dokuman.osym.gov.tr/pdfdokuman/2026/yks/tsk/yks_tyt_2026_kitapcik_d350.pdf#page=6");

  await page.goto("./#/cheatsheets?topic=detail-261");
  const example = page.locator(".worked-example").filter({ hasText: fullPredicateExampleTitle });
  await example.locator(":scope > summary").press("Enter");
  await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
  await expect(example.locator(selector).first().getByRole("img")).toBeVisible();

  await page.goto("./#/academy?id=cumle-vincinin-tam-yuku");
  await page.getByRole("button", { name: "İncelemeye geç", exact: true }).press("Enter");
  const activity = page.locator(".academy-example").filter({ has: page.getByText(fullPredicateTitle, { exact: true }) });
  await activity.locator("summary").press("Enter");
  await expect(activity.locator(selector).getByRole("img")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});
