import { expect, test } from "@playwright/test";
import { urinaryTractTitle } from "../../src/learning/urinaryEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("follows separate blood and urine paths and reads nitrogen wastes offline", async ({ page, context }, info) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=uriner-organlar"],
    [".cheat-section", "cheatsheets?topic=detail-319"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const wastes = page.getByRole("region", { name: "Azotlu atığın kaynağını izle tablosu" }).getByRole("table");
    await expect(wastes.getByRole("rowheader", { name: "Amonyak", exact: true })).toBeVisible();
    await expect(wastes.getByRole("rowheader", { name: "Üre", exact: true })).toBeVisible();
    await expect(wastes.getByRole("rowheader", { name: "Ürik asit", exact: true })).toBeVisible();
    const scope = `${surface} figure[data-section-figure="${urinaryTractTitle}"]`;
    const model = page.locator(scope);
    const graph = model.getByRole("img");
    await expect(graph.getByText("Üreter", { exact: true })).toHaveCount(2);
    await expect(graph.getByText("Üretra", { exact: true })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    await model.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(graph.getByText("Atardamar", { exact: true })).toBeVisible();
    await expect(graph.getByText("Toplardamar", { exact: true })).toBeVisible();
    await expect(graph.getByText("Üretra", { exact: true })).toHaveCount(0);
    await expect(model.getByText(/dolaşıma geri götürür/)).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") await captureStudyDiagram(page, graph, info.outputPath("bobrek-kan-yolu-320.png"));
  }
  expect(learning(await storage(page))).toEqual(before);
});
