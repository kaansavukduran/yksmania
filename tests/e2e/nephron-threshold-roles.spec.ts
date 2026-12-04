import { expect, test } from "@playwright/test";
import { nephronThresholdTitle } from "../../src/learning/urinaryEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("distinguishes carrier saturation and excretion in both offline readers", async ({ page, context }, info) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=nefron-isleyisi"],
    [".cheat-section", "cheatsheets?topic=detail-320"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const table = page.getByRole("region", { name: "Distal bölgeyi erken ve geç olarak ayır tablosu" }).getByRole("table");
    await expect(table.getByRole("rowheader", { name: "Aldosteron", exact: true })).toBeVisible();
    await expect(table.getByRole("rowheader", { name: "ADH", exact: true })).toBeVisible();
    const scope = `${surface} figure[data-section-figure="${nephronThresholdTitle}"]`;
    const model = page.locator(scope);
    const graph = model.getByRole("img");
    const slider = model.getByRole("slider", { name: /Süzülen yük/ });
    await expect(slider).toHaveValue("150");
    await expect(model.getByText(/Geri emilen 100 mg\/dakika. Atılan 50 mg\/dakika/)).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") await captureStudyDiagram(page, graph, info.outputPath("nefron-tasima-kapasitesi-320.png"));
    for (let key = 0; key < 10; key++) await slider.press("ArrowLeft");
    await expect(slider).toHaveValue("100");
    await expect(model.getByText(/Geri emilen 100 mg\/dakika. Atılan 0 mg\/dakika/)).toBeVisible();
    await slider.press("ArrowLeft");
    await expect(slider).toHaveValue("95");
    await expect(model.getByText(/Geri emilen 95 mg\/dakika. Atılan 0 mg\/dakika/)).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
