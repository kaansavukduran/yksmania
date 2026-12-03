import { expect, test } from "@playwright/test";
import { interpretationBranchesExample, interpretationBranchesTitle } from "../../src/learning/islamicInterpretationBranches";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares the two branches and their distinct legal relationship on all three learning surfaces", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  const selector = `[data-section-figure="${interpretationBranchesTitle}"]`;
  await page.goto("./#/lesson?id=islam-dusuncesinde-mezhepler");
  const contents = page.locator(".guide-contents details");
  if (await contents.getAttribute("open") === null) await contents.locator("summary").press("Enter");
  await contents.getByRole("button", { name: "İmamiye ve Zeydiye", exact: true }).press("Enter");
  const model = page.locator(selector).first();
  await expect(model.getByRole("img")).toBeVisible();

  const choose = (name: string) => model.getByRole("button", { name, exact: true }).press("Enter");
  await choose("İmamiye");
  await expect(model).toContainText("on iki imamı kabul eder");
  await choose("Zeydiye");
  await expect(model).toContainText("on iki ile sınırlamaz");
  await choose("Caferilik");
  await expect(model).toContainText("fıkhi eksendedir");
  expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);
  await captureStudyDiagram(page, model.getByRole("img"), info.outputPath("sia-caferilik-320.png"));

  await page.goto("./#/cheatsheets?topic=detail-86");
  const example = page.locator(".worked-example").filter({ hasText: interpretationBranchesExample });
  await example.locator(":scope > summary").press("Enter");
  await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
  await expect(example.locator(selector).getByRole("img")).toBeVisible();

  await page.goto("./#/academy?id=iki-eksenli-yorum-cekmececi");
  await page.getByRole("button", { name: "İncelemeye geç", exact: true }).press("Enter");
  await page.getByText(interpretationBranchesTitle, { exact: true }).first().press("Enter");
  const storyFigure = page.locator(selector);
  await storyFigure.getByRole("button", { name: "Caferilik", exact: true }).press("Enter");
  await expect(storyFigure).toContainText("İmamiye Şiasıyla bağlantılıdır");
  expect(learning(await storage(page))).toEqual(before);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});
