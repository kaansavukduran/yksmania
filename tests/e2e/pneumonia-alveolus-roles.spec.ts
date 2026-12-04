import { expect, test } from "@playwright/test";
import { pneumoniaAlveolusTitle, pneumoniaRadiographTitle } from "../../src/learning/humanAirwayEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares alveolar fluid and opens the clinical image offline", async ({ page, context }, info) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=solunum-organlar"],
    [".cheat-section", "cheatsheets?topic=detail-316"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const table = page.getByRole("region", { name: "Temizleme yükü ve sağlığı koruyan koşullar tablosu" }).getByRole("table");
    await expect(table.getByRole("rowheader", { name: "Dumansız ortam", exact: true })).toBeVisible();
    await expect(table.getByRole("rowheader", { name: "Havalandırma", exact: true })).toBeVisible();
    const scope = `${surface} figure[data-section-figure="${pneumoniaAlveolusTitle}"]`;
    const figure = page.locator(scope);
    const graph = figure.getByRole("img");
    await expect(graph.getByText("Alveol havası", { exact: true })).toBeVisible();
    await expect(graph.getByText("Birikmiş sıvı", { exact: true })).toHaveCount(0);
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(graph.getByText("Birikmiş sıvı", { exact: true })).toBeVisible();
    await expect(figure.getByText(/oksijenin kana geçişi güçleşebilir/)).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    const clinical = page.locator(surface).filter({ has: page.getByRole("heading", { name: pneumoniaRadiographTitle, exact: true }) });
    await expect(clinical.getByRole("link", { name: "James Heilman · Anonim çocuk göğüs görüntüsü", exact: true })).toBeVisible();
    await expect(clinical.getByRole("link", { name: "CC BY-SA 4.0", exact: true })).toHaveAttribute("href", "https://creativecommons.org/licenses/by-sa/4.0/");
    await expect.poll(() => clinical.getByRole("img").evaluate((img: HTMLImageElement) => [img.naturalWidth, img.naturalHeight])).toEqual([875, 859]);
    if (surface === ".guide-section") await captureStudyDiagram(page, graph, info.outputPath("alveolde-sivi-320.png"));
  }
  expect(learning(await storage(page))).toEqual(before);
});
