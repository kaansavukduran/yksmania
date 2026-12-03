import { expect, test } from "@playwright/test";
import { interpretationCausesExample, interpretationCausesTitle } from "../../src/learning/interpretationCauses";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

const cases = [
  ["İnsanın yapısı", "Öncelik değişir"],
  ["Sosyal", "Ortak ihtiyaç"],
  ["Kültürel", "Örf değişir"],
  ["Coğrafi", "Yol kapanır"],
  ["Siyasi", "Yetki tartışılır"],
  ["Dinî metin", "İlk anlam veya mecaz"],
] as const;

test("follows six distinct causes offline and revisits the worked example in the study sheet", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  const selector = `[data-section-figure="${interpretationCausesTitle}"]`;
  await page.goto("./#/lesson?id=islam-dusuncesinde-mezhepler");
  const contents = page.locator(".guide-contents details");
  if (await contents.getAttribute("open") === null) await contents.locator("summary").press("Enter");
  await contents.getByRole("button", { name: "Yorum nedenleri birlikte çalışabilir", exact: true }).press("Enter");
  const figure = page.locator(selector).first();
  const diagram = figure.getByRole("img");
  for (const [label, bridge] of cases) {
    await figure.getByRole("button", { name: label, exact: true }).press("Enter");
    await expect(diagram).toContainText(bridge);
    expect((await page.evaluate(svgLayoutAudit, { scope: selector })).issues).toEqual([]);
  }
  await captureStudyDiagram(page, diagram, info.outputPath("yorum-nedenleri-320.png"));

  await page.goto("./#/cheatsheets?topic=detail-86");
  const practice = page.locator(".worked-example").filter({ hasText: interpretationCausesExample });
  await practice.locator(":scope > summary").press("Enter");
  await practice.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
  const sheetFigure = practice.locator(selector);
  await sheetFigure.getByRole("button", { name: "Coğrafi", exact: true }).press("Enter");
  await expect(sheetFigure).toContainText("çevre koşulunun uygulamaya etkisi");
  expect(learning(await storage(page))).toEqual(before);
});
