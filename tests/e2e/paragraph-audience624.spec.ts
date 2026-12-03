import { expect, test } from "@playwright/test";
import { paragraphAudienceExampleTitle, paragraphAudienceTitle } from "../../src/learning/paragraphAudienceEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

const selector = `[data-section-figure="${paragraphAudienceTitle}"]`;

test("compares two audiences and their wording offline from the lesson, sheet and existing story", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  await page.goto("./#/lesson?id=paragrafa-giris");
  const contents = page.locator(".guide-contents details");
  if (await contents.getAttribute("open") === null) await contents.locator("summary").press("Enter");
  await contents.getByRole("button", { name: paragraphAudienceTitle, exact: true }).press("Enter");
  const model = page.locator(selector).first();
  await model.getByRole("button", { name: "Öğrenci duyurusu", exact: true }).press("Enter");
  await expect(model).toContainText("Metindeki kanıt “Okuduğun kitabı getir”.");
  await model.getByRole("button", { name: "Görevli yönergesi", exact: true }).press("Enter");
  await expect(model).toContainText("Metindeki kanıt “Rafı türlere göre etiketleyin”.");
  expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);
  await captureStudyDiagram(page, model.getByRole("img"), info.outputPath("iki-okur-320.png"));

  await page.goto("./#/cheatsheets?topic=detail-269");
  const example = page.locator(".worked-example").filter({ hasText: paragraphAudienceExampleTitle });
  await example.locator(":scope > summary").press("Enter");
  await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
  await expect(example.locator(selector).first().getByRole("img")).toBeVisible();

  await page.goto("./#/academy?id=paragraf-gemisine-ilk-binilen-yer");
  await page.getByRole("button", { name: "İncelemeye geç", exact: true }).press("Enter");
  const activity = page.locator(".academy-example").filter({ has: page.getByText(paragraphAudienceTitle, { exact: true }) });
  await activity.locator("summary").press("Enter");
  await expect(activity.locator(selector).getByRole("img")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});
