import { expect, test } from "@playwright/test";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

const title = "RNA polimerazın yönlü çalışması";
const selector = `[data-section-figure="${title}"]`;

test("follows the same moving transcription figure offline in the lesson, sheet and story", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  await page.goto("./#/lesson?id=ayt-protein-sentezi");
  const contents = page.locator(".guide-contents details");
  if (await contents.getAttribute("open") === null) await contents.locator("summary").press("Enter");
  await contents.getByRole("button", { name: title, exact: true }).press("Enter");
  const lessonFigure = page.locator(selector).first();
  await expect(lessonFigure.getByRole("img")).toBeVisible();
  await expect(lessonFigure.getByRole("link", { name: "2026 AYT Fen Bilimleri · 36. soru", exact: true }))
    .toHaveAttribute("href", "https://dokuman.osym.gov.tr/pdfdokuman/2026/YKS/TSK/yks_ayt_2026_kitapcik_kt12.pdf#page=47");
  const next = lessonFigure.getByRole("button", { name: "İleri", exact: true });
  await next.press("Enter");
  await expect(lessonFigure).toContainText("2/3 · Uzama");
  await next.press("Enter");
  await expect(lessonFigure).toContainText("3/3 · Daha ileri");
  expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);
  await captureStudyDiagram(page, lessonFigure.getByRole("img"), info.outputPath("transkripsiyon-320.png"));

  await page.goto("./#/cheatsheets?topic=detail-332");
  const exercise = page.locator(".worked-example").filter({ hasText: "Açılan DNA bölgesini takip et" });
  await exercise.locator(":scope > summary").press("Enter");
  await exercise.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
  await expect(exercise.locator(selector).first().getByRole("img")).toBeVisible();

  await page.goto("./#/academy?id=ribozomun-kopya-masasi");
  await page.getByRole("button", { name: "İncelemeye geç", exact: true }).press("Enter");
  const activity = page.locator(`.academy-stage ${selector}`);
  await expect(activity.getByRole("img")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});
