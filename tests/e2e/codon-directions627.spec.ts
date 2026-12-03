import { expect, test } from "@playwright/test";
import { codonDirectionsTitle } from "../../src/learning/sectionFigures/codonDirections";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

const selector = `[data-section-figure="${codonDirectionsTitle}"]`;

test("reads the three states offline in the lesson, separate Kopya Kağıdı and Aion story", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  await page.goto("./#/lesson?id=ayt-kodon-antikodon");
  const contents = page.locator(".guide-contents details");
  if (await contents.getAttribute("open") === null) await contents.locator("summary").press("Enter");
  await contents.getByRole("button", { name: "Antikodon karşılıklı ve antiparaleldir", exact: true }).press("Enter");
  const lessonFigure = page.locator(selector).first();
  await expect(lessonFigure.getByRole("img")).toBeVisible();
  await expect(lessonFigure).toContainText("3′UAC5′");
  expect((await page.evaluate(svgLayoutAudit, { scope: selector })).issues).toEqual([]);
  await captureStudyDiagram(page, lessonFigure.getByRole("img"), info.outputPath("antikodon-320.png"));
  const advance = lessonFigure.getByRole("button", { name: "İleri", exact: true });
  await advance.press("Enter");
  await expect(lessonFigure).toContainText("5′CAU3′");
  expect((await page.evaluate(svgLayoutAudit, { scope: selector })).issues).toEqual([]);
  await advance.press("Enter");
  await expect(lessonFigure).toContainText("5′UGA3′");
  expect((await page.evaluate(svgLayoutAudit, { scope: selector })).issues).toEqual([]);

  await page.goto("./#/cheatsheets?topic=detail-331");
  const exercise = page.locator(".worked-example").filter({ hasText: "Antikodonu iki yönde yaz" });
  await exercise.locator(":scope > summary").press("Enter");
  await exercise.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
  await expect(exercise.locator(selector).getByRole("img")).toBeVisible();

  await page.goto("./#/academy?id=uc-harfin-kayip-sirasi");
  await page.getByRole("button", { name: "İncelemeye geç", exact: true }).press("Enter");
  await page.locator(".academy-stage summary").filter({ hasText: codonDirectionsTitle }).press("Enter");
  await expect(page.locator(`.academy-stage ${selector}`).getByRole("img")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});
