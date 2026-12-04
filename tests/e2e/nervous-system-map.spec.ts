import { expect, test } from "@playwright/test";
import { cortexLobesTitle, meningealLayersTitle, nervousSystemMapTitle } from "../../src/learning/nervousSystemMapEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("distinguishes central and peripheral nerves and their visual anatomy offline", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, route] of [
    [".guide-section", "lesson?id=sinir-sistemi-on-beyin"],
    [".cheat-section", "cheatsheets?topic=detail-287"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${nervousSystemMapTitle}"]`;
    const map = page.locator(scope);
    await expect(map).toContainText("iki ana bölümü");
    const next = map.getByRole("button", { name: "İleri", exact: true });
    for (const finding of ["beyin ile omurilikten oluşur", "merkezden hedefe sinyal taşır", "düz kas, kalp kası ve bezlere ulaşır"]) {
      await next.press("Enter");
      await expect(map).toContainText(finding);
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    }
    await expect(map.getByRole("button", { name: "Geri", exact: true })).toBeFocused();
    if (surface === ".guide-section") await captureStudyDiagram(page, map.getByRole("img"), info.outputPath("motor-dallar-320.png"));

    const layerScope = `${surface} figure[data-section-figure="${meningealLayersTitle}"]`;
    const layers = page.locator(layerScope);
    await layers.getByRole("button", { name: "BOS", exact: true }).press("Enter");
    await expect(layers).toContainText("Örümceksi zar ile ince zar arasındaki boşlukta");
    await expect(layers).toContainText("Damarın içi ile sıvının bulunduğu boşluk ayrıdır");
    expect(await page.evaluate(svgLayoutAudit, { scope: layerScope, figuresOnly: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") await captureStudyDiagram(page, layers.getByRole("img"), info.outputPath("bos-damar-320.png"));
    await layers.getByRole("button", { name: "İnce zar", exact: true }).press("Enter");
    await expect(layers).toContainText("Şekilde oluğun içine kadar kıvrılır");

    const lobes = page.locator(`${surface} figure[data-section-figure="${cortexLobesTitle}"]`);
    await lobes.getByRole("button", { name: "Merkezî oluk", exact: true }).press("Enter");
    await expect(lobes).toContainText("Hemen önü primer motor korteks, hemen arkası primer somatik duyu korteksi");
  }
  expect(learning(await storage(page))).toEqual(before);
});
