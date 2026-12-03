import { expect, test } from "@playwright/test";
import { chemiosmosisComparisonTitle } from "../../src/learning/chemiosmosisComparisonEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares ATP synthase directions in both organelles offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const original = learning(await storage(page));
  for (const [route, surface] of [
    ["lesson?id=ayt-fotosentez-solunum", ".guide-section"],
    ["cheatsheets?topic=detail-341", ".cheat-section"],
    ["academy?id=yapraktaki-iki-sayacin-sifiri", ".academy-stage"],
  ]) {
    await page.goto(`./#/${route}`);
    if (surface === ".academy-stage") {
      await page.getByRole("button", { name: "İncelemeye geç", exact: true }).press("Enter");
      await page.locator(".academy-stage summary").filter({ hasText: chemiosmosisComparisonTitle }).press("Enter");
    } else {
      const table = page.getByRole("region", { name: `${chemiosmosisComparisonTitle} tablosu`, exact: true }).getByRole("table");
      await expect(table.getByRole("columnheader", { name: "Mitokondri", exact: true })).toBeVisible();
      await expect(table.getByRole("row", { name: /Protonların biriktiği bölme.*Zarlar arası boşluk.*Tilakoit lümeni/ })).toBeVisible();
      await expect(table.getByRole("row", { name: /ATP’nin üretildiği taraf.*Matriks.*Stroma/ })).toBeVisible();
    }
    const selector = `${surface} figure[data-section-figure="${chemiosmosisComparisonTitle}"]`;
    const figure = page.locator(selector);
    await expect(figure).toContainText("ATP matrikste oluşur");
    expect.soft((await page.evaluate(svgLayoutAudit, { scope: selector })).issues).toEqual([]);
    if (surface === ".guide-section") await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath("mitokondri-320.png"));
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(figure).toContainText("ATP stromada oluşur");
    expect.soft((await page.evaluate(svgLayoutAudit, { scope: selector })).issues).toEqual([]);
    if (surface === ".guide-section") await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath("kloroplast-320.png"));
  }
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  const review = page.getByRole("region", { name: "İnceleme", exact: true });
  await expect(review.getByRole("button", { name: "Göreve geç", exact: true })).toBeVisible();
  await review.locator("summary").filter({ hasText: chemiosmosisComparisonTitle }).press("Enter");
  await expect(review.locator(`figure[data-section-figure="${chemiosmosisComparisonTitle}"]`)).toContainText("ATP matrikste oluşur");
  expect(learning(await storage(page))).toEqual(original);
});
