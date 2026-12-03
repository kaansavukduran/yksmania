import { expect, test } from "@playwright/test";
import { intentEvidenceTitle } from "../../src/learning/intentEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

const selector = `[data-section-figure="${intentEvidenceTitle}"]`;

test("compares the same action and different evidence offline on all three surfaces", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  for (const route of ["/lesson?id=islam-ve-ibadet", "/cheatsheets?topic=detail-79"]) {
    await page.goto(`./#${route}`);
    const reading = page.locator(`.guide-section ${selector}, .cheat-section ${selector}`);
    await expect(reading.getByRole("img")).toBeVisible();
    const exercise = page.locator(".worked-example").filter({ hasText: "Eksik niyet verisi sonradan gelirse" });
    await exercise.locator(":scope > summary").press("Enter");
    if (route.includes("cheatsheets")) {
      await exercise.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
    } else {
      await exercise.getByRole("button", { name: "İlk adımı göster", exact: true }).press("Enter");
      await expect(exercise.locator(selector)).toHaveCount(0);
      await exercise.getByRole("button", { name: "Sonraki adım", exact: true }).press("Enter");
    }
    const figure = exercise.locator(selector);
    await expect(figure.getByRole("img")).toBeVisible();
    await expect(figure.getByRole("img")).toContainText("Amaç belirtilmiyor");
    await expect(figure.getByRole("img")).toContainText("Sahilde çöp topluyor");
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(figure.getByRole("img")).toContainText("Amaç beyan ediliyor");
    await expect(figure.getByRole("img")).toContainText("Sahilde çöp topluyor");
    expect((await page.evaluate(svgLayoutAudit, { scope: selector })).issues).toEqual([]);
    if (route.includes("cheatsheets")) {
      await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath("niyet-kaniti-320.png"));
      await expect(page.getByRole("table").filter({ hasText: "Metinden çıkarılabilen" }).getByRole("row")).toHaveCount(3);
    }
  }
  await page.goto("./#/academy?id=niyet-kutusu-ve-alkis-sayaci");
  await page.getByRole("button", { name: "İncelemeye geç", exact: true }).press("Enter");
  await page.locator(".academy-stage summary").filter({ hasText: intentEvidenceTitle }).press("Enter");
  await expect(page.locator(`.academy-stage ${selector}`).getByRole("img")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});
